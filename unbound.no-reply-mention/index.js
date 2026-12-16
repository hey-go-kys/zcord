/* ZCord build of the Unbound plugin "No Reply Mention" (no-reply-mention) v1.1.3.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/no-reply-mention
 * Copyright the plugin's authors (DustyAngel47, rae, pylix, outfoxxed, adrian).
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

// zc-virtual:zc-entry:no-reply-mention
var zc_entry_no_reply_mention_exports = {};
__export(zc_entry_no_reply_mention_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_no_reply_mention_exports);

// unbound:packages/plugins/no-reply-mention/src/index.tsx
var import_api8 = require("@unbound-app/api");

// unbound:packages/plugins/no-reply-mention/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  userList: import_schema.setting.string({ default: "", hidden: true }),
  shouldPingListed: import_schema.setting.boolean({ default: false, title: "ONLY_PING_LISTED" })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.no-reply-mention", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/no-reply-mention/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/entities/id-list.ts
function parseIdList(value) {
  if (typeof value !== "string") {
    return [];
  }
  return [...new Set(value.split(/[\s,]+/).filter(Boolean))];
}

// unbound:packages/plugins/no-reply-mention/src/lib/user-list.ts
function shouldMention(authorId, userList, pingListed) {
  return pingListed && authorId !== void 0 && parseIdList(userList).includes(authorId);
}

// unbound:packages/plugins/no-reply-mention/src/patches.ts
function patchPendingReplyActions() {
  const PendingReplyActions = import_api.metro.findByProps("createPendingReply");
  if (!PendingReplyActions) {
    logger.warn("Reply mention skipped: Discord moved PendingReplyActions.");
    return;
  }
  import_api.patcher.before(PendingReplyActions, "createPendingReply", ({ args: [reply] }) => {
    var _a, _b;
    if (!reply) return;
    reply.shouldMention = shouldMention(
      (_b = (_a = reply.message) == null ? void 0 : _a.author) == null ? void 0 : _b.id,
      settings.userList,
      settings.shouldPingListed
    );
  });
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

// unbound:packages/plugins/no-reply-mention/i18n/en-US.json
var en_US_default = {
  ADD_USER: "Add user",
  ADD_USER_ID_SUBTITLE: "Replies can mention these users when the exception is enabled",
  EXCEPTIONS: "Exceptions",
  NO_USERS_FOUND: "No users found",
  ONLY_PING_LISTED: "Only Ping Listed Users",
  ONLY_PING_LISTED_OFF: "Replies do not mention anyone by default",
  ONLY_PING_LISTED_ON: "Replies mention only the users listed above",
  REMOVE_USER: "Remove user",
  SEARCH_USERS: "Search or paste a user ID",
  UNKNOWN_USER: "Unknown user"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.no-reply-mention");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/no-reply-mention/src/settings.tsx
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins/no-reply-mention/src/index.tsx
function start() {
  patchPendingReplyActions();
}
function stop() {
  import_api8.patcher.unpatchAll();
}

// zc-virtual:zc-entry:no-reply-mention
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
