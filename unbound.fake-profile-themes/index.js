/* ZCord build of the Unbound plugin "Fake Profile Themes" (fake-profile-themes) v1.1.4.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/fake-profile-themes
 * Copyright the plugin's authors (Alyxia Sother, Remty, ryan, シグマ siguma, adrian).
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

// zc-virtual:zc-entry:fake-profile-themes
var zc_entry_fake_profile_themes_exports = {};
__export(zc_entry_fake_profile_themes_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_fake_profile_themes_exports);

// unbound:packages/plugins/fake-profile-themes/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/fake-profile-themes/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/fake-profile-themes/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  nitroFirst: import_schema.setting.boolean({
    default: true,
    title: "NITRO_FIRST",
    subtitle: "NITRO_FIRST_SUBTITLE"
  }),
  includeColors: import_schema.setting.boolean({
    default: true,
    title: "INCLUDE_COLORS",
    subtitle: "INCLUDE_COLORS_SUBTITLE"
  }),
  primary: import_schema.setting.string({ default: "#5865F2", title: "PRIMARY", displayAs: "color" }),
  accent: import_schema.setting.string({ default: "#EB459E", title: "ACCENT", displayAs: "color" }),
  effect: import_schema.setting.string({ default: "", hidden: true }),
  chooseEffect: import_schema.setting.button({
    title: "EFFECT",
    subtitle: "EFFECT_SUBTITLE",
    action: "pickEffect"
  }),
  copyCode: import_schema.setting.button({
    title: "COPY_CODE",
    subtitle: "COPY_CODE_SUBTITLE",
    action: "copyBioCode"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.fake-profile-themes", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/fake-profile-themes/src/lib/profile-code.ts
var OFFSET = 917504;
var RADIX = 4096;
var LAST = OFFSET + RADIX - 1;
var DELIMITER = "\u200B";
var MAX_COLOR = /* @__PURE__ */ BigInt("0xffffff");
var MAX_EFFECT = /* @__PURE__ */ BigInt("10000000000000000000");
var LEGACY_COLORS = /\[#([a-fA-F0-9]{1,6}),#([a-fA-F0-9]{1,6})\]/;
var hex = (color) => `#${color.toString(16).padStart(6, "0")}`;
var hide = (text) => Array.from(text, (character) => String.fromCodePoint(character.codePointAt(0) + OFFSET)).join(
  ""
);
function hideNumber(value) {
  let digits = "";
  for (let rest = value; digits === "" || rest > /* @__PURE__ */ BigInt("0"); rest /= BigInt(RADIX)) {
    digits = String.fromCodePoint(Number(rest % BigInt(RADIX)) + OFFSET) + digits;
  }
  return digits;
}
function readNumber(digits, limit) {
  if (!digits) return;
  let value = /* @__PURE__ */ BigInt("0");
  for (const digit of digits) {
    value = value * BigInt(RADIX) + BigInt(digit.codePointAt(0));
    if (value > limit) return;
  }
  return value;
}
function hiddenParts(bio) {
  const parts = ["", "", ""];
  let index = 0;
  for (const character of bio) {
    const point = character.codePointAt(0);
    if (character === DELIMITER) {
      if (index >= 2) break;
      index += 1;
    } else if (point >= OFFSET && point <= LAST) {
      parts[index] += String.fromCodePoint(point - OFFSET);
    } else if (index > 0 || parts[0]) {
      break;
    }
  }
  return parts;
}
function legacyColors(text) {
  const match = LEGACY_COLORS.exec(text);
  return match ? [Number.parseInt(match[1], 16), Number.parseInt(match[2], 16)] : void 0;
}
function pairColors(primary, accent) {
  const first = primary != null ? primary : accent;
  if (first === void 0) return;
  return [Number(first), Number(accent != null ? accent : first)];
}
function effectId(digits) {
  const id = readNumber(digits, MAX_EFFECT);
  return id ? id.toString() : void 0;
}
function parseHex(color) {
  return /^#[a-fA-F0-9]{6}$/.test(color.trim()) ? Number.parseInt(color.trim().slice(1), 16) : void 0;
}
function encodeProfileCode({ colors: colors2, effect }) {
  const hiddenColors2 = colors2 ? hide(`[${hex(colors2[0])},${hex(colors2[1])}]`) : "";
  const delimiters = colors2 ? DELIMITER : DELIMITER + DELIMITER;
  const hiddenEffect = effect ? delimiters + hideNumber(BigInt(effect)) : "";
  const code = hiddenColors2 + hiddenEffect;
  return code ? ` ${code}` : "";
}
function decodeProfileCode(bio) {
  if (!bio) return {};
  const [first, second, third] = hiddenParts(bio);
  const legacy = legacyColors(first);
  if (legacy) return { colors: legacy, effect: effectId(second) };
  const colors2 = pairColors(readNumber(first, MAX_COLOR), readNumber(second, MAX_COLOR));
  return { colors: colors2, effect: effectId(third) };
}
function stripProfileCode(bio) {
  return bio.replace(/\s?[​\u{E0000}-\u{E0FFF}]+/gu, "");
}

// unbound:packages/plugins/fake-profile-themes/src/patches.ts
var CUSTOMIZATION = "canUsePremiumProfileCustomization";
var restoreCustomization;
var decoded = /* @__PURE__ */ new Map();
var fakedEffects = /* @__PURE__ */ new Map();
function hiddenCode(userId, bio) {
  if (!userId || !bio) return {};
  const cached = decoded.get(userId);
  if ((cached == null ? void 0 : cached.bio) === bio) return cached.code;
  const code = decodeProfileCode(bio);
  decoded.set(userId, { bio, code });
  return code;
}
var hiddenColors = (profile) => hiddenCode(profile.userId, profile.bio).colors;
function stripBio(bio) {
  if (typeof bio === "string") return stripProfileCode(bio);
  return bio && typeof bio.value === "string" ? { ...bio, value: stripProfileCode(bio.value) } : bio;
}
function themeCustomization(prototype) {
  const original = Object.getOwnPropertyDescriptor(prototype, CUSTOMIZATION);
  if (!(original == null ? void 0 : original.get)) return;
  Object.defineProperty(prototype, CUSTOMIZATION, {
    ...original,
    get() {
      return Boolean(hiddenColors(this)) || original.get.call(this);
    }
  });
  return () => Object.defineProperty(prototype, CUSTOMIZATION, original);
}
function fakeEffect(profile, userId) {
  var _a;
  if (!profile || fakedEffects.has(profile)) return;
  const effect = hiddenCode(userId, profile.bio).effect;
  if (!effect || settings.nitroFirst && ((_a = profile.profileEffect) == null ? void 0 : _a.skuId)) return;
  fakedEffects.set(profile, profile.profileEffect);
  profile.profileEffect = { skuId: effect };
}
function patchThemeColors() {
  var _a;
  const DisplayProfile = import_api.metro.findByPrototypes("getPreviewThemeColors", "getBannerURL");
  if (typeof ((_a = DisplayProfile == null ? void 0 : DisplayProfile.prototype) == null ? void 0 : _a.getPreviewThemeColors) !== "function") {
    logger.warn(
      "Fake profile themes skipped: Discord moved DisplayProfile.getPreviewThemeColors."
    );
    return;
  }
  const prototype = DisplayProfile.prototype;
  import_api.patcher.after(prototype, "getPreviewThemeColors", ({ args, result, this: self }) => {
    var _a2, _b;
    const profile = self;
    if (args[0] != null || settings.nitroFirst && ((_a2 = profile.themeColors) == null ? void 0 : _a2.length)) return result;
    return (_b = hiddenColors(profile)) != null ? _b : result;
  });
  import_api.patcher.after(
    prototype,
    "hasThemeColors",
    ({ result, this: self }) => Boolean(result) || Boolean(hiddenColors(self))
  );
  import_api.patcher.after(prototype, "getPreviewBio", ({ result }) => stripBio(result));
  restoreCustomization = themeCustomization(prototype);
}
function restoreThemeColors() {
  restoreCustomization == null ? void 0 : restoreCustomization();
  restoreCustomization = void 0;
}
function patchProfileEffects() {
  const UserProfileStore = import_api.flux.getStore("UserProfile");
  if (typeof (UserProfileStore == null ? void 0 : UserProfileStore.getUserProfile) !== "function") {
    logger.warn("Fake profile effects skipped: Discord moved UserProfileStore.getUserProfile.");
    return;
  }
  import_api.patcher.after(UserProfileStore, "getUserProfile", ({ args: [userId], result }) => {
    fakeEffect(result, userId);
  });
}
function restoreProfileEffects() {
  for (const [profile, effect] of fakedEffects) profile.profileEffect = effect;
  fakedEffects.clear();
  decoded.clear();
}

// unbound:packages/plugins/fake-profile-themes/src/index.tsx
function start() {
  patchThemeColors();
  patchProfileEffects();
}
function stop() {
  import_api2.patcher.unpatchAll();
  restoreThemeColors();
  restoreProfileEffects();
}

// unbound:packages/plugins/fake-profile-themes/i18n/en-US.json
var en_US_default = {
  NITRO_FIRST: "Prefer Nitro customization",
  NITRO_FIRST_SUBTITLE: "When a profile has Nitro theme colors or a Nitro effect as well as hidden ones, show the Nitro ones.",
  INCLUDE_COLORS: "Include theme colors",
  INCLUDE_COLORS_SUBTITLE: "Turn off to hide only a profile effect in the bio code.",
  PRIMARY: "Primary color",
  ACCENT: "Accent color",
  EFFECT: "Profile effect",
  EFFECT_SUBTITLE: "Pick one of Discord's profile effects for the bio code.",
  SEARCH_EFFECTS: "Search effects",
  NO_EFFECT: "None",
  EFFECT_PICKED: "Profile effect set to {effect}. Copy the bio code again.",
  EFFECT_CLEARED: "Profile effect removed. Copy the bio code again.",
  COPY_CODE: "Copy bio code",
  COPY_CODE_SUBTITLE: "Paste it at the end of your bio; it is invisible.",
  COPIED: "Copied. Paste it at the end of your bio.",
  NOTHING_TO_COPY: "Pick an effect or include the theme colors first.",
  BAD_COLOR: "Both colors need to be #rrggbb."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.fake-profile-themes");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:fake-profile-themes
var import_runtime3 = require("@unbound-app/runtime");

// unbound:packages/plugins/fake-profile-themes/src/actions.ts
var actions_exports = {};
__export(actions_exports, {
  copyBioCode: () => copyBioCode,
  pickEffect: () => pickEffect
});

// unbound:packages/plugins-shared/src/action-sheets/open-sheet.ts
var import_api3 = require("@unbound-app/api");
function openSheet(key, Sheet, props) {
  const { ActionSheets } = import_api3.metro.api;
  ActionSheets.openLazy(Promise.resolve({ default: Sheet }), key, {
    ...props,
    onClose: () => ActionSheets.hideActionSheet(key)
  });
}

// unbound:packages/plugins/fake-profile-themes/src/actions.ts
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins/fake-profile-themes/src/components/effect-picker-sheet.tsx
var import_components2 = require("@unbound-app/api/metro/components");
var import_api6 = require("@unbound-app/api");
var import_react = require("react");
var import_react_native = require("react-native");

// unbound:packages/plugins/fake-profile-themes/src/components/effect-picker-sheet.style.ts
var import_components = require("@unbound-app/api/metro/components");
var import_api4 = require("@unbound-app/api");
var { colors } = import_api4.metro.common.Theme;
var effect_picker_sheet_style_default = import_components.Discord.createStyles({
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24
  },
  search: {
    paddingTop: 8,
    paddingBottom: 16
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12
  },
  tile: {
    flex: 1,
    gap: 6
  },
  preview: {
    aspectRatio: 0.75,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "transparent",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors == null ? void 0 : colors.BACKGROUND_MOD_SUBTLE
  },
  selected: {
    borderColor: colors == null ? void 0 : colors.ICON_BRAND
  },
  pressed: {
    opacity: 0.6
  },
  image: {
    width: "100%",
    height: "100%"
  },
  spacer: {
    flex: 1
  }
});

// unbound:packages/plugins/fake-profile-themes/src/lib/effects.ts
var import_api5 = require("@unbound-app/api");
var PROFILE_EFFECT = 1;
var isEffect = (item) => item.type === PROFILE_EFFECT && typeof item.skuId === "string";
function profileEffects(products) {
  var _a, _b;
  const effects = /* @__PURE__ */ new Map();
  for (const product of products) {
    for (const item of (_a = product.items) != null ? _a : []) {
      if (isEffect(item) && !effects.has(item.skuId)) {
        effects.set(item.skuId, {
          skuId: item.skuId,
          title: (_b = item.title) != null ? _b : item.skuId,
          thumbnailPreviewSrc: item.thumbnailPreviewSrc
        });
      }
    }
  }
  return [...effects.values()].sort((a, b) => a.title.localeCompare(b.title));
}
function loadedProducts() {
  const products = import_api5.flux.getStore("CollectiblesCategory").products;
  return products ? [...products.values()] : [];
}
function fetchShop() {
  const actions = import_api5.metro.findByProps(
    "fetchCollectiblesCategories",
    "maybeFetchCollectiblesProduct"
  );
  try {
    actions == null ? void 0 : actions.fetchCollectiblesCategories();
  } catch (error) {
    logger.error("Failed to fetch the collectibles shop:", error);
  }
}

// unbound:packages/plugins/fake-profile-themes/src/components/effect-picker-sheet.tsx
var COLUMNS = 3;
var NONE = { skuId: "", title: "" };
var CategoryStore = import_api6.flux.getStore("CollectiblesCategory");
function EffectTile({ effect, selected, onPress }) {
  const styles = effect_picker_sheet_style_default();
  const title = effect.skuId ? effect.title : messages.NO_EFFECT;
  return /* @__PURE__ */ React.createElement(
    import_react_native.Pressable,
    {
      style: ({ pressed }) => [styles.tile, pressed && styles.pressed],
      accessibilityRole: "button",
      accessibilityLabel: title,
      accessibilityState: { selected },
      onPress
    },
    /* @__PURE__ */ React.createElement(import_react_native.View, { style: [styles.preview, selected && styles.selected] }, effect.thumbnailPreviewSrc ? /* @__PURE__ */ React.createElement(
      import_react_native.Image,
      {
        source: { uri: effect.thumbnailPreviewSrc },
        style: styles.image,
        resizeMode: "cover"
      }
    ) : null),
    /* @__PURE__ */ React.createElement(import_components2.Discord.Text, { variant: "body-xs/medium", color: "text-muted", lineClamp: 1 }, title)
  );
}
function matches(effect, query) {
  return !query || effect.title.toLowerCase().includes(query.toLowerCase());
}
function rowsOf(effects) {
  return Array.from(
    { length: Math.ceil(effects.length / COLUMNS) },
    (_, row) => effects.slice(row * COLUMNS, row * COLUMNS + COLUMNS)
  );
}
function EffectPickerSheet({ selected, onPick, onClose }) {
  const styles = effect_picker_sheet_style_default();
  const { ActionSheet, BottomSheetTitleHeader } = import_components2.BottomSheets;
  const { BottomSheetFlatList: FlatList } = import_components2.GorhomSheet;
  const [query, setQuery] = (0, import_react.useState)("");
  const effects = import_api6.flux.useStore(CategoryStore, () => profileEffects(loadedProducts()));
  const shown = [NONE, ...effects].filter((effect) => !effect.skuId || matches(effect, query));
  (0, import_react.useEffect)(() => fetchShop(), []);
  function pick(skuId) {
    onPick(skuId);
    onClose();
  }
  return /* @__PURE__ */ React.createElement(ActionSheet, { scrollable: true }, /* @__PURE__ */ React.createElement(BottomSheetTitleHeader, { title: messages.EFFECT }), /* @__PURE__ */ React.createElement(
    FlatList,
    {
      data: rowsOf(shown),
      keyExtractor: (row) => row.map((effect) => effect.skuId).join(),
      contentContainerStyle: styles.list,
      keyboardShouldPersistTaps: "handled",
      ListHeaderComponent: /* @__PURE__ */ React.createElement(import_react_native.View, { style: styles.search }, /* @__PURE__ */ React.createElement(
        import_components2.Discord.SearchBar,
        {
          size: "md",
          value: query,
          onChange: setQuery,
          placeholder: messages.SEARCH_EFFECTS
        }
      )),
      ListFooterComponent: effects.length ? null : /* @__PURE__ */ React.createElement(import_components2.Discord.ActivityIndicator, null),
      renderItem: ({ item: row }) => /* @__PURE__ */ React.createElement(import_react_native.View, { style: styles.row }, row.map((effect) => /* @__PURE__ */ React.createElement(
        EffectTile,
        {
          key: effect.skuId,
          effect,
          selected: effect.skuId === selected,
          onPress: () => pick(effect.skuId)
        }
      )), Array.from({ length: COLUMNS - row.length }, (_, index) => /* @__PURE__ */ React.createElement(import_react_native.View, { key: index, style: styles.spacer })))
    }
  ));
}
var effect_picker_sheet_default = EffectPickerSheet;

// unbound:packages/plugins/fake-profile-themes/src/actions.ts
var EFFECT_SHEET = "unbound-fake-profile-effects";
function chosenColors() {
  if (!settings.includeColors) return void 0;
  const primary = parseHex(settings.primary);
  const accent = parseHex(settings.accent);
  return primary === void 0 || accent === void 0 ? null : [primary, accent];
}
function effectTitle(skuId) {
  var _a, _b;
  return (_b = (_a = profileEffects(loadedProducts()).find((effect) => effect.skuId === skuId)) == null ? void 0 : _a.title) != null ? _b : skuId;
}
function copyBioCode() {
  const colors2 = chosenColors();
  if (colors2 === null) {
    import_api7.toasts.show({ title: messages.COPY_CODE, content: messages.BAD_COLOR });
    return;
  }
  const code = encodeProfileCode({ colors: colors2, effect: settings.effect || void 0 });
  if (!code) {
    import_api7.toasts.show({ title: messages.COPY_CODE, content: messages.NOTHING_TO_COPY });
    return;
  }
  import_api7.metro.common.Clipboard.setString(code);
  import_api7.toasts.show({ title: messages.COPY_CODE, content: messages.COPIED });
}
function pickEffect() {
  openSheet(EFFECT_SHEET, effect_picker_sheet_default, {
    selected: settings.effect,
    onPick: (skuId) => {
      settings.effect = skuId;
      import_api7.toasts.show({
        title: messages.EFFECT,
        content: skuId ? format("EFFECT_PICKED", { effect: effectTitle(skuId) }) : messages.EFFECT_CLEARED
      });
    }
  });
}

// zc-virtual:zc-entry:fake-profile-themes
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions_exports);
