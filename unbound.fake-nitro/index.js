/* ZCord build of the Unbound plugin "Fake Nitro" (fake-nitro) v1.3.3.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/fake-nitro
 * Copyright the plugin's authors (ArjixWasTaken, D3SOX, V, fawn, Captain, Nuckyz, AutumnVN, sadan, Livie, adrian).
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

// zc-virtual:zc-entry:fake-nitro
var zc_entry_fake_nitro_exports = {};
__export(zc_entry_fake_nitro_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_fake_nitro_exports);

// unbound:packages/plugins/fake-nitro/src/index.tsx
var import_api6 = require("@unbound-app/api");

// unbound:packages/plugins/fake-nitro/src/flux/interceptors.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/fake-nitro/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  emojis: import_schema.setting.boolean({ default: true, title: "EMOJIS", subtitle: "EMOJIS_SUBTITLE" }),
  emojiSize: import_schema.setting.integer({ default: 48, min: 16, max: 160, step: 8, title: "EMOJI_SIZE" }),
  stickers: import_schema.setting.boolean({ default: true, title: "STICKERS", subtitle: "STICKERS_SUBTITLE" }),
  stickerSize: import_schema.setting.integer({
    default: 160,
    min: 32,
    max: 320,
    step: 32,
    title: "STICKER_SIZE"
  }),
  receiveEmojis: import_schema.setting.boolean({
    default: true,
    title: "RECEIVE_EMOJIS",
    subtitle: "RECEIVE_EMOJIS_SUBTITLE"
  }),
  receiveStickers: import_schema.setting.boolean({
    default: true,
    title: "RECEIVE_STICKERS",
    subtitle: "RECEIVE_STICKERS_SUBTITLE"
  }),
  streamQuality: import_schema.setting.boolean({
    default: true,
    title: "STREAM_QUALITY",
    subtitle: "STREAM_QUALITY_SUBTITLE"
  }),
  hyperlinks: import_schema.setting.boolean({
    default: true,
    title: "HYPERLINKS",
    subtitle: "HYPERLINKS_SUBTITLE"
  }),
  hyperlinksInText: import_schema.setting.boolean({
    default: true,
    title: "HYPERLINKS_IN_TEXT",
    subtitle: "HYPERLINKS_IN_TEXT_SUBTITLE",
    visibleWhen: "hyperlinks"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.fake-nitro", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/fake-nitro/src/lib/receive.ts
var LINK = /(?:\[([^\]\n]*)\]\()?<?(https:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\/(emojis|stickers)\/(\d{17,20})\.(\w+)(?:\?[^\s)>]*)?)>?(?:\))?/g;
var STICKER_FORMATS = { png: 1, gif: 4 };
function readLink(url) {
  var _a;
  const match = /\/(emojis|stickers)\/(\d{17,20})\.(\w+)(?:\?(\S*))?/.exec(url);
  if (!match) return;
  const [, folder, id, extension, query = ""] = match;
  const search = new URLSearchParams(query);
  return {
    kind: folder === "emojis" ? "emoji" : "sticker",
    id,
    extension,
    name: (_a = search.get("name")) != null ? _a : void 0,
    animated: search.get("animated") === "true" || extension === "gif"
  };
}
function emojiName(name) {
  var _a;
  const cleaned = (_a = name == null ? void 0 : name.replace(/~\d+$/, "").replace(/\W/g, "")) != null ? _a : "";
  return cleaned.length >= 2 ? cleaned : "emoji";
}
function embedLinks(embed) {
  var _a, _b;
  return [embed.url, (_a = embed.image) == null ? void 0 : _a.url, (_b = embed.thumbnail) == null ? void 0 : _b.url].filter(
    (url) => Boolean(url)
  );
}
function dropEmbeds(embeds, ids) {
  return embeds == null ? void 0 : embeds.filter(
    (embed) => !embedLinks(embed).some((url) => {
      var _a, _b;
      return ids.has((_b = (_a = readLink(url)) == null ? void 0 : _a.id) != null ? _b : "");
    })
  );
}
function realExpressions(message, { emojis = true, stickers = true } = {}) {
  var _a, _b;
  const content = (_a = message.content) != null ? _a : "";
  if (!content.includes("discordapp.")) return;
  const found = [...content.matchAll(LINK)].map((match) => ({ match, link: readLink(match[2]) }));
  const stickerLinks = found.filter(
    ({ link }) => (link == null ? void 0 : link.kind) === "sticker" && STICKER_FORMATS[link.extension]
  );
  const onlyStickers = stickers && stickerLinks.length > 0 && content.replace(LINK, "").trim() === "" && stickerLinks.length === found.length;
  const changed = /* @__PURE__ */ new Set();
  const text = content.replace(LINK, (whole, masked, url) => {
    var _a2;
    const link = readLink(url);
    if (!link) return whole;
    if (link.kind === "emoji" && emojis) {
      changed.add(link.id);
      return `<${link.animated ? "a" : ""}:${emojiName((_a2 = link.name) != null ? _a2 : masked)}:${link.id}>`;
    }
    if (link.kind === "sticker" && onlyStickers) {
      changed.add(link.id);
      return "";
    }
    return whole;
  });
  if (!changed.size) return;
  const stickerItems = onlyStickers ? stickerLinks.map(({ match, link }) => ({
    id: link.id,
    name: match[1] || "sticker",
    format_type: STICKER_FORMATS[link.extension]
  })) : [];
  return {
    ...message,
    content: text.trim(),
    embeds: dropEmbeds(message.embeds, changed),
    sticker_items: [...(_b = message.sticker_items) != null ? _b : [], ...stickerItems]
  };
}

