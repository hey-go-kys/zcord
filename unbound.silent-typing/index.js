/* ZCord build of the Unbound plugin "Silent Typing" (silent-typing) v1.1.7.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/silent-typing
 * Copyright the plugin's authors (V, rini, Im_Banana, adrian).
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

// zc-virtual:zc-entry:silent-typing
var zc_entry_silent_typing_exports = {};
__export(zc_entry_silent_typing_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_silent_typing_exports);

// unbound:packages/plugins/silent-typing/src/index.tsx
var import_api10 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/composer/input-toggle.ts
var import_react_native3 = require("react-native");
var import_api8 = require("@unbound-app/api");
var import_react4 = require("react");
var import_native = require("@unbound-app/api/native");

// unbound:packages/plugins-shared/src/composer/composer-state.ts
var import_react_native = require("react-native");
var import_react = require("react");
var import_api = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/composer/composer-layout.ts
var SETTLE_CHARACTERS = 8;
var MIN_LINE_CHARACTERS = 12;
function composerState(draft, uploads, lineLength, previous) {
  if (!draft.trim() && uploads === 0) return "empty";
  if (lineLength < MIN_LINE_CHARACTERS || draft.includes("\n") || draft.length > lineLength) {
    return "crowded";
  }
  const settle = Math.min(SETTLE_CHARACTERS, Math.floor(lineLength / 4));
  if (previous === "crowded" && draft.length > lineLength - settle) return "crowded";
  return "short";
}

// unbound:packages/plugins-shared/src/composer/composer-state.ts
var CHANNEL_MESSAGE_DRAFT = 0;
var AVERAGE_CHARACTER_WIDTH = 8.5;
var RESERVED_WIDTH = 150;
var BUTTON_WIDTH = 40;
function charactersPerLine(buttonCount) {
  const width = import_react_native.Dimensions.get("window").width - RESERVED_WIDTH - buttonCount * BUTTON_WIDTH;
  return Math.max(0, Math.floor(width / AVERAGE_CHARACTER_WIDTH));
}
function buttonsFit(buttonCount) {
  return charactersPerLine(buttonCount) >= MIN_LINE_CHARACTERS;
}
function useDraft(channelId) {
  const DraftStore = import_api.flux.getStore("Draft");
  const EditStore = import_api.flux.getStore("EditMessage");
  const draft = import_api.flux.useStore(
    DraftStore,
    () => {
      var _a;
      return (_a = DraftStore.getDraft(channelId, CHANNEL_MESSAGE_DRAFT)) != null ? _a : "";
    },
    { deps: [channelId] }
  );
  const editing = import_api.flux.useStore(
    EditStore,
    () => {
      var _a;
      return (EditStore == null ? void 0 : EditStore.isEditingAny(channelId)) ? (_a = EditStore.getEditingTextValue(channelId)) != null ? _a : " " : void 0;
    },
    { deps: [channelId] }
  );
  return editing != null ? editing : draft;
}
function useComposerState(channelId, buttonCount = 0) {
  const UploadStore = import_api.flux.getStore("UploadAttachment");
  const draft = useDraft(channelId);
  const uploads = import_api.flux.useStore(
    UploadStore,
    () => {
      var _a;
      return (_a = UploadStore.getUploadCount(channelId, CHANNEL_MESSAGE_DRAFT)) != null ? _a : 0;
    },
    { deps: [channelId] }
  );
  const previous = (0, import_react.useRef)(void 0);
  previous.current = composerState(
    draft,
    uploads,
    charactersPerLine(buttonCount),
    previous.current
  );
  return previous.current;
}

// unbound:packages/plugins-shared/src/composer/input-toggle.style.ts
var import_components = require("@unbound-app/api/metro/components");
var import_api2 = require("@unbound-app/api");
var input_toggle_style_default = import_components.Discord.createStyles(() => {
  var _a, _b, _c, _d, _e, _f;
  const { Theme } = import_api2.metro.common;
  const mobile = (_a = Theme.modules) == null ? void 0 : _a.mobile;
  const size = (_b = mobile == null ? void 0 : mobile.CHAT_INPUT_ACTION_ICON_PIXEL_SIZE) != null ? _b : 20;
  return {
    button: {
      width: (_c = mobile == null ? void 0 : mobile.CHAT_INPUT_ACTION_BUTTON_SIZE) != null ? _c : 32,
      height: (_d = mobile == null ? void 0 : mobile.CHAT_INPUT_ACTION_BUTTON_SIZE) != null ? _d : 32,
      alignItems: "center",
      justifyContent: "center"
    },
    icon: {
      width: size,
      height: size,
      tintColor: (_e = Theme.colors) == null ? void 0 : _e.CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT
    },
    iconActive: {
      width: size,
      height: size,
      tintColor: (_f = Theme.colors) == null ? void 0 : _f.TEXT_BRAND
    }
  };
});

// unbound:packages/plugins-shared/src/composer/android/input-toggle.ts
var import_api6 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/composer/toggle-channel.ts
var import_api3 = require("@unbound-app/api");
function channelOf(props) {
  var _a, _b, _c;
  return (_c = (_b = (_a = props.channel) == null ? void 0 : _a.id) != null ? _b : import_api3.flux.getStore("SelectedChannel").getChannelId()) != null ? _c : void 0;
}

// unbound:packages/plugins-shared/src/composer/composer-stack.ts
var import_react2 = require("react");
var import_react_native2 = require("react-native");
var import_api5 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/composer/input-button.style.ts
var import_components2 = require("@unbound-app/api/metro/components");
var import_api4 = require("@unbound-app/api");
var input_button_style_default = import_components2.Discord.createStyles(() => {
  var _a, _b, _c, _d, _e, _f, _g;
  const { Theme } = import_api4.metro.common;
  const mobile = (_a = Theme.modules) == null ? void 0 : _a.mobile;
  return {
    button: {
      width: (_b = mobile == null ? void 0 : mobile.CHAT_INPUT_ACTION_BUTTON_SIZE) != null ? _b : 32,
      height: (_c = mobile == null ? void 0 : mobile.CHAT_INPUT_ACTION_BUTTON_SIZE) != null ? _c : 32,
      borderRadius: (_d = Theme.radii) == null ? void 0 : _d.sm,
      alignItems: "center",
      justifyContent: "center"
    },
    icon: {
      width: (_e = mobile == null ? void 0 : mobile.CHAT_INPUT_ACTION_ICON_PIXEL_SIZE) != null ? _e : 20,
      height: (_f = mobile == null ? void 0 : mobile.CHAT_INPUT_ACTION_ICON_PIXEL_SIZE) != null ? _f : 20,
      tintColor: (_g = Theme.colors) == null ? void 0 : _g.CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT
    }
  };
});

// unbound:packages/plugins-shared/src/composer/composer-stack.ts
var PANEL_ID = "unbound.plugin-shortcut-panel";
var PANEL_KEY = "plugin-shortcut-panel";
var REGISTRY_KEY = "__unboundComposerButtons";
var KEPT_KEY = "inComposer";
function buttonRegistry() {
  var _a;
  const holder = globalThis;
  (_a = holder[REGISTRY_KEY]) != null ? _a : holder[REGISTRY_KEY] = /* @__PURE__ */ new Map();
  return holder[REGISTRY_KEY];
}
function buttonsInPanel() {
  return import_api5.plugins.isEnabled(PANEL_ID);
}
function keptInComposer() {
  const kept = import_api5.storage.getBucket(PANEL_ID).get(KEPT_KEY, []);
  return Array.isArray(kept) ? kept.filter((key) => typeof key === "string") : [];
}
function placedDraws(stack) {
  const { channelId, draws } = stack;
  const buttons2 = draws.map((draw, index) => {
    var _a, _b;
    return {
      key: (_a = stack.keys) == null ? void 0 : _a[index],
      draw,
      ...(_b = stack.details) == null ? void 0 : _b[index]
    };
  });
  const others = buttons2.filter((button) => button.key !== PANEL_KEY);
  buttonRegistry().set(channelId, others);
  if (!buttonsInPanel() || others.length === buttons2.length) return { draws, parked: [] };
  const kept = keptInComposer();
  const stays = (button) => {
    var _a;
    return button.key === PANEL_KEY || kept.includes((_a = button.key) != null ? _a : "");
  };
  return {
    draws: buttons2.filter(stays).map((button) => button.draw),
    parked: buttons2.filter((button) => !stays(button)).map((button) => button.draw)
  };
}
var PARKED = { display: "none" };
var ROW = { flexDirection: "row", alignItems: "center" };
var COLUMN = { flexDirection: "column", alignItems: "flex-end" };
var STACK_GAP = 6;
var GRID_COLUMNS = 2;
var CELL = 40;
function isStack(node) {
  return (0, import_react2.isValidElement)(node) && node.props.unboundComposerStack === true;
}
var GRID = {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "flex-end",
  width: GRID_COLUMNS * CELL,
  marginBottom: STACK_GAP
};
var CELL_STYLE = {
  width: CELL,
  height: CELL,
  alignItems: "center",
  justifyContent: "center"
};
function cell(button, index) {
  return (0, import_react2.createElement)(import_react_native2.View, { key: index, style: CELL_STYLE }, button);
}
function buttons(draws, gap) {
  return draws.map((draw, index) => (0, import_react2.createElement)(import_react2.Fragment, { key: index }, draw(gap)));
}
function holdParked(nodes, parked) {
  const [first, ...rest] = nodes;
  if (!parked.length || first === void 0) return nodes;
  return [
    (0, import_react2.createElement)(
      import_react_native2.View,
      { key: "holder" },
      first,
      (0, import_react2.createElement)(import_react_native2.View, { style: PARKED }, buttons(parked, 0))
    ),
    ...rest
  ];
}
function MoreButton({ open, onPress, gap }) {
  const styles = input_button_style_default();
  return (0, import_react2.createElement)(
    import_react_native2.View,
    { style: { marginRight: gap } },
    (0, import_react2.createElement)(
      import_react_native2.Pressable,
      {
        accessibilityRole: "button",
        accessibilityLabel: open ? "Hide plugin buttons" : "Show plugin buttons",
        accessibilityState: { expanded: open },
        onPress,
        hitSlop: 8,
        style: ({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.5 : 1, transform: [{ scale: pressed ? 0.86 : 1 }] }
        ]
      },
      (0, import_react2.createElement)(import_react_native2.Image, {
        source: import_api5.assets.getIdByName(open ? "XSmallIcon" : "MoreHorizontalIcon"),
        style: styles.icon
      })
    )
  );
}
function inlineGroup(inline, shown, children) {
  if (inline === "prepend" && (0, import_react2.isValidElement)(shown)) {
    return (0, import_react2.cloneElement)(
      shown,
      void 0,
      ...children,
      ...import_react2.Children.toArray(shown.props.children)
    );
  }
  return (0, import_react2.createElement)(import_react_native2.View, { style: ROW }, ...children, shown);
}
function ComposerStack(stack) {
  import_api5.storage.useBucket(PANEL_ID);
  const { channelId, target, inline, rowGap, hideTargetWhenEmpty = false } = stack;
  const { draws, parked } = placedDraws(stack);
  const withParked = (nodes) => holdParked(nodes, parked);
  const state = useComposerState(channelId, draws.length);
  const [open, setOpen] = (0, import_react2.useState)(false);
  const shown = hideTargetWhenEmpty && state === "empty" ? null : target;
  if (state !== "crowded" && buttonsFit(draws.length)) {
    if (open) setOpen(false);
    return inlineGroup(inline, shown, withParked(buttons(draws, rowGap)));
  }
  const more = (0, import_react2.createElement)(MoreButton, {
    key: "more",
    open,
    gap: rowGap,
    onPress: () => setOpen(!open)
  });
  if (!open || draws.length < 2) {
    return inlineGroup(
      inline,
      shown,
      withParked(draws.length < 2 ? buttons(draws, rowGap) : [more])
    );
  }
  return (0, import_react2.createElement)(
    import_react_native2.View,
    { style: COLUMN },
    (0, import_react2.createElement)(import_react_native2.View, { style: GRID }, buttons(draws, 0).map(cell)),
    inlineGroup(inline, shown, withParked([more]))
  );
}
function padded(list, length) {
  return Array.from({ length }, (_, index) => list == null ? void 0 : list[index]);
}
function withComposerButton(target, options) {
  if (isStack(target)) {
    const count = target.props.draws.length;
    return (0, import_react2.cloneElement)(target, {
      draws: [...target.props.draws, options.draw],
      keys: [...padded(target.props.keys, count), options.key],
      details: [...padded(target.props.details, count), options.details]
    });
  }
  return (0, import_react2.createElement)(ComposerStack, {
    unboundComposerStack: true,
    channelId: options.channelId,
    draws: [options.draw],
    keys: [options.key],
    details: [options.details],
    target,
    inline: options.inline,
    rowGap: options.rowGap
  });
}

