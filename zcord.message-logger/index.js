// Message Logger: swallows MESSAGE_DELETE so the message stays in the store, then tints its row.
const { patcher, metro, storage, logger, timers, React, ReactNative } = zcord;

const LOG_LIMIT = 500;
const DELETED_COLOR = '#f23f42';
const CHANGE_NONE = 0;
const CHANGE_UPDATE = 2;

let deleted = new Set();
let edits = new Map();
let ownDeletes = new Set();
let redraw = new Set();
let saveTimer = null;

function load() {
  const saved = storage.get('log', null);
  deleted = new Set((saved && saved.deleted) || []);
  edits = new Map(Object.entries((saved && saved.edits) || {}));
}

function save() {
  if (saveTimer) return;
  saveTimer = timers.setTimeout(() => {
    saveTimer = null;
    const ids = Array.from(deleted).slice(-LOG_LIMIT);
    const editEntries = Array.from(edits.entries()).slice(-LOG_LIMIT);
    storage.set('log', { deleted: ids, edits: Object.fromEntries(editEntries) });
  }, 1500);
}

function redrawMessage(MessageStore, Dispatcher, channelId, id) {
  redraw.add(id);
  timers.setTimeout(() => {
    const message = MessageStore.getMessage(channelId, id);
    if (!message) return;
    Dispatcher.dispatch({ type: 'MESSAGE_UPDATE', message: { id, channel_id: channelId, content: message.content, author: message.author } });
  }, 0);
}

function keepDeleted(MessageStore, Dispatcher, channelId, id) {
  if (ownDeletes.has(id)) {
    ownDeletes.delete(id);
    return false;
  }
  if (deleted.has(id)) return false;
  const message = MessageStore.getMessage(channelId, id);
  // a send that never reached Discord has no deletion to log
  if (!message || message.state !== 'SENT') return false;
  deleted.add(id);
  save();
  redrawMessage(MessageStore, Dispatcher, channelId, id);
  return true;
}

function interceptDispatch(MessageStore, Dispatcher) {
  patcher.instead(Dispatcher, 'dispatch', (args, next) => {
    const action = args[0];
    if (!action || typeof action.type !== 'string') return next(...args);
    if (action.type === 'MESSAGE_DELETE') {
      if (action.id && action.channelId && keepDeleted(MessageStore, Dispatcher, action.channelId, action.id)) return undefined;
    } else if (action.type === 'MESSAGE_DELETE_BULK' && Array.isArray(action.ids)) {
      const passing = action.ids.filter((id) => !keepDeleted(MessageStore, Dispatcher, action.channelId, id));
      if (!passing.length) return undefined;
      action.ids = passing;
    } else if (action.type === 'MESSAGE_UPDATE' && action.message && action.message.id && action.message.edited_timestamp) {
      const next_ = action.message;
      const previous = MessageStore.getMessage(next_.channel_id, next_.id);
      if (previous && typeof next_.content === 'string' && next_.content !== previous.content && !deleted.has(next_.id)) {
        const list = edits.get(next_.id) || [];
        list.push({ content: previous.content || '', at: next_.edited_timestamp });
        edits.set(next_.id, list);
        save();
      }
    }
    return next(...args);
  });
}

function decorate(row) {
  const message = row && row.message;
  if (!message || !message.id || !deleted.has(message.id)) return;
  const { processColor } = ReactNative;
  if (typeof processColor === 'function') message.textColor = processColor(DELETED_COLOR);
  message.ephemeralIndication = { content: [{ type: 'text', content: 'Message deleted' }] };
}

function patchRows() {
  const RowManager = metro.findByName('RowManager');
  const ChatManager = metro.findByName('ChatManager');
  if (!RowManager || !ChatManager || !RowManager.prototype || typeof RowManager.prototype.generate !== 'function' || typeof ChatManager.prototype.determineChangeType !== 'function') {
    logger.warn('rows skipped: Discord moved RowManager or ChatManager');
    return false;
  }
  patcher.after(RowManager.prototype, 'generate', (args, result) => {
    decorate(result);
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
  return React.createElement(
    ScrollView,
    { style: { padding: 4 } },
    React.createElement(Text, { style: { color: '#F2F3F5', fontSize: 16, fontWeight: '600' } }, 'Deleted messages kept: ' + deleted.size),
    React.createElement(Text, { style: muted }, 'Messages with edit history: ' + edits.size),
    React.createElement(
      Pressable,
      {
        onPress: () => {
          deleted.clear();
          edits.clear();
          storage.set('log', { deleted: [], edits: {} });
          force((n) => n + 1);
        },
        style: { marginTop: 12, padding: 12, borderRadius: 8, backgroundColor: '#3A3D45' }
      },
      React.createElement(Text, { style: { color: '#F2F3F5', textAlign: 'center' } }, 'Clear log')
    ),
    ...lines.map(([id, versions]) =>
      React.createElement(View, { key: id, style: { marginTop: 12 } }, React.createElement(Text, { style: { color: '#8E939D' } }, 'message ' + id), ...versions.map((v, i) => React.createElement(Text, { key: i, style: { color: '#F2F3F5' } }, '• ' + v.content)))
    )
  );
}

module.exports = {
  start() {
    load();
    const isDispatcher = (m) => m && typeof m.dispatch === 'function' && typeof m.subscribe === 'function' && typeof m.unsubscribe === 'function';
    // Discord's real dispatcher carries its interceptor list; prefer it over look-alikes
    const Dispatcher = metro.find((m) => isDispatcher(m) && '_interceptors' in m) || metro.find(isDispatcher);
    const MessageStore = metro.findByStoreName('MessageStore');
    if (!Dispatcher || !MessageStore) {
      logger.warn('skipped: dispatcher or MessageStore not found');
      throw new Error('Discord dispatcher or MessageStore not found');
    }
    if (!patchRows()) throw new Error('Discord chat rows not found');
    const Messages = metro.findByProps('sendMessage', 'receiveMessage', 'deleteMessage');
    if (Messages && typeof Messages.deleteMessage === 'function') {
      patcher.before(Messages, 'deleteMessage', (args) => {
        if (typeof args[1] === 'string') ownDeletes.add(args[1]);
      });
    }
    interceptDispatch(MessageStore, Dispatcher);
    logger.log('started; kept', deleted.size);
  },
  stop() {
    redraw.clear();
    ownDeletes.clear();
  },
  settings: SettingsPage
};
