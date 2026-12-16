/* ZCord build of the Unbound plugin "View Icons" (view-icons) v1.0.8.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/view-icons
 * Copyright the plugin's authors (V, TheKodeToad, Nuckyz, verticalsync., adrian).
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

// zc-virtual:zc-entry:view-icons
var zc_entry_view_icons_exports = {};
__export(zc_entry_view_icons_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_view_icons_exports);

// unbound:packages/plugins/view-icons/src/index.tsx
var import_api8 = require("@unbound-app/api");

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
var import_api = require("@unbound-app/api");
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
      import_api.metro.onModuleLoaded(import_api.metro.filters.byFilePath(path), (module2) => {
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

// unbound:packages/plugins-shared/src/action-sheets/action-sheet-row.ts
var import_components = require("@unbound-app/api/metro/components");
function getActionSheetRow() {
  return import_components.BottomSheets.ActionSheetRow;
}

// unbound:packages/plugins/view-icons/src/patches/action-sheets.tsx
var import_api4 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/values/as-id.ts
function asId(value) {
  return typeof value === "string" && value ? value : void 0;
}

// unbound:packages/plugins/view-icons/src/lib/opened-sheet.ts
var openedSheet = { current: null };
function isGuild(value) {
  return typeof value === "object" && value !== null;
}
function toOpenedSheet(key, props) {
  if (/^UserProfile/i.test(key) && props.userId) {
    const userId = asId(props.userId);
    return userId ? { kind: "profile", userId, guildId: asId(props.guildId) } : null;
  }
  if (/^GuildActionSheet:/i.test(key) && isGuild(props.guild)) {
    return { kind: "guild", guild: props.guild };
  }
}

// unbound:packages/plugins/view-icons/src/lib/constants.ts
var AVATAR_SIZE = { width: 512, height: 512 };
var BANNER_SIZE = { width: 1024, height: 256 };
var SHEET_SECTIONS = /* @__PURE__ */ new Set([
  "GuildActionSheetSecondaryActions",
  "UserProfileActionSheetActions"
]);

// unbound:packages/plugins/view-icons/src/lib/modules.ts
var import_api2 = require("@unbound-app/api");
var import_components2 = require("@unbound-app/api/metro/components");
var IconUtils = import_api2.metro.findByProps("getUserAvatarURL", "getGuildIconURL");
var { Theme } = import_api2.metro.common;
var ChannelStore = import_api2.flux.getStore("Channel");
var GuildMemberStore = import_api2.flux.getStore("GuildMember");
var UserProfileStore = import_api2.flux.getStore("UserProfile");
var UserStore = import_api2.flux.getStore("User");
var GuildStore = import_api2.flux.getStore("Guild");

// unbound:packages/plugins/view-icons/src/lib/targets.ts
function toTargets(candidates) {
  return candidates.filter((candidate) => Boolean(candidate.url));
}
function getUserTargets(icons, userId, guildId) {
  var _a;
  const user = UserStore.getUser(userId);
  if (!user) return [];
  const profile = UserProfileStore.getUserProfile(userId);
  const merged = profile ? { ...user, ...profile } : user;
  const banner = (_a = profile == null ? void 0 : profile.banner) != null ? _a : user.banner;
  const member = guildId ? GuildMemberStore.getMember(guildId, userId) : null;
  const memberAvatar = member == null ? void 0 : member.avatar;
  const serverAvatar = guildId && memberAvatar ? icons.getGuildMemberAvatarURLSimple({
    userId,
    avatar: memberAvatar,
    guildId,
    canAnimate: true
  }) : null;
  return toTargets([
    { kind: "avatar", url: icons.getUserAvatarURL(merged, true), size: AVATAR_SIZE },
    {
      kind: "banner",
      url: icons.getUserBannerURL({ id: userId, banner, canAnimate: true }),
      size: BANNER_SIZE
    },
    { kind: "serverAvatar", url: serverAvatar, size: AVATAR_SIZE }
  ]);
}
function getGuildTargets(icons, guild) {
  const { id, icon, banner } = guild;
  return toTargets([
    {
      kind: "serverIcon",
      url: icon ? icons.getGuildIconURL({ id, icon, canAnimate: true }) : null,
      size: AVATAR_SIZE
    },
    {
      kind: "serverBanner",
      url: banner ? icons.getGuildBannerURL(guild, true) : null,
      size: BANNER_SIZE
    }
  ]);
}
function getChannelTargets(icons, channel) {
  return toTargets([
    {
      kind: "groupIcon",
      url: channel.icon ? icons.getChannelIconURL(channel) : null,
      size: AVATAR_SIZE
    }
  ]);
}
function getSheetTargets(icons, sheet) {
  if (!sheet) return [];
  return sheet.kind === "guild" ? getGuildTargets(icons, sheet.guild) : getUserTargets(icons, sheet.userId, sheet.guildId);
}