// unbound:packages/plugins-shared/src/composer/android/input-toggle.ts
var BUTTON_GAP = 8;
function patchSendButton(button, name, key, details) {
  const SendButton = import_api6.metro.findByFilePath(
    "modules/chat_input/native/accessories/ChatInputSendButton.tsx"
  );
  if (!SendButton) {
    logger.warn(`${name} toggle skipped: Discord moved ChatInputSendButton.`);
    return;
  }
  import_api6.patcher.react.after(SendButton, "default", ({ props, result }) => {
    const channelId = channelOf(props);
    if (!channelId || !result) return;
    return withComposerButton(result, {
      channelId,
      draw: (gap) => button(channelId, gap),
      key,
      details,
      inline: "row",
      rowGap: BUTTON_GAP
    });
  });
}

// unbound:packages/plugins-shared/src/composer/ios/input-toggle.ts
var import_react3 = require("react");
var import_api7 = require("@unbound-app/api");
function patchRightActions(button, name, key, details) {
  const RightActions = import_api7.metro.findByFilePath(
    "modules/chat_input/native/action_buttons/ChatInputRightActions.tsx"
  );
  if (!RightActions) {
    logger.warn(`${name} toggle skipped: Discord moved ChatInputRightActions.`);
    return;
  }
  import_api7.patcher.react.after(RightActions, "default", ({ props, result }) => {
    const channelId = channelOf(props);
    if (!channelId || !(0, import_react3.isValidElement)(result)) return;
    return withComposerButton(result, {
      channelId,
      draw: (gap) => button(channelId, gap),
      key,
      details,
      inline: "prepend",
      rowGap: 0
    });
  });
}

