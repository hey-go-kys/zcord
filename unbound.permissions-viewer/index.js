/* ZCord build of the Unbound plugin "Permissions Viewer" (permissions-viewer) v1.0.10.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/permissions-viewer
 * Copyright the plugin's authors (Nuckyz, V, adrian).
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

// zc-virtual:zc-entry:permissions-viewer
var zc_entry_permissions_viewer_exports = {};
__export(zc_entry_permissions_viewer_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_permissions_viewer_exports);

// unbound:packages/plugins/permissions-viewer/src/index.tsx
var import_api19 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/values/as-id.ts
function asId(value) {
  return typeof value === "string" && value ? value : void 0;
}

// unbound:packages/plugins/permissions-viewer/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  sortOrder: import_schema.setting.choice({
    default: "highest",
    title: "SORT_ORDER",
    options: {
      highest: { title: "SORT_HIGHEST", subtitle: "SORT_HIGHEST_SUBTITLE" },
      lowest: { title: "SORT_LOWEST", subtitle: "SORT_LOWEST_SUBTITLE" }
    }
  }),
  rolesCardButton: import_schema.setting.boolean({
    default: true,
    title: "ROLES_CARD_BUTTON",
    subtitle: "ROLES_CARD_BUTTON_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.permissions-viewer", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/permissions-viewer/src/patches/roles-card.tsx
var import_api13 = require("@unbound-app/api");

// unbound:packages/plugins/permissions-viewer/src/components/roles-card-button.tsx
var import_components9 = require("@unbound-app/api/metro/components");

// unbound:packages/plugins/permissions-viewer/i18n/en-US.json
var en_US_default = {
  OWNER_LABEL: "@owner",
  GRANTED_BY_OWNER: "Owner",
  NO_ROLES_GRANT: "No roles grant this member any permissions.",
  OWNER_TITLE: "Server Owner",
  PERMISSION_ADD_REACTIONS: "Add Reactions",
  PERMISSION_ADMINISTRATOR: "Administrator",
  PERMISSION_ATTACH_FILES: "Attach Files",
  PERMISSION_BAN_MEMBERS: "Ban Members",
  PERMISSION_BYPASS_SLOWMODE: "Bypass Slowmode",
  PERMISSION_CHANGE_NICKNAME: "Change Nickname",
  PERMISSION_CONNECT: "Connect",
  PERMISSION_CREATE_EVENTS: "Create Events",
  PERMISSION_CREATE_GUILD_EXPRESSIONS: "Create Expressions",
  PERMISSION_CREATE_INSTANT_INVITE: "Create Invite",
  PERMISSION_CREATE_PRIVATE_THREADS: "Create Private Threads",
  PERMISSION_CREATE_PUBLIC_THREADS: "Create Public Threads",
  PERMISSION_DEAFEN_MEMBERS: "Deafen Members",
  PERMISSION_EMBED_LINKS: "Embed Links",
  PERMISSION_KICK_MEMBERS: "Kick, Approve, and Reject Members",
  PERMISSION_MANAGE_CHANNELS: "Manage Channels",
  PERMISSION_MANAGE_EVENTS: "Manage Events",
  PERMISSION_MANAGE_GUILD: "Manage Server",
  PERMISSION_MANAGE_GUILD_EXPRESSIONS: "Manage Expressions",
  PERMISSION_MANAGE_MESSAGES: "Manage Messages",
  PERMISSION_MANAGE_NICKNAMES: "Manage Nicknames",
  PERMISSION_MANAGE_ROLES: "Manage Roles",
  PERMISSION_MANAGE_THREADS: "Manage Threads and Posts",
  PERMISSION_MANAGE_WEBHOOKS: "Manage Webhooks",
  PERMISSION_MENTION_EVERYONE: "Mention @everyone, @here, and All Roles",
  PERMISSION_MODERATE_MEMBERS: "Timeout Members",
  PERMISSION_MOVE_MEMBERS: "Move Members",
  PERMISSION_MUTE_MEMBERS: "Mute Members",
  PERMISSION_PIN_MESSAGES: "Pin Messages",
  PERMISSION_PRIORITY_SPEAKER: "Priority Speaker",
  PERMISSION_READ_MESSAGE_HISTORY: "Read Message History",
  PERMISSION_REQUEST_TO_SPEAK: "Request to Speak",
  PERMISSION_SEND_MESSAGES: "Send Messages and Create Posts",
  PERMISSION_SEND_MESSAGES_IN_THREADS: "Send Messages in Threads and Posts",
  PERMISSION_SEND_POLLS: "Create Polls",
  PERMISSION_SEND_TTS_MESSAGES: "Send Text-to-Speech Messages",
  PERMISSION_SEND_VOICE_MESSAGES: "Send Voice Messages",
  PERMISSION_SPEAK: "Speak",
  PERMISSION_STREAM: "Video",
  PERMISSION_USE_APPLICATION_COMMANDS: "Use Application Commands",
  PERMISSION_USE_EMBEDDED_ACTIVITIES: "Use Activities",
  PERMISSION_USE_EXTERNAL_APPS: "Use External Apps",
  PERMISSION_USE_EXTERNAL_EMOJIS: "Use External Emoji",
  PERMISSION_USE_EXTERNAL_SOUNDS: "Use External Sounds",
  PERMISSION_USE_EXTERNAL_STICKERS: "Use External Stickers",
  PERMISSION_USE_SOUNDBOARD: "Use Soundboard",
  PERMISSION_USE_VAD: "Use Voice Activity",
  PERMISSION_VIEW_AUDIT_LOG: "View Audit Log",
  PERMISSION_VIEW_CHANNEL: "View Channels",
  PERMISSION_VIEW_CREATOR_MONETIZATION_ANALYTICS: "View Server Subscription Insights",
  PERMISSION_VIEW_GUILD_ANALYTICS: "View Server Insights",
  PERMISSIONS: "Permissions",
  PERMISSIONS_HEADER: "{name} Permissions",
  PERMISSIONS_VIEWER: "Permissions Viewer",
  ROLE_DETAILS: "Role Details",
  ROLE_ID_COPIED: "Role ID copied to clipboard.",
  ROLES_CARD_BUTTON: "Roles Card Button",
  ROLES_CARD_BUTTON_SUBTITLE: "A View Permissions button under the roles on server profiles",
  SORT_HIGHEST: "Highest Role",
  SORT_HIGHEST_SUBTITLE: "The highest role that has a permission is shown as granting it",
  SORT_LOWEST: "Lowest Role",
  SORT_LOWEST_SUBTITLE: "The lowest role that has a permission is shown as granting it",
  SORT_ORDER: "Permissions Sort Order",
  SORTING_BY_HIGHEST: "Sorting by Highest Role",
  SORTING_BY_LOWEST: "Sorting by Lowest Role",
  UNKNOWN_ROLE: "Unknown Role",
  UNKNOWN_USER: "Unknown User",
  USER_ID_COPIED: "User ID copied to clipboard.",
  VIEW_PERMISSIONS: "View Permissions"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.permissions-viewer");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/permissions-viewer/src/components/roles-card-button.tsx
var import_api12 = require("@unbound-app/api");
var import_react_native9 = require("react-native");

// unbound:packages/plugins-shared/src/action-sheets/open-sheet.ts
var import_api = require("@unbound-app/api");
function openSheet(key, Sheet, props) {
  const { ActionSheets } = import_api.metro.api;
  ActionSheets.openLazy(Promise.resolve({ default: Sheet }), key, {
    ...props,
    onClose: () => ActionSheets.hideActionSheet(key)
  });
}

// unbound:packages/plugins-shared/src/action-sheets/action-sheet-row.ts
var import_components = require("@unbound-app/api/metro/components");
function getActionSheetRow() {
  return import_components.BottomSheets.ActionSheetRow;
}

// unbound:packages/plugins/permissions-viewer/src/components/member-permissions-sheet.tsx
var import_components4 = require("@unbound-app/api/metro/components");
var import_react2 = require("react");
var import_react_native3 = require("react-native");

// unbound:packages/plugins/permissions-viewer/src/lib/constants.ts
var EntryType = {
  Role: 0,
  Member: 1,
  Owner: 2
};
var ROW_KEY = "unbound-permissions-viewer";
var ROW_ICON = "ShieldUserIcon";
var ROLES_CARD_PATH = "modules/user_profile/native/UserProfileRolesCard.tsx";
var FALLBACK_ROLE_COLOR = "#99aab5";

// unbound:packages/plugins/permissions-viewer/src/lib/titles.ts
var PERMISSION_TITLES = {
  CREATE_INSTANT_INVITE: () => messages.PERMISSION_CREATE_INSTANT_INVITE,
  KICK_MEMBERS: () => messages.PERMISSION_KICK_MEMBERS,
  BAN_MEMBERS: () => messages.PERMISSION_BAN_MEMBERS,
  ADMINISTRATOR: () => messages.PERMISSION_ADMINISTRATOR,
  MANAGE_CHANNELS: () => messages.PERMISSION_MANAGE_CHANNELS,
  MANAGE_GUILD: () => messages.PERMISSION_MANAGE_GUILD,
  ADD_REACTIONS: () => messages.PERMISSION_ADD_REACTIONS,
  VIEW_AUDIT_LOG: () => messages.PERMISSION_VIEW_AUDIT_LOG,
  PRIORITY_SPEAKER: () => messages.PERMISSION_PRIORITY_SPEAKER,
  STREAM: () => messages.PERMISSION_STREAM,
  VIEW_CHANNEL: () => messages.PERMISSION_VIEW_CHANNEL,
  SEND_MESSAGES: () => messages.PERMISSION_SEND_MESSAGES,
  SEND_TTS_MESSAGES: () => messages.PERMISSION_SEND_TTS_MESSAGES,
  MANAGE_MESSAGES: () => messages.PERMISSION_MANAGE_MESSAGES,
  EMBED_LINKS: () => messages.PERMISSION_EMBED_LINKS,
  ATTACH_FILES: () => messages.PERMISSION_ATTACH_FILES,
  READ_MESSAGE_HISTORY: () => messages.PERMISSION_READ_MESSAGE_HISTORY,
  MENTION_EVERYONE: () => messages.PERMISSION_MENTION_EVERYONE,
  USE_EXTERNAL_EMOJIS: () => messages.PERMISSION_USE_EXTERNAL_EMOJIS,
  VIEW_GUILD_ANALYTICS: () => messages.PERMISSION_VIEW_GUILD_ANALYTICS,
  CONNECT: () => messages.PERMISSION_CONNECT,
  SPEAK: () => messages.PERMISSION_SPEAK,
  MUTE_MEMBERS: () => messages.PERMISSION_MUTE_MEMBERS,
  DEAFEN_MEMBERS: () => messages.PERMISSION_DEAFEN_MEMBERS,
  MOVE_MEMBERS: () => messages.PERMISSION_MOVE_MEMBERS,
  USE_VAD: () => messages.PERMISSION_USE_VAD,
  CHANGE_NICKNAME: () => messages.PERMISSION_CHANGE_NICKNAME,
  MANAGE_NICKNAMES: () => messages.PERMISSION_MANAGE_NICKNAMES,
  MANAGE_ROLES: () => messages.PERMISSION_MANAGE_ROLES,
  MANAGE_WEBHOOKS: () => messages.PERMISSION_MANAGE_WEBHOOKS,
  MANAGE_GUILD_EXPRESSIONS: () => messages.PERMISSION_MANAGE_GUILD_EXPRESSIONS,
  USE_APPLICATION_COMMANDS: () => messages.PERMISSION_USE_APPLICATION_COMMANDS,
  REQUEST_TO_SPEAK: () => messages.PERMISSION_REQUEST_TO_SPEAK,
  MANAGE_EVENTS: () => messages.PERMISSION_MANAGE_EVENTS,
  MANAGE_THREADS: () => messages.PERMISSION_MANAGE_THREADS,
  CREATE_PUBLIC_THREADS: () => messages.PERMISSION_CREATE_PUBLIC_THREADS,
  CREATE_PRIVATE_THREADS: () => messages.PERMISSION_CREATE_PRIVATE_THREADS,
  USE_EXTERNAL_STICKERS: () => messages.PERMISSION_USE_EXTERNAL_STICKERS,
  SEND_MESSAGES_IN_THREADS: () => messages.PERMISSION_SEND_MESSAGES_IN_THREADS,
  USE_EMBEDDED_ACTIVITIES: () => messages.PERMISSION_USE_EMBEDDED_ACTIVITIES,
  MODERATE_MEMBERS: () => messages.PERMISSION_MODERATE_MEMBERS,
  VIEW_CREATOR_MONETIZATION_ANALYTICS: () => messages.PERMISSION_VIEW_CREATOR_MONETIZATION_ANALYTICS,
  USE_SOUNDBOARD: () => messages.PERMISSION_USE_SOUNDBOARD,
  CREATE_GUILD_EXPRESSIONS: () => messages.PERMISSION_CREATE_GUILD_EXPRESSIONS,
  CREATE_EVENTS: () => messages.PERMISSION_CREATE_EVENTS,
  USE_EXTERNAL_SOUNDS: () => messages.PERMISSION_USE_EXTERNAL_SOUNDS,
  SEND_VOICE_MESSAGES: () => messages.PERMISSION_SEND_VOICE_MESSAGES,
  SEND_POLLS: () => messages.PERMISSION_SEND_POLLS,
  USE_EXTERNAL_APPS: () => messages.PERMISSION_USE_EXTERNAL_APPS,
  PIN_MESSAGES: () => messages.PERMISSION_PIN_MESSAGES,
  BYPASS_SLOWMODE: () => messages.PERMISSION_BYPASS_SLOWMODE
};

// unbound:packages/plugins/permissions-viewer/src/lib/model.ts
function toBits(value) {
  if (typeof value === "bigint") return value;
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) {
    return BigInt(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value)) return BigInt(value);
  return /* @__PURE__ */ BigInt("0");
}
function isSingleBit(bit) {
  return bit > /* @__PURE__ */ BigInt("0") && (bit & bit - /* @__PURE__ */ BigInt("1")) === /* @__PURE__ */ BigInt("0");
}
function listPermissionBits(permissions) {
  const byBit = /* @__PURE__ */ new Map();
  for (const [name, value] of Object.entries(permissions != null ? permissions : {})) {
    const bit = toBits(value);
    if (!isSingleBit(bit)) continue;
    const known = byBit.get(bit);
    if (!known) {
      byBit.set(bit, { name, bit });
    } else if (!(known.name in PERMISSION_TITLES) && name in PERMISSION_TITLES) {
      known.name = name;
    }
  }
  return [...byBit.values()];
}
function allPermissions(bits) {
  return bits.reduce((total, { bit }) => total | bit, /* @__PURE__ */ BigInt("0"));
}
function fallbackTitle(name) {
  var _a, _b;
  const known = (_b = (_a = PERMISSION_TITLES)[name]) == null ? void 0 : _b.call(_a);
  if (known) return known;
  return name.toLowerCase().split("_").filter(Boolean).map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
}
function memberRoles(roles, guildId, member) {
  var _a;
  const owned = new Set((_a = member.roles) != null ? _a : []);
  return roles.filter((role) => role.id === guildId || owned.has(role.id));
}
function sortRoles(roles, order) {
  const direction = order === "lowest" ? 1 : -1;
  return [...roles].sort((a, b) => {
    var _a, _b;
    return direction * (((_a = a.position) != null ? _a : 0) - ((_b = b.position) != null ? _b : 0));
  });
}
function sortByPosition(roles) {
  return sortRoles(roles, "highest");
}
function grantedPermissions(options) {
  var _a, _b;
  const granted = [];
  if (options.isOwner) {
    granted.push({
      permission: options.ownerTitle,
      roleName: messages.GRANTED_BY_OWNER,
      roleColor: FALLBACK_ROLE_COLOR,
      rolePosition: Infinity
    });
  }
  const roles = sortRoles(options.roles, options.order);
  for (const permission of options.bits) {
    const role = roles.find((candidate) => {
      return (toBits(candidate.permissions) & permission.bit) === permission.bit;
    });
    if (!role) continue;
    granted.push({
      permission: options.title(permission),
      roleName: (_a = role.name) != null ? _a : messages.UNKNOWN_ROLE,
      roleColor: role.colorString || FALLBACK_ROLE_COLOR,
      rolePosition: (_b = role.position) != null ? _b : 0
    });
  }
  return granted.sort((a, b) => b.rolePosition - a.rolePosition);
}
function permissionState(entry, bit) {
  if (entry.permissions !== void 0) {
    return (entry.permissions & bit) === bit ? "allowed" : "denied";
  }
  if (entry.allow !== void 0 && (entry.allow & bit) === bit) return "allowed";
  if (entry.deny !== void 0 && (entry.deny & bit) === bit) return "denied";
  return "default";
}
function sortEntries(entries) {
  return [...entries].sort((a, b) => a.type - b.type);
}
function roleEntries(roles) {
  return roles.map((role) => ({
    type: EntryType.Role,
    id: role.id,
    permissions: toBits(role.permissions)
  }));
}
function memberEntries(roles, isOwner, bits) {
  const entries = roleEntries(roles);
  if (isOwner) entries.push({ type: EntryType.Owner, permissions: allPermissions(bits) });
  return sortEntries(entries);
}
function channelEntries(overwrites, rolePosition) {
  const list = Array.isArray(overwrites) ? overwrites : Object.values(overwrites != null ? overwrites : {});
  const entries = list.filter(
    (overwrite) => overwrite.type === EntryType.Role || overwrite.type === EntryType.Member
  ).map((overwrite) => ({
    type: overwrite.type,
    id: overwrite.id,
    allow: toBits(overwrite.allow),
    deny: toBits(overwrite.deny)
  }));
  return entries.sort((a, b) => {
    var _a, _b;
    if (a.type !== b.type) return a.type - b.type;
    if (a.type !== EntryType.Role) return 0;
    return ((_a = rolePosition(b.id)) != null ? _a : -1) - ((_b = rolePosition(a.id)) != null ? _b : -1);
  });
}
function missingMemberIds(entries, isLoaded) {
  return entries.filter((entry) => entry.type === EntryType.Member && entry.id && !isLoaded(entry.id)).map((entry) => entry.id);
}
function entryPermissions(entry, bits) {
  const listed = [];
  for (const permission of bits) {
    const state = permissionState(entry, permission.bit);
    if (state !== "default") listed.push({ permission, state });
  }
  return listed;
}

