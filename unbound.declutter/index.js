/* ZCord build of the Unbound plugin "Declutter" (declutter) v1.0.8.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/declutter
 * Copyright the plugin's authors (Benjii, kmmiio99o, ssense, adrian).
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

// zc-virtual:zc-entry:declutter
var zc_entry_declutter_exports = {};
__export(zc_entry_declutter_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_declutter_exports);

// unbound:packages/plugins/declutter/src/index.tsx
var import_api9 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/composer/composer-stack.ts
var import_react2 = require("react");
var import_react_native2 = require("react-native");
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/composer/input-button.style.ts
var import_components = require("@unbound-app/api/metro/components");
var import_api = require("@unbound-app/api");
var input_button_style_default = import_components.Discord.createStyles(() => {
  var _a, _b, _c, _d, _e, _f, _g;
  const { Theme } = import_api.metro.common;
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

// unbound:packages/plugins-shared/src/composer/composer-state.ts
var import_react_native = require("react-native");
var import_react = require("react");
var import_api2 = require("@unbound-app/api");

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
function useDraft(channelId) {
  const DraftStore = import_api2.flux.getStore("Draft");
  const EditStore = import_api2.flux.getStore("EditMessage");
  const draft = import_api2.flux.useStore(
    DraftStore,
    () => {
      var _a;
      return (_a = DraftStore.getDraft(channelId, CHANNEL_MESSAGE_DRAFT)) != null ? _a : "";
    },
    { deps: [channelId] }
  );
  const editing = import_api2.flux.useStore(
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
  const UploadStore = import_api2.flux.getStore("UploadAttachment");
  const draft = useDraft(channelId);
  const uploads = import_api2.flux.useStore(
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

// unbound:packages/plugins-shared/src/composer/composer-stack.ts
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
function HiddenWhileEmpty({ channelId, target }) {
  return useComposerState(channelId, 0) === "empty" ? null : target;
}
function hideTargetWhileEmpty(target, channelId) {
  if (isStack(target)) return (0, import_react2.cloneElement)(target, { hideTargetWhenEmpty: true });
  return (0, import_react2.createElement)(HiddenWhileEmpty, { channelId, target });
}

// unbound:packages/plugins-shared/src/composer/toggle-channel.ts
var import_api4 = require("@unbound-app/api");
function channelOf(props) {
  var _a, _b, _c;
  return (_c = (_b = (_a = props.channel) == null ? void 0 : _a.id) != null ? _b : import_api4.flux.getStore("SelectedChannel").getChannelId()) != null ? _c : void 0;
}

// unbound:packages/plugins/declutter/src/patches/buttons.ts
var import_api5 = require("@unbound-app/api");

// unbound:packages/plugins/declutter/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  gift: import_schema.setting.boolean({ default: true, title: "GIFT", subtitle: "GIFT_SUBTITLE" }),
  emptySend: import_schema.setting.boolean({
    default: false,
    title: "EMPTY_SEND",
    subtitle: "EMPTY_SEND_SUBTITLE"
  }),
  voiceMessage: import_schema.setting.boolean({
    default: false,
    title: "VOICE_MESSAGE",
    subtitle: "VOICE_MESSAGE_SUBTITLE"
  }),
  voiceCall: import_schema.setting.boolean({
    default: false,
    title: "VOICE_CALL",
    subtitle: "VOICE_CALL_SUBTITLE"
  }),
  videoCall: import_schema.setting.boolean({
    default: false,
    title: "VIDEO_CALL",
    subtitle: "VIDEO_CALL_SUBTITLE"
  }),
  quests: import_schema.setting.boolean({ default: false, title: "QUESTS", subtitle: "QUESTS_SUBTITLE" }),
  shop: import_schema.setting.boolean({ default: false, title: "SHOP", subtitle: "SHOP_SUBTITLE" }),
  serverBoosts: import_schema.setting.boolean({
    default: false,
    title: "SERVER_BOOSTS",
    subtitle: "SERVER_BOOSTS_SUBTITLE"
  }),
  nitroButton: import_schema.setting.boolean({
    default: false,
    title: "NITRO_BUTTON",
    subtitle: "NITRO_BUTTON_SUBTITLE"
  }),
  orbsBalance: import_schema.setting.boolean({
    default: false,
    title: "ORBS_BALANCE",
    subtitle: "ORBS_BALANCE_SUBTITLE"
  }),
  questDock: import_schema.setting.boolean({
    default: false,
    title: "QUEST_DOCK",
    subtitle: "QUEST_DOCK_SUBTITLE"
  }),
  boostGoal: import_schema.setting.boolean({
    default: false,
    title: "BOOST_GOAL",
    subtitle: "BOOST_GOAL_SUBTITLE"
  }),
  avatarDecorations: import_schema.setting.boolean({
    default: false,
    title: "AVATAR_DECORATIONS",
    subtitle: "AVATAR_DECORATIONS_SUBTITLE"
  }),
  nameplates: import_schema.setting.boolean({
    default: false,
    title: "NAMEPLATES",
    subtitle: "NAMEPLATES_SUBTITLE"
  }),
  profileEffects: import_schema.setting.boolean({
    default: false,
    title: "PROFILE_EFFECTS",
    subtitle: "PROFILE_EFFECTS_SUBTITLE"
  }),
  profileFrames: import_schema.setting.boolean({
    default: false,
    title: "PROFILE_FRAMES",
    subtitle: "PROFILE_FRAMES_SUBTITLE"
  }),
  badges: import_schema.setting.boolean({
    default: false,
    title: "BADGES",
    subtitle: "BADGES_SUBTITLE"
  }),
  serverTags: import_schema.setting.boolean({
    default: false,
    title: "SERVER_TAGS",
    subtitle: "SERVER_TAGS_SUBTITLE"
  }),
  displayNameStyles: import_schema.setting.boolean({
    default: false,
    title: "DISPLAY_NAME_STYLES",
    subtitle: "DISPLAY_NAME_STYLES_SUBTITLE"
  }),
  wishlist: import_schema.setting.boolean({
    default: false,
    title: "PROFILE_TABS",
    subtitle: "PROFILE_TABS_SUBTITLE"
  }),
  serverThemes: import_schema.setting.boolean({
    default: false,
    title: "SERVER_THEMES",
    subtitle: "SERVER_THEMES_SUBTITLE"
  }),
  dmActivityCards: import_schema.setting.boolean({
    default: false,
    title: "DM_ACTIVITY_CARDS",
    subtitle: "DM_ACTIVITY_CARDS_SUBTITLE"
  }),
  paymentNitro: import_schema.setting.boolean({
    default: false,
    title: "PAYMENT_NITRO",
    subtitle: "PAYMENT_NITRO_SUBTITLE"
  }),
  paymentShop: import_schema.setting.boolean({
    default: false,
    title: "PAYMENT_SHOP",
    subtitle: "PAYMENT_SHOP_SUBTITLE"
  }),
  paymentQuests: import_schema.setting.boolean({
    default: false,
    title: "PAYMENT_QUESTS",
    subtitle: "PAYMENT_QUESTS_SUBTITLE"
  }),
  paymentSubscriptions: import_schema.setting.boolean({
    default: false,
    title: "PAYMENT_SUBSCRIPTIONS",
    subtitle: "PAYMENT_SUBSCRIPTIONS_SUBTITLE"
  }),
  paymentBoosts: import_schema.setting.boolean({
    default: false,
    title: "PAYMENT_BOOSTS",
    subtitle: "PAYMENT_BOOSTS_SUBTITLE"
  }),
  paymentGifts: import_schema.setting.boolean({
    default: false,
    title: "PAYMENT_GIFTS",
    subtitle: "PAYMENT_GIFTS_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.declutter", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/declutter/src/lib/gift-item.ts
var import_react3 = require("react");
function isGiftItem(child) {
  var _a;
  if (!(0, import_react3.isValidElement)(child)) return false;
  const { type } = child;
  const name = typeof type === "string" ? type : (_a = type.displayName) != null ? _a : type.name;
  return name === "TransitionItem" && typeof child.props.renderItem === "function";
}
function withoutGiftItem(node) {
  if (!(0, import_react3.isValidElement)(node)) return;
  const children = import_react3.Children.toArray(node.props.children);
  const kept = children.filter((child) => !isGiftItem(child));
  if (kept.length === children.length) return;
  return (0, import_react3.cloneElement)(node, void 0, ...kept);
}

// unbound:packages/plugins/declutter/src/lib/icon-buttons.ts
var import_react4 = require("react");
var MAX_DEPTH = 3;
var MAX_ROW_DEPTH = 4;
function componentName(node) {
  var _a, _b, _c;
  if (!(0, import_react4.isValidElement)(node)) return;
  const type = node.type;
  return typeof type === "string" ? type : (_c = (_a = type.displayName) != null ? _a : type.name) != null ? _c : (_b = type.type) == null ? void 0 : _b.name;
}
function carriesIcon(node, icons, depth = 0) {
  var _a;
  if (!(0, import_react4.isValidElement)(node) || depth > MAX_DEPTH) return false;
  if (icons.has((_a = componentName(node.props.icon)) != null ? _a : "")) return true;
  const children = import_react4.Children.toArray(node.props.children);
  return children.some(
    (child) => {
      var _a2;
      return icons.has((_a2 = componentName(child)) != null ? _a2 : "") || children.length === 1 && carriesIcon(child, icons, depth + 1);
    }
  );
}
function pruneRow(row, icons, depth) {
  if (!(0, import_react4.isValidElement)(row) || depth > MAX_ROW_DEPTH) return;
  const children = import_react4.Children.toArray(row.props.children);
  let changed = false;
  const kept = children.flatMap((child) => {
    if (carriesIcon(child, icons)) {
      changed = true;
      return [];
    }
    const pruned = pruneRow(child, icons, depth + 1);
    changed || (changed = pruned !== void 0);
    return [pruned != null ? pruned : child];
  });
  return changed ? (0, import_react4.cloneElement)(row, void 0, ...kept) : void 0;
}
function withoutIconButtons(row, icons) {
  if (!icons.size) return;
  return pruneRow(row, icons, 0);
}

// unbound:packages/plugins/declutter/src/lib/upsells.ts
var SERVER_BOOSTS_ROW = "guild-boosts";
var BOOST_GOAL_ROW = "guild-premium-progress-bar";
function iconName(icon) {
  if (typeof icon !== "function" && (typeof icon !== "object" || icon === null)) return void 0;
  const { displayName, name } = icon;
  return displayName || name || void 0;
}
function withoutRows(rows, hidden) {
  if (!Array.isArray(rows) || !hidden.size) return rows;
  const kept = rows.filter((row) => !(typeof row === "string" && hidden.has(row)));
  return kept.length === rows.length ? rows : kept;
}

// unbound:packages/plugins/declutter/src/patches/buttons.ts
var folder = "modules/chat_input/native/action_buttons/";
function patchGiftOrThreadButton() {
  const GiftOrThreadButton = import_api5.metro.findByFilePath(
    `${folder}ChatInputActionButtonGiftOrThread.tsx`
  );
  if (!GiftOrThreadButton) {
    logger.warn("Gift button skipped: Discord moved ChatInputActionButtonGiftOrThread.");
    return;
  }
  import_api5.patcher.react.instead(GiftOrThreadButton, "default", ({ props, original }) => {
    const { hideGiftButton } = props != null ? props : {};
    if (!settings.gift) return original(props);
    return typeof hideGiftButton === "boolean" ? original({ ...props, hideGiftButton: true }) : null;
  });
}
function patchChatInputRightActions() {
  const ChatInputRightActions = import_api5.metro.findByFilePath(`${folder}ChatInputRightActions.tsx`);
  if (!ChatInputRightActions) {
    logger.warn("Gift slot skipped: Discord moved ChatInputRightActions.");
    return;
  }
  import_api5.patcher.react.after(ChatInputRightActions, "default", ({ props, result }) => {
    const { shouldShowGiftButton } = props != null ? props : {};
    if (!settings.gift || !shouldShowGiftButton) return;
    return withoutGiftItem(result);
  });
}
function patchEmptySendButton() {
  const SendButton = import_api5.metro.findByFilePath(
    "modules/chat_input/native/accessories/ChatInputSendButton.tsx"
  );
  if (!SendButton) {
    logger.warn("Send button skipped: Discord moved ChatInputSendButton.");
    return;
  }
  import_api5.patcher.react.after(SendButton, "default", ({ props, result }) => {
    const { sendEnabled } = props != null ? props : {};
    if (!settings.emptySend || !result || sendEnabled) return;
    const channelId = channelOf(props != null ? props : {});
    if (!channelId) return;
    return hideTargetWhileEmpty(result, channelId);
  });
}
function callIcons() {
  return /* @__PURE__ */ new Set([
    ...settings.voiceCall ? ["PhoneCallIcon"] : [],
    ...settings.videoCall ? ["VideoIcon"] : []
  ]);
}
function patchVoiceMessageButton() {
  const VoiceMessageButton = import_api5.metro.findByFilePath(
    "modules/voice_messages/native/components/VoiceMessageButton.tsx"
  );
  if (!VoiceMessageButton) {
    logger.warn("Voice message button skipped: Discord moved VoiceMessageButton.");
    return;
  }
  import_api5.patcher.react.instead(
    VoiceMessageButton,
    "default",
    ({ props, original }) => settings.voiceMessage ? null : original(props)
  );
  keepSendButton();
}
function keepSendButton() {
  var _a;
  const SendButton = (_a = import_api5.metro.findByFilePath(
    "modules/chat_input/native/accessories/ChatInputSendButton.tsx"
  )) == null ? void 0 : _a.default;
  if (typeof (SendButton == null ? void 0 : SendButton.type) !== "function") {
    logger.warn("Send button fallback skipped: Discord moved ChatInputSendButton.");
    return;
  }
  import_api5.patcher.react.before(
    SendButton,
    "type",
    ({ props }) => settings.voiceMessage ? { ...props, canSendVoiceMessage: false } : void 0
  );
}
function patchPrivateChannelButtons() {
  const PrivateChannelButtons = import_api5.metro.findByFilePath(
    "modules/main_tabs_v2/native/channel/header/PrivateChannelButtons.tsx"
  );
  if (!PrivateChannelButtons) {
    logger.warn("DM call buttons skipped: Discord moved PrivateChannelButtons.");
    return;
  }
  import_api5.patcher.react.after(
    PrivateChannelButtons,
    "default",
    ({ result }) => withoutIconButtons(result, callIcons())
  );
}
function patchProfileContactButtons() {
  const ContactButtons = import_api5.metro.findByFilePath(
    "modules/user_profile/native/UserProfileContactButtons.tsx"
  );
  if (!ContactButtons) {
    logger.warn("Profile call button skipped: Discord moved UserProfileContactButtons.");
    return;
  }
  import_api5.patcher.react.after(
    ContactButtons,
    "default",
    ({ result }) => withoutIconButtons(result, callIcons())
  );
}
function hiddenYouIcons() {
  return /* @__PURE__ */ new Set([
    ...settings.quests ? ["QuestsIcon"] : [],
    ...settings.shop ? ["ShopIcon"] : [],
    ...settings.nitroButton ? ["NitroWheelIcon"] : []
  ]);
}
function patchYouScreenButtons() {
  const YouScreenNavIcon = import_api5.metro.findByFilePath(
    "modules/main_tabs_v2/native/tabs/you/YouScreenNavIcon.tsx"
  );
  if (!YouScreenNavIcon) {
    logger.warn("Quests and Shop buttons skipped: Discord moved YouScreenNavIcon.");
    return;
  }
  import_api5.patcher.react.instead(YouScreenNavIcon, "default", ({ props, original }) => {
    const name = iconName(props == null ? void 0 : props.IconComponent);
    return name && hiddenYouIcons().has(name) ? null : original(props);
  });
}
function patchGuildActionRows() {
  const GuildActionRows = import_api5.metro.findByFilePath("modules/guild_sidebar/useGuildActionRows.tsx");
  if (!GuildActionRows) {
    logger.warn("Server Boosts row skipped: Discord moved useGuildActionRows.");
    return;
  }
  import_api5.patcher.after(
    GuildActionRows,
    "default",
    ({ result }) => withoutRows(
      result,
      /* @__PURE__ */ new Set([
        ...settings.serverBoosts ? [SERVER_BOOSTS_ROW] : [],
        ...settings.boostGoal ? [BOOST_GOAL_ROW] : []
      ])
    )
  );
}

