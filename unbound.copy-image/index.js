/* ZCord build of the Unbound plugin "Copy Image" (copy-image) v1.0.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/copy-image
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

// zc-virtual:zc-entry:copy-image
var zc_entry_copy_image_exports = {};
__export(zc_entry_copy_image_exports, {
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_copy_image_exports);

// unbound:packages/plugins/copy-image/src/index.tsx
var import_api4 = require("@unbound-app/api");

// unbound:packages/plugins/copy-image/src/patches.tsx
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins/copy-image/i18n/en-US.json
var en_US_default = {
  COPY_IMAGE: "Copy Image",
  IMAGE_COPIED: "Image copied",
  COPY_FAILED: "Couldn't copy the image"
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.copy-image");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/copy-image/src/lib/share-source.ts
function copyableImage(source) {
  var _a;
  if (!source || source.videoURI) return void 0;
  const url = (_a = source.sourceURI) != null ? _a : source.uri;
  return (url == null ? void 0 : url.startsWith("https://")) ? url : void 0;
}

// unbound:packages/plugins/copy-image/src/lib/base64.ts
var CHUNK = 32768;
function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + CHUNK));
  }
  return btoa(binary);
}

// unbound:packages/plugins/copy-image/src/lib/png-url.ts
var DISCORD_IMAGE = /^https:\/\/(cdn\.discordapp\.com|media\.discordapp\.net|images-ext-[12]\.discordapp\.net)(\/[^?#]*)(\?[^#]*)?/;
var FORMAT = /(^|&)format=[^&]*/;
function withFormat(query) {
  const params = (query != null ? query : "").replace(/^\?/, "");
  if (FORMAT.test(params)) return `?${params.replace(FORMAT, "$1format=png")}`;
  return params ? `?${params}&format=png` : "?format=png";
}
function pngUrl(url) {
  const match = DISCORD_IMAGE.exec(url);
  if (!match) return url;
  const host = match[1] === "cdn.discordapp.com" ? "media.discordapp.net" : match[1];
  return `https://${host}${match[2]}${withFormat(match[3])}`;
}

// unbound:packages/plugins/copy-image/src/native/copy.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/native/android/java-values.ts
function javaInt(value) {
  "worklet";
  return { type: "int", value: Math.trunc(value) };
}
function javaString(value) {
  "worklet";
  return { type: "string", value };
}
function isJavaHandle(value) {
  "worklet";
  return (value == null ? void 0 : value.type) === "handle";
}
function javaReference(value) {
  "worklet";
  return isJavaHandle(value) ? value : null;
}

// unbound:packages/plugins/copy-image/src/native/android/copy.ts
var FILE_PROVIDER = "com.discord.file-provider";
var FILE_PROVIDER_CLASS = "androidx.core.content.FileProvider";
var URI_FOR_FILE = ["android.content.Context", "java.lang.String", "java.io.File"];
function uriForFileMethod(java) {
  var _a;
  return (_a = java.describe(FILE_PROVIDER_CLASS).methods.find(
    (method) => method.static && method.returnType === "android.net.Uri" && method.parameters.join() === URI_FOR_FILE.join()
  )) == null ? void 0 : _a.name;
}
var FILE_PATH = "Unbound/cache/copied-image.png";
var BASE64_DEFAULT = 0;
var CHUNK_CHARACTERS = 4e3;
async function copyOnAndroid({ java }, base64) {
  const app = javaReference(
    java.invoke(java.getClass("android.app.ActivityThread"), "currentApplication", [])
  );
  if (!app) throw new Error("no application context");
  const files = javaReference(java.invoke(app, "getFilesDir", []));
  if (!files) throw new Error("no files directory");
  const Base64 = java.getClass("android.util.Base64");
  const file = java.construct("java.io.File", [files, javaString(FILE_PATH)]);
  java.invoke(javaReference(java.invoke(file, "getParentFile", [])), "mkdirs", []);
  const stream = java.construct("java.io.FileOutputStream", [file]);
  try {
    for (let offset = 0; offset < base64.length; offset += CHUNK_CHARACTERS) {
      const piece = base64.slice(offset, offset + CHUNK_CHARACTERS);
      const bytes = javaReference(
        java.invoke(Base64, "decode", [javaString(piece), javaInt(BASE64_DEFAULT)])
      );
      if (!bytes) throw new Error(`no decoded bytes at ${offset}`);
      java.invoke(stream, "write", [bytes]);
    }
  } finally {
    java.invoke(stream, "close", []);
  }
  const method = uriForFileMethod(java);
  if (!method) throw new Error("no FileProvider.getUriForFile");
  const uri = javaReference(
    java.invoke(java.getClass(FILE_PROVIDER_CLASS), method, [
      app,
      javaString(FILE_PROVIDER),
      file
    ])
  );
  const resolver = javaReference(java.invoke(app, "getContentResolver", []));
  const clipboard = javaReference(
    java.invoke(app, "getSystemService", [javaString("clipboard")])
  );
  if (!uri || !resolver || !clipboard) throw new Error("no content URI, resolver or clipboard");
  const clip = java.invoke(java.getClass("android.content.ClipData"), "newUri", [
    resolver,
    javaString("image"),
    uri
  ]);
  java.invoke(clipboard, "setPrimaryClip", [javaReference(clip)]);
  return true;
}

// unbound:packages/plugins/copy-image/src/native/ios/copy.ts
var import_api = require("@unbound-app/api");
var Clipboard = import_api.metro.findByProps("setImage", "getString", { lazy: true });
async function copyOnIOS(_native, base64) {
  if (!Clipboard) return false;
  await Clipboard.setImage(base64);
  return true;
}

// unbound:packages/plugins/copy-image/src/native/copy.ts
var copyPng = import_api2.native.definePlatform({ ios: copyOnIOS, android: copyOnAndroid });

// unbound:packages/plugins/copy-image/src/patches.tsx
var Icons = import_api3.metro.findByProps("CopyIcon", { lazy: true });
async function copyImage(bridge, url) {
  try {
    const response = await fetch(pngUrl(url));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const copied = await copyPng(bridge, toBase64(await response.arrayBuffer()));
    import_api3.toasts.show({
      title: addon.name,
      content: copied ? messages.IMAGE_COPIED : messages.COPY_FAILED
    });
  } catch (error) {
    logger.error(`Failed to copy image ${url}:`, error);
    import_api3.toasts.show({ title: addon.name, content: messages.COPY_FAILED });
  }
}
function patchShareActions(bridge) {
  return import_api3.metro.onModuleLoaded(
    import_api3.metro.filters.byFilePath("modules/media_viewer/native/components/MediaShareActions.tsx"),
    (module2) => {
      if (typeof module2.useMediaShareActions !== "function") {
        logger.warn("Copy Image skipped: Discord moved useMediaShareActions.");
        return;
      }
      import_api3.patcher.after(module2, "useMediaShareActions", ({ args: [props], result }) => {
        const url = copyableImage(props == null ? void 0 : props.source);
        if (!url || !Array.isArray(result)) return result;
        const copy = {
          IconComponent: Icons == null ? void 0 : Icons.CopyIcon,
          label: messages.COPY_IMAGE,
          action: () => void copyImage(bridge, url)
        };
        return [...result, copy];
      });
    },
    { interop: false }
  );
}

// unbound:packages/plugins/copy-image/src/index.tsx
var stopWaiting;
function start(context) {
  stopWaiting = patchShareActions(context.native);
}
function stop() {
  stopWaiting == null ? void 0 : stopWaiting();
  stopWaiting = void 0;
  import_api4.patcher.unpatchAll();
}