// unbound:packages/plugins/permissions-viewer/src/lib/modules.ts
var import_api2 = require("@unbound-app/api");
var { Clipboard, Constants, i18n } = import_api2.metro.common;
var PermissionSpecs = import_api2.metro.findByProps("getGuildPermissionSpecMap");
var GuildStore = import_api2.flux.getStore("Guild");
var GuildRoleStore = import_api2.flux.getStore("GuildRole");
var GuildMemberStore = import_api2.flux.getStore("GuildMember");
var ChannelStore = import_api2.flux.getStore("Channel");
var UserStore = import_api2.flux.getStore("User");

// unbound:packages/plugins/permissions-viewer/src/lib/views.ts
function getPermissionBits() {
  var _a;
  return listPermissionBits((_a = Constants) == null ? void 0 : _a.Permissions);
}
function getSortedRoles(guild) {
  var _a, _b, _c, _d, _e, _f;
  const sorted = (_b = (_a = GuildRoleStore).getSortedRoles) == null ? void 0 : _b.call(_a, guild.id);
  if (Array.isArray(sorted)) return sorted;
  const snapshot = (_f = (_e = (_d = (_c = GuildRoleStore).getRolesSnapshot) == null ? void 0 : _d.call(_c, guild.id)) != null ? _e : guild.roles) != null ? _f : {};
  return sortByPosition(Object.values(snapshot));
}
function getRole(guild, roleId) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  return (_i = (_h = (_f = (_b = (_a = GuildRoleStore).getRole) == null ? void 0 : _b.call(_a, guild.id, roleId)) != null ? _f : (_e = (_d = (_c = GuildRoleStore).getRolesSnapshot) == null ? void 0 : _d.call(_c, guild.id)) == null ? void 0 : _e[roleId]) != null ? _h : (_g = guild.roles) == null ? void 0 : _g[roleId]) != null ? _i : void 0;
}
function memberName(guildId, userId) {
  var _a, _b;
  const nick = (_a = GuildMemberStore.getMember(guildId, userId)) == null ? void 0 : _a.nick;
  return nick || ((_b = UserStore.getUser(userId)) == null ? void 0 : _b.username) || messages.UNKNOWN_USER;
}
function memberView(guild, userId) {
  const member = GuildMemberStore.getMember(guild.id, userId);
  if (!member) return null;
  const roles = memberRoles(getSortedRoles(guild), guild.id, member);
  return {
    guild,
    header: memberName(guild.id, userId),
    entries: memberEntries(roles, guild.ownerId === userId, getPermissionBits())
  };
}
function channelView(guild, channel) {
  return {
    guild,
    header: channel.name,
    entries: channelEntries(
      channel.permissionOverwrites,
      (roleId) => {
        var _a;
        return (_a = getRole(guild, roleId)) == null ? void 0 : _a.position;
      }
    )
  };
}
function guildView(guild) {
  return { guild, header: guild.name, entries: roleEntries(getSortedRoles(guild)) };
}
function viewForTarget(target) {
  if (target.kind === "channel") {
    const channel = ChannelStore.getChannel(target.channelId);
    const guild2 = (channel == null ? void 0 : channel.guild_id) ? GuildStore.getGuild(channel.guild_id) : void 0;
    return channel && guild2 ? channelView(guild2, channel) : null;
  }
  const guild = GuildStore.getGuild(target.guildId);
  if (!guild) return null;
  return target.kind === "member" ? memberView(guild, target.userId) : guildView(guild);
}
function hasPermissionsView(target) {
  var _a;
  if (target.kind === "member") {
    return Boolean(
      GuildStore.getGuild(target.guildId) && GuildMemberStore.getMember(target.guildId, target.userId)
    );
  }
  if (target.kind === "guild") return Boolean(GuildStore.getGuild(target.guildId));
  const guildId = (_a = ChannelStore.getChannel(target.channelId)) == null ? void 0 : _a.guild_id;
  return Boolean(guildId && GuildStore.getGuild(guildId));
}