// unbound:packages/plugins/fake-nitro/src/flux/interceptors.ts
function turnBack(message) {
  var _a;
  return (_a = realExpressions(message, {
    emojis: settings.receiveEmojis,
    stickers: settings.receiveStickers
  })) != null ? _a : message;
}
function interceptReceivedMessages() {
  if (!settings.receiveEmojis && !settings.receiveStickers) return;
  for (const type of ["MESSAGE_CREATE", "MESSAGE_UPDATE"]) {
    import_api.flux.interceptAction(type, (action) => {
      const payload = action;
      if (payload.message) payload.message = turnBack(payload.message);
      return false;
    });
  }
  import_api.flux.interceptAction("LOAD_MESSAGES_SUCCESS", (action) => {
    const payload = action;
    if (Array.isArray(payload.messages)) payload.messages = payload.messages.map(turnBack);
    return false;
  });
}

// unbound:packages/plugins/fake-nitro/src/patches/emojis.ts
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins/fake-nitro/src/lib/links.ts
var STICKER_EXTENSIONS = { 1: "png", 2: "png", 4: "gif" };
function linked(url, name, hyperlink) {
  return hyperlink ? `[${name}](${url})` : url;
}
function emojiLink(emoji, size, hyperlink) {
  const animated = emoji.animated ? "&animated=true" : "";
  const url = `https://cdn.discordapp.com/emojis/${emoji.id}.webp?size=${size}${animated}&name=${encodeURIComponent(emoji.name)}&lossless=true`;
  return linked(url, emoji.name, hyperlink);
}
function stickerLink(sticker, size, hyperlink) {
  const extension = STICKER_EXTENSIONS[sticker.format_type];
  if (!extension) return;
  return linked(
    `https://media.discordapp.net/stickers/${sticker.id}.${extension}?size=${size}`,
    sticker.name,
    hyperlink
  );
}
function emojisIn(content) {
  const found = /* @__PURE__ */ new Map();
  for (const [, animated, name, id] of content.matchAll(/<(a?):([^:>]+):(\d{17,20})>/g)) {
    if (!found.has(id)) found.set(id, { id, name, animated: animated === "a" });
  }
  return [...found.values()];
}
function isOnlyEmojis(content) {
  return /^(?:\s*<a?:[^:>]+:\d{17,20}>)+\s*$/.test(content);
}
function replaceEmojis(content, emojis, canUse, link) {
  return emojis.filter((emoji) => !canUse(emoji)).reduce(
    (text, emoji) => text.replace(new RegExp(`<a?:[^:>]+:${emoji.id}>`, "g"), link(emoji)),
    content
  );
}

// unbound:packages/plugins/fake-nitro/src/lib/premium.ts
var import_api2 = require("@unbound-app/api");
var UNICODE = 0;
function canUseEmoji(emoji, channel) {
  if (emoji.type === UNICODE) return true;
  if (emoji.available === false) return false;
  const premium = import_api2.metro.findByProps("canUseEmojisEverywhere", { lazy: false });
  const user = import_api2.flux.getStore("User").getCurrentUser();
  const sameGuild = Boolean(channel == null ? void 0 : channel.guild_id) && emoji.guildId === (channel == null ? void 0 : channel.guild_id);
  if (!(premium == null ? void 0 : premium.canUseEmojisEverywhere(user))) return !emoji.animated && sameGuild;
  const externalEmojis = import_api2.metro.common.Constants.Permissions.USE_EXTERNAL_EMOJIS;
  return sameGuild || !(channel == null ? void 0 : channel.guild_id) || Boolean(import_api2.flux.getStore("Permission").can(externalEmojis, channel));
}

