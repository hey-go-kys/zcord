/* ZCord build of the Unbound plugin "Chat Gestures" (chat-gestures) v1.1.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/chat-gestures
 * Copyright the plugin's authors (acquitelol, adrian).
 * Licensed GPL-3.0-or-later: https://www.gnu.org/licenses/gpl-3.0.html
 * This file is a derivative of that source; ZCord itself does not contain it. */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// zc-virtual:zc-entry:chat-gestures
var zc_entry_chat_gestures_exports = {};
__export(zc_entry_chat_gestures_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_chat_gestures_exports);

// unbound:packages/plugins/chat-gestures/src/index.tsx
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins/chat-gestures/src/patches.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/chat-gestures/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  doubleTap: import_schema.setting.choice({
    default: "discord",
    title: "DOUBLE_TAP",
    options: {
      discord: "ACTION_DISCORD",
      replyOrEdit: "ACTION_REPLY_OR_EDIT",
      reply: "ACTION_REPLY",
      react: "ACTION_REACT",
      forward: "ACTION_FORWARD",
      save: "ACTION_SAVE",
      copy: "ACTION_COPY",
      delete: "ACTION_DELETE",
      nothing: "ACTION_NOTHING"
    }
  }),
  tripleTap: import_schema.setting.choice({
    default: "nothing",
    title: "TRIPLE_TAP",
    subtitle: "TRIPLE_TAP_SUBTITLE",
    options: {
      replyOrEdit: "ACTION_REPLY_OR_EDIT",
      reply: "ACTION_REPLY",
      react: "ACTION_REACT",
      forward: "ACTION_FORWARD",
      save: "ACTION_SAVE",
      copy: "ACTION_COPY",
      delete: "ACTION_DELETE",
      nothing: "ACTION_NOTHING"
    }
  }),
  swipe: import_schema.setting.choice({
    default: "discord",
    title: "SWIPE",
    subtitle: "SWIPE_SUBTITLE",
    options: {
      discord: "ACTION_DISCORD",
      replyOrEdit: "ACTION_REPLY_OR_EDIT",
      reply: "ACTION_REPLY",
      react: "ACTION_REACT",
      forward: "ACTION_FORWARD",
      save: "ACTION_SAVE",
      copy: "ACTION_COPY",
      delete: "ACTION_DELETE",
      nothing: "ACTION_NOTHING"
    }
  }),
  openKeyboard: import_schema.setting.boolean({
    default: false,
    title: "OPEN_KEYBOARD",
    subtitle: "OPEN_KEYBOARD_SUBTITLE"
  }),
  reactEmoji: import_schema.setting.string({
    default: "\u{1F44D}",
    title: "REACT_EMOJI",
    subtitle: "REACT_EMOJI_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.chat-gestures", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/chat-gestures/src/lib/actions.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/chat-gestures/i18n/en-US.json
var en_US_default = {
  DOUBLE_TAP: "Double tap",
  TRIPLE_TAP: "Triple tap",
  TRIPLE_TAP_SUBTITLE: "While set, a double tap waits a moment to see whether a third tap follows.",
  SWIPE: "Swipe",
  SWIPE_SUBTITLE: "Discord's swipe on a message, which normally replies, or edits your own.",
  REACT_EMOJI: "Reaction emoji",
  REACT_EMOJI_SUBTITLE: "An emoji such as \u{1F44D}, or a custom one as <:name:id>.",
  ACTION_DISCORD: "Discord's default",
  ACTION_REPLY_OR_EDIT: "Reply, or edit your own",
  ACTION_REPLY: "Reply",
  ACTION_REACT: "React with the reaction emoji",
  ACTION_FORWARD: "Forward",
  ACTION_SAVE: "Save for later",
  ACTION_COPY: "Copy text",
  ACTION_DELETE: "Delete your own message",
  ACTION_NOTHING: "Nothing",
  COPIED: "Copied the message text.",
  DELETE_TITLE: "Delete message",
  DELETE_BODY: "Delete this message? This cannot be undone.",
  DELETE: "Delete",
  PLUGIN: "Chat Gestures",
  OPEN_KEYBOARD: "Open keyboard after reply or edit",
  OPEN_KEYBOARD_SUBTITLE: "Puts the cursor in the message box when a gesture starts a reply or an edit."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.chat-gestures");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/chat-gestures/src/lib/gestures.ts
var TRIPLE_TAP_WINDOW_MS = 500;
function createTapCounter(schedule = setTimeout, cancel = clearTimeout) {
  let pending;
  return {
    doubleTap(messageId, waitForTriple, run) {
      if (pending) cancel(pending.timer);
      if (!waitForTriple) {
        pending = void 0;
        run();
        return;
      }
      pending = {
        messageId,
        timer: schedule(() => {
          pending = void 0;
          run();
        }, TRIPLE_TAP_WINDOW_MS)
      };
    },
    tap(messageId) {
      if ((pending == null ? void 0 : pending.messageId) !== messageId) return false;
      cancel(pending.timer);
      pending = void 0;
      return true;
    }
  };
}
function reactionEmoji(emoji) {
  const trimmed = emoji.trim();
  if (!trimmed) return;
  const custom = /^<?a?:?([\w~]+):(\d{17,20})>?$/.exec(trimmed);
  return custom ? `${custom[1]}:${custom[2]}` : trimmed;
}

// unbound:packages/plugins/chat-gestures/src/lib/actions.ts
function openKeyboard(channelId) {
  if (!settings.openKeyboard) return;
  const inputs = import_api.metro.findByProps("getBestActiveInputForChannelId");
  setTimeout(() => {
    var _a, _b;
    const input = (_a = inputs == null ? void 0 : inputs.getBestActiveInputForChannelId) == null ? void 0 : _a.call(inputs, channelId);
    if (input == null ? void 0 : input.openSystemKeyboard) input.openSystemKeyboard();
    else (_b = input == null ? void 0 : input.focus) == null ? void 0 : _b.call(input);
  }, 0);
}
function isOwn(message) {
  var _a;
  return message.author.id === ((_a = import_api.flux.getStore("User").getCurrentUser()) == null ? void 0 : _a.id);
}
function reply(message, channel) {
  var _a;
  (_a = import_api.metro.findByProps("createPendingReply")) == null ? void 0 : _a.createPendingReply({
    channel,
    message,
    shouldMention: true,
    showMentionToggle: Boolean(channel.guild_id)
  });
}
function edit(message) {
  import_api.metro.api.Messages.startEditMessage(message.channel_id, message.id, message.content);
}
async function react(message) {
  const emoji = reactionEmoji(settings.reactEmoji);
  if (!emoji) return;
  await import_api.metro.common.REST.put({
    url: `/channels/${message.channel_id}/messages/${message.id}/reactions/${encodeURIComponent(emoji)}/@me`
  });
}
function save(message) {
  var _a;
  const helpers = import_api.metro.findByFilePath("modules/saved_messages/SavedMessageHelpers.native.tsx");
  const sources = (_a = import_api.metro.findByProps("SavedMessageSources")) == null ? void 0 : _a.SavedMessageSources;
  helpers == null ? void 0 : helpers.addOrUpdateSavedMessage({
    channelId: message.channel_id,
    messageId: message.id,
    dueAt: void 0,
    displayToast: true,
    source: sources == null ? void 0 : sources.LONG_PRESS_ACTION_SHEET
  });
}
function copy(message) {
  import_api.metro.common.Clipboard.setString(message.content);
  import_api.toasts.show({ title: messages.PLUGIN, content: messages.COPIED });
}
async function remove(message) {
  const confirmed = await import_api.dialogs.confirm("DELETE_TITLE", {
    body: "DELETE_BODY",
    confirm: "DELETE",
    destructive: true
  });
  if (confirmed) import_api.metro.api.Messages.deleteMessage(message.channel_id, message.id);
}
async function runAction(action, channelId, messageId) {
  var _a;
  const message = import_api.flux.getStore("Message").getMessage(channelId, messageId);
  const channel = import_api.flux.getStore("Channel").getChannel(channelId);
  if (!message || !channel) return;
  try {
    switch (action) {
      case "replyOrEdit":
        if (isOwn(message)) edit(message);
        else reply(message, channel);
        return openKeyboard(channelId);
      case "reply":
        reply(message, channel);
        return openKeyboard(channelId);
      case "react":
        return await react(message);
      case "forward":
        return (_a = import_api.metro.findByProps("openForwardModal")) == null ? void 0 : _a.openForwardModal({ message, source: "message_gesture" });
      case "save":
        return save(message);
      case "copy":
        return copy(message);
      case "delete":
        return isOwn(message) ? await remove(message) : void 0;
      default:
        return;
    }
  } catch (error) {
    logger.error(`Failed to ${action} message ${messageId}:`, error);
  }
}

// unbound:packages/plugins/chat-gestures/src/patches.ts
var taps = createTapCounter();
function readTarget(chat, event) {
  var _a;
  const messageId = (_a = event == null ? void 0 : event.nativeEvent) == null ? void 0 : _a.messageId;
  const { channelId } = chat;
  return typeof messageId === "string" && channelId ? { messageId, channelId } : void 0;
}
function perform(action, message, discordDefault) {
  if (action === "discord" || !message) return discordDefault();
  if (action !== "nothing") void runAction(action, message.channelId, message.messageId);
}
function wrap(props) {
  const { onDoubleTapMessage, onTapMessage, onInitiateReply, onInitiateEdit } = props;
  const target = (event) => readTarget(props, event);
  props.onDoubleTapMessage = (event) => {
    var _a;
    const message = target(event);
    const kept = { ...event, nativeEvent: { ...event == null ? void 0 : event.nativeEvent } };
    const waitForTriple = settings.tripleTap !== "nothing";
    taps.doubleTap(
      (_a = message == null ? void 0 : message.messageId) != null ? _a : "",
      waitForTriple,
      () => perform(settings.doubleTap, message, () => onDoubleTapMessage == null ? void 0 : onDoubleTapMessage(kept))
    );
  };
  props.onTapMessage = (event) => {
    const message = target(event);
    if (message && taps.tap(message.messageId)) {
      perform(settings.tripleTap, message, () => void 0);
      return;
    }
    onTapMessage == null ? void 0 : onTapMessage(event);
  };
  props.onInitiateReply = (event) => perform(settings.swipe, target(event), () => {
    onInitiateReply == null ? void 0 : onInitiateReply(event);
    if (props.channelId) openKeyboard(props.channelId);
  });
  props.onInitiateEdit = (event) => perform(settings.swipe, target(event), () => {
    onInitiateEdit == null ? void 0 : onInitiateEdit(event);
    if (props.channelId) openKeyboard(props.channelId);
  });
}
function patchChatGestures() {
  const MessagesRenderer = import_api2.metro.findByFilePath("modules/messages/native/MessagesRenderer.tsx");
  if (!(MessagesRenderer == null ? void 0 : MessagesRenderer.default)) {
    logger.warn("Chat gestures skipped: Discord moved MessagesRenderer.");
    return;
  }
  import_api2.patcher.react.after(MessagesRenderer, "default", ({ result }) => {
    const chat = import_api2.utils.react.findInTree(
      result,
      (node) => typeof (node == null ? void 0 : node.onDoubleTapMessage) === "function"
    );
    if (chat) wrap(chat);
  });
}

// unbound:packages/plugins/chat-gestures/src/index.tsx
function start() {
  patchChatGestures();
}
function stop() {
  import_api3.patcher.unpatchAll();
}

// zc-virtual:zc-entry:chat-gestures
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
