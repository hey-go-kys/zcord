/* ZCord build of the Unbound plugin "Fix Youtube Embeds" (fix-youtube-embeds) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/fix-youtube-embeds
 * Copyright the plugin's authors (coolelectronics, adrian).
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

// zc-virtual:zc-entry:fix-youtube-embeds
var zc_entry_fix_youtube_embeds_exports = {};
__export(zc_entry_fix_youtube_embeds_exports, {
  selfTest: () => selfTest,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_fix_youtube_embeds_exports);

// unbound:packages/plugins/fix-youtube-embeds/src/index.tsx
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/fix-youtube-embeds/src/patches.tsx
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/fix-youtube-embeds/src/lib/viewer-state.ts
var import_react = require("react");

// unbound:packages/plugins/fix-youtube-embeds/src/lib/load-status.ts
function createLoadStatus(names) {
  const loaded = /* @__PURE__ */ new Set();
  return {
    markLoaded(name) {
      loaded.add(name);
      return () => void loaded.delete(name);
    },
    pending: () => names.filter((name) => !loaded.has(name))
  };
}
function loadSelfTest(pending) {
  if (!pending.length) return { ok: true, detail: "every module is patched" };
  return {
    ok: false,
    detail: `not patched yet, open a YouTube video in the media viewer first: ${pending.join(", ")}`,
    nothingDrawn: true
  };
}

// unbound:packages/plugins/fix-youtube-embeds/src/lib/constants.ts
var PLAYER_ORIGIN = "https://www.youtube-nocookie.com";
var PLAYER_BASE_URL = `${PLAYER_ORIGIN}/`;
var YOUTUBE_PATH = "modules/media_viewer/native/components/renderers/MediaModalYoutube.tsx";
var EMBED_ERROR_PATH = "modules/media_viewer/native/components/renderers/MediaModalYoutubeEmbedError.tsx";
var YOUTUBE_MODULE = "MediaModalYoutube";
var EMBED_ERROR_MODULE = "MediaModalYoutubeEmbedError";

// unbound:packages/plugins/fix-youtube-embeds/src/lib/viewer-state.ts
var ViewerContext = (0, import_react.createContext)({ visible: true });
var loadStatus = createLoadStatus([YOUTUBE_MODULE, EMBED_ERROR_MODULE]);

// unbound:packages/plugins/fix-youtube-embeds/src/components/youtube-player.tsx
var import_react_native = require("react-native");
var import_react2 = require("react");

// unbound:packages/plugins/fix-youtube-embeds/src/lib/player.ts
var VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
var YOUTUBE_HOSTS = /* @__PURE__ */ new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com"
]);
var ID_PATH_PREFIXES = ["embed", "shorts", "live", "v"];
function isVideoId(value) {
  return VIDEO_ID.test(value);
}
function idFromUrl(url) {
  var _a, _b;
  const host = url.hostname.toLowerCase();
  const segments = url.pathname.split("/").filter(Boolean);
  if (host === "youtu.be") return segments[0];
  if (!YOUTUBE_HOSTS.has(host)) return;
  if (segments[0] === "watch") return (_a = url.searchParams.get("v")) != null ? _a : void 0;
  if (ID_PATH_PREFIXES.includes((_b = segments[0]) != null ? _b : "")) return segments[1];
}
function parseUrl(value) {
  try {
    return new URL(value);
  } catch (e) {
    return;
  }
}
function toVideoId(value) {
  if (typeof value !== "string") return;
  const trimmed = value.trim();
  if (isVideoId(trimmed)) return trimmed;
  const url = parseUrl(trimmed);
  const id = url && idFromUrl(url);
  return id && isVideoId(id) ? id : void 0;
}
function embedUrl(videoId) {
  const url = new URL(`/embed/${encodeURIComponent(videoId)}`, PLAYER_ORIGIN);
  url.searchParams.set("playsinline", "1");
  url.searchParams.set("rel", "0");
  url.searchParams.set("enablejsapi", "1");
  url.searchParams.set("origin", PLAYER_ORIGIN);
  return url.toString();
}
function playerHtml(videoId) {
  return [
    "<!doctype html>",
    "<html><head>",
    '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">',
    "<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style>",
    "</head><body>",
    `<iframe src="${embedUrl(videoId)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`,
    "</body></html>"
  ].join("");
}
function staysInPlayer(url, isTopFrame) {
  if (isTopFrame === false) return true;
  if (url.startsWith("about:") || url.startsWith("data:")) return true;
  const parsed = parseUrl(url);
  return (parsed == null ? void 0 : parsed.origin) === PLAYER_ORIGIN && (parsed.pathname === "/" || parsed.pathname === "");
}
var PAUSE_COMMAND = JSON.stringify({ event: "command", func: "pauseVideo", args: [] });
function pauseScript() {
  return [
    "(function(){",
    "var frame=document.querySelector('iframe');",
    `if(frame&&frame.contentWindow)frame.contentWindow.postMessage(${JSON.stringify(PAUSE_COMMAND)},${JSON.stringify(PLAYER_ORIGIN)});`,
    "})();true;"
  ].join("");
}

// unbound:packages/plugins/fix-youtube-embeds/src/lib/tap.ts
var MAX_TAP_DISTANCE = 10;
var MAX_TAP_DURATION = 300;
function isTap(start2, end) {
  if (!start2) return false;
  const distance = Math.hypot(end.x - start2.x, end.y - start2.y);
  const duration = end.time - start2.time;
  return distance <= MAX_TAP_DISTANCE && duration >= 0 && duration <= MAX_TAP_DURATION;
}