// unbound:packages/plugins/permissions-viewer/src/lib/sort-order.ts
function toggleSortOrder(order) {
  return order === "highest" ? "lowest" : "highest";
}

// unbound:packages/plugins/permissions-viewer/src/lib/spec-text.ts
function resolveSpecText(value, format2) {
  if (typeof value === "string") return value || void 0;
  if (value === null || value === void 0) return void 0;
  if (typeof value !== "function" && typeof value !== "object") return void 0;
  const text = format2(value);
  return typeof text === "string" && text ? text : void 0;
}

// unbound:packages/plugins/permissions-viewer/src/lib/text.ts
function formatMessage(message) {
  var _a, _b;
  try {
    const text = (_b = (_a = i18n.intl) == null ? void 0 : _a.formatToPlainString) == null ? void 0 : _b.call(_a, message, {});
    return typeof text === "string" ? text : void 0;
  } catch (e) {
    return void 0;
  }
}
function loadSpecMap(guild) {
  var _a, _b, _c;
  try {
    return (_c = (_b = (_a = PermissionSpecs) == null ? void 0 : _a.getGuildPermissionSpecMap) == null ? void 0 : _b.call(_a, guild)) != null ? _c : {};
  } catch (e) {
    return {};
  }
}
function createPermissionText(guild) {
  const specs = loadSpecMap(guild);
  return {
    title: (permission) => {
      var _a, _b;
      return (_b = resolveSpecText((_a = specs[String(permission.bit)]) == null ? void 0 : _a.title, formatMessage)) != null ? _b : fallbackTitle(permission.name);
    },
    description: (permission) => {
      var _a;
      return resolveSpecText((_a = specs[String(permission.bit)]) == null ? void 0 : _a.description, formatMessage);
    }
  };
}