// unbound:packages/plugins-shared/src/composer/input-toggle.ts
function useToggle(channelId, toggle, usePersist) {
  const persist = usePersist();
  const active = (0, import_react4.useSyncExternalStore)(
    toggle.subscribe,
    () => toggle.isActive(channelId, persist)
  );
  return { active, flip: () => toggle.toggle(channelId, persist) };
}
function ToggleRow({
  channelId,
  toggle,
  usePersist,
  labels,
  assetIds,
  hideWhenEmpty = false
}) {
  const { active, flip } = useToggle(channelId, toggle, usePersist);
  const empty = useComposerState(channelId) === "empty";
  if (hideWhenEmpty && empty) return null;
  return (0, import_react4.createElement)(import_api8.ui.SwitchRow, {
    label: labels().name,
    icon: active ? assetIds.on : assetIds.off,
    value: active,
    onValueChange: flip
  });
}
function ToggleButton({
  channelId,
  toggle,
  usePersist,
  labels,
  assetIds,
  haptics,
  trailingGap,
  hideWhenEmpty = false
}) {
  const { active, flip } = useToggle(channelId, toggle, usePersist);
  const empty = useComposerState(channelId) === "empty";
  const styles = input_toggle_style_default();
  const text = labels();
  if (hideWhenEmpty && empty) return null;
  function press() {
    const enabled = flip();
    import_api8.toasts.show({ title: text.name, content: enabled ? text.toggledOn : text.toggledOff });
  }
  return (0, import_react4.createElement)(
    import_react_native3.View,
    { style: { marginRight: trailingGap } },
    (0, import_react4.createElement)(
      import_react_native3.Pressable,
      {
        accessibilityRole: "switch",
        accessibilityState: { checked: active },
        accessibilityLabel: active ? text.disable : text.enable,
        onPress: press,
        onPressIn: () => {
          var _a, _b;
          return (_b = haptics == null ? void 0 : haptics.triggerHapticFeedback) == null ? void 0 : _b.call(haptics, (_a = haptics.HapticFeedbackTypes) == null ? void 0 : _a.IMPACT_LIGHT);
        },
        hitSlop: 8,
        style: ({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.5 : 1, transform: [{ scale: pressed ? 0.86 : 1 }] }
        ]
      },
      (0, import_react4.createElement)(import_react_native3.Image, {
        source: active ? assetIds.on : assetIds.off,
        style: active ? styles.iconActive : styles.icon
      })
    )
  );
}
var drawToggle = (0, import_native.definePlatform)({ ios: patchRightActions, android: patchSendButton });
function patchChatInputToggle(options) {
  const on = import_api8.assets.getIdByName(options.icons.on);
  const off = import_api8.assets.getIdByName(options.icons.off);
  if (on === void 0 || off === void 0) {
    logger.warn(`${options.name} toggle skipped: its icon assets were not found.`);
    return;
  }
  const haptics = import_api8.metro.findByFilePath("modules/haptics/HapticUtils.native.tsx");
  const button = (channelId, trailingGap) => (0, import_react4.createElement)(ToggleButton, {
    ...options,
    key: options.key,
    channelId,
    assetIds: { on, off },
    haptics,
    trailingGap
  });
  drawToggle(button, options.name, options.key, {
    label: () => options.labels().name,
    row: (channelId) => (0, import_react4.createElement)(ToggleRow, {
      ...options,
      key: options.key,
      channelId,
      assetIds: { on, off }
    })
  });
}

