// Message Logger: drops MESSAGE_DELETE at Discord's dispatcher so the message stays in the store, then decorates its row.
const { patcher, metro, storage, logger, timers, options, React, ReactNative } = zcord;

const LOG_LIMIT = 1000;
const CHANNEL_LIMIT = 200;
const DELETED_COLOR = '#f23f42';
const DEFAULT_HIGHLIGHT = '#f23f4326';
const HELP_URL = 'https://vencord.dev/plugins/MessageLogger';
const EPHEMERAL_FLAG = 64;
const CHANGE_NONE = 0;
const CHANGE_UPDATE = 2;

let deleted = new Set();
let edits = new Map();
let removedAttachments = new Map();
let deletedChannels = [];
let ownDeletes = new Set();
let redraw = new Set();
let saveTimer = null;
let rendering = false;
let stores = {};

function opt(key) {
  return options.get(key);
}

function load() {
  const saved = opt('persistLog') ? storage.get('log', null) : null;
  deleted = new Set((saved && saved.deleted) || []);
  edits = new Map(Object.entries((saved && saved.edits) || {}));
  removedAttachments = new Map(Object.entries((saved && saved.attachments) || {}));
  deletedChannels = (saved && saved.channels) || [];
}

function save() {
  if (saveTimer || !opt('persistLog')) return;
  saveTimer = timers.setTimeout(() => {
    saveTimer = null;
    storage.set('log', {
      deleted: Array.from(deleted).slice(-LOG_LIMIT),
      edits: Object.fromEntries(Array.from(edits.entries()).slice(-LOG_LIMIT)),
      attachments: Object.fromEntries(Array.from(removedAttachments.entries()).slice(-LOG_LIMIT)),
      channels: deletedChannels.slice(0, CHANNEL_LIMIT)
    });
  }, 1500);
}

function clearLog() {
  deleted.clear();
  edits.clear();
  removedAttachments.clear();
  storage.set('log', { deleted: [], edits: {}, attachments: {}, channels: deletedChannels });
}

function idSet(key) {
  return new Set(String(opt(key) || '').split(/[\s,]+/).filter(Boolean));
}

// true when a change to this message must go unlogged
function shouldIgnore(message, isEdit) {
  if (!message) return true;
  const flags = message.flags || 0;
  if ((flags & EPHEMERAL_FLAG) === EPHEMERAL_FLAG) return true;
  if (isEdit ? !opt('logEdits') : !opt('logDeletes')) return true;
  const author = message.author;
  const authorId = author && author.id;
  if (opt('ignoreBots') && author && author.bot) return true;
  const me = stores.UserStore && stores.UserStore.getCurrentUser && stores.UserStore.getCurrentUser();
  if (opt('ignoreSelf') && authorId && me && me.id === authorId) return true;
  if (authorId && idSet('ignoreUsers').has(authorId)) return true;
  const channel = stores.ChannelStore && stores.ChannelStore.getChannel && stores.ChannelStore.getChannel(message.channel_id || message.channelId);
  const channels = idSet('ignoreChannels');
  if ((message.channel_id || message.channelId) && channels.has(message.channel_id || message.channelId)) return true;
  if (channel && channel.parent_id && channels.has(channel.parent_id)) return true;
  if (channel && channel.guild_id && idSet('ignoreGuilds').has(channel.guild_id)) return true;
  return false;
}

function redrawMessage(Dispatcher, channelId, id) {
  redraw.add(id);
  timers.setTimeout(() => {
    const message = stores.MessageStore.getMessage(channelId, id);
    if (!message) return;
    Dispatcher.dispatch({ type: 'MESSAGE_UPDATE', message: { id, channel_id: channelId, content: message.content, author: message.author } });
  }, 0);
}

function keepDeleted(Dispatcher, channelId, id) {
  if (ownDeletes.has(id)) {
    ownDeletes.delete(id);
    return false;
  }
  if (deleted.has(id)) {
    // a second deletion of a logged message (Dismiss) goes through
    deleted.delete(id);
    edits.delete(id);
    removedAttachments.delete(id);
    save();
    return false;
  }
  const message = stores.MessageStore.getMessage(channelId, id);
  // a send that never reached Discord has no deletion to log
  if (!message || message.state !== 'SENT' || shouldIgnore(message, false)) return false;
  deleted.add(id);
  save();
  redrawMessage(Dispatcher, channelId, id);
  return true;
}

