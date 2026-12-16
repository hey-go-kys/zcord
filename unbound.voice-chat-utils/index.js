/* ZCord build of the Unbound plugin "Voice Chat Utils" (voice-chat-utils) v1.0.3.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/voice-chat-utils
 * Copyright the plugin's authors (D3SOX, nickwoah, adrian).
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

// zc-virtual:zc-entry:voice-chat-utils
var zc_entry_voice_chat_utils_exports = {};
__export(zc_entry_voice_chat_utils_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_voice_chat_utils_exports);

// unbound:packages/plugins/voice-chat-utils/src/index.tsx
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

// unbound:packages/plugins-shared/src/action-sheets/action-sheet-row.ts
var import_components = require("@unbound-app/api/metro/components");
function getActionSheetRow() {
  return import_components.BottomSheets.ActionSheetRow;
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

// unbound:packages/plugins/voice-chat-utils/src/patches.ts
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins/voice-chat-utils/i18n/en-US.json
var en_US_default = {
  DISCONNECT_ALL: "Disconnect Everyone",
  MUTE_ALL: "Server Mute Everyone",
  UNMUTE_ALL: "Server Unmute Everyone",
  DEAFEN_ALL: "Server Deafen Everyone",
  UNDEAFEN_ALL: "Server Undeafen Everyone",
  MOVE_ALL: "Move Everyone",
  MOVE_TO: "Move everyone to\u2026",
  CONFIRM_TITLE: "{action}?",
  CONFIRM_BODY: "This applies to {count, plural, one {# person} other {# people}} in {channel}, not you.",
  CONFIRM: "Do It",
  DONE: "Done: {count, plural, one {# person} other {# people}}.",
  PARTLY_DONE: "Done for {done} of {count}; Discord refused the rest."
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.voice-chat-utils");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/voice-chat-utils/src/lib/actions.ts
var ACTIONS = [
  {
    key: "disconnect",
    label: "DISCONNECT_ALL",
    icon: "PhoneHangUpIcon",
    permission: "MOVE_MEMBERS",
    body: { channel_id: null }
  },
  {
    key: "mute",
    label: "MUTE_ALL",
    icon: "MicrophoneSlashIcon",
    permission: "MUTE_MEMBERS",
    body: { mute: true }
  },
  {
    key: "unmute",
    label: "UNMUTE_ALL",
    icon: "MicrophoneIcon",
    permission: "MUTE_MEMBERS",
    body: { mute: false }
  },
  {
    key: "deafen",
    label: "DEAFEN_ALL",
    icon: "HeadphonesSlashIcon",
    permission: "DEAFEN_MEMBERS",
    body: { deaf: true }
  },
  {
    key: "undeafen",
    label: "UNDEAFEN_ALL",
    icon: "HeadphonesIcon",
    permission: "DEAFEN_MEMBERS",
    body: { deaf: false }
  }
];
var VOICE_TYPES = /* @__PURE__ */ new Set([2, 13]);
function targetsOf(states, me) {
  const ids = Object.values(states).map((state) => state == null ? void 0 : state.userId).filter((id) => typeof id === "string" && id !== me);
  return [...new Set(ids)];
}
async function runSequentially(ids, edit, pauseMs = 300) {
  let done = 0;
  for (const [index, id] of ids.entries()) {
    if (index > 0) await new Promise((resolve) => setTimeout(resolve, pauseMs));
    try {
      await edit(id);
      done++;
    } catch (error) {
      logger.warn(`Failed to change voice member ${id}:`, error);
    }
  }
  return done;
}

// unbound:packages/plugins/voice-chat-utils/src/lib/members.ts
var import_api3 = require("@unbound-app/api");
function channelOf(channelId) {
  return import_api3.flux.getStore("Channel").getChannel(channelId);
}
function voiceStatesOf(channelId) {
  var _a, _b;
  return (_b = (_a = import_api3.metro.findByProps("getVoiceStatesForChannel")) == null ? void 0 : _a.getVoiceStatesForChannel(channelId)) != null ? _b : {};
}
function otherVoiceChannels(guildId, exceptId) {
  var _a, _b;
  const channels = (_a = import_api3.metro.findByProps("getChannels", "getDefaultChannel")) == null ? void 0 : _a.getChannels(guildId);
  return ((_b = channels == null ? void 0 : channels.VOCAL) != null ? _b : []).map(({ channel }) => channel).filter((channel) => channel.id !== exceptId);
}
function canIn(permission, channel) {
  const bits = import_api3.metro.common.Constants.Permissions[permission];
  const store = import_api3.flux.getStore("Permission");
  return bits !== void 0 && store.can(bits, channel);
}
function editMember(guildId, userId, body) {
  return import_api3.metro.common.REST.patch({ url: `/guilds/${guildId}/members/${userId}`, body });
}

// unbound:packages/plugins-shared/src/action-sheets/open-sheet.ts
var import_api4 = require("@unbound-app/api");
function openSheet(key, Sheet, props) {
  const { ActionSheets } = import_api4.metro.api;
  ActionSheets.openLazy(Promise.resolve({ default: Sheet }), key, {
    ...props,
    onClose: () => ActionSheets.hideActionSheet(key)
  });
}

