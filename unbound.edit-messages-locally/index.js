/* ZCord build of the Unbound plugin "Edit Messages Locally" (edit-messages-locally) v1.1.3.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/edit-messages-locally
 * Copyright the plugin's authors (mantikafasi, adrian).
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

// zc-virtual:zc-entry:edit-messages-locally
var zc_entry_edit_messages_locally_exports = {};
__export(zc_entry_edit_messages_locally_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_edit_messages_locally_exports);

// unbound:packages/plugins/edit-messages-locally/src/index.tsx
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
var patch_lazy_sheets_default = patchLazySheets;

// unbound:packages/plugins-shared/src/action-sheets/action-sheet-row.ts
var import_components = require("@unbound-app/api/metro/components");
function getActionSheetRow() {
  return import_components.BottomSheets.ActionSheetRow;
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
var import_react = require("react");
var UNBOUND_SECTION_KEY = "unbound-sheet-rows";
var MAX_DEPTH2 = 15;
function placeAfter(node, target, section, depth = 0) {
  if (depth > MAX_DEPTH2 || !isElementNode(node)) return false;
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
    group.type = import_react.Fragment;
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
  const section = (0, import_react.createElement)(Group, { key: UNBOUND_SECTION_KEY, hasIcons: true, children });
  if (placeAfter(result, group, section) || wrapWithSection(group, section)) return children;
  return Array.isArray((_b = group.props) == null ? void 0 : _b.children) ? group.props.children : void 0;
}

// unbound:packages/plugins-shared/src/action-sheets/sheet-rows.ts
var import_api2 = require("@unbound-app/api");
var import_react2 = require("react");
function insertSheetRows(result, specs) {
  if (!specs.length) return;
  const ActionSheetRow = getActionSheetRow();
  const rows = sectionRows(result, ActionSheetRow.Group);
  if (!rows) return;
  for (const spec of specs) {
    if (rows.some((row) => isElementNode(row) && row.key === spec.key)) {
      continue;
    }
    const icon = import_api2.assets.getIdByName(spec.icon);
    rows.push(
      (0, import_react2.createElement)(ActionSheetRow, {
        key: spec.key,
        label: spec.label,
        icon: icon ? (0, import_react2.createElement)(ActionSheetRow.Icon, { source: icon }) : void 0,
        onPress: spec.onPress
      })
    );
  }
}

// unbound:packages/plugins-shared/src/metro/message-rows.ts
var import_api3 = require("@unbound-app/api");
function rowCall(input, options) {
  var _a;
  return {
    input: input != null ? input : void 0,
    message: (_a = input == null ? void 0 : input.message) != null ? _a : void 0,
    options: options && typeof options === "object" ? options : void 0
  };
}
function onMessageRow(handlers) {
  const { before, after, feature = "Message rows" } = handlers;
  const unpatches = [];
  const MessageRowData = import_api3.metro.findByProps("generateMessageRowData");
  if (!MessageRowData) {
    logger.warn(`${feature} skipped: Discord moved generateMessageRowData.`);
    return () => void 0;
  }
  if (before) {
    unpatches.push(
      import_api3.patcher.before(MessageRowData, "generateMessageRowData", ({ args }) => {
        var _a, _b;
        const [input, options, ...rest] = args;
        const replacement = before(rowCall(input, options));
        if (!replacement) return;
        return [(_a = replacement.input) != null ? _a : input, (_b = replacement.options) != null ? _b : options, ...rest];
      })
    );
  }
  if (after) {
    unpatches.push(
      import_api3.patcher.after(MessageRowData, "generateMessageRowData", ({ args, result }) => {
        var _a;
        const [input, options] = args;
        after({
          ...rowCall(input, options),
          row: (_a = result == null ? void 0 : result.message) != null ? _a : void 0,
          rowData: result != null ? result : void 0
        });
      })
    );
  }
  return () => {
    for (const unpatch of unpatches) unpatch();
  };
}

// unbound:packages/plugins/edit-messages-locally/i18n/en-US.json
var en_US_default = {
  EDIT_LOCALLY: "Edit Locally",
  EDIT_LOCALLY_TITLE: "Edit locally",
  EDIT_LOCALLY_HELP: "Only you see this text, and only on this device. The message stays the same on Discord.",
  SAVE: "Save",
  RESTORE: "Restore original",
  SAVED: "Saved your local edit.",
  RESTORED: "Restored the original message."
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.edit-messages-locally");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/edit-messages-locally/src/patches.ts
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins/edit-messages-locally/src/components/edit-dialog.tsx
var import_react_native = require("react-native");
var import_components3 = require("@unbound-app/api/metro/components");
var import_api6 = require("@unbound-app/api");
var import_react3 = require("react");

// unbound:packages/plugins/edit-messages-locally/src/lib/store.ts
var import_api4 = require("@unbound-app/api");

// unbound:packages/plugins/edit-messages-locally/src/lib/edits.ts
function parseEdits(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry) => /^\d{17,20}$/.test(entry[0]) && typeof entry[1] === "string"
    )
  );
}
function withEdit(edits, messageId, text, original) {
  const { [messageId]: _previous, ...rest } = edits;
  return text.trim() && text !== original ? { ...rest, [messageId]: text } : rest;
}

// unbound:packages/plugins/edit-messages-locally/src/lib/store.ts
var KEY = "edits";
var bucket = import_api4.storage.getBucket();
function getEdits() {
  return parseEdits(bucket.get(KEY, {}));
}
function saveEdits(edits) {
  bucket.set(KEY, edits);
}

// unbound:packages/plugins/edit-messages-locally/src/lib/redraw.ts
var import_api5 = require("@unbound-app/api");
var pending = /* @__PURE__ */ new Set();
function takeRedraw(messageId) {
  return pending.delete(messageId);
}
function redrawMessage(channelId, messageId) {
  const message = import_api5.flux.getStore("Message").getMessage(
    channelId,
    messageId
  );
  if (!message) return;
  pending.add(messageId);
  void import_api5.flux.dispatch({
    type: "MESSAGE_UPDATE",
    message: {
      id: messageId,
      channel_id: channelId,
      content: message.content,
      author: message.author
    }
  });
}