function recordEdit(Dispatcher, next) {
  const previous = stores.MessageStore.getMessage(next.channel_id, next.id);
  if (!previous || deleted.has(next.id)) return;
  if (shouldIgnore({ ...previous, flags: next.flags != null ? next.flags : previous.flags }, true)) return;
  if (next.edited_timestamp && typeof next.content === 'string' && next.content !== previous.content) {
    const list = edits.get(next.id) || [];
    list.push({ content: previous.content || '', at: next.edited_timestamp });
    edits.set(next.id, list);
    save();
  }
  if (opt('logDeletedAttachments') && Array.isArray(previous.attachments) && Array.isArray(next.attachments)) {
    const kept = new Set(next.attachments.map((a) => a.id));
    const gone = previous.attachments.filter((a) => !kept.has(a.id));
    if (gone.length) {
      next.attachments = next.attachments.concat(gone);
      const ids = removedAttachments.get(next.id) || [];
      removedAttachments.set(next.id, ids.concat(gone.map((a) => a.id)));
      save();
    }
  }
}

function recordChannel(channel) {
  if (!opt('logDeletedChannels') || !channel || !channel.id || !channel.guild_id) return;
  const parent = channel.parent_id && stores.ChannelStore && stores.ChannelStore.getChannel(channel.parent_id);
  deletedChannels.unshift({ id: channel.id, name: channel.name || channel.id, guildId: channel.guild_id, parent: parent ? parent.name : null, at: Date.now() });
  deletedChannels = deletedChannels.slice(0, CHANNEL_LIMIT);
  save();
}

// Discord's dispatcher runs every entry of _interceptors before any store; a true return drops the action.
let interceptor = null;
let interceptedBy = null;

function intercept(Dispatcher) {
  interceptor = (action) => {
    if (!action || typeof action.type !== 'string') return false;
    switch (action.type) {
      case 'MESSAGE_DELETE':
        return !!(action.id && action.channelId) && keepDeleted(Dispatcher, action.channelId, action.id);
      case 'MESSAGE_DELETE_BULK': {
        if (!action.channelId || !Array.isArray(action.ids)) return false;
        const passing = action.ids.filter((id) => !keepDeleted(Dispatcher, action.channelId, id));
        if (!passing.length) return true;
        action.ids = passing;
        return false;
      }
      case 'MESSAGE_UPDATE':
        if (action.message && action.message.id && action.message.channel_id) recordEdit(Dispatcher, action.message);
        return false;
      case 'CHANNEL_DELETE':
      case 'THREAD_DELETE':
        recordChannel(action.channel);
        return false;
      default:
        return false;
    }
  };
  Dispatcher.addInterceptor(interceptor);
  interceptedBy = Dispatcher;
}

function unintercept() {
  const list = interceptedBy && interceptedBy._interceptors;
  const at = Array.isArray(list) ? list.indexOf(interceptor) : -1;
  if (at >= 0) list.splice(at, 1);
  interceptor = null;
  interceptedBy = null;
}

function color(value, fallback) {
  const { processColor } = ReactNative;
  const parsed = typeof processColor === 'function' ? processColor(value || fallback) : null;
  return typeof parsed === 'number' ? parsed : null;
}

// each line of an earlier version as subtext, the last one ending with the label
function asEditedSubtext(content) {
  const custom = String(opt('editedText') || '').trim();
  const label = custom ? ' ' + custom : ' (edited)';
  const lines = content.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => '-# ' + l);
  if (!lines.length) return '-#' + label;
  lines[lines.length - 1] += label;
  return lines.join('\n');
}

// shape from Unbound's logger on the same Discord build; unverified here, so the option defaults off
function deletedIndication(message) {
  const flagged = typeof message.set === 'function' ? message.set('flags', (message.flags || 0) | EPHEMERAL_FLAG) : message;
  return {
    content: [
      { type: 'text', content: 'This message was deleted' },
      { type: 'text', content: ' • ' },
      { type: 'link', target: { action: 'bindDismissMessage', message: flagged }, content: [{ type: 'text', content: 'Dismiss message' }] }
    ],
    helpArticleLink: HELP_URL,
    helpButtonAccessibilityLabel: 'About Message Logger'
  };
}

function earlierVersions(generator, input, id) {
  const versions = edits.get(id) || [];
  if (!opt('inlineEdits') || !versions.length || !input.message || typeof input.message.set !== 'function') return [];
  rendering = true;
  try {
    return versions
      .map((v) => {
        try {
          const row = generator.generate({ ...input, message: input.message.set('content', asEditedSubtext(v.content)) });
          return row && row.message && Array.isArray(row.message.content) ? row.message.content : null;
        } catch (e) {
          return null;
        }
      })
      .filter(Boolean);
  } finally {
    rendering = false;
  }
}