// unbound:packages/plugins/view-icons/i18n/en-US.json
var en_US_default = {
  UNABLE_TO_OPEN: "Unable to open {image, select, avatar {avatar} banner {banner} serverAvatar {server avatar} serverIcon {server icon} serverBanner {server banner} other {group DM icon}}.",
  VIEW_AVATAR: "View Avatar",
  VIEW_BANNER: "View Banner",
  VIEW_GROUP_ICON: "View Group DM Icon",
  VIEW_ICONS: "View Icons",
  VIEW_SERVER_AVATAR: "View Server Avatar",
  VIEW_SERVER_BANNER: "View Server Banner",
  VIEW_SERVER_ICON: "View Server Icon"
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.view-icons");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/view-icons/src/lib/open-image.ts
var import_api3 = require("@unbound-app/api");
var import_react_native = require("react-native");

// unbound:packages/plugins/view-icons/src/lib/image-url.ts
function normalizeImageUrl(source, size) {
  if (source.startsWith("data:")) return source;
  const url = new URL(source, "https://discord.com");
  const animated = url.searchParams.get("animated") === "true" || /\/a_[^/]+\.(?:png|jpe?g|webp|gif)$/i.test(url.pathname);
  url.searchParams.set("size", String(size));
  const extension = animated ? ".gif" : ".webp";
  const resized = new URL(
    `${url.pathname.replace(/\.(?:png|jpe?g|webp|gif)$/i, extension)}${url.search}${url.hash}`,
    url.origin
  );
  return resized.toString();
}

// unbound:packages/plugins/view-icons/src/lib/open-image.ts
function openImage(target) {
  const uri = normalizeImageUrl(target.url, 4096);
  function open(width, height) {
    try {
      import_components2.Media.openMediaModal({
        initialIndex: 0,
        initialSources: [{ uri, sourceURI: uri, width, height }]
      });
    } catch (e) {
      import_api3.toasts.show({
        title: messages.VIEW_ICONS,
        content: format("UNABLE_TO_OPEN", { image: target.kind })
      });
    }
  }
  function openAtDefaultSize() {
    open(target.size.width, target.size.height);
  }
  try {
    import_react_native.Image.getSize(uri, open, openAtDefaultSize);
  } catch (e) {
    openAtDefaultSize();
  }
}

// unbound:packages/plugins/view-icons/src/lib/labels.ts
function viewLabel(kind) {
  switch (kind) {
    case "avatar":
      return messages.VIEW_AVATAR;
    case "banner":
      return messages.VIEW_BANNER;
    case "serverAvatar":
      return messages.VIEW_SERVER_AVATAR;
    case "serverIcon":
      return messages.VIEW_SERVER_ICON;
    case "serverBanner":
      return messages.VIEW_SERVER_BANNER;
    case "groupIcon":
      return messages.VIEW_GROUP_ICON;
  }
}

// unbound:packages/plugins/view-icons/src/patches/action-sheets.tsx
function patchActionSheets() {
  const { ActionSheets } = import_api4.metro.api;
  const icons = IconUtils;
  if (!ActionSheets || !icons || !import_components2.Media) {
    logger.warn("Action sheets skipped: Discord moved ActionSheets, IconUtils or Media.");
    return;
  }
  const sheetTargets = () => getSheetTargets(icons, openedSheet.current);
  const patchedHolders = /* @__PURE__ */ new WeakSet();
  function addRows(result, sheetKey) {
    var _a;
    const group = findElement(
      result,
      (element) => getElementName(element) === "ActionSheetRowGroup"
    );
    const rows = (_a = group == null ? void 0 : group.props) == null ? void 0 : _a.children;
    if (!Array.isArray(rows)) return;
    const ActionSheetRow = getActionSheetRow();
    const iconId = import_api4.assets.getIdByName("ImageIcon");
    const added = [];
    for (const target of sheetTargets()) {
      const label = viewLabel(target.kind);
      const key = `unbound-view-icons-${target.kind}`;
      if (rows.some((row) => isElementNode(row) && row.key === key)) {
        continue;
      }
      added.push(
        /* @__PURE__ */ React.createElement(
          ActionSheetRow,
          {
            key,
            label,
            icon: iconId != null ? /* @__PURE__ */ React.createElement(ActionSheetRow.Icon, { source: iconId }) : void 0,
            onPress: () => {
              ActionSheets.hideActionSheet(sheetKey);
              openImage(target);
            }
          }
        )
      );
    }
    rows.splice(1, 0, ...added);
  }
  function createRenderer(sheetKey) {
    const wrappers = /* @__PURE__ */ new WeakMap();
    const wrapped = /* @__PURE__ */ new WeakSet();
    function wrap(type, depth) {
      let wrapper = wrappers.get(type);
      if (!wrapper) {
        wrapper = (...args) => render(type(...args), depth + 1);
        wrappers.set(type, wrapper);
        wrapped.add(wrapper);
      }
      return wrapper;
    }
    function patchSection(element, depth) {
      if (typeof element.type === "function") {
        if (!wrapped.has(element.type)) element.type = wrap(element.type, depth);
        return;
      }
      const target = findRenderTarget(element, "type");
      if (!target || patchedHolders.has(target.holder)) return;
      patchedHolders.add(target.holder);
      import_api4.patcher.after(target.holder, target.key, ({ result }) => render(result, depth + 1));
    }
    function patchSections(node, depth) {
      var _a, _b;
      if (depth >= 15 || !isElementNode(node)) return;
      if (Array.isArray(node)) {
        for (const child of node) patchSections(child, depth + 1);
        return;
      }
      if (SHEET_SECTIONS.has((_a = getElementName(node)) != null ? _a : "")) {
        patchSection(node, depth);
      }
      patchSections((_b = node.props) == null ? void 0 : _b.children, depth + 1);
    }
    function render(result, depth = 0) {
      addRows(result, sheetKey);
      patchSections(result, depth);
      return result;
    }
    return render;
  }
  patchLazySheets(import_api4.patcher, ActionSheets, (key, props) => {
    const sheet = toOpenedSheet(key, props);
    if (sheet === void 0) return;
    openedSheet.current = sheet;
    const render = createRenderer(key);
    return (result) => render(result);
  });
}

// unbound:packages/plugins/view-icons/src/patches/context-menus.ts
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins/view-icons/src/components/view-icon.tsx
var import_api5 = require("@unbound-app/api");

// unbound:packages/plugins/view-icons/src/components/view-icon.style.ts
var import_components3 = require("@unbound-app/api/metro/components");
var view_icon_style_default = import_components3.Discord.createStyles(() => ({
  icon: {
    color: Theme.colors.TEXT_DEFAULT
  }
}));

// unbound:packages/plugins/view-icons/src/components/view-icon.tsx
function ViewIcon() {
  const styles = view_icon_style_default();
  const { Svg, Path } = import_api5.metro.common.SVG;
  return /* @__PURE__ */ React.createElement(Svg, { width: 20, height: 20, viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement(
    Path,
    {
      fill: styles.icon.color,
      d: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Zm0 16H5V5h14v14ZM8.5 13.5 11 16.51 14.5 12 19 18H5l3.5-4.5ZM8 10.5A1.5 1.5 0 1 0 8 7.5a1.5 1.5 0 0 0 0 3Z"
    }
  ));
}
var view_icon_default = ViewIcon;

// unbound:packages/plugins-shared/src/context-menus/profile-menu.ts
var import_api6 = require("@unbound-app/api");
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
    const { i18n } = import_api6.metro.common;
    const message = (_a = i18n.t) == null ? void 0 : _a[id];
    return message === void 0 ? english : i18n.intl.formatToPlainString(message, {});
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

// unbound:packages/plugins/view-icons/src/patches/context-menus.ts
function resolveTargets(icons, menu, opened) {
  var _a, _b, _c, _d, _e, _f, _g;
  const { context = {} } = menu;
  const key = asId(menu.key);
  const profile = (opened == null ? void 0 : opened.kind) === "profile" ? opened : void 0;
  const guildId = (_b = (_a = asId(menu.guildId)) != null ? _a : asId(context.guildId)) != null ? _b : profile == null ? void 0 : profile.guildId;
  const guild = (_c = menu.guild) != null ? _c : key ? GuildStore.getGuild(key) : void 0;
  if (guild) return getGuildTargets(icons, guild);
  const userId = (_d = asId(menu.userId)) != null ? _d : asId(context.userId);
  const user = (_f = (_e = menu.user) != null ? _e : userId ? UserStore.getUser(userId) : void 0) != null ? _f : key ? UserStore.getUser(key) : void 0;
  if (user) return getUserTargets(icons, user.id, guildId);
  const channel = (_g = menu.channel) != null ? _g : key ? ChannelStore.getChannel(key) : void 0;
  if (channel == null ? void 0 : channel.icon) return getChannelTargets(icons, channel);
  return profile && profile_menu_default(menu.items) ? getUserTargets(icons, profile.userId, guildId) : [];
}
function patchContextMenus() {
  const ContextMenus = import_api7.metro.findByProps("showContextMenu", "hideContextMenu");
  const icons = IconUtils;
  if (!ContextMenus || !icons || !import_components2.Media || !Theme) {
    logger.warn(
      "Context menus skipped: Discord moved ContextMenus, IconUtils, Media or Theme."
    );
    return;
  }
  import_api7.patcher.before(
    ContextMenus,
    "showContextMenu",
    ({ args: [menu] }) => {
      const items = menu == null ? void 0 : menu.items;
      if (!menu || !items) return;
      for (const target of resolveTargets(icons, menu, openedSheet.current)) {
        const label = viewLabel(target.kind);
        if (items.some((item) => item.label === label)) {
          continue;
        }
        items.push({
          label,
          IconComponent: view_icon_default,
          action: () => {
            ContextMenus.hideContextMenu();
            openImage(target);
          }
        });
      }
    }
  );
}

// unbound:packages/plugins/view-icons/src/index.tsx
function start() {
  patchActionSheets();
  patchContextMenus();
}
function stop() {
  import_api8.patcher.unpatchAll();
}
