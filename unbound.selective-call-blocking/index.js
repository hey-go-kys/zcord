/* ZCord build of the Unbound plugin "Selective Call Blocking" (selective-call-blocking) v1.0.3.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/selective-call-blocking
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

// zc-virtual:zc-entry:selective-call-blocking
var zc_entry_selective_call_blocking_exports = {};
__export(zc_entry_selective_call_blocking_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_selective_call_blocking_exports);

// unbound:packages/plugins-shared/src/entities/id-list.ts
function parseIdList(value) {
  if (typeof value !== "string") {
    return [];
  }
  return [...new Set(value.split(/[\s,]+/).filter(Boolean))];
}

// unbound:packages/plugins/selective-call-blocking/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  users: import_schema.setting.string({ default: "", hidden: true }),
  groups: import_schema.setting.string({ default: "", hidden: true })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.selective-call-blocking", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/selective-call-blocking/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/selective-call-blocking/src/lib/silence.ts
var DM = 1;
var GROUP_DM = 3;
function isSilenced(channel, rules) {
  var _a;
  if ((channel == null ? void 0 : channel.type) === GROUP_DM) return rules.groups.has(channel.id);
  if ((channel == null ? void 0 : channel.type) !== DM) return false;
  return ((_a = channel.recipients) != null ? _a : []).some((id) => rules.users.has(id));
}
function ringsSelf(action, selfId) {
  var _a, _b;
  return Boolean(((_a = action.ongoingRings) == null ? void 0 : _a[selfId]) !== void 0 || ((_b = action.ringing) == null ? void 0 : _b.includes(selfId)));
}
function stopRingingSelf(action, selfId) {
  if (action.ongoingRings) {
    const { [selfId]: _self, ...others } = action.ongoingRings;
    action.ongoingRings = others;
  }
  if (action.ringing) action.ringing = action.ringing.filter((id) => id !== selfId);
}

// unbound:packages/plugins/selective-call-blocking/src/patches.ts
var CALL_ACTIONS = ["CALL_CREATE", "CALL_UPDATE"];
function currentRules() {
  return {
    users: new Set(parseIdList(settings.users)),
    groups: new Set(parseIdList(settings.groups))
  };
}
function silenceCalls() {
  const Users2 = import_api.flux.getStore("User");
  const Channels2 = import_api.flux.getStore("Channel");
  const stops = CALL_ACTIONS.map(
    (type) => import_api.flux.interceptAction(type, (raw) => {
      var _a, _b;
      const action = raw;
      const selfId = (_b = (_a = Users2.getCurrentUser) == null ? void 0 : _a.call(Users2)) == null ? void 0 : _b.id;
      if (!selfId || !action.channelId || !ringsSelf(action, selfId)) return;
      const channel = Channels2.getChannel(action.channelId);
      if (isSilenced(channel, currentRules())) stopRingingSelf(action, selfId);
    })
  );
  return () => {
    for (const stop2 of stops) stop2();
  };
}

// unbound:packages/plugins-shared/src/action-sheets/open-sheet.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/entities/entity-list.tsx
var import_components5 = require("@unbound-app/api/metro/components");
var import_api6 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/entities/entity-picker-sheet.tsx
var import_components4 = require("@unbound-app/api/metro/components");
var import_react2 = require("react");

// unbound:packages/plugins-shared/src/entities/entity-picker-sheet.style.ts
var import_components = require("@unbound-app/api/metro/components");
var entity_picker_sheet_style_default = import_components.Discord.createStyles({
  body: {
    gap: 16,
    paddingTop: 8,
    paddingBottom: 16
  },
  none: {
    textAlign: "center",
    paddingVertical: 24
  }
});

// unbound:packages/plugins-shared/src/entities/describe.ts
var import_api3 = require("@unbound-app/api");
var Users = import_api3.flux.getStore("User");
var Guilds = import_api3.flux.getStore("Guild");
var Channels = import_api3.flux.getStore("Channel");
var SortedGuilds = import_api3.flux.getStore("SortedGuild");
var Relationships = import_api3.flux.getStore("Relationship");
var GuildChannels = import_api3.metro.findByProps("getMutableGuildChannelsForGuild");
var Icons = import_api3.metro.findByProps("getUserAvatarURL", "getGuildIconURL");

// unbound:packages/plugins-shared/src/entities/entity-row.tsx
var import_components3 = require("@unbound-app/api/metro/components");
var import_api4 = require("@unbound-app/api");
var import_react_native = require("react-native");

// unbound:packages/plugins-shared/src/entities/entity-row.style.ts
var import_components2 = require("@unbound-app/api/metro/components");
var entity_row_style_default = import_components2.Discord.createStyles({
  // A server icon is a rounded square in Discord's lists, at the small avatar's size.
  guildIcon: {
    width: 24,
    height: 24,
    borderRadius: 8
  }
});

// unbound:packages/plugins-shared/src/entities/use-entity.ts
var import_react = require("react");
var import_api5 = require("@unbound-app/api");
var Actions = import_api5.metro.findByProps("fetchProfile", "getUser");

// unbound:packages/plugins-shared/src/entities/entity-list.tsx
var ProfileSheet = import_api6.metro.findByFilePath(
  "modules/user_profile/native/showUserProfileActionSheet.tsx"
);

// unbound:packages/plugins/selective-call-blocking/i18n/en-US.json
var en_US_default = {
  SILENCED_USERS: "Silenced users",
  SILENCED_USERS_SUBTITLE: "Their DM calls don't ring. Their messages still arrive.",
  SILENCED_GROUPS: "Silenced group DMs",
  SILENCED_GROUPS_SUBTITLE: "Calls in these groups don't ring. Messages still arrive.",
  ADD_USER: "Add user",
  SEARCH_USERS: "Search or paste a user ID",
  NO_USERS_FOUND: "No users found",
  UNKNOWN_USER: "Unknown user",
  REMOVE_USER: "Remove user",
  ADD_GROUP: "Add group DM",
  SEARCH_GROUPS: "Search group DMs",
  NO_GROUPS_FOUND: "No group DMs found",
  UNKNOWN_GROUP: "Unknown group DM",
  REMOVE_GROUP: "Remove group DM"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.selective-call-blocking");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/selective-call-blocking/src/settings.tsx
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins/selective-call-blocking/src/index.tsx
var letCallsRing;
function start() {
  letCallsRing = silenceCalls();
}
function stop() {
  letCallsRing == null ? void 0 : letCallsRing();
  letCallsRing = void 0;
}

// zc-virtual:zc-entry:selective-call-blocking
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