// unbound:packages/plugins/declutter/src/patches/upsells.ts
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins/declutter/src/lib/message-clutter.ts
var TAG_KEYS = ["clanTagGuildId", "clanTag", "clanBadgeUrl"];
function withoutMessageClutter(content, clutter) {
  var _a;
  const changes = {};
  if (clutter.avatarDecorations && content.avatarDecorationURL != null) {
    changes.avatarDecorationURL = null;
  }
  if (clutter.displayNameStyles && content.displayNameStyles != null) {
    changes.displayNameStyles = null;
  }
  if (clutter.serverTags) {
    for (const key of TAG_KEYS) {
      if (content[key] != null) changes[key] = null;
    }
    const reply = (_a = content.referencedMessage) == null ? void 0 : _a.message;
    const cleared = reply ? withoutMessageClutter(reply, {
      avatarDecorations: false,
      serverTags: true,
      displayNameStyles: false
    }) : reply;
    if (reply && cleared !== reply) {
      changes.referencedMessage = { ...content.referencedMessage, message: cleared };
    }
  }
  return Object.keys(changes).length ? { ...content, ...changes } : content;
}

// unbound:packages/plugins/declutter/src/lib/premium-settings.ts
var PAYMENT_PAGES = {
  paymentShop: ["COLLECTIBLES_SHOP", "COLLECTIBLES_SHOP_VIEW_ALL_CATEGORY_ITEMS"],
  paymentQuests: ["QUEST_HOME", "QUEST_PREVIEW_TOOL"],
  paymentNitro: [
    "PREMIUM",
    "PREMIUM_MANAGE_PLAN",
    "PREMIUM_PLAN_SELECT",
    "PREMIUM_RESTORE_SUBSCRIPTION",
    "PREMIUM_PROFILE_CUSTOMIZATION_TRY_IT_OUT"
  ],
  paymentSubscriptions: [
    "PREMIUM_MANAGE_SUBSCRIPTIONS",
    "GUILD_ROLE_SUBSCRIPTIONS",
    "GUILD_ROLE_SUBSCRIPTIONS_CANCEL"
  ],
  paymentBoosts: ["PREMIUM_GUILD_BOOSTING"],
  paymentGifts: ["PREMIUM_GIFTING"]
};
function blockedSetting(page, options) {
  if (typeof page !== "string") return false;
  return Object.keys(PAYMENT_PAGES).some(
    (option) => options[option] && PAYMENT_PAGES[option].includes(page)
  );
}

