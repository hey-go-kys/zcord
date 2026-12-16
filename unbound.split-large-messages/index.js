/* ZCord build of the Unbound plugin "Split Large Messages" (split-large-messages) v1.0.4.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/split-large-messages
 * Copyright the plugin's authors (Reycko, justjxke, adrian).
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

// zc-virtual:zc-entry:split-large-messages
var zc_entry_split_large_messages_exports = {};
__export(zc_entry_split_large_messages_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start
});
module.exports = __toCommonJS(zc_entry_split_large_messages_exports);

// unbound:packages/plugins/split-large-messages/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  maxParts: import_schema.setting.integer({
    default: 5,
    min: 2,
    max: 20,
    title: "MAX_PARTS",
    subtitle: "MAX_PARTS_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.split-large-messages", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/split-large-messages/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/split-large-messages/src/lib/split.ts
var FENCE = /```(\S*)/g;
function cutAt(text, limit) {
  const window = text.slice(0, limit);
  for (const separator of ["\n\n", "\n", ". ", " "]) {
    const at = window.lastIndexOf(separator);
    if (at > limit / 2) return at + separator.length;
  }
  return limit;
}
function openFence(text) {
  var _a;
  let language;
  for (const match of text.matchAll(FENCE)) {
    language = language === void 0 ? (_a = match[1]) != null ? _a : "" : void 0;
  }
  return language;
}
function splitMessage(text, limit) {
  const parts = [];
  let rest = text;
  let reopen = "";
  while (rest.length > 0) {
    const room = limit - reopen.length - 4;
    if (reopen.length + rest.length <= limit) {
      parts.push(reopen + rest);
      break;
    }
    const cut = cutAt(rest, room);
    let part = reopen + rest.slice(0, cut).trimEnd();
    const language = openFence(part);
    if (language !== void 0) part += "\n```";
    parts.push(part);
    rest = rest.slice(cut).replace(/^\s*\n/, "");
    reopen = language !== void 0 ? `\`\`\`${language}
` : "";
  }
  return parts;
}

// unbound:packages/plugins/split-large-messages/src/patches.ts
var validating = false;
function patchLengthCheck() {
  const Length = import_api.metro.findByProps("getMaxMessageLength");
  const SendUtils = import_api.metro.findByFilePath(
    "modules/chat_input/native/accessories/ChatInputSendUtils.tsx"
  );
  if (!Length || !(SendUtils == null ? void 0 : SendUtils.chatInputHandleSendText)) {
    logger.warn(
      "Split large messages skipped: Discord moved getMaxMessageLength or the send checks."
    );
    return;
  }
  import_api.patcher.instead(SendUtils, "chatInputHandleSendText", ({ args, original }) => {
    validating = true;
    try {
      return original(...args);
    } finally {
      validating = false;
    }
  });
  import_api.patcher.instead(
    Length,
    "getMaxMessageLength",
    ({ args, original }) => validating ? Number.MAX_SAFE_INTEGER : original(...args)
  );
}
function patchSendMessage() {
  const Length = import_api.metro.findByProps("getMaxMessageLength");
  const Messages = import_api.metro.api.Messages;
  if (!Length || !(Messages == null ? void 0 : Messages.sendMessage)) {
    logger.warn("Split large messages skipped: Discord moved sendMessage.");
    return;
  }
  import_api.patcher.instead(Messages, "sendMessage", async ({ args, original }) => {
    var _a;
    const [channelId, message, ...rest] = args;
    const content = (_a = message == null ? void 0 : message.content) != null ? _a : "";
    const lifted = validating;
    validating = false;
    const limit = Length.getMaxMessageLength();
    validating = lifted;
    const parts = splitMessage(content, limit);
    if (parts.length < 2 || parts.length > settings.maxParts) return original(...args);
    let result;
    for (const part of parts) {
      result = await original(channelId, { ...message, content: part }, ...rest);
    }
    return result;
  });
}

// unbound:packages/plugins/split-large-messages/src/index.tsx
function start() {
  patchLengthCheck();
  patchSendMessage();
}

// unbound:packages/plugins/split-large-messages/i18n/en-US.json
var en_US_default = {
  MAX_PARTS: "Most parts",
  MAX_PARTS_SUBTITLE: "Longer messages are refused, as without the plugin."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.split-large-messages");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:split-large-messages
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
