/* ZCord build of the Unbound plugin "Multi Account" (multi-account) v1.0.8.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/multi-account
 * Copyright the plugin's authors (n35da, eternal).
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

// zc-virtual:zc-entry:multi-account
var zc_entry_multi_account_exports = {};
__export(zc_entry_multi_account_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_multi_account_exports);

// unbound:packages/plugins/multi-account/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/multi-account/src/patches.ts
var import_api = require("@unbound-app/api");
var MultiAccountStore = import_api.flux.getStore("MultiAccount");
function patchMultiAccountStore() {
  if (typeof MultiAccountStore.getCanUseMultiAccountMobile !== "function") {
    logger.warn("Multi-account skipped: Discord moved getCanUseMultiAccountMobile.");
    return;
  }
  import_api.patcher.instead(MultiAccountStore, "getCanUseMultiAccountMobile", () => true);
  MultiAccountStore.emitChange();
}
function redrawMultiAccount() {
  MultiAccountStore.emitChange();
}

// unbound:packages/plugins/multi-account/src/index.tsx
function start() {
  patchMultiAccountStore();
}
function stop() {
  import_api2.patcher.unpatchAll();
  redrawMultiAccount();
}