function decorate(generator, input, row) {
  const message = row && row.message;
  const id = message && message.id;
  if (rendering || !id) return;
  const isDeleted = deleted.has(id);
  const versions = earlierVersions(generator, input, id);
  const goneIds = new Set(removedAttachments.get(id) || []);
  if (!isDeleted && !versions.length && !goneIds.size) return;

  if (isDeleted) {
    if (opt('redText')) {
      const c = color(DELETED_COLOR);
      if (c !== null) message.textColor = c;
    }
    if (opt('deletedMarker') && input && input.message) message.ephemeralIndication = deletedIndication(input.message);
    if (opt('deletedHighlight')) {
      const backgroundColor = color(opt('highlightBackground'), DEFAULT_HIGHLIGHT);
      const gutterColor = color(opt('highlightBar'), DELETED_COLOR);
      if (backgroundColor !== null && gutterColor !== null) row.backgroundHighlight = { backgroundColor, gutterColor };
    }
  }
  if (versions.length && Array.isArray(message.content)) message.content = versions.flat().concat(message.content);
  if (Array.isArray(message.attachments) && (isDeleted || goneIds.size)) {
    message.attachments = message.attachments.map((a) =>
      (isDeleted || goneIds.has(a.id)) && !String(a.filename || '').startsWith('(deleted) ') ? { ...a, filename: '(deleted) ' + (a.filename || '') } : a
    );
  }
}

function patchRows() {
  const RowManager = metro.findByName('RowManager');
  const ChatManager = metro.findByName('ChatManager');
  if (!RowManager || !ChatManager || !RowManager.prototype || typeof RowManager.prototype.generate !== 'function' || typeof ChatManager.prototype.determineChangeType !== 'function') {
    logger.warn('rows skipped: Discord moved RowManager or ChatManager');
    return false;
  }
  patcher.after(RowManager.prototype, 'generate', function (args, result) {
    decorate(this, args[0] || {}, result);
  });
  // a row whose log changed looks unchanged to Discord; force it to redraw once
  patcher.after(ChatManager.prototype, 'determineChangeType', (args, result) => {
    const id = args[0] && args[0].message && args[0].message.id;
    if (result === CHANGE_NONE && id && redraw.delete(id)) return CHANGE_UPDATE;
    return undefined;
  });
  return true;
}

function SettingsPage() {
  const [, force] = React.useState(0);
  const { View, Text, Pressable, ScrollView } = ReactNative;
  const lines = Array.from(edits.entries()).slice(-20).reverse();
  const muted = { color: '#8E939D', marginTop: 4 };
  const button = { marginTop: 12, padding: 12, borderRadius: 8, backgroundColor: '#3A3D45' };
  const label = { color: '#F2F3F5', textAlign: 'center' };
  return React.createElement(
    ScrollView,
    { style: { padding: 4 } },
    React.createElement(Text, { style: { color: '#F2F3F5', fontSize: 16, fontWeight: '600' } }, 'Deleted messages: ' + deleted.size),
    React.createElement(Text, { style: muted }, 'Edited messages: ' + edits.size),
    React.createElement(Pressable, { onPress: () => { clearLog(); force((n) => n + 1); }, style: button }, React.createElement(Text, { style: label }, 'Clear log')),
    React.createElement(Text, { style: { color: '#F2F3F5', fontSize: 16, fontWeight: '600', marginTop: 20 } }, 'Deleted Channels'),
    React.createElement(Text, { style: muted }, 'Server channels and threads deleted while Discord was open, newest first.'),
    ...deletedChannels.map((c) =>
      React.createElement(Text, { key: c.id, style: { color: '#F2F3F5', marginTop: 6 } }, (c.parent ? 'Thread in #' + c.parent + ': ' : '#') + c.name + '  ·  ' + new Date(c.at).toLocaleString())
    ),
    deletedChannels.length
      ? React.createElement(Pressable, { onPress: () => { deletedChannels = []; save(); force((n) => n + 1); }, style: button }, React.createElement(Text, { style: label }, 'Clear deleted channels'))
      : null,
    ...lines.map(([id, versions]) =>
      React.createElement(View, { key: id, style: { marginTop: 12 } }, React.createElement(Text, { style: { color: '#8E939D' } }, 'message ' + id), ...versions.map((v, i) => React.createElement(Text, { key: i, style: { color: '#F2F3F5' } }, '• ' + v.content)))
    )
  );
}