// unbound:packages/plugins/permissions-viewer/src/components/permission-row.tsx
var import_react = require("react");

// unbound:packages/plugins/permissions-viewer/src/components/state-icon.tsx
var import_api4 = require("@unbound-app/api");
var import_react_native = require("react-native");

// unbound:packages/plugins/permissions-viewer/src/components/permission-icons.style.ts
var import_components2 = require("@unbound-app/api/metro/components");
var import_api3 = require("@unbound-app/api");
var permission_icons_style_default = import_components2.Discord.createStyles(() => {
  const { colors } = import_api3.metro.common.Theme;
  return {
    state: { width: 20, height: 20 },
    allowed: { tintColor: colors == null ? void 0 : colors.TEXT_FEEDBACK_POSITIVE },
    denied: { tintColor: colors == null ? void 0 : colors.TEXT_FEEDBACK_CRITICAL },
    small: { width: 16, height: 16 },
    owner: { tintColor: colors == null ? void 0 : colors.TEXT_FEEDBACK_WARNING },
    muted: { tintColor: colors == null ? void 0 : colors.INTERACTIVE_ICON_DEFAULT }
  };
});

// unbound:packages/plugins/permissions-viewer/src/components/state-icon.tsx
function StateIcon({ state }) {
  const styles = permission_icons_style_default();
  const allowed = state === "allowed";
  const source = import_api4.assets.getIdByName(allowed ? "CheckmarkLargeIcon" : "XLargeIcon");
  return /* @__PURE__ */ React.createElement(import_react_native.Image, { source, style: [styles.state, allowed ? styles.allowed : styles.denied] });
}
var state_icon_default = StateIcon;

// unbound:packages/plugins/permissions-viewer/src/components/permission-row.tsx
function PermissionRow({ title, description, state, icon, trailing }) {
  const [expanded, setExpanded] = (0, import_react.useState)(false);
  const ActionSheetRow = getActionSheetRow();
  return /* @__PURE__ */ React.createElement(
    ActionSheetRow,
    {
      label: title,
      subLabel: expanded ? description : void 0,
      icon: icon != null ? icon : state ? /* @__PURE__ */ React.createElement(state_icon_default, { state }) : void 0,
      trailing,
      onPress: description ? () => setExpanded((open) => !open) : void 0
    }
  );
}
var permission_row_default = PermissionRow;

// unbound:packages/plugins/permissions-viewer/src/components/role-dot.tsx
var import_react_native2 = require("react-native");
function RoleDot({ color, size = 12 }) {
  return /* @__PURE__ */ React.createElement(
    import_react_native2.View,
    {
      style: {
        backgroundColor: color || FALLBACK_ROLE_COLOR,
        borderRadius: size / 2,
        height: size,
        width: size
      }
    }
  );
}
var role_dot_default = RoleDot;

// unbound:packages/plugins/permissions-viewer/src/components/permissions-sheet.style.ts
var import_components3 = require("@unbound-app/api/metro/components");
var permissions_sheet_style_default = import_components3.Discord.createStyles({
  body: { gap: 12, paddingBottom: 32 },
  chips: { gap: 8 },
  section: { gap: 12 },
  buttons: { flexDirection: "row", gap: 8 },
  button: { flex: 1 },
  empty: { alignItems: "center", paddingVertical: 24 }
});

// unbound:packages/plugins/permissions-viewer/src/components/member-permissions-sheet.tsx
function GrantedBy({ granted }) {
  return /* @__PURE__ */ React.createElement(import_react_native3.View, { style: { alignItems: "center", flexDirection: "row", gap: 6, maxWidth: 140 } }, /* @__PURE__ */ React.createElement(role_dot_default, { color: granted.roleColor, size: 10 }), /* @__PURE__ */ React.createElement(import_components4.Discord.Text, { variant: "body-xs/medium", color: "text-muted", lineClamp: 1 }, granted.roleName));
}
function MemberPermissionsSheet({
  guild,
  userId,
  onClose,
  onRoleDetails
}) {
  const styles = permissions_sheet_style_default();
  const order = useSetting("sortOrder");
  const bits = (0, import_react2.useMemo)(getPermissionBits, []);
  const text = (0, import_react2.useMemo)(() => createPermissionText(guild), [guild.id]);
  const member = GuildMemberStore.getMember(guild.id, userId);
  const granted = (0, import_react2.useMemo)(() => {
    if (!member) return [];
    return grantedPermissions({
      roles: memberRoles(getSortedRoles(guild), guild.id, member),
      bits,
      order,
      isOwner: guild.ownerId === userId,
      ownerTitle: messages.OWNER_TITLE,
      title: text.title
    });
  }, [member, order, bits, text]);
  const ActionSheetRow = getActionSheetRow();
  const { ActionSheet, BottomSheetTitleHeader } = import_components4.BottomSheets;
  const { BottomSheetScrollView: ScrollView } = import_components4.GorhomSheet;
  function openRoleDetails() {
    onClose();
    onRoleDetails();
  }
  return /* @__PURE__ */ React.createElement(ActionSheet, { scrollable: true, startExpanded: true }, /* @__PURE__ */ React.createElement(BottomSheetTitleHeader, { title: messages.PERMISSIONS }), /* @__PURE__ */ React.createElement(ScrollView, { contentContainerStyle: styles.body }, /* @__PURE__ */ React.createElement(import_react_native3.View, { style: styles.buttons }, /* @__PURE__ */ React.createElement(import_react_native3.View, { style: styles.button }, /* @__PURE__ */ React.createElement(
    import_components4.Discord.Button,
    {
      size: "sm",
      variant: "secondary",
      text: order === "lowest" ? messages.SORTING_BY_LOWEST : messages.SORTING_BY_HIGHEST,
      onPress: () => {
        settings.sortOrder = toggleSortOrder(order);
      }
    }
  )), /* @__PURE__ */ React.createElement(import_react_native3.View, { style: styles.button }, /* @__PURE__ */ React.createElement(
    import_components4.Discord.Button,
    {
      size: "sm",
      variant: "secondary",
      text: messages.ROLE_DETAILS,
      onPress: openRoleDetails
    }
  ))), granted.length ? /* @__PURE__ */ React.createElement(ActionSheetRow.Group, null, granted.map((entry) => /* @__PURE__ */ React.createElement(
    permission_row_default,
    {
      key: entry.permission,
      title: entry.permission,
      trailing: /* @__PURE__ */ React.createElement(GrantedBy, { granted: entry })
    }
  ))) : /* @__PURE__ */ React.createElement(import_react_native3.View, { style: styles.section }, /* @__PURE__ */ React.createElement(import_components4.Discord.Text, { variant: "body-sm/medium", color: "text-muted" }, messages.NO_ROLES_GRANT))));
}
var member_permissions_sheet_default = MemberPermissionsSheet;

// unbound:packages/plugins/permissions-viewer/src/components/permissions-sheet.tsx
var import_components8 = require("@unbound-app/api/metro/components");
var import_api11 = require("@unbound-app/api");
var import_react4 = require("react");
var import_react_native8 = require("react-native");

// unbound:packages/plugins/permissions-viewer/src/components/entry-chips.tsx
var import_api10 = require("@unbound-app/api");
var import_react_native7 = require("react-native");

// unbound:packages/plugins/permissions-viewer/src/components/use-scroll-edges.ts
var import_react3 = require("react");

// unbound:packages/plugins/permissions-viewer/src/lib/scroll-edges.ts
var SLACK = 1;
function scrollEdges({ offset, width, content }) {
  return { start: offset > SLACK, end: offset + width < content - SLACK };
}