// unbound:packages/plugins/edit-messages-locally/src/components/edit-dialog.style.ts
var import_components2 = require("@unbound-app/api/metro/components");
var edit_dialog_style_default = import_components2.Discord.createStyles({
  content: {
    gap: 12,
    marginTop: 4
  }
});

// unbound:packages/plugins/edit-messages-locally/src/components/edit-dialog.tsx
function textOf(change) {
  return typeof change === "string" ? change : change.nativeEvent.text;
}
function EditDialog({ channelId, messageId, original, dismiss }) {
  const styles = edit_dialog_style_default();
  const saved = getEdits()[messageId];
  const [text, setText] = (0, import_react3.useState)(saved != null ? saved : original);
  function save(next) {
    saveEdits(withEdit(getEdits(), messageId, next, original));
    redrawMessage(channelId, messageId);
    import_api6.toasts.success(next === original ? "RESTORED" : "SAVED");
    dismiss();
  }
  return /* @__PURE__ */ React.createElement(import_react_native.View, { style: styles.content }, /* @__PURE__ */ React.createElement(
    import_components3.Discord.TextArea,
    {
      value: text,
      autoFocus: true,
      autoCorrect: false,
      onChange: (change) => setText(textOf(change))
    }
  ), /* @__PURE__ */ React.createElement(
    import_components3.Discord.Button,
    {
      text: messages.SAVE,
      variant: "primary",
      disabled: !text.trim(),
      onPress: () => save(text)
    }
  ), saved === void 0 ? null : /* @__PURE__ */ React.createElement(
    import_components3.Discord.Button,
    {
      text: messages.RESTORE,
      variant: "secondary",
      onPress: () => save(original)
    }
  ));
}
function openEditDialog(target) {
  import_api6.dialogs.showDialog({
    title: messages.EDIT_LOCALLY_TITLE,
    body: messages.EDIT_LOCALLY_HELP,
    content: ({ dismiss }) => /* @__PURE__ */ React.createElement(EditDialog, { ...target, dismiss }),
    cancel: true
  });
}

// unbound:packages/plugins/edit-messages-locally/src/patches.ts
var CHANGE_TYPE_NONE = 0;
var CHANGE_TYPE_UPDATE = 2;
function patchMessageRows() {
  onMessageRow({
    feature: "Local edits",
    before({ input, message }) {
      const edit = (message == null ? void 0 : message.id) ? getEdits()[message.id] : void 0;
      if (!input || edit === void 0 || typeof (message == null ? void 0 : message.set) !== "function")
        return void 0;
      return { input: { ...input, message: message.set("content", edit) } };
    }
  });
}
function patchChangeType() {
  var _a;
  const ChatManager = import_api7.metro.findByName("ChatManager");
  if (typeof ((_a = ChatManager == null ? void 0 : ChatManager.prototype) == null ? void 0 : _a.determineChangeType) !== "function") {
    logger.warn("Instant local edits skipped: Discord moved ChatManager.determineChangeType.");
    return;
  }
  import_api7.patcher.after(ChatManager.prototype, "determineChangeType", ({ args: [input], result }) => {
    var _a2;
    const messageId = (_a2 = input == null ? void 0 : input.message) == null ? void 0 : _a2.id;
    if (result !== CHANGE_TYPE_NONE || !messageId || !takeRedraw(messageId)) return;
    return CHANGE_TYPE_UPDATE;
  });
}
function patchActionSheets() {
  const { ActionSheets } = import_api7.metro.api;
  if (!ActionSheets) {
    logger.warn("Edit Locally row skipped: Discord moved ActionSheets.");
    return;
  }
  patch_lazy_sheets_default(import_api7.patcher, ActionSheets, (key, props) => {
    var _a;
    const { id: messageId, channel_id: channelId, content } = (_a = props.message) != null ? _a : {};
    if (!key.endsWith("MessageLongPressActionSheet") || !messageId || !channelId) return;
    return (result) => {
      insertSheetRows(result, [
        {
          key: "unbound-edit-locally",
          label: messages.EDIT_LOCALLY,
          icon: "PencilIcon",
          onPress: () => {
            ActionSheets.hideActionSheet(key);
            openEditDialog({ channelId, messageId, original: content != null ? content : "" });
          }
        }
      ]);
      return result;
    };
  });
}

// unbound:packages/plugins/edit-messages-locally/src/index.tsx
function start() {
  patchMessageRows();
  patchChangeType();
  patchActionSheets();
}
function stop() {
  import_api8.patcher.unpatchAll();
}
