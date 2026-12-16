/* ZCord build of the Unbound plugin "Quick Delete" (quick-delete) v1.0.1.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/quick-delete
 * Copyright the plugin's authors (The Sun, adrian).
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

// zc-virtual:zc-entry:quick-delete
var zc_entry_quick_delete_exports = {};
__export(zc_entry_quick_delete_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_quick_delete_exports);

// unbound:packages/plugins/quick-delete/src/index.tsx
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins/quick-delete/src/patches.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/quick-delete/src/lib/confirmation.ts
function isDeleteConfirmation(options, title) {
  return (options == null ? void 0 : options.title) === title && typeof options.onConfirm === "function";
}

// unbound:packages/plugins/quick-delete/src/lib/delete-label.ts
var import_api = require("@unbound-app/api");
var DELETE_MESSAGE_MESSAGE = "xwMqD7";
var ENGLISH_LABEL = "Delete Message";
function deleteTitle() {
  var _a;
  const { i18n } = import_api.metro.common;
  const message = (_a = i18n == null ? void 0 : i18n.t) == null ? void 0 : _a[DELETE_MESSAGE_MESSAGE];
  if (!message) return ENGLISH_LABEL;
  try {
    return i18n.intl.string(message) || ENGLISH_LABEL;
  } catch (error) {
    logger.error("Failed to read the Delete Message title:", error);
    return ENGLISH_LABEL;
  }
}

// unbound:packages/plugins/quick-delete/src/patches.ts
function patchDeleteConfirmation() {
  const Alerts = import_api2.metro.findByProps("show", "openLazy", "confirm");
  if (!Alerts) {
    logger.warn("Quick delete skipped: Discord moved its alert module.");
    return;
  }
  import_api2.patcher.instead(Alerts, "show", ({ args, original }) => {
    const options = args[0];
    if (!isDeleteConfirmation(options, deleteTitle())) return original(...args);
    options.onConfirm();
  });
}

// unbound:packages/plugins/quick-delete/src/index.tsx
function start() {
  patchDeleteConfirmation();
}
function stop() {
  import_api3.patcher.unpatchAll();
}
