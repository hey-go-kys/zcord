/* ZCord build of the Unbound plugin "Read All Notifications" (read-all-notifications) v1.0.4.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/read-all-notifications
 * Copyright the plugin's authors (kemo, adrian).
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

// zc-virtual:zc-entry:read-all-notifications
var zc_entry_read_all_notifications_exports = {};
__export(zc_entry_read_all_notifications_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_read_all_notifications_exports);

// unbound:packages/plugins/read-all-notifications/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/read-all-notifications/src/patches.tsx
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/read-all-notifications/i18n/en-US.json
var en_US_default = {
  READ_ALL: "Read All",
  MARKED_READ: "{count, plural, one {Marked # server as read.} other {Marked # servers as read.}}",
  NOTHING_UNREAD: "Every server is already read."
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.read-all-notifications");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/read-all-notifications/src/patches.tsx
var import_react = require("react");

// unbound:packages/plugins/read-all-notifications/src/lib/unread-guilds.ts
function unreadGuilds(guildIds, state) {
  return guildIds.filter(
    (id) => state.hasUnread(id) || state.getGuildHasUnreadIgnoreMuted(id) || state.getMentionCount(id) > 0
  );
}

// unbound:packages/plugins/read-all-notifications/src/lib/row-sizes.ts
function withReadAllRow(data, section, sized) {
  const original = data.itemSize;
  let itemSize = sized.get(original);
  if (!itemSize) {
    itemSize = (at, index) => at === section ? original(at, index) * 2 : original(at, index);
    sized.set(original, itemSize);
  }
  return { ...data, itemSize };
}

// unbound:packages/plugins/read-all-notifications/src/patches.tsx
var SortedGuildStore = import_api.flux.getStore("SortedGuild");
var GuildReadStateStore = import_api.flux.getStore("GuildReadState");
function readAll(markAsRead) {
  const guildIds = unreadGuilds(SortedGuildStore.getFlattenedGuildIds(), GuildReadStateStore);
  if (!guildIds.length) {
    import_api.toasts.show({ title: addon.name, content: messages.NOTHING_UNREAD });
    return;
  }
  markAsRead(guildIds);
  import_api.toasts.show({ title: addon.name, content: format("MARKED_READ", { count: guildIds.length }) });
}
function readAllButton(messagesItem, markAsRead, Icon) {
  var _a, _b;
  return (0, import_react.cloneElement)(messagesItem, {
    key: "read-all-notifications",
    selected: false,
    unread: false,
    label: messages.READ_ALL,
    accessibilityActions: [],
    cutouts: void 0,
    externalChildren: null,
    expandedChildren: null,
    config: { onPress: () => readAll(markAsRead), onLongPress: () => readAll(markAsRead) },
    // Messages tints its icon white while DMs are open; Read All is never selected, so it keeps the default tint.
    children: (0, import_react.createElement)(Icon, {
      color: (_b = import_api.metro.common.Theme.colors.MOBILE_GUILDBAR_ICON_DEFAULT) != null ? _b : (_a = messagesItem.props.children) == null ? void 0 : _a.props.color
    })
  });
}
function patchGuildsBar() {
  var _a, _b, _c, _d, _e;
  const MessagesItem = (_a = import_api.metro.findByFilePath(
    "modules/guilds_bar/native/GuildsBarMessages.tsx"
  )) == null ? void 0 : _a.default;
  const markGuildsAsRead = (_b = import_api.metro.findByProps("markChannelsAsRead")) == null ? void 0 : _b.default;
  const markAsRead = typeof markGuildsAsRead === "function" ? (guildIds) => markGuildsAsRead(guildIds) : void 0;
  const Icon = (_c = import_api.metro.findByProps("CheckmarkLargeIcon")) == null ? void 0 : _c.CheckmarkLargeIcon;
  const GuildsBarProps = import_api.metro.findByFilePath(
    "modules/guilds_bar/native/hooks/useGuildsBarProps.tsx"
  );
  const messagesSection = (_e = (_d = import_api.metro.findByFilePath("modules/guilds_bar/native/GuildsBarConstants.tsx")) == null ? void 0 : _d.FastListRenderSections) == null ? void 0 : _e.MESSAGES;
  if (typeof (MessagesItem == null ? void 0 : MessagesItem.type) !== "function" || !markAsRead || !Icon || typeof (GuildsBarProps == null ? void 0 : GuildsBarProps.default) !== "function" || typeof messagesSection !== "number") {
    logger.warn(
      "Read All skipped: Discord moved GuildsBarMessages, useGuildsBarProps, markChannelsAsRead or CheckmarkLargeIcon."
    );
    return;
  }
  const sized = /* @__PURE__ */ new WeakMap();
  import_api.patcher.after(
    GuildsBarProps,
    "default",
    ({ result }) => (result == null ? void 0 : result.listDataProps) ? {
      ...result,
      listDataProps: withReadAllRow(result.listDataProps, messagesSection, sized)
    } : result
  );
  import_api.patcher.react.after(
    MessagesItem,
    "type",
    ({ result }) => (0, import_react.isValidElement)(result) ? (0, import_react.createElement)(import_react.Fragment, null, result, readAllButton(result, markAsRead, Icon)) : result
  );
}

// unbound:packages/plugins/read-all-notifications/src/index.tsx
function start() {
  patchGuildsBar();
}
function stop() {
  import_api2.patcher.unpatchAll();
}
