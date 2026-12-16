/* ZCord build of the Unbound plugin "UserPFP" (userpfp) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/userpfp
 * Copyright the plugin's authors (nexpid, adrian).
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

// zc-virtual:zc-entry:userpfp
var zc_entry_userpfp_exports = {};
__export(zc_entry_userpfp_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_userpfp_exports);

// unbound:packages/plugins/userpfp/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/userpfp/src/lib/userpfp.ts
function isUserpfpData(value) {
  const data2 = value;
  return typeof (data2 == null ? void 0 : data2.avatars) === "object" && data2.avatars !== null;
}
function userpfpAvatar(data2, userId, animate) {
  const avatar = userId ? data2 == null ? void 0 : data2.avatars[userId] : void 0;
  if (typeof avatar !== "string") return void 0;
  return !animate && avatar.endsWith(".gif") ? `${avatar.slice(0, -4)}.png` : avatar;
}

// unbound:packages/plugins/userpfp/src/lib/avatars.ts
var USERPFP_LIST = "https://userpfp.github.io/UserPFP/source/data.json";
var data;
async function loadAvatars() {
  try {
    const response = await fetch(USERPFP_LIST);
    const body = await response.json();
    if (isUserpfpData(body)) data = body;
    else logger.warn("Failed to read the UserPFP list: it changed shape.");
  } catch (error) {
    logger.error(`Failed to load the UserPFP list from ${USERPFP_LIST}:`, error);
  }
}
function avatarFor(userId, animate) {
  return userpfpAvatar(data, userId, animate);
}

// unbound:packages/plugins/userpfp/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/userpfp/settings.ts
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
var settings = (0, import_runtime.makeSettings)("unbound.userpfp", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/userpfp/src/patches.ts
function hasAnimatedAvatar(user) {
  var _a;
  return Boolean((_a = user == null ? void 0 : user.avatar) == null ? void 0 : _a.startsWith("a_"));
}
function customAvatar(user, animate) {
  if (settings.nitroFirst && hasAnimatedAvatar(user)) return void 0;
  return avatarFor(user == null ? void 0 : user.id, Boolean(animate));
}
function patchAvatars() {
  const Avatars = import_api.metro.findByProps("getUserAvatarURL", "getUserAvatarSource");
  if (!Avatars) {
    logger.warn("UserPFP avatars skipped: Discord moved getUserAvatarURL.");
    return;
  }
  import_api.patcher.after(
    Avatars,
    "getUserAvatarURL",
    ({ args: [user, animate], result }) => {
      var _a;
      return (_a = customAvatar(user, animate)) != null ? _a : result;
    }
  );
  import_api.patcher.after(Avatars, "getUserAvatarSource", ({ args: [user, animate], result }) => {
    const avatar = customAvatar(user, animate);
    return avatar ? { uri: avatar } : result;
  });
}

// unbound:packages/plugins/userpfp/src/index.tsx
function start() {
  void loadAvatars();
  patchAvatars();
}
function stop() {
  import_api2.patcher.unpatchAll();
}

// unbound:packages/plugins/userpfp/i18n/en-US.json
var en_US_default = {
  NITRO_FIRST: "Prefer animated Nitro avatars",
  NITRO_FIRST_SUBTITLE: "When someone already has an animated avatar from Nitro, show it instead of their UserPFP one."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.userpfp");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:userpfp
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
