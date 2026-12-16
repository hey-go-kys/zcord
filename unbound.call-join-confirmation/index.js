/* ZCord build of the Unbound plugin "Call Join Confirmation" (call-join-confirmation) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/call-join-confirmation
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

// zc-virtual:zc-entry:call-join-confirmation
var zc_entry_call_join_confirmation_exports = {};
__export(zc_entry_call_join_confirmation_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_call_join_confirmation_exports);

// unbound:packages/plugins/call-join-confirmation/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/voice/intended-join.ts
var INTENDED_KEY = "__unboundIntendedVoiceJoin";
function isJoiningOnPurpose() {
  var _a;
  return ((_a = globalThis[INTENDED_KEY]) != null ? _a : 0) > 0;
}

// unbound:packages/plugins/call-join-confirmation/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/call-join-confirmation/i18n/en-US.json
var en_US_default = {
  VOICE_CHANNELS: "Voice channels",
  VOICE_CHANNELS_SUBTITLE: "Ask before joining a voice or stage channel.",
  CALLS: "Calls",
  CALLS_SUBTITLE: "Ask before starting a call in a DM or group.",
  JOIN_TITLE: "Join {name}?",
  JOIN: "Join",
  CALL_TITLE: "Call {name}?",
  CALL_VIDEO_TITLE: "Video call {name}?",
  CALL: "Call"
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.call-join-confirmation");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/call-join-confirmation/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  voiceChannels: import_schema.setting.boolean({
    default: true,
    title: "VOICE_CHANNELS",
    subtitle: "VOICE_CHANNELS_SUBTITLE"
  }),
  calls: import_schema.setting.boolean({ default: true, title: "CALLS", subtitle: "CALLS_SUBTITLE" })
});

// zc-virtual:@unbound-app/settings
var import_runtime2 = require("@unbound-app/runtime");
var settings = (0, import_runtime2.makeSettings)("unbound.call-join-confirmation", settings_default);
var useSetting = (0, import_runtime2.makeUseSetting)(settings);
var resetSettings = (0, import_runtime2.makeResetSettings)(settings);

// unbound:packages/plugins/call-join-confirmation/src/patches.ts
function channelName(channelId) {
  var _a;
  const channel = import_api.flux.getStore("Channel").getChannel(channelId);
  if (channel == null ? void 0 : channel.name) return channel.name;
  const users = import_api.flux.getStore("User");
  const names = ((_a = channel == null ? void 0 : channel.recipients) != null ? _a : []).map((id) => users.getUser(id)).map((user) => (user == null ? void 0 : user.globalName) || (user == null ? void 0 : user.username)).filter(Boolean);
  return names.join(", ") || channelId;
}
function confirmThen(title, action, proceed) {
  return new Promise((resolve) => {
    import_api.dialogs.showDialog({
      title,
      buttons: [{ label: action, onPress: () => resolve(proceed()) }],
      cancel: true,
      onCancel: () => resolve(void 0),
      onDismiss: () => resolve(void 0)
    });
  });
}
function patchVoiceJoins() {
  const Voice = import_api.metro.findByProps("selectVoiceChannel", "selectChannel");
  const Selected = import_api.flux.getStore("SelectedChannel");
  if (!(Voice == null ? void 0 : Voice.selectVoiceChannel)) {
    logger.warn("Voice join confirmation skipped: Discord moved selectVoiceChannel.");
    return;
  }
  import_api.patcher.instead(Voice, "selectVoiceChannel", ({ args, original }) => {
    var _a;
    const [channelId] = args;
    if (!settings.voiceChannels || !channelId || isJoiningOnPurpose() || ((_a = Selected.getVoiceChannelId) == null ? void 0 : _a.call(Selected)) === channelId) {
      return original(...args);
    }
    return confirmThen(
      format("JOIN_TITLE", { name: channelName(channelId) }),
      messages.JOIN,
      () => original(...args)
    );
  });
}
function patchCalls() {
  const Calls = import_api.metro.findByProps("call", "ring", "stopRinging");
  if (!(Calls == null ? void 0 : Calls.call)) {
    logger.warn("Call confirmation skipped: Discord moved its call actions.");
    return;
  }
  import_api.patcher.instead(Calls, "call", ({ args, original }) => {
    const [channelId, video] = args;
    if (!settings.calls || !channelId || isJoiningOnPurpose()) return original(...args);
    const title = format(video ? "CALL_VIDEO_TITLE" : "CALL_TITLE", {
      name: channelName(channelId)
    });
    return confirmThen(title, messages.CALL, () => original(...args));
  });
}

// unbound:packages/plugins/call-join-confirmation/src/index.tsx
function start() {
  patchVoiceJoins();
  patchCalls();
}
function stop() {
  import_api2.patcher.unpatchAll();
}

// zc-virtual:zc-entry:call-join-confirmation
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
