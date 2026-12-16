/* ZCord build of the Unbound plugin "Undo Send" (undo-send) v1.0.3.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/undo-send
 * Copyright the plugin's authors (adrian).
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

// zc-virtual:zc-entry:undo-send
var zc_entry_undo_send_exports = {};
__export(zc_entry_undo_send_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start
});
module.exports = __toCommonJS(zc_entry_undo_send_exports);

// unbound:packages/plugins-shared/src/composer/held-send.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/composer/send-decision.ts
async function decideSend(feature, guard, args) {
  try {
    return await guard(args) ? "send" : "restore";
  } catch (error) {
    logger.error(`Failed to check a message for ${feature} in channel ${args[0]}:`, error);
    return "send";
  }
}

// unbound:packages/plugins-shared/src/composer/held-send.ts
var GIF_PASTE = "unbound.gif-paste";
function isPastedGif(args) {
  const metadata = args[3];
  return (metadata == null ? void 0 : metadata.location) === "gif_reply" && import_api.plugins.isEnabled(GIF_PASTE);
}
function isSendArgs(args) {
  var _a;
  return typeof args[0] === "string" && typeof ((_a = args[1]) == null ? void 0 : _a.content) === "string";
}
function restoreReply(channelId, options) {
  var _a, _b, _c;
  const reference = options == null ? void 0 : options.messageReference;
  if (!(reference == null ? void 0 : reference.message_id)) return;
  const Messages = import_api.flux.getStore("Message");
  const Channels = import_api.flux.getStore("Channel");
  const Replies = import_api.metro.findByProps("createPendingReply");
  const message = Messages.getMessage((_a = reference.channel_id) != null ? _a : channelId, reference.message_id);
  const channel = Channels.getChannel(channelId);
  if (!message || !channel) return;
  (_c = Replies == null ? void 0 : Replies.createPendingReply) == null ? void 0 : _c.call(Replies, {
    channel,
    message,
    shouldMention: ((_b = options == null ? void 0 : options.allowedMentions) == null ? void 0 : _b.replied_user) !== false,
    showMentionToggle: true
  });
}
function restoreSend([channelId, message, , options]) {
  var _a, _b, _c;
  const registry = import_api.metro.findByProps("getBestActiveInputForChannelId");
  restoreReply(channelId, options);
  if (message.content)
    (_c = (_b = (_a = registry == null ? void 0 : registry.getBestActiveInputForChannelId) == null ? void 0 : _a.call(registry, channelId)) == null ? void 0 : _b.insertText) == null ? void 0 : _c.call(_b, message.content);
}
function guardSends(feature, guard) {
  const MessageActions = import_api.metro.api.Messages;
  if (!MessageActions) {
    logger.warn(`${feature} skipped: Discord moved MessageActions.`);
    return;
  }
  import_api.patcher.instead(MessageActions, "sendMessage", async ({ args, original, this: self }) => {
    if (!isSendArgs(args) || isPastedGif(args)) return original.apply(self, args);
    if (await decideSend(feature, guard, args) === "send") return original.apply(self, args);
    restoreSend(args);
  });
}

// unbound:packages/plugins/undo-send/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  seconds: import_schema.setting.integer({
    default: 5,
    min: 2,
    max: 30,
    title: "SECONDS",
    subtitle: "SECONDS_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.undo-send", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/undo-send/i18n/en-US.json
var en_US_default = {
  SECONDS: "Seconds to wait",
  SECONDS_SUBTITLE: "How long each message waits before it is sent. Undo works until then.",
  SENDING: "Sending in {seconds} s",
  UNDO: "Undo"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.undo-send");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/undo-send/src/patches.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/undo-send/src/lib/countdown.ts
function startCountdown({ seconds, onTick, onDone }) {
  let left = seconds;
  let timer;
  function tick() {
    if (!(left > 0)) {
      timer = void 0;
      onDone();
      return;
    }
    onTick(left);
    left--;
    timer = setTimeout(tick, 1e3);
  }
  tick();
  return {
    cancel() {
      if (timer !== void 0) clearTimeout(timer);
      timer = void 0;
    }
  };
}

// unbound:packages/plugins/undo-send/src/patches.ts
var nextHold = 0;
function sendingText(seconds) {
  return messages.SENDING.replace("{seconds}", String(seconds));
}
function holdSend() {
  return new Promise((resolve) => {
    const id = `undo-send-${nextHold++}`;
    const toast = import_api2.toasts.show({
      id,
      content: sendingText(settings.seconds),
      duration: 0,
      icon: "TimerIcon",
      buttons: [
        {
          content: messages.UNDO,
          onPress: () => {
            countdown.cancel();
            toast.close();
            resolve(false);
          }
        }
      ]
    });
    const countdown = startCountdown({
      seconds: settings.seconds,
      onTick: (left) => toast.update({ content: sendingText(left) }),
      onDone: () => {
        toast.close();
        resolve(true);
      }
    });
  });
}
function patchSends() {
  guardSends("Undo Send", holdSend);
}

// unbound:packages/plugins/undo-send/src/index.tsx
function start() {
  patchSends();
}

// zc-virtual:zc-entry:undo-send
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
