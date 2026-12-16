/* ZCord build of the Unbound plugin "Decor" (decor) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/decor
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

// zc-virtual:zc-entry:decor
var zc_entry_decor_exports = {};
__export(zc_entry_decor_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_decor_exports);

// unbound:packages/plugins/decor/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/decor/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/decor/src/lib/decor.ts
var DECOR_SKU = "100101099111114";
var CDN = "https://ugc.decor.fieryflames.dev";
var API = "https://decor.fieryflames.dev/api";
var IDS_PER_REQUEST = 100;
function decorDecoration(asset) {
  return { asset, skuId: DECOR_SKU };
}
function decorImage(asset, canAnimate = false) {
  const still = asset.startsWith("a_") && !canAnimate ? asset.slice(2) : asset;
  return `${CDN}/${still}.png`;
}
function decorRequests(userIds) {
  const requests = [];
  for (let start2 = 0; start2 < userIds.length; start2 += IDS_PER_REQUEST) {
    const ids = userIds.slice(start2, start2 + IDS_PER_REQUEST);
    requests.push(`${API}/users?ids=${encodeURIComponent(JSON.stringify(ids))}`);
  }
  return requests;
}

// unbound:packages/plugins/decor/src/lib/decorations.ts
var REFETCH_MS = 4 * 60 * 60 * 1e3;
var BATCH_DELAY_MS = 250;
var entries = /* @__PURE__ */ new Map();
var queued = /* @__PURE__ */ new Set();
var timer;
var onFetched = () => void 0;
function isAssetMap(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
async function fetchQueued() {
  var _a;
  timer = void 0;
  const ids = [...queued];
  queued.clear();
  let found = false;
  for (const url of decorRequests(ids)) {
    try {
      const body = await (await fetch(url)).json();
      const assets = isAssetMap(body) ? body : {};
      for (const id of ids) {
        const asset = (_a = assets[id]) != null ? _a : null;
        if (asset === null && !(id in assets) && entries.has(id)) continue;
        entries.set(id, { asset, fetchedAt: Date.now() });
        found || (found = Boolean(asset));
      }
    } catch (error) {
      logger.error(`Failed to fetch Decor decorations for ${ids.length} users:`, error);
    }
  }
  if (found) onFetched();
}
function whenDecorationsFetched(callback) {
  onFetched = callback;
}
function decorationOf(userId) {
  var _a;
  const entry = entries.get(userId);
  if (!entry || Date.now() - entry.fetchedAt > REFETCH_MS) {
    queued.add(userId);
    timer != null ? timer : timer = setTimeout(() => void fetchQueued(), BATCH_DELAY_MS);
  }
  return (_a = entry == null ? void 0 : entry.asset) != null ? _a : void 0;
}
function decoratedUsers() {
  return [...entries].filter(([, entry]) => entry.asset).map(([id]) => id);
}

// unbound:packages/plugins/decor/src/patches.ts
var hasDecorationUrl = (target) => typeof (target == null ? void 0 : target.getAvatarDecorationURL) === "function";
var originals = /* @__PURE__ */ new Map();
function decorate(user) {
  var _a, _b;
  if (!(user == null ? void 0 : user.id)) return;
  const asset = decorationOf(user.id);
  if (!asset || ((_a = user.avatarDecorationData) == null ? void 0 : _a.skuId) === DECOR_SKU) return;
  if (!originals.has(user.id)) originals.set(user.id, (_b = user.avatarDecorationData) != null ? _b : null);
  user.avatarDecorationData = decorDecoration(asset);
}
function patchDecorationUrl(target) {
  if (!hasDecorationUrl(target)) return;
  import_api.patcher.instead(target, "getAvatarDecorationURL", ({ args, original, this: self }) => {
    var _a;
    const { avatarDecoration, canAnimate } = (_a = args[0]) != null ? _a : {};
    if ((avatarDecoration == null ? void 0 : avatarDecoration.skuId) === DECOR_SKU)
      return decorImage(avatarDecoration.asset, canAnimate);
    return original.apply(self, args);
  });
}
function patchDecorations() {
  const UserStore = import_api.flux.getStore("User");
  const AvatarUtils = import_api.metro.findByProps("getAvatarDecorationURL", { lazy: false });
  if (!AvatarUtils) {
    logger.warn("Decor skipped: Discord moved getAvatarDecorationURL.");
    return;
  }
  patchDecorationUrl(AvatarUtils);
  patchDecorationUrl(AvatarUtils.default);
  import_api.patcher.after(UserStore, "getUser", ({ result }) => decorate(result));
  import_api.patcher.after(
    UserStore,
    "getCurrentUser",
    ({ result }) => decorate(result)
  );
  whenDecorationsFetched(() => UserStore.emitChange());
}
function restoreDecorations() {
  var _a, _b;
  const UserStore = import_api.flux.getStore("User");
  for (const id of decoratedUsers()) {
    const user = UserStore.getUser(id);
    if (((_a = user == null ? void 0 : user.avatarDecorationData) == null ? void 0 : _a.skuId) === DECOR_SKU)
      user.avatarDecorationData = (_b = originals.get(id)) != null ? _b : null;
  }
  originals.clear();
  UserStore.emitChange();
}

// unbound:packages/plugins/decor/src/index.tsx
function start() {
  patchDecorations();
}
function stop() {
  import_api2.patcher.unpatchAll();
  restoreDecorations();
}
