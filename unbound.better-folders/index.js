/* ZCord build of the Unbound plugin "Better Folders" (better-folders) v1.1.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/better-folders
 * Copyright the plugin's authors (Juby210, AutumnVN, Nuckyz, fres, sadan, adrian).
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

// zc-virtual:zc-entry:better-folders
var zc_entry_better_folders_exports = {};
__export(zc_entry_better_folders_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_better_folders_exports);

// unbound:packages/plugins/better-folders/src/index.tsx
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins/better-folders/src/patches.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/better-folders/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  autoCollapse: import_schema.setting.boolean({
    default: true,
    title: "AUTO_COLLAPSE",
    subtitle: "AUTO_COLLAPSE_SUBTITLE"
  }),
  hideIcons: import_schema.setting.boolean({
    default: false,
    title: "HIDE_ICONS",
    subtitle: "HIDE_ICONS_SUBTITLE"
  }),
  folderIcons: import_schema.setting.string({ default: "", hidden: true })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.better-folders", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/better-folders/i18n/en-US.json
var en_US_default = {
  AUTO_COLLAPSE: "Close other folders",
  AUTO_COLLAPSE_SUBTITLE: "Opening a server folder closes the ones that are open.",
  HIDE_ICONS: "Hide server icons on closed folders",
  HIDE_ICONS_SUBTITLE: "A closed folder shows a folder icon in its color instead of its servers.",
  SET_FOLDER_ICON: "Set Folder Icon",
  REMOVE_FOLDER_ICON: "Remove Folder Icon",
  FOLDER_ICON_FAILED: "Couldn't set the folder icon."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.better-folders");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/better-folders/src/patches.ts
var import_react = require("react");
var import_react_native = require("react-native");

// unbound:packages/plugins/better-folders/src/lib/folder-icons.ts
var isFolderIcons = (value) => typeof value === "object" && value !== null && !Array.isArray(value) && Object.values(value).every((icon) => typeof icon === "string");
function parseFolderIcons(saved) {
  if (!saved) return {};
  try {
    const icons = JSON.parse(saved);
    return isFolderIcons(icons) ? icons : {};
  } catch (e) {
    return {};
  }
}
function withCustomIcon(saved, folderId, uri) {
  const { [folderId]: _previous, ...icons } = parseFolderIcons(saved);
  return JSON.stringify(uri ? { ...icons, [folderId]: uri } : icons);
}
function photoUri(base64, type = "image/jpeg") {
  return `data:${type};base64,${base64}`;
}

// unbound:packages/plugins/better-folders/src/lib/folders.ts
var BLURPLE = 5793266;
function othersToClose(opened, expanded) {
  return [...expanded].filter((folderId) => String(folderId) !== String(opened));
}
function withFolderIcon(items, color) {
  if (!items.some((item) => item.type === "preview")) return items;
  const tintColor = `#${(color != null ? color : BLURPLE).toString(16).padStart(6, "0")}`;
  return items.map(
    (item) => item.type === "preview" ? { type: "icon", tintStyle: { tintColor } } : item
  );
}

// unbound:packages/plugins/better-folders/src/lib/pick-icon.ts
var import_api = require("@unbound-app/api");
var ICON_SIDE = 256;
async function pickFolderIcon() {
  var _a, _b;
  const ImagePicker = import_api.metro.findByProps("launchImageLibraryAsync");
  if (typeof (ImagePicker == null ? void 0 : ImagePicker.launchImageLibraryAsync) !== "function") {
    throw new Error("Discord's photo picker is unavailable.");
  }
  const result = await ImagePicker.launchImageLibraryAsync({
    includeBase64: true,
    mediaType: "photo",
    selectionLimit: 1,
    maxWidth: ICON_SIDE,
    maxHeight: ICON_SIDE
  });
  if (result.errorCode) throw new Error(result.errorMessage || result.errorCode);
  const asset = (_a = result.assets) == null ? void 0 : _a[0];
  return (asset == null ? void 0 : asset.base64) ? photoUri(asset.base64, (_b = asset.mimeType) != null ? _b : asset.type) : void 0;
}

// unbound:packages/plugins/better-folders/src/patches.ts
var CUSTOM_ICON = "better-folders-icon";
var isItemsElement = (node) => (0, import_react.isValidElement)(node) && Array.isArray(node.props.items);
function closeOthers({ folderId }) {
  const Folders = import_api2.flux.getStore("ExpandedGuildFolder");
  if (folderId == null || !Folders.isFolderExpanded(folderId)) return;
  queueMicrotask(() => {
    for (const other of othersToClose(folderId, Folders.getExpandedFolders())) {
      void import_api2.flux.dispatch({
        type: "SET_GUILD_FOLDER_EXPANDED",
        folderId: other,
        expanded: false
      });
    }
  });
}
function listenForOpenedFolders() {
  if (!settings.autoCollapse) return;
  import_api2.flux.onAction("TOGGLE_GUILD_FOLDER_EXPAND", (action) => closeOthers(action));
  import_api2.flux.onAction("SET_GUILD_FOLDER_EXPANDED", (action) => {
    if (action.expanded) closeOthers(action);
  });
}
function showCustomIcon(content, uri) {
  const renderItem = content.props.renderItem;
  if (!renderItem) return;
  content.props.items = [{ type: CUSTOM_ICON }];
  content.props.renderItem = (state, item, ...rest) => item.type === CUSTOM_ICON ? (0, import_react.createElement)(import_react_native.Image, {
    key: CUSTOM_ICON,
    source: { uri },
    style: { width: "100%", height: "100%" }
  }) : renderItem(state, item, ...rest);
}
function patchClosedFolders() {
  var _a;
  const Folder = (_a = import_api2.metro.findByFilePath(
    "modules/guilds_bar/native/GuildsBarGuildFolder.tsx"
  )) == null ? void 0 : _a.default;
  if (typeof (Folder == null ? void 0 : Folder.type) !== "function") {
    logger.warn("Hidden folder icons skipped: Discord moved GuildsBarGuildFolder.");
    return;
  }
  import_api2.patcher.react.after(Folder, "type", ({ props, result }) => {
    const { id, expanded, color } = props;
    const folderIcons = useSetting("folderIcons");
    const hideIcons = useSetting("hideIcons");
    if (expanded) return result;
    const content = import_api2.utils.react.findInTree(result, isItemsElement);
    if (!content) return result;
    const icon = id == null ? void 0 : parseFolderIcons(folderIcons)[String(id)];
    if (icon) showCustomIcon(content, icon);
    else if (hideIcons) content.props.items = withFolderIcon(content.props.items, color);
    return result;
  });
}
function saveFolderIcon(folderId, uri) {
  settings.folderIcons = withCustomIcon(settings.folderIcons, folderId, uri);
}
async function setFolderIcon(folderId) {
  try {
    const uri = await pickFolderIcon();
    if (uri) saveFolderIcon(folderId, uri);
  } catch (error) {
    logger.error(`Failed to set folder icon ${folderId}:`, error);
    import_api2.toasts.show({ title: addon.name, content: messages.FOLDER_ICON_FAILED });
  }
}
function folderMenuId(menu) {
  const key = menu.key;
  if (typeof key !== "string" && typeof key !== "number") return void 0;
  const folders = import_api2.flux.getStore("SortedGuild").getGuildFolders();
  return folders.some(
    (folder) => folder.folderId != null && String(folder.folderId) === String(key)
  ) ? String(key) : void 0;
}
function patchFolderMenus() {
  var _a, _b;
  const ContextMenus = import_api2.metro.findByProps(
    "showContextMenu",
    "hideContextMenu"
  );
  const ImageIcon = (_a = import_api2.metro.findByProps("ImageIcon")) == null ? void 0 : _a.ImageIcon;
  const TrashIcon = (_b = import_api2.metro.findByProps("TrashIcon")) == null ? void 0 : _b.TrashIcon;
  if (!ContextMenus || !ImageIcon || !TrashIcon) {
    logger.warn(
      "Folder icon items skipped: Discord moved showContextMenu, ImageIcon or TrashIcon."
    );
    return;
  }
  import_api2.patcher.before(ContextMenus, "showContextMenu", ({ args: [menu] }) => {
    const folderId = menu && Array.isArray(menu.items) ? folderMenuId(menu) : void 0;
    if (!(menu == null ? void 0 : menu.items) || !folderId) return;
    if (menu.items.some((item) => item.label === messages.SET_FOLDER_ICON)) return;
    menu.items.push({
      label: messages.SET_FOLDER_ICON,
      IconComponent: ImageIcon,
      action: () => {
        ContextMenus.hideContextMenu();
        void setFolderIcon(folderId);
      }
    });
    if (!parseFolderIcons(settings.folderIcons)[folderId]) return;
    menu.items.push({
      label: messages.REMOVE_FOLDER_ICON,
      IconComponent: TrashIcon,
      action: () => {
        ContextMenus.hideContextMenu();
        saveFolderIcon(folderId, void 0);
      }
    });
  });
}

// unbound:packages/plugins/better-folders/src/index.tsx
function start() {
  listenForOpenedFolders();
  patchClosedFolders();
  patchFolderMenus();
}
function stop() {
  import_api3.patcher.unpatchAll();
}

// zc-virtual:zc-entry:better-folders
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
