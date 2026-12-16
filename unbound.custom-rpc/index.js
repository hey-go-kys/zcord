/* ZCord build of the Unbound plugin "Custom RPC" (custom-rpc) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/custom-rpc
 * Copyright the plugin's authors (Captain, AutumnVN, nin0dev, c0nnorgg, adrian).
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

// zc-virtual:zc-entry:custom-rpc
var zc_entry_custom_rpc_exports = {};
__export(zc_entry_custom_rpc_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_custom_rpc_exports);

// unbound:packages/plugins/custom-rpc/src/lib/presence.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/custom-rpc/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  appId: import_schema.setting.string({ default: "", title: "APP_ID", subtitle: "APP_ID_SUBTITLE" }),
  appName: import_schema.setting.string({ default: "", title: "APP_NAME", subtitle: "APP_NAME_SUBTITLE" }),
  type: import_schema.setting.choice({
    default: "playing",
    title: "TYPE",
    options: {
      playing: "TYPE_PLAYING",
      streaming: "TYPE_STREAMING",
      listening: "TYPE_LISTENING",
      watching: "TYPE_WATCHING",
      competing: "TYPE_COMPETING"
    }
  }),
  streamLink: import_schema.setting.string({
    default: "",
    title: "STREAM_LINK",
    displayAs: "url",
    visibleWhen: (settings2) => settings2.type === "streaming"
  }),
  details: import_schema.setting.string({ default: "", title: "DETAILS" }),
  state: import_schema.setting.string({ default: "", title: "STATE" }),
  timestamps: import_schema.setting.choice({
    default: "now",
    title: "TIMESTAMPS",
    options: { none: "TIMESTAMPS_NONE", now: "TIMESTAMPS_NOW", time: "TIMESTAMPS_TIME" }
  }),
  largeImage: import_schema.setting.string({ default: "", title: "LARGE_IMAGE", subtitle: "IMAGE_SUBTITLE" }),
  largeText: import_schema.setting.string({ default: "", title: "LARGE_TEXT" }),
  smallImage: import_schema.setting.string({ default: "", title: "SMALL_IMAGE", subtitle: "IMAGE_SUBTITLE" }),
  smallText: import_schema.setting.string({ default: "", title: "SMALL_TEXT" }),
  buttonOneText: import_schema.setting.string({ default: "", title: "BUTTON_ONE_TEXT" }),
  buttonOneUrl: import_schema.setting.string({ default: "", title: "BUTTON_ONE_URL", displayAs: "url" }),
  buttonTwoText: import_schema.setting.string({ default: "", title: "BUTTON_TWO_TEXT" }),
  buttonTwoUrl: import_schema.setting.string({ default: "", title: "BUTTON_TWO_URL", displayAs: "url" })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.custom-rpc", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/custom-rpc/src/lib/activity.ts
var ACTIVITY_TYPES = {
  playing: 0,
  streaming: 1,
  listening: 2,
  watching: 3,
  competing: 5
};
var INSTANCE = 1;
function startOfDay(now) {
  const day = new Date(now);
  day.setHours(0, 0, 0, 0);
  return day.getTime();
}
function timestamps(mode, now) {
  if (mode === "now") return { start: now.getTime() };
  if (mode === "time") return { start: startOfDay(now) };
}
function buttons(options) {
  const pairs = [
    [options.buttonOneText, options.buttonOneUrl],
    [options.buttonTwoText, options.buttonTwoUrl]
  ].filter(([text, url]) => text && url);
  if (!pairs.length) return {};
  return {
    buttons: pairs.map(([text]) => text),
    metadata: { button_urls: pairs.map(([, url]) => url) }
  };
}
async function assets(options, resolve) {
  const large = options.largeImage ? await resolve(options.largeImage) : void 0;
  const small = options.smallImage ? await resolve(options.smallImage) : void 0;
  const found = {
    ...large ? { large_image: large, large_text: options.largeText || void 0 } : {},
    ...small ? { small_image: small, small_text: options.smallText || void 0 } : {}
  };
  return Object.keys(found).length ? found : void 0;
}
async function buildActivity(options, now, resolve) {
  if (!options.appName.trim()) return;
  const activity = {
    application_id: options.appId.trim() || "0",
    name: options.appName.trim(),
    type: ACTIVITY_TYPES[options.type],
    flags: INSTANCE,
    ...options.details ? { details: options.details } : {},
    ...options.state ? { state: options.state } : {},
    ...options.type === "streaming" && options.streamLink ? { url: options.streamLink } : {},
    ...buttons(options)
  };
  const start2 = timestamps(options.timestamps, now);
  const images = await assets(options, resolve);
  if (start2) activity.timestamps = start2;
  if (images) activity.assets = images;
  return activity;
}

// unbound:packages/plugins/custom-rpc/src/lib/presence.ts
var SOCKET_ID = "unbound.custom-rpc";
function dispatchActivity(activity) {
  void import_api.flux.dispatch({ type: "LOCAL_ACTIVITY_UPDATE", activity, socketId: SOCKET_ID });
}
async function resolveImage(image) {
  var _a;
  const assets2 = import_api.metro.findByProps("fetchAssetIds", "getAssetIds");
  if (!assets2) return;
  try {
    return (_a = (await assets2.fetchAssetIds(settings.appId.trim() || "0", [image]))[0]) != null ? _a : void 0;
  } catch (error) {
    logger.error(`Failed to resolve the image ${image}:`, error);
    return void 0;
  }
}
async function refresh() {
  try {
    const activity = await buildActivity(settings, /* @__PURE__ */ new Date(), resolveImage);
    dispatchActivity(activity != null ? activity : null);
  } catch (error) {
    logger.error("Failed to set the custom Rich Presence:", error);
  }
}
function startPresence() {
  import_api.storage.onChange(
    ({ store }) => store === addon.id,
    () => void refresh()
  );
  void refresh();
}
function stopPresence() {
  dispatchActivity(null);
}

// unbound:packages/plugins/custom-rpc/src/index.tsx
function start() {
  startPresence();
}
function stop() {
  stopPresence();
}

// unbound:packages/plugins/custom-rpc/i18n/en-US.json
var en_US_default = {
  APP_ID: "Application ID",
  APP_ID_SUBTITLE: "Your Discord app's ID, for images uploaded to it. Optional.",
  APP_NAME: "Name",
  APP_NAME_SUBTITLE: "What the activity is called. Required to show it.",
  TYPE: "Type",
  TYPE_PLAYING: "Playing",
  TYPE_STREAMING: "Streaming",
  TYPE_LISTENING: "Listening to",
  TYPE_WATCHING: "Watching",
  TYPE_COMPETING: "Competing in",
  STREAM_LINK: "Stream link",
  DETAILS: "Details",
  STATE: "State",
  TIMESTAMPS: "Timer",
  TIMESTAMPS_NONE: "None",
  TIMESTAMPS_NOW: "Since the plugin started",
  TIMESTAMPS_TIME: "Since midnight",
  LARGE_IMAGE: "Large image",
  LARGE_TEXT: "Large image text",
  SMALL_IMAGE: "Small image",
  SMALL_TEXT: "Small image text",
  IMAGE_SUBTITLE: "An image link, or an asset key from your app.",
  BUTTON_ONE_TEXT: "First button text",
  BUTTON_ONE_URL: "First button link",
  BUTTON_TWO_TEXT: "Second button text",
  BUTTON_TWO_URL: "Second button link"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.custom-rpc");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:custom-rpc
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