// unbound:packages/plugins/permissions-viewer/src/components/use-scroll-edges.ts
function useScrollEdges() {
  const metrics = (0, import_react3.useRef)({ offset: 0, width: 0, content: 0 });
  const [edges, setEdges] = (0, import_react3.useState)({ start: false, end: false });
  function update(patch) {
    metrics.current = { ...metrics.current, ...patch };
    const next = scrollEdges(metrics.current);
    setEdges(
      (current) => current.start === next.start && current.end === next.end ? current : next
    );
  }
  return {
    edges,
    handlers: {
      scrollEventThrottle: 16,
      onLayout: (event) => update({ width: event.nativeEvent.layout.width }),
      onContentSizeChange: (content) => update({ content }),
      onScroll: (event) => update({ offset: event.nativeEvent.contentOffset.x })
    }
  };
}
var use_scroll_edges_default = useScrollEdges;

// unbound:packages/plugins/permissions-viewer/src/components/entry-chip.tsx
var import_api7 = require("@unbound-app/api");
var import_react_native5 = require("react-native");

// unbound:packages/plugins/permissions-viewer/src/components/entry-label.tsx
var import_components5 = require("@unbound-app/api/metro/components");
var import_api5 = require("@unbound-app/api");
var import_react_native4 = require("react-native");