module.exports = {
  options: [
    { key: 'redText', type: 'boolean', label: 'Red text', description: 'Show the text of deleted messages in red.', default: true },
    { key: 'deletedHighlight', type: 'boolean', label: 'Highlight deleted messages', description: 'Draw deleted messages with a highlight and a bar at their side, like mentions.', default: false },
    { key: 'highlightBackground', type: 'text', label: 'Highlight colour', description: '#RRGGBB or #RRGGBBAA; empty uses the default red tint.', default: '' },
    { key: 'highlightBar', type: 'text', label: 'Highlight bar colour', description: '#RRGGBB; empty uses red.', default: '' },
    { key: 'deletedMarker', type: 'boolean', label: 'Deleted marker (experimental)', description: 'Show “This message was deleted” with a Dismiss link. Untested on Discord 355: turn off if chat rows fail to draw.', default: false },
    { key: 'inlineEdits', type: 'boolean', label: 'Show edits inline', description: 'Show earlier versions of an edited message above its current text.', default: true },
    { key: 'editedText', type: 'text', label: 'Edited label', description: 'Shown after each earlier version instead of (edited).', default: '' },
    { key: 'logDeletes', type: 'boolean', label: 'Log deleted messages', description: 'Keep deleted messages in the chat.', default: true },
    { key: 'logEdits', type: 'boolean', label: 'Log edited messages', description: 'Keep the earlier versions of edited messages.', default: true },
    { key: 'persistLog', type: 'boolean', label: 'Keep the log after restarts', description: 'Save deleted and edited messages so they still show after Discord restarts. Applies from the next launch.', default: true },
    { key: 'logDeletedAttachments', type: 'boolean', label: 'Log deleted attachments', description: 'Keep attachments removed by an edit, marked as deleted.', default: true },
    { key: 'logDeletedChannels', type: 'boolean', label: 'Log deleted channels', description: 'Keep a list of server channels and threads deleted while Discord is open.', default: true },
    { key: 'ignoreBots', type: 'boolean', label: 'Ignore bots', description: 'Do not log messages sent by bots.', default: true },
    { key: 'ignoreSelf', type: 'boolean', label: 'Ignore yourself', description: 'Do not log your own messages.', default: false },
    { key: 'ignoreUsers', type: 'text', label: 'Ignored users', description: 'User ids separated by commas.', default: '' },
    { key: 'ignoreChannels', type: 'text', label: 'Ignored channels', description: 'Channel or category ids separated by commas.', default: '' },
    { key: 'ignoreGuilds', type: 'text', label: 'Ignored servers', description: 'Server ids separated by commas.', default: '' },
    { key: 'clear', type: 'button', label: 'Clear the log', description: 'Forgets every kept message and edit', onPress: () => clearLog() }
  ],
  start() {
    load();
    stores = {
      MessageStore: metro.findByStoreName('MessageStore'),
      UserStore: metro.findByStoreName('UserStore'),
      ChannelStore: metro.findByStoreName('ChannelStore')
    };
    const isDispatcher = (m) => !!m && typeof m.dispatch === 'function' && typeof m.addInterceptor === 'function' && Array.isArray(m._interceptors);
    // every Flux store keeps the dispatcher it listens on
    const Dispatcher = stores.MessageStore && isDispatcher(stores.MessageStore._dispatcher) ? stores.MessageStore._dispatcher : metro.find(isDispatcher);
    if (!Dispatcher || !stores.MessageStore) {
      logger.warn('skipped: dispatcher or MessageStore not found');
      throw new Error('Discord dispatcher or MessageStore not found');
    }
    if (!patchRows()) throw new Error('Discord chat rows not found');
    const Messages = metro.findByProps('sendMessage', 'receiveMessage', 'deleteMessage');
    if (Messages && typeof Messages.deleteMessage === 'function') {
      patcher.before(Messages, 'deleteMessage', (args) => {
        if (typeof args[1] !== 'string') return;
        // your own message is logged like anyone's (a second delete removes it); only deleting someone else's message as a moderator goes straight through
        const target = stores.MessageStore.getMessage(args[0], args[1]);
        const me = stores.UserStore && stores.UserStore.getCurrentUser && stores.UserStore.getCurrentUser();
        const mine = !!(target && target.author && me && target.author.id === me.id);
        if (!mine) ownDeletes.add(args[1]);
      });
    }
    intercept(Dispatcher);
    logger.log('started; kept', deleted.size);
  },
  stop() {
    unintercept();
    redraw.clear();
    ownDeletes.clear();
  },
  settings: SettingsPage
};