// unbound:packages/plugins/voice-chat-utils/src/components/move-sheet.tsx
var import_components2 = require("@unbound-app/api/metro/components");
var import_api6 = require("@unbound-app/api");

// unbound:packages/plugins/voice-chat-utils/src/lib/run.ts
var import_api5 = require("@unbound-app/api");
async function runOnEveryone(channel, label, body, me) {
  var _a, _b;
  const guildId = channel.guild_id;
  const ids = targetsOf(voiceStatesOf(channel.id), me);
  if (!guildId || !ids.length) return;
  const confirmed = await import_api5.dialogs.confirm("CONFIRM_TITLE", {
    titleVars: { action: (_a = messages[label]) != null ? _a : label },
    body: "CONFIRM_BODY",
    bodyVars: { count: ids.length, channel: (_b = channel.name) != null ? _b : "" },
    confirm: "CONFIRM",
    destructive: true
  });
  if (!confirmed) return;
  const done = await runSequentially(ids, (id) => editMember(guildId, id, body));
  import_api5.toasts.show({
    title: addon.name,
    content: done === ids.length ? format("DONE", { count: done }) : format("PARTLY_DONE", { done, count: ids.length })
  });
}

// unbound:packages/plugins/voice-chat-utils/src/components/move-sheet.tsx
function MoveSheet({ channel, me, onClose }) {
  const ActionSheetRow = getActionSheetRow();
  const icon = import_api6.assets.getIdByName("VoiceNormalIcon");
  const targets = channel.guild_id ? otherVoiceChannels(channel.guild_id, channel.id) : [];
  return /* @__PURE__ */ React.createElement(import_components2.Discord.ActionSheet, null, /* @__PURE__ */ React.createElement(
    import_components2.Discord.Text,
    {
      variant: "heading-lg/semibold",
      style: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12 }
    },
    messages.MOVE_TO
  ), /* @__PURE__ */ React.createElement(ActionSheetRow.Group, null, targets.map((target) => {
    var _a;
    return /* @__PURE__ */ React.createElement(
      ActionSheetRow,
      {
        key: target.id,
        label: (_a = target.name) != null ? _a : target.id,
        icon: icon ? /* @__PURE__ */ React.createElement(ActionSheetRow.Icon, { source: icon }) : void 0,
        onPress: () => {
          onClose();
          void runOnEveryone(channel, "MOVE_ALL", { channel_id: target.id }, me);
        }
      }
    );
  })));
}
function openMoveSheet(channel, me) {
  openSheet(`unbound-voice-chat-utils-move-${channel.id}`, MoveSheet, { channel, me });
}

// unbound:packages/plugins/voice-chat-utils/src/patches.ts
var CHANNEL_SHEETS = /^(?:Channel(?:LongPress)?ActionSheet)(?::|$)/i;
var open = null;
function sheetChannelId(key, props) {
  var _a, _b;
  if (!CHANNEL_SHEETS.test(key)) return void 0;
  const id = (_b = (_a = props == null ? void 0 : props.channel) == null ? void 0 : _a.id) != null ? _b : props == null ? void 0 : props.channelId;
  return typeof id === "string" ? id : void 0;
}
function currentUserId() {
  var _a, _b;
  return (_b = (_a = import_api7.flux.getStore("User").getCurrentUser()) == null ? void 0 : _a.id) != null ? _b : "";
}
function patchChannelSheets() {
  const { ActionSheets } = import_api7.metro.api;
  if (!ActionSheets) {
    logger.warn("Voice chat utils skipped: Discord moved ActionSheets.");
    return;
  }
  const renderer = createSheetRenderer(import_api7.patcher, (result) => {
    var _a;
    const channel = open ? channelOf(open.channelId) : void 0;
    const key = open == null ? void 0 : open.key;
    const me = currentUserId();
    if (!channel || !key || !VOICE_TYPES.has((_a = channel.type) != null ? _a : -1)) return;
    if (!targetsOf(voiceStatesOf(channel.id), me).length) return;
    const close = () => {
      var _a2;
      ActionSheets.hideActionSheet(key);
      (_a2 = ActionSheets.hideAllActionSheets) == null ? void 0 : _a2.call(ActionSheets);
    };
    const rows = ACTIONS.filter((action) => canIn(action.permission, channel)).map(
      (action) => ({
        key: `unbound-voice-chat-utils-${action.key}`,
        label: messages[action.label],
        icon: action.icon,
        onPress: () => {
          close();
          void runOnEveryone(channel, action.label, action.body, me);
        }
      })
    );
    if (canIn("MOVE_MEMBERS", channel)) {
      rows.push({
        key: "unbound-voice-chat-utils-move",
        label: messages.MOVE_ALL,
        icon: "ArrowsLeftRightIcon",
        onPress: () => {
          close();
          openMoveSheet(channel, me);
        }
      });
    }
    insertSheetRows(result, rows);
  });
  patchLazySheets(import_api7.patcher, ActionSheets, (key, props) => {
    const channelId = sheetChannelId(key, props);
    open = channelId ? { key, channelId } : null;
    return open ? renderer.render : void 0;
  });
}

// unbound:packages/plugins/voice-chat-utils/src/index.tsx
function start() {
  patchChannelSheets();
}
function stop() {
  import_api8.patcher.unpatchAll();
}