// unbound:packages/plugins/fake-nitro/src/patches/emojis.ts
function hyperlinksFor(content) {
  return settings.hyperlinks && !(settings.hyperlinksInText && isOnlyEmojis(content));
}
function patchEmojiUnlocks() {
  var _a, _b;
  if (!settings.emojis) return;
  const EmojiUtils = import_api3.metro.findByProps("getEmojiUnavailableReason", "isEmojiPremiumLocked");
  const reasons = (_b = (_a = import_api3.metro.findByProps("EmojiDisabledReasons", { lazy: false })) == null ? void 0 : _a.EmojiDisabledReasons) != null ? _b : {};
  const bypassed = new Set(
    [reasons.PREMIUM_LOCKED, reasons.DISALLOW_EXTERNAL].filter(
      (reason) => reason !== void 0
    )
  );
  if (!EmojiUtils) {
    logger.warn("Fake emojis skipped: Discord moved its emoji utilities.");
    return;
  }
  import_api3.patcher.instead(EmojiUtils, "isEmojiPremiumLocked", () => false);
  import_api3.patcher.instead(EmojiUtils, "isEmojiCategoryNitroLocked", () => false);
  import_api3.patcher.after(
    EmojiUtils,
    "getEmojiUnavailableReason",
    ({ result }) => bypassed.has(result) ? null : result
  );
  import_api3.patcher.instead(
    EmojiUtils,
    "isEmojiFilteredOrLocked",
    ({ args }) => EmojiUtils.isEmojiFiltered(...args)
  );
  import_api3.patcher.instead(
    EmojiUtils,
    "isEmojiDisabled",
    ({ args }) => EmojiUtils.getEmojiUnavailableReason(...args) != null
  );
  import_api3.patcher.before(EmojiUtils, "getEmojiUnavailableReasons", ({ args }) => {
    const options = args[0];
    if (options) options.bypassPremiumEmojiEntitlement = true;
  });
}
function patchEmojiSending() {
  if (!settings.emojis) return;
  import_api3.patcher.before(import_api3.metro.api.Messages, "sendMessage", ({ args }) => {
    var _a;
    const [channelId, message] = args;
    if (!(message == null ? void 0 : message.content) || !((_a = message.validNonShortcutEmojis) == null ? void 0 : _a.length)) return;
    const channel = import_api3.flux.getStore("Channel").getChannel(channelId);
    const hyperlink = hyperlinksFor(message.content);
    message.content = replaceEmojis(
      message.content,
      message.validNonShortcutEmojis,
      (emoji) => canUseEmoji(emoji, channel),
      (emoji) => emojiLink(emoji, settings.emojiSize, hyperlink)
    );
    message.validNonShortcutEmojis = message.validNonShortcutEmojis.filter(
      (emoji) => canUseEmoji(emoji, channel)
    );
  });
}
function withGuild(emoji) {
  const known = import_api3.flux.getStore("Emoji").getCustomEmojiById(emoji.id);
  return { ...emoji, guildId: known == null ? void 0 : known.guildId };
}
function patchEmojiEditing() {
  if (!settings.emojis) return;
  import_api3.patcher.before(import_api3.metro.api.Messages, "editMessage", ({ args }) => {
    const [channelId, , message] = args;
    if (!(message == null ? void 0 : message.content)) return;
    const channel = import_api3.flux.getStore("Channel").getChannel(channelId);
    const hyperlink = hyperlinksFor(message.content);
    message.content = replaceEmojis(
      message.content,
      emojisIn(message.content).map(withGuild),
      (emoji) => canUseEmoji(emoji, channel),
      (emoji) => emojiLink(emoji, settings.emojiSize, hyperlink)
    );
  });
}