// unbound:packages/plugins/declutter/src/lib/when-loaded.ts
var import_api6 = require("@unbound-app/api");
var waiting = /* @__PURE__ */ new Set();
function filterOf(selector) {
  if ("path" in selector) return import_api6.metro.filters.byFilePath(selector.path);
  if ("name" in selector) return import_api6.metro.filters.byName(selector.name);
  return import_api6.metro.filters.byProps(...selector.props);
}
function whenLoaded(selector, patch) {
  waiting.add(import_api6.metro.onModuleLoaded(filterOf(selector), patch, { interop: false }));
}
function stopWaiting() {
  for (const stop2 of waiting) stop2();
  waiting.clear();
}

// unbound:packages/plugins/declutter/src/patches/upsells.ts
var PROFILE_TABS = /* @__PURE__ */ new Set(["wishlist", "board", "activity"]);
function hidesProfileTab(item) {
  return PROFILE_TABS.has(String(item == null ? void 0 : item.id));
}
function patchPremiumSettings() {
  whenLoaded({ path: "modules/settings/native/renderer/SettingTreeManager.tsx" }, (module2) => {
    const manager = module2.default;
    if (typeof (manager == null ? void 0 : manager.isBlocked) !== "function") return;
    import_api7.patcher.instead(
      manager,
      "isBlocked",
      ({ args, original, this: self }) => blockedSetting(args[0], settings) || original.apply(self, args)
    );
  });
}
function patchSegmentedControl(SegmentedControl) {
  if (typeof SegmentedControl.useSegmentedControlState !== "function") return;
  import_api7.patcher.before(SegmentedControl, "useSegmentedControlState", ({ args }) => {
    const options = args[0];
    const items = options == null ? void 0 : options.items;
    if (!settings.wishlist || !Array.isArray(items) || !items.some(hidesProfileTab)) return;
    return [{ ...options, items: items.filter((item) => !hidesProfileTab(item)) }];
  });
}
function patchProfileTabs() {
  whenLoaded(
    { path: "design/components/SegmentedControl/native/SegmentedControlState.native.tsx" },
    patchSegmentedControl
  );
}
function patchCreateMessageContent(module2) {
  if (typeof module2.default !== "function") return;
  import_api7.patcher.after(
    module2,
    "default",
    ({ result }) => result ? withoutMessageClutter(result, {
      avatarDecorations: settings.avatarDecorations,
      serverTags: settings.serverTags,
      displayNameStyles: settings.displayNameStyles
    }) : result
  );
}
function patchMessageContent() {
  whenLoaded(
    { path: "modules/messages/native/renderer/createMessageContent.tsx" },
    patchCreateMessageContent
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

// unbound:packages/plugins/declutter/src/patches/blank.ts
var import_api8 = require("@unbound-app/api");

// unbound:packages/plugins/declutter/src/lib/blank-targets.ts
var BLANK_TARGETS = [
  {
    setting: "avatarDecorations",
    module: { path: "modules/collectibles/avatar_decorations/useAvatarDecoration.tsx" },
    methods: ["useAvatarDecoration", "getAvatarDecoration"],
    value: null
  },
  {
    setting: "avatarDecorations",
    module: { path: "modules/collectibles/avatar_decorations/AvatarDecorationUtils.tsx" },
    methods: ["parseAvatarDecorationData"],
    value: null
  },
  {
    setting: "nameplates",
    module: { props: ["useNameplate"] },
    methods: ["useNameplate"],
    value: null
  },
  {
    setting: "nameplates",
    module: { name: "Nameplate" },
    methods: ["default"],
    value: null,
    component: true
  },
  {
    setting: "profileEffects",
    module: { name: "useProfileEffect" },
    methods: ["default"],
    value: null
  },
  {
    setting: "profileEffects",
    module: { name: "WrappedProfileEffect" },
    methods: ["default"],
    value: null,
    component: true
  },
  {
    setting: "profileFrames",
    module: { name: "useProfileFrame" },
    methods: ["default"],
    value: null
  },
  { setting: "badges", module: { name: "useBadges" }, methods: ["default"], value: [] },
  {
    setting: "serverTags",
    module: { path: "modules/guild_tag/GuildTagUtils.tsx" },
    methods: ["useShouldDisplayGuildTag", "shouldDisplayGuildTag"],
    value: false
  },
  {
    setting: "serverTags",
    module: { path: "modules/guild_tag/native/GuildTag.tsx" },
    methods: ["default", "GuildTagBadge", "BaseGuildTagChiplet"],
    value: null,
    component: true
  },
  {
    setting: "serverTags",
    module: { path: "modules/guild_tag/native/VoiceGuildTag.tsx" },
    methods: ["default"],
    value: null,
    component: true
  },
  {
    setting: "displayNameStyles",
    module: { name: "useDisplayNameStyles" },
    methods: ["default"],
    value: null
  },
  {
    setting: "serverThemes",
    module: { path: "modules/premium/powerups/experiments/ServerThemeExperiment.tsx" },
    methods: ["getServerThemeEnabled", "useServerThemeEnabled"],
    value: false
  },
  {
    setting: "dmActivityCards",
    module: {
      path: "modules/main_tabs_v2/native/tabs/messages/items/MessagesItemHappeningNow.tsx"
    },
    methods: ["getMessagesItemHappeningNowHeight"],
    value: 0
  },
  {
    setting: "dmActivityCards",
    module: {
      path: "modules/main_tabs_v2/native/tabs/messages/items/MessagesItemHappeningNow.tsx"
    },
    methods: ["default"],
    value: null,
    component: true
  },
  {
    setting: "questDock",
    module: { path: "modules/quests/native/QuestDock/QuestDock.tsx" },
    methods: ["default"],
    value: null,
    component: true
  },
  {
    setting: "orbsBalance",
    module: { path: "modules/virtual_currency/native/BalanceWidgetMenu.tsx" },
    methods: ["default"],
    value: null,
    component: true
  }
];

// unbound:packages/plugins/declutter/src/patches/blank.ts
function blank(target, module2, method) {
  const enabled = () => Boolean(settings[target.setting]);
  if (!target.component) {
    if (typeof module2[method] !== "function") return;
    import_api8.patcher.after(module2, method, ({ result }) => enabled() ? target.value : result);
    return;
  }
  const render = findRenderTarget(module2, method);
  if (!render) return;
  import_api8.patcher.after(render.holder, render.key, ({ result }) => enabled() ? null : result);
}
function patchBlankTargets() {
  for (const target of BLANK_TARGETS) {
    whenLoaded(target.module, (module2) => {
      for (const method of target.methods) blank(target, module2, method);
    });
  }
}

// unbound:packages/plugins/declutter/src/index.tsx
function start() {
  patchGiftOrThreadButton();
  patchChatInputRightActions();
  patchEmptySendButton();
  patchVoiceMessageButton();
  patchPrivateChannelButtons();
  patchProfileContactButtons();
  patchYouScreenButtons();
  patchGuildActionRows();
  patchBlankTargets();
  patchMessageContent();
  patchPremiumSettings();
  patchProfileTabs();
}
function stop() {
  stopWaiting();
  import_api9.patcher.unpatchAll();
}

// unbound:packages/plugins/declutter/i18n/en-US.json
var en_US_default = {
  GIFT: "Gift button",
  GIFT_SUBTITLE: "Hides the gift button in the chat input.",
  EMPTY_SEND: "Send button while empty",
  EMPTY_SEND_SUBTITLE: "Hides the send button until you type something or attach a file.",
  VOICE_MESSAGE: "Voice message button",
  VOICE_MESSAGE_SUBTITLE: "Hides the microphone that records a voice message.",
  VOICE_CALL: "Voice call buttons",
  VOICE_CALL_SUBTITLE: "Hides the call buttons in DM headers and on profiles.",
  VIDEO_CALL: "Video call buttons",
  VIDEO_CALL_SUBTITLE: "Hides the video call buttons in DM headers.",
  QUESTS: "Quests button",
  QUESTS_SUBTITLE: "Hides Quests from the bar on the You screen.",
  SHOP: "Shop button",
  SHOP_SUBTITLE: "Hides the Shop from the bar on the You screen.",
  SERVER_BOOSTS: "Server Boosts row",
  SERVER_BOOSTS_SUBTITLE: "Hides Server Boosts at the top of a server's channel list.",
  NITRO_BUTTON: "Nitro button",
  NITRO_BUTTON_SUBTITLE: "Hides Nitro from the bar on the You screen.",
  ORBS_BALANCE: "Orbs balance",
  ORBS_BALANCE_SUBTITLE: "Hides the Orbs balance on the You screen.",
  QUEST_DOCK: "Quest dock",
  QUEST_DOCK_SUBTITLE: "Hides the floating Quest bar.",
  BOOST_GOAL: "Boost goal bar",
  BOOST_GOAL_SUBTITLE: "Hides the boost goal at the top of a server's channel list.",
  AVATAR_DECORATIONS: "Avatar decorations",
  AVATAR_DECORATIONS_SUBTITLE: "Hides decorations around avatars in chat and on profiles.",
  NAMEPLATES: "Nameplates",
  NAMEPLATES_SUBTITLE: "Hides the nameplates behind names in the member and DM lists.",
  PROFILE_EFFECTS: "Profile effects",
  PROFILE_EFFECTS_SUBTITLE: "Hides animated effects on profiles.",
  PROFILE_FRAMES: "Profile frames",
  PROFILE_FRAMES_SUBTITLE: "Hides frames around profile avatars.",
  BADGES: "Profile badges",
  BADGES_SUBTITLE: "Hides the badges on profiles.",
  SERVER_TAGS: "Server tags",
  SERVER_TAGS_SUBTITLE: "Hides server tags beside names in chat, voice and on profiles.",
  DISPLAY_NAME_STYLES: "Display name styles",
  DISPLAY_NAME_STYLES_SUBTITLE: "Shows display names in the plain font and colour.",
  PROFILE_TABS: "Wishlist and activity tabs",
  PROFILE_TABS_SUBTITLE: "Hides the Wishlist, Board and Activity tabs on profiles.",
  SERVER_THEMES: "Server themes",
  SERVER_THEMES_SUBTITLE: "Shows servers in your own theme instead of their server theme.",
  DM_ACTIVITY_CARDS: "Activity cards in DMs",
  DM_ACTIVITY_CARDS_SUBTITLE: "Hides the Happening Now cards above your DM list.",
  PAYMENT_NITRO: "Nitro settings",
  PAYMENT_NITRO_SUBTITLE: "Hides the Nitro pages in User Settings.",
  PAYMENT_SHOP: "Shop settings",
  PAYMENT_SHOP_SUBTITLE: "Hides the Shop page in User Settings.",
  PAYMENT_QUESTS: "Quests settings",
  PAYMENT_QUESTS_SUBTITLE: "Hides the Quests page in User Settings.",
  PAYMENT_SUBSCRIPTIONS: "Subscriptions settings",
  PAYMENT_SUBSCRIPTIONS_SUBTITLE: "Hides Manage Subscriptions and server subscriptions in User Settings.",
  PAYMENT_BOOSTS: "Server Boost settings",
  PAYMENT_BOOSTS_SUBTITLE: "Hides the Server Boost page in User Settings.",
  PAYMENT_GIFTS: "Gift Inventory settings",
  PAYMENT_GIFTS_SUBTITLE: "Hides the Gift Inventory page in User Settings."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.declutter");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:declutter
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
