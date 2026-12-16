/* ZCord build of the Unbound plugin "Clear URLs" (clear-urls) v1.0.7.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/clear-urls
 * Copyright the plugin's authors (adryd, thororen, adrian, eternal).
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

// zc-virtual:zc-entry:clear-urls
var zc_entry_clear_urls_exports = {};
__export(zc_entry_clear_urls_exports, {
  selfTest: () => selfTest,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_clear_urls_exports);

// unbound:packages/plugins/clear-urls/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/clear-urls/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/clear-urls/src/lib/rules.ts
function escape(text) {
  return text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
}
function paramPattern(param) {
  return new RegExp(`^${escape(param).replace("\\*", ".+?")}$`);
}
function hostPattern(host) {
  const pattern = escape(host).replace(/^\\\*\\\./, "(.+?\\.)?").replace("\\*", ".+?");
  return new RegExp(`^(www\\.)?${pattern}$`);
}
function compileRules(rules) {
  const universal = [];
  const hosts = /* @__PURE__ */ new Map();
  for (const rule of rules) {
    const [param, host] = rule.split("@");
    const pattern = paramPattern(param);
    if (!host) {
      universal.push(pattern);
      continue;
    }
    const hostRule = hostPattern(host);
    const group = hosts.get(hostRule.source);
    if (group) {
      group.params.push(pattern);
    } else {
      hosts.set(hostRule.source, { host: hostRule, params: [pattern] });
    }
  }
  return { universal, hosts: [...hosts.values()] };
}
function parseUrl(text) {
  try {
    return new URL(text);
  } catch (e) {
    return null;
  }
}
function removeParams(params, pattern) {
  for (const param of [...params.keys()]) {
    if (pattern.test(param)) params.delete(param);
  }
}
function cleanUrl(text, rules) {
  const url = parseUrl(text);
  if (!url || url.searchParams.keys().next().done) return text;
  for (const pattern of rules.universal) removeParams(url.searchParams, pattern);
  for (const { host, params } of rules.hosts) {
    if (!host.test(url.hostname)) continue;
    for (const pattern of params) removeParams(url.searchParams, pattern);
  }
  return url.toString();
}
function cleanUrls(content, rules) {
  return content.replace(/https?:\/\/[^\s<]+[^<.,:;"'>)|\]\s]/g, (url) => cleanUrl(url, rules));
}

// unbound:packages/plugins/clear-urls/src/lib/constants.ts
var DEFAULT_RULES = [
  "action_object_map",
  "action_type_map",
  "action_ref_map",
  "spm@*.aliexpress.com",
  "scm@*.aliexpress.com",
  "aff_platform",
  "aff_trace_key",
  "algo_expid@*.aliexpress.*",
  "algo_pvid@*.aliexpress.*",
  "btsid",
  "ws_ab_test",
  "pd_rd_*@amazon.*",
  "_encoding@amazon.*",
  "psc@amazon.*",
  "tag@amazon.*",
  "ref_@amazon.*",
  "pf_rd_*@amazon.*",
  "pf@amazon.*",
  "crid@amazon.*",
  "keywords@amazon.*",
  "sprefix@amazon.*",
  "sr@amazon.*",
  "ie@amazon.*",
  "node@amazon.*",
  "qid@amazon.*",
  "callback@bilibili.com",
  "cvid@bing.com",
  "form@bing.com",
  "sk@bing.com",
  "sp@bing.com",
  "sc@bing.com",
  "qs@bing.com",
  "pq@bing.com",
  "sc_cid",
  "mkt_tok",
  "trk",
  "trkCampaign",
  "ga_*",
  "gclid",
  "gclsrc",
  "hmb_campaign",
  "hmb_medium",
  "hmb_source",
  "spReportId",
  "spJobID",
  "spUserID",
  "spMailingID",
  "itm_*",
  "s_cid",
  "elqTrackId",
  "elqTrack",
  "assetType",
  "assetId",
  "recipientId",
  "campaignId",
  "siteId",
  "mc_cid",
  "mc_eid",
  "pk_*",
  "sc_campaign",
  "sc_channel",
  "sc_content",
  "sc_medium",
  "sc_outcome",
  "sc_geo",
  "sc_country",
  "nr_email_referer",
  "vero_conv",
  "vero_id",
  "yclid",
  "_openstat",
  "mbid",
  "cmpid",
  "cid",
  "c_id",
  "campaign_id",
  "Campaign",
  "hash@ebay.*",
  "fb_action_ids",
  "fb_action_types",
  "fb_ref",
  "fb_source",
  "fbclid",
  "refsrc@facebook.com",
  "hrc@facebook.com",
  "gs_l",
  "gs_lcp@google.*",
  "ved@google.*",
  "ei@google.*",
  "sei@google.*",
  "gws_rd@google.*",
  "gs_gbg@google.*",
  "gs_mss@google.*",
  "gs_rn@google.*",
  "_hsenc",
  "_hsmi",
  "__hssc",
  "__hstc",
  "hsCtaTracking",
  "source@sourceforge.net",
  "position@sourceforge.net",
  "t@*.twitter.com",
  "s@*.twitter.com",
  "ref_*@*.twitter.com",
  "tt_medium",
  "tt_content",
  "lr@yandex.*",
  "redircnt@yandex.*",
  "feature@youtube.com",
  "kw@youtube.com",
  "si@youtu.be",
  "wt_zmc",
  "utm_source",
  "utm_content",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "si@open.spotify.com",
  "igsh",
  "igshid",
  "share_id@reddit.com"
];

// unbound:packages/plugins/clear-urls/src/patches.ts
var METHODS = ["sendMessage", "editMessage"];
function isDraft(arg) {
  return typeof (arg == null ? void 0 : arg.content) === "string";
}
var patched = [];
function patchedMethods() {
  return [...patched];
}
function patchMessageActions() {
  const MessageActions = import_api.metro.api.Messages;
  if (!MessageActions) {
    logger.warn("Clean URLs skipped: Discord moved MessageActions.");
    return;
  }
  const rules = compileRules(DEFAULT_RULES);
  for (const method of METHODS) {
    import_api.patcher.before(MessageActions, method, ({ args }) => {
      const draft = args.find(isDraft);
      if (draft) draft.content = cleanUrls(draft.content, rules);
    });
  }
  patched = METHODS;
}

// unbound:packages/plugins/clear-urls/src/index.tsx
var SAMPLE = "https://example.com/a?utm_source=x&id=7&fbclid=y";
var CLEANED = "https://example.com/a?id=7";
function start() {
  patchMessageActions();
}
function stop() {
  import_api2.patcher.unpatchAll();
}
function selfTest() {
  const methods = patchedMethods();
  const cleaned = cleanUrls(SAMPLE, compileRules(DEFAULT_RULES));
  const ok = methods.length > 0 && cleaned === CLEANED;
  return {
    ok,
    detail: `patched ${methods.join(", ") || "nothing"}, sample link ${cleaned === CLEANED ? "cleaned" : `came out as ${cleaned}`}`
  };
}