// unbound:packages/plugins/fake-nitro/src/patches/stickers.ts
var import_api4 = require("@unbound-app/api");
var SENDABLE = 0;
var NONSENDABLE = 2;
var originalSendability;
function sendableForReal(sticker, channel) {
  const user = import_api4.flux.getStore("User").getCurrentUser();
  return (originalSendability == null ? void 0 : originalSendability(sticker, user, channel)) === SENDABLE;
}
function patchStickerUnlocks() {
  if (!settings.stickers) return;
  const Stickers = import_api4.metro.findByProps("getStickerSendability", "isSendableSticker", {
    lazy: false
  });
  if (!Stickers) {
    logger.warn("Fake stickers skipped: Discord moved getStickerSendability.");
    return;
  }
  originalSendability = Stickers.getStickerSendability.bind(Stickers);
  import_api4.patcher.after(
    Stickers,
    "getStickerSendability",
    ({ result }) => result === NONSENDABLE ? result : SENDABLE
  );
  import_api4.patcher.instead(Stickers, "isSendableSticker", () => true);
}
function lockedStickers(channelId, stickerIds) {
  const StickersStore = import_api4.flux.getStore("Stickers");
  const channel = import_api4.flux.getStore("Channel").getChannel(channelId);
  return stickerIds.map((id) => StickersStore.getStickerById(id)).filter(
    (sticker) => Boolean(sticker) && !sendableForReal(sticker, channel)
  );
}
function linksFor(locked) {
  const links = locked.map((sticker) => stickerLink(sticker, settings.stickerSize, settings.hyperlinks)).filter((link) => Boolean(link));
  if (links.length < locked.length) {
    logger.warn(
      `Failed to link a sticker in ${locked.map(({ id }) => id).join(", ")}: animated stickers have no image to link.`
    );
  }
  return links;
}
function isSendOptions(value) {
  return typeof value === "object" && value !== null && Array.isArray(value.stickerIds);
}
function patchStickerSending() {
  if (!settings.stickers) return;
  const { Messages } = import_api4.metro.api;
  import_api4.patcher.before(Messages, "sendMessage", ({ args }) => {
    var _a;
    const [channelId, message] = args;
    const optionsIndex = args.findIndex((arg, index) => index > 1 && isSendOptions(arg));
    const options = args[optionsIndex];
    if (!message || !((_a = options == null ? void 0 : options.stickerIds) == null ? void 0 : _a.length)) return;
    const locked = lockedStickers(channelId, options.stickerIds);
    if (!locked.length) return;
    const lockedIds = new Set(locked.map(({ id }) => id));
    const next = [...args];
    next[1] = {
      ...message,
      content: [message.content, ...linksFor(locked)].filter(Boolean).join(" ")
    };
    next[optionsIndex] = {
      ...options,
      stickerIds: options.stickerIds.filter((id) => !lockedIds.has(id))
    };
    return next;
  });
  import_api4.patcher.instead(Messages, "sendStickers", ({ args, original, this: self }) => {
    const [channelId, stickerIds] = args;
    const locked = lockedStickers(channelId, stickerIds);
    if (!locked.length) return original.apply(self, args);
    const links = linksFor(locked);
    if (!links.length) return;
    return Messages.sendMessage(channelId, {
      content: links.join(" "),
      tts: false,
      invalidEmojis: [],
      validNonShortcutEmojis: []
    });
  });
}

// unbound:packages/plugins/fake-nitro/src/patches/streaming.ts
var import_api5 = require("@unbound-app/api");
var STREAM_FEATURES = [
  "STREAM_MID_QUALITY",
  "STREAM_HIGH_QUALITY",
  "INCREASED_VIDEO_UPLOAD_QUALITY"
];
function patchStreamQuality() {
  if (!settings.streamQuality) return;
  const Features = import_api5.metro.findByProps("canUserUse", "STREAM_HIGH_QUALITY", { lazy: false });
  if (!Features) {
    logger.warn("Stream quality skipped: Discord moved its premium features.");
    return;
  }
  const unlocked = new Set(STREAM_FEATURES.map((name) => Features[name]));
  import_api5.patcher.instead(
    Features,
    "canUserUse",
    ({ args, original }) => unlocked.has(args[0]) ? true : original(...args)
  );
}

// unbound:packages/plugins/fake-nitro/src/index.tsx
function start() {
  patchEmojiUnlocks();
  patchEmojiSending();
  patchEmojiEditing();
  patchStickerUnlocks();
  patchStickerSending();
  interceptReceivedMessages();
  patchStreamQuality();
}
function stop() {
  import_api6.patcher.unpatchAll();
}

// unbound:packages/plugins/fake-nitro/i18n/en-US.json
var en_US_default = {
  EMOJIS: "Fake emojis",
  EMOJIS_SUBTITLE: "Send emojis you cannot use as links to their image.",
  EMOJI_SIZE: "Emoji size",
  STICKERS: "Fake stickers",
  STICKERS_SUBTITLE: "Send stickers you cannot use as links to their image.",
  STICKER_SIZE: "Sticker size",
  HYPERLINKS: "Hide links behind names",
  HYPERLINKS_SUBTITLE: "Sends [name](link) instead of the bare link.",
  HYPERLINKS_IN_TEXT: "Plain links for emoji-only messages",
  HYPERLINKS_IN_TEXT_SUBTITLE: "Skips [name](link) when a message is just emojis, so they show as images.",
  RECEIVE_EMOJIS: "Show received fake emojis",
  RECEIVE_EMOJIS_SUBTITLE: "Turn emoji links sent with Fake Nitro, yours included, back into emojis.",
  RECEIVE_STICKERS: "Show received fake stickers",
  RECEIVE_STICKERS_SUBTITLE: "Turn messages that are only sticker links, yours included, back into stickers.",
  STREAM_QUALITY: "Unlock stream quality",
  STREAM_QUALITY_SUBTITLE: "Stream in Nitro's resolutions and frame rates, and upload videos in high quality."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.fake-nitro");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:fake-nitro
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