// unbound:packages/plugins/permissions-viewer/src/lib/images.ts
function roleIcon(role, size) {
  if (role.icon) {
    return {
      kind: "image",
      uri: `https://cdn.discordapp.com/role-icons/${role.id}/${role.icon}.png?size=${size}`
    };
  }
  return role.unicodeEmoji ? { kind: "emoji", emoji: role.unicodeEmoji } : void 0;
}
function avatarUrl(user, size) {
  if (user.avatar) {
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=${size}`;
  }
  const index = /^\d+$/.test(user.id) ? (BigInt(user.id) >> /* @__PURE__ */ BigInt("22")) % /* @__PURE__ */ BigInt("6") : /* @__PURE__ */ BigInt("0");
  return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
}

// unbound:packages/plugins/permissions-viewer/src/components/entry-label.tsx
function userName(user) {
  if (!user) return messages.UNKNOWN_USER;
  return user.discriminator && user.discriminator !== "0" ? `${user.username}#${user.discriminator}` : user.username;
}
function RoleIconView({ role }) {
  const icon = roleIcon(role, 40);
  if (!icon) return null;
  if (icon.kind === "emoji")
    return /* @__PURE__ */ React.createElement(import_components5.Discord.Text, { variant: "body-sm/medium" }, icon.emoji);
  return /* @__PURE__ */ React.createElement(import_react_native4.Image, { source: { uri: icon.uri }, style: { height: 18, width: 18 } });
}
function OwnerLabel() {
  const styles = permission_icons_style_default();
  const crown = import_api5.assets.getIdByName("CrownIcon");
  return /* @__PURE__ */ React.createElement(import_react_native4.View, { style: { alignItems: "center", flexDirection: "row", gap: 4 } }, /* @__PURE__ */ React.createElement(import_components5.Discord.Text, { variant: "body-sm/medium" }, messages.OWNER_LABEL), crown != null ? /* @__PURE__ */ React.createElement(import_react_native4.Image, { source: crown, style: [styles.small, styles.owner] }) : null);
}
function EntryLabel({ entry, role, user }) {
  var _a, _b, _c;
  if (entry.type === EntryType.Owner) {
    return /* @__PURE__ */ React.createElement(import_react_native4.View, { style: { alignItems: "center", flexDirection: "row", gap: 6 } }, /* @__PURE__ */ React.createElement(role_dot_default, null), /* @__PURE__ */ React.createElement(OwnerLabel, null));
  }
  if (entry.type === EntryType.Member) {
    return /* @__PURE__ */ React.createElement(import_react_native4.View, { style: { alignItems: "center", flexDirection: "row", gap: 6 } }, user ? /* @__PURE__ */ React.createElement(
      import_react_native4.Image,
      {
        source: {
          uri: (_b = (_a = user.getAvatarURL) == null ? void 0 : _a.call(user, void 0, 40, false)) != null ? _b : avatarUrl(user, 40)
        },
        style: { borderRadius: 9, height: 18, width: 18 }
      }
    ) : null, /* @__PURE__ */ React.createElement(import_components5.Discord.Text, { variant: "body-sm/medium" }, userName(user)));
  }
  return /* @__PURE__ */ React.createElement(import_react_native4.View, { style: { alignItems: "center", flexDirection: "row", gap: 6 } }, /* @__PURE__ */ React.createElement(role_dot_default, { color: role == null ? void 0 : role.colorString }), role ? /* @__PURE__ */ React.createElement(RoleIconView, { role }) : null, /* @__PURE__ */ React.createElement(import_components5.Discord.Text, { variant: "body-sm/medium" }, (_c = role == null ? void 0 : role.name) != null ? _c : messages.UNKNOWN_ROLE));
}
var entry_label_default = EntryLabel;

// unbound:packages/plugins/permissions-viewer/src/components/entry-chip.style.ts
var import_components6 = require("@unbound-app/api/metro/components");
var import_api6 = require("@unbound-app/api");
var entry_chip_style_default = import_components6.Discord.createStyles(() => {
  var _a;
  const { colors, radii } = import_api6.metro.common.Theme;
  return {
    chip: {
      justifyContent: "center",
      minHeight: 30,
      paddingHorizontal: 12,
      borderWidth: 1,
      borderRadius: (_a = radii == null ? void 0 : radii.round) != null ? _a : 999,
      borderColor: colors == null ? void 0 : colors.CONTROL_SECONDARY_BORDER_DEFAULT,
      backgroundColor: colors == null ? void 0 : colors.CONTROL_SECONDARY_BACKGROUND_DEFAULT
    },
    selected: {
      borderColor: colors == null ? void 0 : colors.CONTROL_PRIMARY_BACKGROUND_DEFAULT,
      backgroundColor: colors == null ? void 0 : colors.CONTROL_SECONDARY_BACKGROUND_ACTIVE
    }
  };
});

// unbound:packages/plugins/permissions-viewer/src/components/entry-chip.tsx
function copyId(entry) {
  if (!entry.id) return;
  const copied = entry.type === EntryType.Role ? messages.ROLE_ID_COPIED : messages.USER_ID_COPIED;
  void Promise.resolve(Clipboard.setString(entry.id)).then(
    () => import_api7.toasts.show({ title: messages.PERMISSIONS_VIEWER, content: copied })
  );
}
function EntryChip({ entry, selected, view, onSelect }) {
  const styles = entry_chip_style_default();
  const role = entry.type === EntryType.Role && entry.id ? getRole(view.guild, entry.id) : void 0;
  const user = entry.type === EntryType.Member && entry.id ? UserStore.getUser(entry.id) : void 0;
  return /* @__PURE__ */ React.createElement(
    import_react_native5.Pressable,
    {
      accessibilityRole: "button",
      accessibilityState: { selected },
      style: [styles.chip, selected && styles.selected],
      onPress: onSelect,
      onLongPress: () => copyId(entry)
    },
    /* @__PURE__ */ React.createElement(entry_label_default, { entry, role, user })
  );
}
var entry_chip_default = EntryChip;

// unbound:packages/plugins/permissions-viewer/src/components/edge-fade.tsx
var import_api9 = require("@unbound-app/api");
var import_react_native6 = require("react-native");

// unbound:packages/plugins/permissions-viewer/src/components/edge-fade.style.ts
var import_components7 = require("@unbound-app/api/metro/components");
var import_api8 = require("@unbound-app/api");
var edge_fade_style_default = import_components7.Discord.createStyles(() => {
  const { colors } = import_api8.metro.common.Theme;
  return {
    fade: { position: "absolute", top: 0, bottom: 0, width: 28 },
    // Read as a resolved string for the gradient's stops: the action sheet's background.
    sheet: { color: colors == null ? void 0 : colors.MOBILE_ACTIONSHEET_BACKGROUND },
    start: { left: 0 },
    end: { right: 0 }
  };
});

// unbound:packages/plugins/permissions-viewer/src/components/edge-fade.tsx
function EdgeFade({ side, visible }) {
  const styles = edge_fade_style_default();
  if (!visible) return null;
  const { SVG } = import_api9.metro.common;
  const id = `permissions-viewer-fade-${side}`;
  const color = styles.sheet.color;
  return /* @__PURE__ */ React.createElement(
    import_react_native6.View,
    {
      pointerEvents: "none",
      style: [styles.fade, side === "start" ? styles.start : styles.end]
    },
    /* @__PURE__ */ React.createElement(SVG.Svg, { width: "100%", height: "100%" }, /* @__PURE__ */ React.createElement(SVG.Defs, null, /* @__PURE__ */ React.createElement(SVG.LinearGradient, { id, x1: "0", y1: "0", x2: "1", y2: "0" }, /* @__PURE__ */ React.createElement(
      SVG.Stop,
      {
        offset: "0",
        stopColor: color,
        stopOpacity: side === "start" ? 1 : 0
      }
    ), /* @__PURE__ */ React.createElement(
      SVG.Stop,
      {
        offset: "1",
        stopColor: color,
        stopOpacity: side === "start" ? 0 : 1
      }
    ))), /* @__PURE__ */ React.createElement(SVG.Rect, { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${id})` }))
  );
}
var edge_fade_default = EdgeFade;

// unbound:packages/plugins/permissions-viewer/src/components/entry-chips.tsx
function EntryChips({ view, selectedIndex, onSelect }) {
  const styles = permissions_sheet_style_default();
  const { edges, handlers } = use_scroll_edges_default();
  const { ScrollView } = import_api10.metro.common.Gestures;
  return /* @__PURE__ */ React.createElement(import_react_native7.View, null, /* @__PURE__ */ React.createElement(
    ScrollView,
    {
      horizontal: true,
      showsHorizontalScrollIndicator: false,
      contentContainerStyle: styles.chips,
      ...handlers
    },
    view.entries.map((entry, index) => {
      var _a;
      return /* @__PURE__ */ React.createElement(
        entry_chip_default,
        {
          key: `${entry.type}-${(_a = entry.id) != null ? _a : "owner"}`,
          entry,
          selected: index === selectedIndex,
          view,
          onSelect: () => onSelect(index)
        }
      );
    })
  ), /* @__PURE__ */ React.createElement(edge_fade_default, { side: "start", visible: edges.start }), /* @__PURE__ */ React.createElement(edge_fade_default, { side: "end", visible: edges.end }));
}
var entry_chips_default = EntryChips;

// unbound:packages/plugins/permissions-viewer/src/components/permissions-sheet.tsx
function useRequestedMembers(view) {
  const guildId = view.guild.id;
  (0, import_react4.useEffect)(() => {
    const userIds = missingMemberIds(
      view.entries,
      (userId) => GuildMemberStore.isMember(guildId, userId)
    );
    if (!userIds.length) return;
    void import_api11.flux.dispatch({ type: "GUILD_MEMBERS_REQUEST", guildIds: [guildId], userIds });
  }, [view]);
  import_api11.flux.useStore(
    [GuildMemberStore, UserStore],
    () => view.entries.filter((entry) => entry.type === EntryType.Member && entry.id).map((entry) => UserStore.getUser(entry.id) ? "1" : "0").join("")
  );
}
function PermissionsSheet({ view }) {
  const styles = permissions_sheet_style_default();
  const [selectedIndex, setSelectedIndex] = (0, import_react4.useState)(0);
  const bits = (0, import_react4.useMemo)(getPermissionBits, []);
  const text = (0, import_react4.useMemo)(() => createPermissionText(view.guild), [view.guild.id]);
  const selected = view.entries[selectedIndex];
  const permissions = selected ? entryPermissions(selected, bits) : [];
  const ActionSheetRow = getActionSheetRow();
  const { ActionSheet, BottomSheetTitleHeader } = import_components8.BottomSheets;
  const { BottomSheetScrollView: ScrollView } = import_components8.GorhomSheet;
  useRequestedMembers(view);
  return /* @__PURE__ */ React.createElement(ActionSheet, { scrollable: true, startExpanded: true }, /* @__PURE__ */ React.createElement(BottomSheetTitleHeader, { title: format("PERMISSIONS_HEADER", { name: view.header }) }), /* @__PURE__ */ React.createElement(ScrollView, { contentContainerStyle: styles.body }, selected ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
    entry_chips_default,
    {
      view,
      selectedIndex,
      onSelect: setSelectedIndex
    }
  ), permissions.length ? /* @__PURE__ */ React.createElement(ActionSheetRow.Group, null, permissions.map(({ permission, state }) => /* @__PURE__ */ React.createElement(
    permission_row_default,
    {
      key: String(permission.bit),
      title: text.title(permission),
      description: text.description(permission),
      state
    }
  ))) : /* @__PURE__ */ React.createElement(import_react_native8.View, { style: styles.section }, /* @__PURE__ */ React.createElement(import_components8.Discord.Text, { variant: "body-sm/medium", color: "text-muted" }, "This entry changes no permissions."))) : /* @__PURE__ */ React.createElement(import_react_native8.View, { style: styles.empty }, /* @__PURE__ */ React.createElement(import_components8.Discord.Text, { variant: "body-lg/medium" }, "No permissions to display!"))));
}
var permissions_sheet_default = PermissionsSheet;

// unbound:packages/plugins/permissions-viewer/src/lib/sheets.ts
function openPermissionsSheet(view) {
  openSheet(`unbound-permissions-viewer-${Date.now()}`, permissions_sheet_default, { view });
}
function openMemberPermissionsSheet(guildId, userId) {
  const guild = GuildStore.getGuild(guildId);
  if (!guild) return;
  openSheet(`unbound-permissions-viewer-member-${Date.now()}`, member_permissions_sheet_default, {
    guild,
    userId,
    onRoleDetails: () => {
      const view = memberView(guild, userId);
      if (view) openPermissionsSheet(view);
    }
  });
}
function openTarget(target) {
  if (target.kind === "member") {
    openMemberPermissionsSheet(target.guildId, target.userId);
    return;
  }
  const view = viewForTarget(target);
  if (view) openPermissionsSheet(view);
}

// unbound:packages/plugins/permissions-viewer/src/components/roles-card-button.tsx
function RolesCardButton({ guildId, userId }) {
  const styles = permission_icons_style_default();
  if (!GuildMemberStore.getMember(guildId, userId)) return null;
  const icon = import_api12.assets.getIdByName(ROW_ICON);
  return /* @__PURE__ */ React.createElement(
    import_react_native9.Pressable,
    {
      accessibilityRole: "button",
      accessibilityLabel: messages.VIEW_PERMISSIONS,
      onPress: () => openMemberPermissionsSheet(guildId, userId),
      style: ({ pressed }) => ({ opacity: pressed ? 0.6 : 1, paddingVertical: 8 })
    },
    /* @__PURE__ */ React.createElement(
      import_react_native9.View,
      {
        style: {
          alignItems: "center",
          flexDirection: "row",
          gap: 6,
          justifyContent: "center"
        }
      },
      icon != null ? /* @__PURE__ */ React.createElement(import_react_native9.Image, { source: icon, style: [styles.small, styles.muted] }) : null,
      /* @__PURE__ */ React.createElement(import_components9.Discord.Text, { variant: "body-sm/semibold", color: "text-muted" }, messages.VIEW_PERMISSIONS)
    )
  );
}
var roles_card_button_default = RolesCardButton;

// unbound:packages/plugins/permissions-viewer/src/patches/roles-card.tsx
function patchUserProfileRolesCard() {
  const RolesCard = import_api13.metro.findByFilePath(ROLES_CARD_PATH);
  if (!RolesCard || !Constants) {
    logger.warn("Roles card button skipped: Discord moved UserProfileRolesCard or Constants.");
    return;
  }
  import_api13.patcher.react.after(RolesCard, "default", ({ props, result }) => {
    const { guildId, userId } = props;
    const guild = asId(guildId);
    const user = asId(userId);
    if (!settings.rolesCardButton || !result || !guild || !user) return result;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, result, /* @__PURE__ */ React.createElement(roles_card_button_default, { guildId: guild, userId: user }));
  });
}

// unbound:packages/plugins/permissions-viewer/src/patches/context-menus.ts
var import_api15 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/context-menus/profile-menu.ts
var import_api14 = require("@unbound-app/api");
var PROFILE_MENU_MESSAGES = {
  GISTta: "View Main Profile",
  DisZzB: "View Server Profile",
  y5MwJy: "Copy Username",
  QvQeLv: "Copy User ID",
  BGYkaH: "Set Friend Nickname",
  TbHyMG: "Report"
};
function discordText(id, english) {
  var _a;
  try {
    const { i18n: i18n2 } = import_api14.metro.common;
    const message = (_a = i18n2.t) == null ? void 0 : _a[id];
    return message === void 0 ? english : i18n2.intl.formatToPlainString(message, {});
  } catch (e) {
    return english;
  }
}
function isProfileMenu(items) {
  const labels = new Set(
    Object.entries(PROFILE_MENU_MESSAGES).map(([id, english]) => discordText(id, english))
  );
  return Boolean(items == null ? void 0 : items.some((item) => item.label !== void 0 && labels.has(item.label)));
}
var profile_menu_default = isProfileMenu;

// unbound:packages/plugins/permissions-viewer/src/lib/menu-targets.ts
function contextMenuTarget(menu, profile, isGuild) {
  var _a, _b, _c, _d, _e, _f;
  const context = (_a = menu.context) != null ? _a : {};
  const key = asId(menu.key);
  const userId = (_d = (_c = asId((_b = menu.user) == null ? void 0 : _b.id)) != null ? _c : asId(menu.userId)) != null ? _d : asId(context.userId);
  const guildId = (_e = asId(menu.guildId)) != null ? _e : asId(context.guildId);
  if (userId) {
    if (guildId) return { kind: "member", guildId, userId };
    return (profile == null ? void 0 : profile.userId) === userId ? { kind: "member", guildId: profile.guildId, userId } : void 0;
  }
  const menuGuildId = asId((_f = menu.guild) == null ? void 0 : _f.id);
  if (menuGuildId) return { kind: "guild", guildId: menuGuildId };
  if (key && isGuild(key)) return { kind: "guild", guildId: key };
  return profile && profile_menu_default(menu.items) ? { kind: "member", guildId: profile.guildId, userId: profile.userId } : void 0;
}
function closesProfile(profile, hiddenKey) {
  if (!profile) return false;
  return hiddenKey === void 0 || hiddenKey === null || hiddenKey === profile.key;
}

// unbound:packages/plugins/permissions-viewer/src/lib/sheet-state.ts
var sheetState = { open: null, profile: null };

// unbound:packages/plugins/permissions-viewer/src/patches/context-menus.ts
function patchContextMenus() {
  const ContextMenus = import_api15.metro.findByProps("showContextMenu", "hideContextMenu");
  const Icons = import_api15.metro.findByProps("ShieldUserIcon");
  if (!ContextMenus || !Icons || !Constants) {
    logger.warn(
      "Menu items skipped: Discord moved showContextMenu, ShieldUserIcon or Constants."
    );
    return;
  }
  import_api15.patcher.before(
    ContextMenus,
    "showContextMenu",
    ({ args: [menu] }) => {
      if (!menu || !Array.isArray(menu.items)) return;
      const target = contextMenuTarget(
        menu,
        sheetState.profile,
        (id) => Boolean(GuildStore.getGuild(id))
      );
      if (!target || !hasPermissionsView(target)) return;
      const label = messages.VIEW_PERMISSIONS;
      if (menu.items.some((item) => item.label === label)) return;
      menu.items.push({
        label,
        IconComponent: Icons.ShieldUserIcon,
        action: () => {
          ContextMenus.hideContextMenu();
          const view = viewForTarget(target);
          if (view) openPermissionsSheet(view);
        }
      });
    }
  );
}

// unbound:packages/plugins-shared/src/react/render-target.ts
function findRenderTarget(owner, key = "default") {
  let holder = owner;
  let prop = key;
  let current = owner[key];
  while (current && typeof current === "object") {
    const next = current.type ? "type" : current.render ? "render" : null;
    if (!next) {
      break;
    }
    holder = current;
    prop = next;
    current = current[next];
  }
  return typeof current === "function" ? { holder, key: prop } : null;
}

// unbound:packages/plugins-shared/src/action-sheets/patch-lazy-sheets.ts
var import_api16 = require("@unbound-app/api");
var DIRECT_SHEETS = [
  [
    "modules/messages/native/long_press/LongPressMessageActionSheet.tsx",
    "MessageLongPressActionSheet"
  ],
  ["modules/channel/native/ChannelLongPressActionSheet.tsx", "ChannelLongPressActionSheet"],
  [
    "modules/threads/native/components/ThreadLongPressActionSheet.tsx",
    "ThreadLongPressActionSheet"
  ]
];
function patchLazySheets(Patcher, ActionSheets, onOpen) {
  const patchedModules = /* @__PURE__ */ new WeakSet();
  const unpatches = [];
  let disposed = false;
  function patchModule(module2, render) {
    if (disposed || !module2 || patchedModules.has(module2)) return;
    patchedModules.add(module2);
    const target = findRenderTarget(module2);
    if (!target) return;
    unpatches.push(Patcher.after(target.holder, target.key, ({ result }) => render(result)));
  }
  for (const [path, key] of DIRECT_SHEETS) {
    unpatches.push(
      import_api16.metro.onModuleLoaded(import_api16.metro.filters.byFilePath(path), (module2) => {
        const target = findRenderTarget(module2);
        if (disposed || !target || patchedModules.has(module2)) return;
        patchedModules.add(module2);
        unpatches.push(
          Patcher.after(target.holder, target.key, ({ args: [props], result }) => {
            const render = props ? onOpen(key, props) : void 0;
            return render ? render(result) : result;
          })
        );
      })
    );
  }
  unpatches.push(
    Patcher.before(ActionSheets, "openLazy", ({ args: [sheet, key, props] }) => {
      if (typeof key !== "string" || !(sheet == null ? void 0 : sheet.then) || !props) return;
      const render = onOpen(key, props);
      if (!render) return;
      sheet.then((module2) => patchModule(module2, render)).catch(() => void 0);
    })
  );
  return () => {
    disposed = true;
    for (const unpatch of unpatches.splice(0)) unpatch();
  };
}

// unbound:packages/plugins-shared/src/react/find-element.ts
var MAX_DEPTH = 15;
function isElementNode(value) {
  return typeof value === "object" && value !== null;
}
function getElementName(element) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const { type } = element;
  if (typeof type === "string") {
    return type;
  }
  if (typeof type === "function") {
    return (_a = type.displayName) != null ? _a : type.name;
  }
  return (_j = (_h = (_f = (_d = (_b = type == null ? void 0 : type.displayName) != null ? _b : type == null ? void 0 : type.name) != null ? _d : (_c = type == null ? void 0 : type.render) == null ? void 0 : _c.displayName) != null ? _f : (_e = type == null ? void 0 : type.render) == null ? void 0 : _e.name) != null ? _h : (_g = type == null ? void 0 : type.type) == null ? void 0 : _g.displayName) != null ? _j : (_i = type == null ? void 0 : type.type) == null ? void 0 : _i.name;
}
function findElement(node, predicate, depth = 0) {
  var _a;
  if (depth > MAX_DEPTH || !isElementNode(node)) return;
  if (Array.isArray(node)) {
    for (const child of node) {
      const match = findElement(child, predicate, depth + 1);
      if (match) {
        return match;
      }
    }
    return;
  }
  if (predicate(node)) {
    return node;
  }
  return findElement((_a = node.props) == null ? void 0 : _a.children, predicate, depth + 1);
}

// unbound:packages/plugins-shared/src/action-sheets/sheet-renderer.ts
var MAX_DEPTH2 = 15;
var SHEET_SECTIONS = /* @__PURE__ */ new Set([
  "GuildActionSheetSecondaryActions",
  "UserProfileActionSheetActions"
]);
function createSheetRenderer(Patcher, visit) {
  const unpatches = [];
  const patchedOwners = /* @__PURE__ */ new WeakSet();
  const wrappers = /* @__PURE__ */ new WeakMap();
  const wrapped = /* @__PURE__ */ new WeakSet();
  function wrap(type, depth) {
    var _a;
    let wrapper = wrappers.get(type);
    if (!wrapper) {
      wrapper = (...args) => render(type(...args), depth + 1);
      wrapper.displayName = (_a = type.displayName) != null ? _a : type.name;
      wrappers.set(type, wrapper);
      wrapped.add(wrapper);
    }
    return wrapper;
  }
  function follow(element, depth) {
    if (!isElementNode(element) || Array.isArray(element)) return;
    if (typeof element.type === "function") {
      if (!wrapped.has(element.type)) {
        element.type = wrap(element.type, depth);
      }
      return;
    }
    const target = findRenderTarget(element, "type");
    if (!target || patchedOwners.has(target.holder)) return;
    patchedOwners.add(target.holder);
    unpatches.push(
      Patcher.after(
        target.holder,
        target.key,
        (context) => render(context.result, depth + 1)
      )
    );
  }
  function followSections(node, depth) {
    var _a, _b;
    if (depth >= MAX_DEPTH2 || !isElementNode(node)) return;
    if (Array.isArray(node)) {
      for (const child of node) followSections(child, depth + 1);
      return;
    }
    if (SHEET_SECTIONS.has((_a = getElementName(node)) != null ? _a : "")) follow(node, depth);
    followSections((_b = node.props) == null ? void 0 : _b.children, depth + 1);
  }
  function render(result, depth = 0) {
    var _a;
    visit(result);
    if (depth >= MAX_DEPTH2 || !isElementNode(result) || Array.isArray(result)) {
      return result;
    }
    follow(result, depth);
    followSections((_a = result.props) == null ? void 0 : _a.children, depth + 1);
    return result;
  }
  return {
    render: (result) => render(result),
    dispose() {
      for (const unpatch of unpatches.splice(0)) unpatch();
    }
  };
}

// unbound:packages/plugins-shared/src/action-sheets/row-group.ts
function isRow(value) {
  if (!isElementNode(value) || !isElementNode(value.props) || Array.isArray(value.props)) {
    return false;
  }
  return typeof value.props.label === "string" && typeof value.props.onPress === "function";
}
function isActionSheetRowGroup(value) {
  var _a, _b;
  if (!isElementNode(value) || Array.isArray(value)) {
    return false;
  }
  if (getElementName(value) === "ActionSheetRowGroup") {
    return true;
  }
  const children = (_a = value.props) == null ? void 0 : _a.children;
  if (typeof ((_b = value.props) == null ? void 0 : _b.hasIcons) !== "boolean" || !Array.isArray(children)) {
    return false;
  }
  return children.length > 0 && children.every(isRow);
}

// unbound:packages/plugins-shared/src/action-sheets/sheet-section.ts
var import_react5 = require("react");
var UNBOUND_SECTION_KEY = "unbound-sheet-rows";
var MAX_DEPTH3 = 15;
function placeAfter(node, target, section, depth = 0) {
  if (depth > MAX_DEPTH3 || !isElementNode(node)) return false;
  if (Array.isArray(node)) {
    const index = node.indexOf(target);
    if (index !== -1) {
      node.splice(index + 1, 0, section);
      return true;
    }
    return node.some((child) => placeAfter(child, target, section, depth + 1));
  }
  const { props } = node;
  if (!props) return false;
  if (props.children === target) {
    props.children = [target, section];
    return true;
  }
  return placeAfter(props.children, target, section, depth + 1);
}
function wrapWithSection(group, section) {
  try {
    const original = { ...group };
    group.type = import_react5.Fragment;
    group.props = { children: [original, section] };
    return true;
  } catch (e) {
    return false;
  }
}
function sectionRows(result, Group) {
  var _a, _b;
  const existing = findElement(result, (element) => element.key === UNBOUND_SECTION_KEY);
  if (existing) return (_a = existing.props) == null ? void 0 : _a.children;
  const group = findElement(result, isActionSheetRowGroup);
  if (!group) return void 0;
  const children = [];
  const section = (0, import_react5.createElement)(Group, { key: UNBOUND_SECTION_KEY, hasIcons: true, children });
  if (placeAfter(result, group, section) || wrapWithSection(group, section)) return children;
  return Array.isArray((_b = group.props) == null ? void 0 : _b.children) ? group.props.children : void 0;
}

// unbound:packages/plugins-shared/src/action-sheets/sheet-rows.ts
var import_api17 = require("@unbound-app/api");
var import_react6 = require("react");
function insertSheetRows(result, specs) {
  if (!specs.length) return;
  const ActionSheetRow = getActionSheetRow();
  const rows = sectionRows(result, ActionSheetRow.Group);
  if (!rows) return;
  for (const spec of specs) {
    if (rows.some((row) => isElementNode(row) && row.key === spec.key)) {
      continue;
    }
    const icon = import_api17.assets.getIdByName(spec.icon);
    rows.push(
      (0, import_react6.createElement)(ActionSheetRow, {
        key: spec.key,
        label: spec.label,
        icon: icon ? (0, import_react6.createElement)(ActionSheetRow.Icon, { source: icon }) : void 0,
        onPress: spec.onPress
      })
    );
  }
}

// unbound:packages/plugins/permissions-viewer/src/patches/action-sheets.ts
var import_api18 = require("@unbound-app/api");

// unbound:packages/plugins/permissions-viewer/src/lib/sheet-targets.ts
function sheetTarget(key, props) {
  var _a, _b, _c, _d, _e, _f, _g;
  if (/^UserProfile/i.test(key)) {
    const userId = (_b = asId(props.userId)) != null ? _b : asId((_a = props.user) == null ? void 0 : _a.id);
    const guildId = asId(props.guildId);
    return userId && guildId ? { kind: "member", guildId, userId } : void 0;
  }
  if (/^GuildActionSheet:/i.test(key)) {
    const guildId = (_e = (_d = asId((_c = props.guild) == null ? void 0 : _c.id)) != null ? _d : asId(props.guildId)) != null ? _e : asId(key.slice(key.indexOf(":") + 1));
    return guildId ? { kind: "guild", guildId } : void 0;
  }
  if (/^Channel(?:LongPress)?ActionSheet(?::|$)/i.test(key)) {
    const channelId = (_g = asId((_f = props.channel) == null ? void 0 : _f.id)) != null ? _g : asId(props.channelId);
    return channelId ? { kind: "channel", channelId } : void 0;
  }
  return void 0;
}

// unbound:packages/plugins/permissions-viewer/src/patches/action-sheets.ts
function patchActionSheets() {
  const { ActionSheets } = import_api18.metro.api;
  if (!ActionSheets || !Constants) {
    logger.warn("Sheet rows skipped: Discord moved ActionSheets or Constants.");
    return;
  }
  sheetState.open = null;
  sheetState.profile = null;
  const renderer = createSheetRenderer(import_api18.patcher, (result) => {
    const { open } = sheetState;
    if (!open) return;
    insertSheetRows(result, [
      {
        key: ROW_KEY,
        label: messages.VIEW_PERMISSIONS,
        icon: ROW_ICON,
        onPress: () => {
          ActionSheets.hideActionSheet(open.key);
          openTarget(open.target);
        }
      }
    ]);
  });
  patchLazySheets(import_api18.patcher, ActionSheets, (key, props) => {
    const target = sheetTarget(key, props);
    if (/^UserProfile/i.test(key)) {
      sheetState.profile = (target == null ? void 0 : target.kind) === "member" ? { key, guildId: target.guildId, userId: target.userId } : null;
    }
    sheetState.open = target && hasPermissionsView(target) ? { key, target } : null;
    return sheetState.open ? renderer.render : void 0;
  });
  import_api18.patcher.before(ActionSheets, "hideActionSheet", ({ args: [key] }) => {
    if (closesProfile(sheetState.profile, key)) sheetState.profile = null;
  });
}

// unbound:packages/plugins/permissions-viewer/src/index.tsx
function start() {
  patchActionSheets();
  patchContextMenus();
  patchUserProfileRolesCard();
}
function stop() {
  import_api19.patcher.unpatchAll();
}

// zc-virtual:zc-entry:permissions-viewer
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