// unbound:packages/plugins/silent-typing/src/patches.ts
var import_api9 = require("@unbound-app/api");

// unbound:packages/plugins/silent-typing/i18n/en-US.json
var en_US_default = {
  SHOW_BUTTON: "Show button",
  SHOW_BUTTON_SUBTITLE: "Shows the toggle in the chat input. Without it, typing is always hidden.",
  SILENT_TYPING: "Silent Typing",
  TOGGLED_ON: "Your typing is hidden.",
  TOGGLED_OFF: "Your typing shows again.",
  ENABLE_SILENT_TYPING: "Hide that you are typing",
  DISABLE_SILENT_TYPING: "Show that you are typing"
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.silent-typing");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/silent-typing/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  showButton: import_schema.setting.boolean({
    default: true,
    title: "SHOW_BUTTON",
    subtitle: "SHOW_BUTTON_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime2 = require("@unbound-app/runtime");
var settings = (0, import_runtime2.makeSettings)("unbound.silent-typing", settings_default);
var useSetting = (0, import_runtime2.makeUseSetting)(settings);
var resetSettings = (0, import_runtime2.makeResetSettings)(settings);

// unbound:packages/plugins-shared/src/composer/channel-toggle.ts
function createChannelToggle(startOn = false) {
  const state = { enabled: startOn, channelId: null, listeners: /* @__PURE__ */ new Set() };
  function update(enabled, channelId) {
    if (state.enabled === enabled && state.channelId === channelId) return;
    state.enabled = enabled;
    state.channelId = channelId;
    for (const listener of state.listeners) listener();
  }
  function isActive(channelId, persist) {
    return state.enabled && (persist || state.channelId === null || state.channelId === channelId);
  }
  return {
    isActive,
    toggle(channelId, persist) {
      const next = !isActive(channelId, persist);
      update(next, channelId);
      return next;
    },
    takeForSend(channelId, { persist, autoDisable }) {
      if (!isActive(channelId, persist)) {
        return false;
      }
      if (autoDisable) {
        update(false, null);
      }
      return true;
    },
    switchChannel(channelId, persist) {
      if (persist || !state.enabled || state.channelId === null || state.channelId === channelId) {
        return;
      }
      update(false, null);
    },
    subscribe(listener) {
      state.listeners.add(listener);
      return () => void state.listeners.delete(listener);
    }
  };
}

// unbound:packages/plugins/silent-typing/src/lib/toggle.ts
var typingToggle = createChannelToggle(true);

// unbound:packages/plugins/silent-typing/src/patches.ts
var Icons = { on: "EyeSlashIcon", off: "EyeIcon" };
function hidesTyping(channelId) {
  return !settings.showButton || typeof channelId !== "string" || typingToggle.isActive(channelId, true);
}
function patchTyping() {
  var _a;
  const Typing = (_a = import_api9.metro.findByFilePath("actions/TypingActionCreators.tsx")) == null ? void 0 : _a.default;
  if (typeof (Typing == null ? void 0 : Typing.startTyping) !== "function") {
    logger.warn("Silent typing skipped: Discord moved TypingActionCreators.");
    return;
  }
  import_api9.patcher.instead(
    Typing,
    "startTyping",
    ({ args, original, this: self }) => hidesTyping(args[0]) ? void 0 : original.apply(self, args)
  );
}
function patchChatInput() {
  if (!settings.showButton) return;
  patchChatInputToggle({
    key: "unbound-silent-typing-toggle",
    name: "Silent typing",
    icons: Icons,
    toggle: typingToggle,
    usePersist: () => true,
    labels: () => ({
      name: messages.SILENT_TYPING,
      toggledOn: messages.TOGGLED_ON,
      toggledOff: messages.TOGGLED_OFF,
      enable: messages.ENABLE_SILENT_TYPING,
      disable: messages.DISABLE_SILENT_TYPING
    })
  });
}

// unbound:packages/plugins/silent-typing/src/index.tsx
function start() {
  patchTyping();
  patchChatInput();
}
function stop() {
  import_api10.patcher.unpatchAll();
}

// zc-virtual:zc-entry:silent-typing
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
