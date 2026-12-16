/* ZCord build of the Unbound plugin "Always Animate" (always-animate) v1.0.7.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/always-animate
 * Copyright the plugin's authors (Fiery, adrian).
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

// zc-virtual:zc-entry:always-animate
var zc_entry_always_animate_exports = {};
__export(zc_entry_always_animate_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_always_animate_exports);

// unbound:packages/plugins/always-animate/src/index.tsx
var import_api4 = require("@unbound-app/api");

// unbound:packages/plugins/always-animate/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  avatars: import_schema.setting.boolean({
    default: true,
    title: "AVATARS",
    subtitle: "AVATARS_SUBTITLE"
  }),
  decorations: import_schema.setting.boolean({
    default: true,
    title: "DECORATIONS",
    subtitle: "DECORATIONS_SUBTITLE"
  }),
  nameplates: import_schema.setting.boolean({
    default: true,
    title: "NAMEPLATES",
    subtitle: "NAMEPLATES_SUBTITLE"
  }),
  profileEffects: import_schema.setting.boolean({
    default: true,
    title: "PROFILE_EFFECTS",
    subtitle: "PROFILE_EFFECTS_SUBTITLE"
  }),
  servers: import_schema.setting.boolean({
    default: true,
    title: "SERVER_ICONS",
    subtitle: "SERVER_ICONS_SUBTITLE"
  }),
  emojis: import_schema.setting.boolean({
    default: true,
    title: "EMOJIS",
    subtitle: "EMOJIS_SUBTITLE"
  }),
  stickers: import_schema.setting.boolean({
    default: true,
    title: "STICKERS",
    subtitle: "STICKERS_SUBTITLE"
  }),
  gifs: import_schema.setting.boolean({
    default: true,
    title: "GIFS",
    subtitle: "GIFS_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.always-animate", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins-shared/src/settings/while-enabled.ts
var import_storage = require("@unbound-app/api/storage");
function isOn(key) {
  const value = key.split(".").reduce(
    (node, part) => typeof node === "object" && node !== null ? Reflect.get(node, part) : void 0,
    settings
  );
  return value === true;
}
function whileEnabled(key, enable9) {
  let disable = null;
  function sync() {
    const enabled = isOn(key);
    if (enabled && !disable) {
      disable = enable9();
    } else if (!enabled && disable) {
      disable();
      disable = null;
    }
  }
  const unsubscribe = (0, import_storage.onChange)(
    (payload) => payload.key === null || payload.key === key || key.startsWith(`${payload.key}.`),
    sync
  );
  sync();
  return () => {
    unsubscribe();
    disable == null ? void 0 : disable();
    disable = null;
  };
}
var while_enabled_default = whileEnabled;

// unbound:packages/plugins/always-animate/src/lib/constants.ts
var AVATAR_UTILS_PATH = "utils/AvatarUtils.tsx";
var GUILD_RECORD_PATH = "records/GuildRecord.tsx";
var USER_SETTINGS_PATH = "modules/user_settings/UserSettings.tsx";
var STICKERS_UTILS_PATH = "modules/stickers/StickersUtils.tsx";
var PROFILE_EFFECT_PATH = "modules/collectibles/profile_effects/native/ProfileEffect.tsx";
var ALWAYS_ANIMATE_STICKERS = 0;
var AVATAR_ARGUMENTS = [
  { method: "getUserAvatarURL", index: 1 },
  { method: "getUserAvatarSource", index: 1 },
  { method: "getGuildMemberAvatarURL", index: 1 },
  { method: "getGuildMemberAvatarURLSimple", index: 0, field: "canAnimate" },
  { method: "getUserBannerURL", index: 0, field: "canAnimate" },
  { method: "getGuildMemberBannerURL", index: 0, field: "canAnimate" },
  { method: "getAnimatableSourceWithFallback", index: 0 }
];
var DECORATION_ARGUMENTS = [
  { method: "getAvatarDecorationURL", index: 0, field: "canAnimate" }
];
var SERVER_ARGUMENTS = [
  { method: "getGuildIconURL", index: 0, field: "canAnimate" },
  { method: "getGuildIconSource", index: 0, field: "canAnimate" },
  { method: "getGuildBannerURL", index: 1 },
  { method: "getGuildBannerSource", index: 1 }
];
var GUILD_RECORD_ARGUMENTS = [
  { method: "getGuildIconURL", index: 2 },
  { method: "getGuildIconSource", index: 2 }
];

// unbound:packages/plugins-shared/src/metro/message-rows.ts
var import_api = require("@unbound-app/api");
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
  const MessageRowData = import_api.metro.findByProps("generateMessageRowData");
  if (!MessageRowData) {
    logger.warn(`${feature} skipped: Discord moved generateMessageRowData.`);
    return () => void 0;
  }
  if (before) {
    unpatches.push(
      import_api.patcher.before(MessageRowData, "generateMessageRowData", ({ args }) => {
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
      import_api.patcher.after(MessageRowData, "generateMessageRowData", ({ args, result }) => {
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

// unbound:packages/plugins/always-animate/src/patches/force.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/always-animate/src/lib/arguments.ts
function withField(value, field) {
  return Object.assign(Object.create(Object.getPrototypeOf(value)), value, { [field]: true });
}
function forceAnimateArgument(args, rule) {
  const next = Array.from({ length: Math.max(args.length, rule.index + 1) }, (_, i) => args[i]);
  if (rule.field === void 0) {
    next[rule.index] = true;
    return next;
  }
  const value = next[rule.index];
  if (value && typeof value === "object" && value[rule.field] !== true)
    next[rule.index] = withField(value, rule.field);
  return next;
}

// unbound:packages/plugins/always-animate/src/lib/static-render.ts
var depth = 0;
function isRenderingStatic() {
  return depth > 0;
}
function renderStatic(render) {
  depth++;
  try {
    return render();
  } finally {
    depth--;
  }
}

// unbound:packages/plugins/always-animate/src/patches/force.ts
var noop = () => {
};
function nameOf(path) {
  return path.slice(path.lastIndexOf("/") + 1).replace(/\.tsx?$/, "");
}
function combineCleanups(cleanups) {
  return () => {
    for (const cleanup of cleanups.splice(0).reverse()) cleanup();
  };
}
function onPathLoaded(path, apply) {
  let remove;
  const stopWaiting = import_api2.metro.onModuleLoaded(
    import_api2.metro.filters.byFilePath(path),
    (module2) => {
      remove = apply(module2);
    },
    { onMissing: () => logger.warn(`Animating ${nameOf(path)} skipped: Discord moved it.`) }
  );
  return () => {
    stopWaiting();
    remove == null ? void 0 : remove();
    remove = void 0;
  };
}
function holdersOf(module2) {
  const holders = [module2];
  const fallback = module2.default;
  if (fallback && typeof fallback === "object" && fallback !== module2) holders.push(fallback);
  return holders;
}
function forceAnimateArguments(module2, rules) {
  const cleanups = [];
  for (const holder of holdersOf(module2)) {
    for (const rule of rules) {
      if (typeof holder[rule.method] !== "function") continue;
      cleanups.push(
        import_api2.patcher.before(
          holder,
          rule.method,
          ({ args }) => isRenderingStatic() ? void 0 : forceAnimateArgument(args, rule)
        )
      );
    }
  }
  return combineCleanups(cleanups);
}
function forceResult(module2, method, value) {
  const cleanups = [];
  for (const holder of holdersOf(module2)) {
    if (typeof holder[method] === "function")
      cleanups.push(import_api2.patcher.after(holder, method, () => value));
  }
  return combineCleanups(cleanups);
}
function forceProps(path, props) {
  const component = import_api2.metro.findByFilePath(path);
  if (!component) {
    logger.warn(`Animating ${nameOf(path)} skipped: Discord moved it.`);
    return noop;
  }
  return import_api2.patcher.react.before(component, "default", ({ props: current }) => ({
    ...current,
    ...props
  }));
}
function forceUserSetting(name, value) {
  return onPathLoaded(USER_SETTINGS_PATH, (module2) => {
    const setting2 = module2[name];
    if (!setting2 || typeof setting2 !== "object") return;
    return combineCleanups(
      ["getSetting", "useSetting"].filter((method) => typeof setting2[method] === "function").map((method) => import_api2.patcher.after(setting2, method, () => value))
    );
  });
}
function forceRowFields(fieldsFor) {
  return onMessageRow({
    feature: "Animating message rows",
    before: ({ message, options }) => options && { options: { ...options, ...fieldsFor(message == null ? void 0 : message.id) } }
  });
}

// unbound:packages/plugins/always-animate/src/patches/profile-effects.ts
function enable() {
  return forceProps(PROFILE_EFFECT_PATH, { paused: false });
}
function animateProfileEffects() {
  while_enabled_default("profileEffects", enable);
}

// unbound:packages/plugins/always-animate/src/patches/decorations.ts
function enable2() {
  return combineCleanups([
    onPathLoaded(
      AVATAR_UTILS_PATH,
      (module2) => forceAnimateArguments(module2, DECORATION_ARGUMENTS)
    ),
    forceProps("modules/collectibles/native/components/CutoutableAvatarDecoration.tsx", {
      animate: true
    })
  ]);
}
function animateDecorations() {
  while_enabled_default("decorations", enable2);
}

// unbound:packages/plugins/always-animate/src/patches/nameplates.ts
function enable3() {
  return forceProps("modules/collectibles/nameplates/native/Nameplate.tsx", {
    animate: true,
    loop: true
  });
}
function animateNameplates() {
  while_enabled_default("nameplates", enable3);
}

// unbound:packages/plugins/always-animate/src/patches/stickers.ts
function enable4() {
  return combineCleanups([
    forceUserSetting("AnimateStickers", ALWAYS_ANIMATE_STICKERS),
    onPathLoaded(
      STICKERS_UTILS_PATH,
      (module2) => forceResult(module2, "shouldAnimateSticker", true)
    ),
    forceRowFields((messageId) => messageId ? { animatingStickerMessageId: messageId } : {})
  ]);
}
function animateStickers() {
  while_enabled_default("stickers", enable4);
}

// unbound:packages/plugins/always-animate/src/patches/servers.ts
function enable5() {
  return combineCleanups([
    onPathLoaded(
      AVATAR_UTILS_PATH,
      (module2) => forceAnimateArguments(module2, SERVER_ARGUMENTS)
    ),
    onPathLoaded(
      GUILD_RECORD_PATH,
      (module2) => forceAnimateArguments(module2, GUILD_RECORD_ARGUMENTS)
    ),
    forceProps("modules/guild/native/GuildIcon.tsx", { animate: true })
  ]);
}
function animateServers() {
  while_enabled_default("servers", enable5);
}

// unbound:packages/plugins/always-animate/src/patches/avatars.ts
var import_api3 = require("@unbound-app/api");
var CUTOUTABLE_AVATAR_IMAGE_PATH = "design/void/CutoutableAvatarImage/native/CutoutableAvatarImage.tsx";
function drawsWithSvg(props) {
  var _a;
  const cutout = props == null ? void 0 : props.cutout;
  return cutout != null && ((_a = cutout.nativeCutouts) == null ? void 0 : _a.length) !== 1;
}
function animateCutoutableAvatars() {
  const component = import_api3.metro.findByFilePath(CUTOUTABLE_AVATAR_IMAGE_PATH);
  if (!component) {
    logger.warn("Animating CutoutableAvatarImage skipped: Discord moved it.");
    return () => {
    };
  }
  return import_api3.patcher.react.instead(component, "default", ({ props, original }) => {
    const next = { ...props, animate: true };
    return drawsWithSvg(props) ? renderStatic(() => original(next)) : original(next);
  });
}
function enable6() {
  return combineCleanups([
    onPathLoaded(
      AVATAR_UTILS_PATH,
      (module2) => forceAnimateArguments(module2, AVATAR_ARGUMENTS)
    ),
    forceProps("design/void/Avatar/native/Avatar.tsx", { animate: true }),
    animateCutoutableAvatars(),
    forceProps("modules/group_dm/native/GroupDMAvatar.tsx", { animate: true })
  ]);
}
function animateAvatars() {
  while_enabled_default("avatars", enable6);
}

// unbound:packages/plugins/always-animate/src/patches/emojis.ts
function enable7() {
  return combineCleanups([
    forceUserSetting("AnimateEmoji", true),
    forceRowFields(() => ({ animateEmoji: true })),
    forceProps("modules/activity_status/native/ActivityEmoji.tsx", { animate: true })
  ]);
}
function animateEmojis() {
  while_enabled_default("emojis", enable7);
}

// unbound:packages/plugins/always-animate/src/patches/gifs.ts
function enable8() {
  return combineCleanups([
    forceUserSetting("GifAutoPlay", true),
    forceRowFields(() => ({ gifAutoPlay: true }))
  ]);
}
function animateGifs() {
  while_enabled_default("gifs", enable8);
}

// unbound:packages/plugins/always-animate/src/index.tsx
function start() {
  animateAvatars();
  animateDecorations();
  animateNameplates();
  animateProfileEffects();
  animateServers();
  animateEmojis();
  animateStickers();
  animateGifs();
}
function stop() {
  import_api4.patcher.unpatchAll();
}

// unbound:packages/plugins/always-animate/i18n/en-US.json
var en_US_default = {
  AVATARS: "Avatars",
  AVATARS_SUBTITLE: "Animated avatars and profile banners",
  DECORATIONS: "Avatar Decorations",
  DECORATIONS_SUBTITLE: "Decorations around avatars",
  NAMEPLATES: "Nameplates",
  NAMEPLATES_SUBTITLE: "Nameplates behind names, on a loop",
  PROFILE_EFFECTS: "Profile Effects",
  PROFILE_EFFECTS_SUBTITLE: "Effects on top of profiles",
  SERVER_ICONS: "Server Icons",
  SERVER_ICONS_SUBTITLE: "Animated server icons and banners",
  EMOJIS: "Emojis",
  EMOJIS_SUBTITLE: "Emojis in messages, reactions and custom statuses",
  STICKERS: "Stickers",
  STICKERS_SUBTITLE: "Animated stickers, on a loop",
  GIFS: "GIFs",
  GIFS_SUBTITLE: "GIFs play without tapping them"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.always-animate");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:always-animate
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