// unbound:packages/plugins/fix-youtube-embeds/src/components/youtube-player.tsx
var styles = import_react_native.StyleSheet.create({
  container: {
    width: "100%",
    maxHeight: "100%",
    aspectRatio: 16 / 9,
    alignSelf: "center",
    backgroundColor: "#000"
  },
  player: {
    flex: 1,
    backgroundColor: "#000"
  }
});
var ALL_ORIGINS = ["*"];
function routeNavigation({ url, isTopFrame }) {
  if (staysInPlayer(url, isTopFrame)) return true;
  import_react_native.Linking.openURL(url).catch((error) => logger.error("Could not open link:", error));
  return false;
}
function touchPoint({ nativeEvent }) {
  return { x: nativeEvent.pageX, y: nativeEvent.pageY, time: nativeEvent.timestamp };
}
function usePauseWhenHidden(visible) {
  const webView = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    var _a;
    if (!visible) (_a = webView.current) == null ? void 0 : _a.injectJavaScript(pauseScript());
  }, [visible]);
  return webView;
}
function useOverlayTap(onToggleOverlay) {
  const start2 = (0, import_react2.useRef)(void 0);
  function onTouchStart(event) {
    start2.current = event.nativeEvent.touches.length > 1 ? void 0 : touchPoint(event);
  }
  function onTouchEnd(event) {
    const tapped = isTap(start2.current, touchPoint(event));
    start2.current = void 0;
    if (tapped) onToggleOverlay == null ? void 0 : onToggleOverlay();
  }
  return { onTouchStart, onTouchEnd };
}
function YoutubePlayer({ videoId, WebView }) {
  const { visible, onToggleOverlay } = (0, import_react2.useContext)(ViewerContext);
  const webView = usePauseWhenHidden(visible);
  const touches = useOverlayTap(onToggleOverlay);
  return /* @__PURE__ */ React.createElement(import_react_native.View, { style: styles.container, ...touches }, /* @__PURE__ */ React.createElement(
    WebView,
    {
      ref: webView,
      source: { html: playerHtml(videoId), baseUrl: PLAYER_BASE_URL },
      style: styles.player,
      originWhitelist: ALL_ORIGINS,
      javaScriptEnabled: true,
      domStorageEnabled: true,
      allowsInlineMediaPlayback: true,
      allowsFullscreenVideo: true,
      allowsPictureInPictureMediaPlayback: true,
      setSupportMultipleWindows: false,
      onShouldStartLoadWithRequest: routeNavigation
    }
  ));
}
var youtube_player_default = YoutubePlayer;

// unbound:packages/plugins/fix-youtube-embeds/src/lib/webview.ts
function isComponent(value) {
  if (typeof value === "function") return true;
  return Boolean(value && typeof value === "object" && "$$typeof" in value);
}
function pickWebView(exports) {
  var _a;
  if (!exports || typeof exports !== "object") return;
  const module2 = exports;
  return [module2.WebView, (_a = module2.default) == null ? void 0 : _a.WebView].find(isComponent);
}

// unbound:packages/plugins/fix-youtube-embeds/src/patches.tsx
function toViewerState(props) {
  const onToggleOverlay = props == null ? void 0 : props.onToggleOverlay;
  return {
    visible: (props == null ? void 0 : props.visible) !== false,
    ...typeof onToggleOverlay === "function" ? { onToggleOverlay } : {}
  };
}
function trackLoad(path, name) {
  import_api.metro.onModuleLoaded(import_api.metro.filters.byFilePath(path), () => void loadStatus.markLoaded(name), {
    interop: false
  });
}
function patchMediaModalYoutube() {
  const MediaModalYoutube = import_api.metro.findByFilePath(YOUTUBE_PATH, { interop: false });
  if (!MediaModalYoutube) {
    logger.warn(`Viewer controls skipped: Discord moved ${YOUTUBE_MODULE}.`);
    return;
  }
  import_api.patcher.react.after(MediaModalYoutube, "default", ({ props, result }) => /* @__PURE__ */ React.createElement(ViewerContext.Provider, { value: toViewerState(props) }, result));
  trackLoad(YOUTUBE_PATH, YOUTUBE_MODULE);
}
function patchMediaModalYoutubeEmbedError() {
  const MediaModalYoutubeEmbedError = import_api.metro.findByFilePath(EMBED_ERROR_PATH, { interop: false });
  if (!MediaModalYoutubeEmbedError) {
    logger.warn(`YouTube player skipped: Discord moved ${EMBED_ERROR_MODULE}.`);
    return;
  }
  const WebViewModule = import_api.metro.findByProps("WebView", { interop: false });
  import_api.patcher.react.after(MediaModalYoutubeEmbedError, "default", ({ props, result }) => {
    const videoId = toVideoId(props == null ? void 0 : props.videoId);
    const WebView = videoId ? pickWebView(WebViewModule) : void 0;
    if (!videoId || !WebView) return result;
    return /* @__PURE__ */ React.createElement(youtube_player_default, { key: videoId, videoId, WebView });
  });
  trackLoad(EMBED_ERROR_PATH, EMBED_ERROR_MODULE);
}

// unbound:packages/plugins/fix-youtube-embeds/src/index.tsx
function start() {
  patchMediaModalYoutube();
  patchMediaModalYoutubeEmbedError();
}
function stop() {
  import_api2.patcher.unpatchAll();
}
function selfTest() {
  return loadSelfTest(loadStatus.pending());
}
