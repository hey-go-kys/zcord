/* ZCord build of the Unbound plugin "USRBG" (usrbg) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/usrbg
 * Copyright the plugin's authors (AutumnVN, katlyn, pylix, TheKodeToad, adrian).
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

// zc-virtual:zc-entry:usrbg
var zc_entry_usrbg_exports = {};
__export(zc_entry_usrbg_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_usrbg_exports);

// unbound:packages/plugins/usrbg/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/usrbg/src/lib/usrbg.ts
function isUsrbgData(value) {
  const data2 = value;
  return typeof (data2 == null ? void 0 : data2.endpoint) === "string" && typeof data2.bucket === "string" && typeof data2.prefix === "string" && typeof data2.users === "object" && data2.users !== null;
}
function usrbgBanner(data2, userId) {
  const etag = userId ? data2 == null ? void 0 : data2.users[userId] : void 0;
  if (!data2 || !userId || etag === void 0) return;
  return `${data2.endpoint}/${data2.bucket}/${data2.prefix}${userId}?${etag}`;
}

// unbound:packages/plugins/usrbg/src/lib/banners.ts
var USRBG_LIST = "https://usrbg.is-hardly.online/users";
var data;
async function loadBanners() {
  try {
    const response = await fetch(USRBG_LIST);
    const body = await response.json();
    if (isUsrbgData(body)) data = body;
    else logger.warn("Failed to read the USRBG list: it changed shape.");
  } catch (error) {
    logger.error(`Failed to load the USRBG list from ${USRBG_LIST}:`, error);
  }
}
function bannerFor(userId) {
  return usrbgBanner(data, userId);
}

// unbound:packages/plugins/usrbg/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/usrbg/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  nitroFirst: import_schema.setting.boolean({
    default: true,
    title: "NITRO_FIRST",
    subtitle: "NITRO_FIRST_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.usrbg", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/usrbg/src/patches.ts
function patchBannerUrls() {
  var _a;
  const DisplayProfile = import_api.metro.findByPrototypes("getBannerURL", "getPreviewBanner");
  if (typeof ((_a = DisplayProfile == null ? void 0 : DisplayProfile.prototype) == null ? void 0 : _a.getBannerURL) !== "function") {
    logger.warn("USRBG banners skipped: Discord moved DisplayProfile.getBannerURL.");
    return;
  }
  import_api.patcher.after(DisplayProfile.prototype, "getBannerURL", ({ result, this: profile }) => {
    var _a2;
    if (result && settings.nitroFirst) return result;
    return (_a2 = bannerFor(profile.userId)) != null ? _a2 : result;
  });
}

// unbound:packages/plugins/usrbg/src/index.tsx
function start() {
  void loadBanners();
  patchBannerUrls();
}
function stop() {
  import_api2.patcher.unpatchAll();
}

// unbound:packages/plugins/usrbg/i18n/en-US.json
var en_US_default = {
  NITRO_FIRST: "Prefer Nitro banners",
  NITRO_FIRST_SUBTITLE: "When someone has a Nitro banner and a USRBG one, show the Nitro banner."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.usrbg");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:usrbg
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
