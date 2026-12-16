/* ZCord build of the Unbound plugin "Fix GIF Downloads" (fix-gif-download) v1.0.7.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/fix-gif-download
 * Copyright the plugin's authors (adrian).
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

// zc-virtual:zc-entry:fix-gif-download
var zc_entry_fix_gif_download_exports = {};
__export(zc_entry_fix_gif_download_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_fix_gif_download_exports);

// unbound:packages/plugins/fix-gif-download/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/fix-gif-download/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/fix-gif-download/src/lib/media-record.ts
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
function findDeep(value, match, maxDepth, priorityKeys = [], depth = 0) {
  if (depth > maxDepth) return null;
  const matched = match(value);
  if (matched || !isRecord(value)) return matched;
  for (const key of [...priorityKeys, ...Object.keys(value)]) {
    const found = findDeep(value[key], match, maxDepth, priorityKeys, depth + 1);
    if (found) return found;
  }
  return null;
}

// unbound:packages/plugins/fix-gif-download/src/lib/discord-proxy.ts
function isDiscordExternalProxy(value) {
  try {
    const url = new URL(value);
    return /^(?:images-ext-\d+|media)\.discordapp\.net$/i.test(url.hostname) && /\/external\//i.test(url.pathname);
  } catch (e) {
    return false;
  }
}
function getDiscordProxyTarget(value) {
  if (!isDiscordExternalProxy(value)) return null;
  try {
    const path = decodeURIComponent(new URL(value).pathname);
    const targetIndex = path.indexOf("/https/");
    if (targetIndex < 0) return null;
    const prefix = path.slice("/external/".length, targetIndex);
    const target = `https://${path.slice(targetIndex + "/https/".length)}`;
    return prefix.startsWith("?") ? `${target}${prefix}` : target;
  } catch (e) {
    return null;
  }
}

// unbound:packages/plugins/fix-gif-download/src/lib/constants.ts
var KLIPY_API_KEY = "685pfsUU3EODe5rjG3li8rLUdfyydxxfh8fPym7wM5dvr0jklulSi6g5BSWlL3zG";
var SOURCE_KEYS = [
  "sourceURI",
  "sourceUri",
  "sourceUrl",
  "originalURI",
  "originalUri",
  "originalUrl",
  "proxyUrl",
  "proxyURL",
  "mediaUrl",
  "mediaURL",
  "videoURI",
  "videoUrl",
  "imageUrl",
  "src",
  "source",
  "thumbnail",
  "uri",
  "url"
];
var NESTED_KEYS = [
  "media",
  "source",
  "original",
  "attachment",
  "gif",
  "result",
  "data",
  "image",
  "thumbnail",
  "video",
  "embed"
];

// unbound:packages/plugins/fix-gif-download/src/lib/gif-url.ts
function isGifProvider(value) {
  return /(?:klipy|tenor|giphy)/i.test(value);
}
function isGifContentType(value) {
  return typeof value === "string" && value.toLowerCase().startsWith("image/gif");
}
function hasGifExtension(value) {
  var _a;
  try {
    const url = new URL(value);
    return url.pathname.toLowerCase().endsWith(".gif") || ((_a = url.searchParams.get("format")) == null ? void 0 : _a.toLowerCase()) === "gif";
  } catch (e) {
    return /(?:^|[/?_.-])gif(?:$|[/?_.-])/i.test(value);
  }
}
function isGifProviderVideo(value) {
  var _a;
  try {
    const url = new URL(value);
    const pathname = url.pathname.toLowerCase();
    const format = (_a = url.searchParams.get("format")) == null ? void 0 : _a.toLowerCase();
    return isGifProvider(`${url.hostname}${pathname}${url.search}`) && (/\.(?:mp4|webm|webp)$/.test(pathname) || format === "mp4" || format === "video" || format === "webp");
  } catch (e) {
    return isGifProvider(value) && /\.(?:mp4|webm|webp)(?:$|[?#])/i.test(value);
  }
}
function canonicalGiphyUrl(url) {
  var _a, _b, _c;
  const id = (_c = (_a = url.pathname.match(/\/media\/([^/]+)/i)) == null ? void 0 : _a[1]) != null ? _c : (_b = url.pathname.match(/\/gifs\/[^/]*?([a-z0-9]{6,})$/i)) == null ? void 0 : _b[1];
  return id ? `https://media.giphy.com/media/${id}/giphy.gif` : url.toString();
}
function directGifUrl(value) {
  var _a;
  try {
    const url = new URL(value);
    const pathname = url.pathname.toLowerCase();
    if (isDiscordExternalProxy(value)) {
      const target = getDiscordProxyTarget(value);
      if (target) return directGifUrl(target);
      return pathname.endsWith(".gif") ? url.toString() : null;
    }
    if (pathname.endsWith(".gif")) {
      const format = (_a = url.searchParams.get("format")) == null ? void 0 : _a.toLowerCase();
      if (format && format !== "gif") url.searchParams.set("format", "gif");
      return url.toString();
    }
    if (url.searchParams.get("animated") === "true" && /\.(?:webp|avif|mp4)$/.test(pathname)) {
      const gif = withPathname(url, url.pathname.replace(/\.(?:webp|avif|mp4)$/i, ".gif"));
      gif.searchParams.set("format", "gif");
      return gif.toString();
    }
    const host = url.hostname.toLowerCase();
    if (host.includes("giphy.com") && /\/gifs?\//i.test(url.pathname)) {
      const canonical = canonicalGiphyUrl(url);
      if (canonical !== url.toString()) return canonical;
    }
    if (host === "tenor.com") {
      return withPathname(url, `${url.pathname}.gif`).toString();
    }
  } catch (e) {
  }
  return null;
}
function asGifUrl(value) {
  if (isDiscordExternalProxy(value)) {
    const target = getDiscordProxyTarget(value);
    if (target) return asGifUrl(target);
    return hasGifExtension(value) ? value : null;
  }
  const direct = directGifUrl(value);
  if (direct) return direct;
  if (!isGifProviderVideo(value)) return null;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (host.includes("giphy.com")) return canonicalGiphyUrl(url);
    if (host.includes("klipy.com")) return null;
    if (url.searchParams.has("format")) url.searchParams.set("format", "gif");
    return withPathname(url, url.pathname.replace(/\.(?:mp4|webm|webp)$/i, ".gif")).toString();
  } catch (e) {
    return value.replace(/\.(?:mp4|webm)(?=$|[?#])/i, ".gif");
  }
}
function withPathname(url, pathname) {
  return new URL(`${pathname}${url.search}${url.hash}`, url.origin);
}
function getPreferredGifUrl(value, depth = 0) {
  if (depth > 3) return null;
  if (typeof value === "string") return asGifUrl(value);
  if (!isRecord(value)) return null;
  let derived = null;
  for (const key of SOURCE_KEYS) {
    const candidate = value[key];
    if (typeof candidate !== "string") {
      continue;
    }
    const direct = directGifUrl(candidate);
    if (direct) return direct;
    derived != null ? derived : derived = asGifUrl(candidate);
  }
  if (derived) return derived;
  for (const key of NESTED_KEYS) {
    const nested = getPreferredGifUrl(value[key], depth + 1);
    if (nested) return nested;
  }
  return null;
}
function isGifSource(value, contentType, depth = 0) {
  var _a, _b;
  if (depth > 3) return false;
  if (isGifContentType(contentType)) return true;
  if (typeof value === "string") return hasGifExtension(value) || isGifProviderVideo(value);
  if (!isRecord(value)) return false;
  if (typeof value.providerName === "string" && isGifProvider(value.providerName)) return true;
  if (isGifContentType((_b = (_a = value.contentType) != null ? _a : value.mimeType) != null ? _b : value.type)) return true;
  return [...SOURCE_KEYS, ...NESTED_KEYS].some(
    (key) => isGifSource(value[key], void 0, depth + 1)
  );
}

// unbound:packages/plugins/fix-gif-download/src/lib/klipy.ts
var resolved = /* @__PURE__ */ new Map();
var requests = /* @__PURE__ */ new Map();
function mediaFolder(value) {
  var _a, _b, _c;
  try {
    const url = new URL((_a = getDiscordProxyTarget(value)) != null ? _a : value);
    return (_c = (_b = url.pathname.match(/\/ii\/(.+)\/[^/]+$/i)) == null ? void 0 : _b[1]) != null ? _c : null;
  } catch (e) {
    return null;
  }
}
function pageSlug(value) {
  var _a;
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (!url.hostname.toLowerCase().endsWith("klipy.com")) return null;
    const slug = (_a = url.pathname.match(/^\/gifs\/([^/?#]+)/i)) == null ? void 0 : _a[1];
    return slug ? decodeURIComponent(slug) : null;
  } catch (e) {
    return null;
  }
}
function title(value) {
  if (!isRecord(value)) return null;
  for (const key of ["title", "description", "slug"]) {
    const candidate = value[key];
    if (typeof candidate === "string" && candidate) return candidate;
  }
  return null;
}
function klipyFolder(value) {
  return typeof value === "string" && /klipy/i.test(value) ? mediaFolder(value) : null;
}
function klipyGifUrl(value) {
  return typeof value === "string" && /\.gif(?:$|[?#])/i.test(value) && /klipy/i.test(value) ? value : null;
}
function findGifUrl(value) {
  return findDeep(value, klipyGifUrl, 7, [
    "gif",
    "url",
    "sourceURI",
    "sourceUri",
    "sourceUrl",
    "originalUrl",
    "mediaUrl"
  ]);
}
function resultSlug(result) {
  return isRecord(result) && typeof result.slug === "string" ? result.slug : null;
}
function isSlugMatch(result, slug) {
  const candidate = resultSlug(result);
  return !!slug && !!candidate && (candidate === slug || candidate.startsWith(`${slug}--`));
}
function isFolderMatch(url, folder) {
  return !!folder && mediaFolder(url) === folder;
}
function pickKlipyGif(results, slug, folder) {
  for (const result of results) {
    const url = findGifUrl(result);
    if (url && isFolderMatch(url, folder)) return url;
  }
  for (const result of results) {
    const url = findGifUrl(result);
    if (url && isSlugMatch(result, slug)) return url;
  }
  return null;
}
async function search(slug, folder) {
  try {
    const query = encodeURIComponent(slug.replace(/[-_]+/g, " "));
    const response = await fetch(
      `https://api.klipy.com/api/v1/${KLIPY_API_KEY}/gifs/search?per_page=30&q=${query}&page=1&customer_id=unbound`
    );
    if (!response.ok) return null;
    const payload = await response.json();
    const results = isRecord(payload) && isRecord(payload.data) ? payload.data.data : null;
    if (!Array.isArray(results)) return null;
    return pickKlipyGif(results, slug, folder);
  } catch (e) {
  }
  return null;
}
async function resolveKlipyGifUrl(value) {
  var _a, _b;
  const folder = findDeep(value, klipyFolder, 5, [...SOURCE_KEYS, ...NESTED_KEYS]);
  const slug = (_a = findDeep(value, pageSlug, 5, [
    "url",
    "uri",
    "sourceURI",
    "sourceUri",
    "sourceUrl",
    "embed",
    "original",
    "source",
    "media"
  ])) != null ? _a : findDeep(value, title, 5, [
    "media",
    "source",
    "original",
    "attachment",
    "gif",
    "result",
    "data",
    "embed"
  ]);
  const key = folder != null ? folder : slug;
  if (!key) return null;
  const cached = (_b = resolved.get(key)) != null ? _b : requests.get(key);
  if (cached) return cached;
  if (!slug) return null;
  const request = search(slug, folder);
  requests.set(key, request);
  try {
    const url = await request;
    if (url) resolved.set(key, url);
    return url;
  } finally {
    requests.delete(key);
  }
}

// unbound:packages/plugins/fix-gif-download/src/patches.ts
function getGifType(manager, { MediaTypes, MediaTypesFile }) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  return (_i = (_h = (_e = (_c = (_a = manager.MediaType) == null ? void 0 : _a.GIF) != null ? _c : (_b = MediaTypes == null ? void 0 : MediaTypes.MediaType) == null ? void 0 : _b.GIF) != null ? _e : (_d = MediaTypesFile == null ? void 0 : MediaTypesFile.MediaType) == null ? void 0 : _d.GIF) != null ? _h : (_g = (_f = MediaTypesFile == null ? void 0 : MediaTypesFile.default) == null ? void 0 : _f.MediaType) == null ? void 0 : _g.GIF) != null ? _i : 1;
}
function patchDownload(manager, method, types) {
  function asGif(args, gifUrl) {
    const rewritten = [...args];
    rewritten[0] = gifUrl;
    rewritten[1] = getGifType(manager, types);
    if (method === "downloadMediaAssetWithContentType") rewritten[2] = "image/gif";
    return rewritten;
  }
  import_api.patcher.instead(manager, method, ({ args, original, this: self }) => {
    const [source, , contentType] = args;
    const gifUrl = getPreferredGifUrl(source);
    if (gifUrl) return original.apply(self, asGif(args, gifUrl));
    if (!isGifSource(source, contentType)) return original.apply(self, args);
    return resolveKlipyGifUrl(source).then(
      (resolved2) => original.apply(self, resolved2 ? asGif(args, resolved2) : args)
    );
  });
}
function patchManager(manager, types) {
  for (const method of [
    "extractMediaSourcesFromMessage",
    "extractMediaSourcesFromEmbed",
    "extractMediaFromEmbed",
    "extractMediaFromAttachment",
    "getEmbedMedia"
  ]) {
    if (typeof manager[method] !== "function") {
      continue;
    }
    import_api.patcher.after(manager, method, ({ args, result }) => {
      void resolveKlipyGifUrl(args[0]);
      void resolveKlipyGifUrl(result);
    });
  }
  if (typeof manager.isGIFSource === "function") {
    import_api.patcher.after(manager, "isGIFSource", ({ args }) => {
      if (isGifSource(args[0], args[1])) return true;
    });
  }
  for (const method of ["downloadMediaAsset", "downloadMediaAssetWithContentType"]) {
    if (typeof manager[method] === "function") {
      patchDownload(manager, method, types);
    }
  }
}
function patchMediaManager() {
  const types = {
    MediaTypes: import_api.metro.findByProps("GIF_RE_IOS", "MediaType"),
    MediaTypesFile: import_api.metro.findByFilePath("modules/media/MediaTypes.tsx", { interop: false })
  };
  let done = false;
  for (const filter of [
    import_api.metro.filters.byProps("downloadMediaAsset", "downloadMediaAssetWithContentType"),
    import_api.metro.filters.byProps("downloadMediaAsset")
  ]) {
    if (done) break;
    import_api.metro.onModuleLoaded(filter, (manager) => {
      if (done) return;
      done = true;
      patchManager(manager, types);
    });
  }
}
function asGifSource(source, gifUrl) {
  const { videoURI: _video, isGIFV: _gifv, ...rest } = source;
  return { ...rest, uri: gifUrl, sourceURI: gifUrl, contentType: "image/gif" };
}
function patchShareActions(module2) {
  import_api.patcher.before(module2, "useMediaShareActions", ({ args }) => {
    const [options] = args;
    if (!isRecord(options) || !isRecord(options.source)) return;
    const gifUrl = getPreferredGifUrl(options.source);
    if (gifUrl) args[0] = { ...options, source: asGifSource(options.source, gifUrl) };
  });
}
function patchMediaShareActions() {
  const byMediaShareActions = import_api.metro.filters.byProps("useMediaShareActions");
  const seen = /* @__PURE__ */ new Set();
  function asMediaShareActions(exports) {
    if (byMediaShareActions(exports, 0)) return exports;
    if (exports.default && byMediaShareActions(exports.default, 0)) return exports.default;
  }
  function load(module2) {
    if (!module2 || seen.has(module2)) return;
    seen.add(module2);
    patchShareActions(module2);
  }
  const loaded = import_api.metro.find(byMediaShareActions, {
    all: true,
    initialize: false
  });
  for (const module2 of loaded) load(module2);
  import_api.metro.onModuleLoad((exports) => load(asMediaShareActions(exports)));
}

// unbound:packages/plugins/fix-gif-download/src/index.tsx
function start() {
  patchMediaShareActions();
  patchMediaManager();
}
function stop() {
  import_api2.patcher.unpatchAll();
}
