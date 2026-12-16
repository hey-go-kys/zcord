/* ZCord build of the Unbound plugin "Youtube Adblock" (youtube-adblock) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/youtube-adblock
 * Copyright the plugin's authors (lillith <3, V, adrian).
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

// zc-virtual:zc-entry:youtube-adblock
var zc_entry_youtube_adblock_exports = {};
__export(zc_entry_youtube_adblock_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_youtube_adblock_exports);

// unbound:packages/plugins/youtube-adblock/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/youtube-adblock/src/patches.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/youtube-adblock/src/lib/constants.ts
var YOUTUBE_DOMAINS = ["youtube.com", "youtube-nocookie.com"];
var ACTIVITY_DOMAIN = "discordsays.com";
var AD_KEYS = ["adPlacements", "playerAds", "adSlots"];
var SKIP_BUTTONS = [
  "button.ytp-ad-skip-button",
  "button.ytp-ad-skip-button-modern",
  "button.ytp-skip-ad-button"
];
var DYNAMIC_AD_SELECTOR = "#contents > ytd-rich-item-renderer ytd-display-ad-renderer";
var HIDDEN_SELECTORS = [
  "#__ffYoutube1",
  "#__ffYoutube2",
  "#__ffYoutube3",
  "#__ffYoutube4",
  "#feed-pyv-container",
  "#feedmodule-PRO",
  "#homepage-chrome-side-promo",
  "#merch-shelf",
  "#offer-module",
  '#pla-shelf > ytd-pla-shelf-renderer[class="style-scope ytd-watch"]',
  "#pla-shelf",
  "#premium-yva",
  "#promo-info",
  "#promo-list",
  "#promotion-shelf",
  "#related > ytd-watch-next-secondary-results-renderer > #items > ytd-compact-promoted-video-renderer.ytd-watch-next-secondary-results-renderer",
  "#search-pva",
  "#shelf-pyv-container",
  "#video-masthead",
  "#watch-branded-actions",
  "#watch-buy-urls",
  "#watch-channel-brand-div",
  "#watch7-branded-banner",
  "#YtKevlarVisibilityIdentifier",
  "#YtSparklesVisibilityIdentifier",
  ".carousel-offer-url-container",
  ".companion-ad-container",
  ".GoogleActiveViewElement",
  '.list-view[style="margin: 7px 0pt;"]',
  ".promoted-sparkles-text-search-root-container",
  ".promoted-videos",
  ".searchView.list-view",
  ".sparkles-light-cta",
  ".watch-extra-info-column",
  ".watch-extra-info-right",
  ".ytd-carousel-ad-renderer",
  ".ytd-compact-promoted-video-renderer",
  ".ytd-companion-slot-renderer",
  ".ytd-merch-shelf-renderer",
  ".ytd-player-legacy-desktop-watch-ads-renderer",
  ".ytd-promoted-sparkles-text-search-renderer",
  ".ytd-promoted-video-renderer",
  ".ytd-search-pyv-renderer",
  ".ytd-video-masthead-ad-v3-renderer",
  ".ytp-ad-action-interstitial-background-container",
  ".ytp-ad-action-interstitial-slot",
  ".ytp-ad-image-overlay",
  ".ytp-ad-overlay-container",
  ".ytp-ad-progress",
  ".ytp-ad-progress-list",
  '[class*="ytd-display-ad-"]',
  '[layout*="display-ad-"]',
  'a[href^="http://www.youtube.com/cthru?"]',
  'a[href^="https://www.youtube.com/cthru?"]',
  "ytd-action-companion-ad-renderer",
  "ytd-banner-promo-renderer",
  "ytd-compact-promoted-video-renderer",
  "ytd-companion-slot-renderer",
  "ytd-display-ad-renderer",
  "ytd-promoted-sparkles-text-search-renderer",
  "ytd-promoted-sparkles-web-renderer",
  "ytd-search-pyv-renderer",
  "ytd-single-option-survey-renderer",
  "ytd-video-masthead-ad-advertiser-info-renderer",
  "ytd-video-masthead-ad-v3-renderer",
  "YTM-PROMOTED-VIDEO-RENDERER"
];

// unbound:packages/plugins/youtube-adblock/src/lib/injection.ts
var YOUTUBE_PLAYER_MARKERS = [
  /(?:^|[^a-z0-9.-])(?:[a-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com)\/(?:embed\/|iframe_api|player_api|s\/player\/)/i,
  /\bwww-widgetapi\b/i,
  /\bYT\.Player\s*\(/
];
function hostOf(value) {
  if (typeof value !== "string") return;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.hostname.toLowerCase() : void 0;
  } catch (e) {
    return;
  }
}
function isOnDomain(host, domain) {
  return host === domain || host.endsWith(`.${domain}`);
}
function isYoutubeUrl(value) {
  const host = hostOf(value);
  return Boolean(host && YOUTUBE_DOMAINS.some((domain) => isOnDomain(host, domain)));
}
function isActivityUrl(value) {
  const host = hostOf(value);
  return Boolean(host && host !== ACTIVITY_DOMAIN && isOnDomain(host, ACTIVITY_DOMAIN));
}
function loadsYoutubePlayer(html) {
  return typeof html === "string" && YOUTUBE_PLAYER_MARKERS.some((marker) => marker.test(html));
}
function showsYoutube(props) {
  if (!props || typeof props !== "object") return false;
  const { source, javaScriptEnabled } = props;
  if (javaScriptEnabled === false || !source || typeof source !== "object") return false;
  const { uri, html, baseUrl } = source;
  return isYoutubeUrl(uri) || isActivityUrl(uri) || typeof html === "string" && (isYoutubeUrl(baseUrl) || loadsYoutubePlayer(html));
}
function isScript(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function joinScripts(...scripts) {
  return scripts.join("\n;\n");
}
function inMainFrameOnly(script) {
  return `if (window === window.top) {
${script}
}`;
}
function beforeContentLoaded(props, adblock) {
  const existing = props.injectedJavaScriptBeforeContentLoaded;
  if (!isScript(existing)) return adblock;
  const existingInAllFrames = props.injectedJavaScriptBeforeContentLoadedForMainFrameOnly === false;
  return joinScripts(existingInAllFrames ? existing : inMainFrameOnly(existing), adblock);
}
function afterLoad(props, adblock) {
  const existing = props.injectedJavaScript;
  return isScript(existing) ? joinScripts(existing, adblock) : adblock;
}
function youtubeOriginRules() {
  return YOUTUBE_DOMAINS.flatMap((domain) => [`https://${domain}`, `https://*.${domain}`]);
}
function forYoutubeOrigins(props, adblock) {
  const existing = props.androidInjectedJavaScriptForOrigins;
  if (existing !== void 0 && existing !== null) return existing;
  const originScript = {
    script: adblock,
    allowedOriginRules: youtubeOriginRules()
  };
  return originScript;
}
function withAdblock(props, adblock) {
  return {
    ...props,
    injectedJavaScriptBeforeContentLoaded: beforeContentLoaded(props, adblock),
    injectedJavaScriptBeforeContentLoadedForMainFrameOnly: false,
    injectedJavaScript: afterLoad(props, adblock),
    androidInjectedJavaScriptForOrigins: forYoutubeOrigins(props, adblock)
  };
}

// unbound:packages/plugins/youtube-adblock/src/lib/adblock-script.ts
var INJECTED_FLAG = "__unboundYoutubeAdblock";
var PAGE_SCRIPT = `
var domains = __DOMAINS__;
var host = String(location.hostname || '').toLowerCase();
var onYoutube = domains.some(function (domain) {
	return host === domain || host.slice(-domain.length - 1) === '.' + domain;
});
if (!onYoutube || window.__FLAG__) return;
window.__FLAG__ = true;

var adKeys = __AD_KEYS__;

function stripAds(value) {
	if (!value || typeof value !== 'object') return;
	for (var key in value) {
		if (!Object.prototype.hasOwnProperty.call(value, key)) continue;
		if (adKeys.indexOf(key) !== -1) value[key] = [];
		else if (typeof value[key] === 'object') stripAds(value[key]);
	}
}

var nativeParse = JSON.parse;
JSON.parse = function () {
	var parsed = nativeParse.apply(JSON, arguments);
	stripAds(parsed);
	return parsed;
};

if (typeof Response !== 'undefined' && Response.prototype && Response.prototype.json) {
	var nativeJson = Response.prototype.json;
	Response.prototype.json = function () {
		return nativeJson.apply(this, arguments).then(function (parsed) {
			stripAds(parsed);
			return parsed;
		});
	};
}

function hideElements() {
	var style = document.createElement('style');
	style.textContent = __HIDDEN__.join(', ') + ' { display: none !important; }';
	(document.head || document.documentElement).appendChild(style);
}

function hideDynamicAds() {
	document.querySelectorAll(__DYNAMIC__).forEach(function (element) {
		var row = element.parentNode && element.parentNode.parentNode;
		if (row && row.localName === 'ytd-rich-item-renderer') row.style.display = 'none';
	});
}

function autoSkipAds() {
	if (!document.querySelector('.ad-showing')) return;
	var video = document.querySelector('video');
	if (!video || !video.duration) return;
	video.currentTime = video.duration;
	setTimeout(function () {
		var skip = document.querySelector(__SKIP__);
		if (skip) skip.click();
	}, 100);
}

function onDomChange() {
	hideDynamicAds();
	autoSkipAds();
}

function watchPage() {
	hideElements();
	onDomChange();
	new MutationObserver(onDomChange).observe(document.documentElement, { childList: true, subtree: true });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchPage, { once: true });
else watchPage();
`;
var PLACEHOLDERS = {
  __FLAG__: INJECTED_FLAG,
  __DOMAINS__: JSON.stringify(YOUTUBE_DOMAINS),
  __AD_KEYS__: JSON.stringify(AD_KEYS),
  __HIDDEN__: JSON.stringify(HIDDEN_SELECTORS),
  __DYNAMIC__: JSON.stringify(DYNAMIC_AD_SELECTOR),
  __SKIP__: JSON.stringify(SKIP_BUTTONS.join(", "))
};
function fillPlaceholders(source) {
  return source.replace(/__[A-Z_]+__/g, (name) => {
    var _a;
    return (_a = PLACEHOLDERS[name]) != null ? _a : name;
  });
}
function buildAdblockScript() {
  return `(function () {
try {${fillPlaceholders(PAGE_SCRIPT)}} catch (error) {}
})();
true;`;
}

// unbound:packages/plugins/youtube-adblock/src/patches.ts
function patchWebView() {
  var _a;
  const WebViewModule = import_api.metro.findByProps("WebView");
  if (!WebViewModule) {
    logger.warn("WebView ad blocker skipped: Discord moved WebViewModule.");
    return;
  }
  const webView = WebViewModule.WebView;
  if (!webView) {
    logger.warn("WebView ad blocker skipped: WebView has no render function.");
    return;
  }
  if ((_a = webView.prototype) == null ? void 0 : _a.isReactComponent) {
    logger.warn("WebView ad blocker skipped: WebView is a class component.");
    return;
  }
  const adblock = buildAdblockScript();
  import_api.patcher.react.before(WebViewModule, "WebView", ({ props }) => {
    if (!showsYoutube(props)) return;
    return withAdblock(props, adblock);
  });
}

// unbound:packages/plugins/youtube-adblock/src/index.tsx
function start() {
  patchWebView();
}
function stop() {
  import_api2.patcher.unpatchAll();
}
