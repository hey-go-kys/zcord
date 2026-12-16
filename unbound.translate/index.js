/* ZCord build of the Unbound plugin "Translate" (translate) v1.4.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/translate
 * Copyright the plugin's authors (V, AshtonMemer, koish1, adrian, eternal).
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

// zc-virtual:zc-entry:translate
var zc_entry_translate_exports = {};
__export(zc_entry_translate_exports, {
  SettingsPanel: () => SettingsPanel2,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_translate_exports);

// unbound:packages/plugins/translate/src/index.tsx
var import_api11 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/action-sheets/action-sheet-row.ts
var import_components = require("@unbound-app/api/metro/components");
function getActionSheetRow() {
  return import_components.BottomSheets.ActionSheetRow;
}

// unbound:packages/plugins-shared/src/react/render-target.ts
function findRenderTarget(owner, key = "default") {
  let holder = owner;
  let prop = key;
  let current = owner[key];
  while (current && typeof current === "object") {
    const next = current.type ? "type" : current.render ? "render" : null;
    if (!next) {
      break;
    }
    holder = current;
    prop = next;
    current = current[next];
  }
  return typeof current === "function" ? { holder, key: prop } : null;
}

// unbound:packages/plugins-shared/src/action-sheets/patch-lazy-sheets.ts
var import_api = require("@unbound-app/api");
var DIRECT_SHEETS = [
  [
    "modules/messages/native/long_press/LongPressMessageActionSheet.tsx",
    "MessageLongPressActionSheet"
  ],
  ["modules/channel/native/ChannelLongPressActionSheet.tsx", "ChannelLongPressActionSheet"],
  [
    "modules/threads/native/components/ThreadLongPressActionSheet.tsx",
    "ThreadLongPressActionSheet"
  ]
];
function patchLazySheets(Patcher, ActionSheets, onOpen) {
  const patchedModules = /* @__PURE__ */ new WeakSet();
  const unpatches = [];
  let disposed = false;
  function patchModule(module2, render) {
    if (disposed || !module2 || patchedModules.has(module2)) return;
    patchedModules.add(module2);
    const target = findRenderTarget(module2);
    if (!target) return;
    unpatches.push(Patcher.after(target.holder, target.key, ({ result }) => render(result)));
  }
  for (const [path, key] of DIRECT_SHEETS) {
    unpatches.push(
      import_api.metro.onModuleLoaded(import_api.metro.filters.byFilePath(path), (module2) => {
        const target = findRenderTarget(module2);
        if (disposed || !target || patchedModules.has(module2)) return;
        patchedModules.add(module2);
        unpatches.push(
          Patcher.after(target.holder, target.key, ({ args: [props], result }) => {
            const render = props ? onOpen(key, props) : void 0;
            return render ? render(result) : result;
          })
        );
      })
    );
  }
  unpatches.push(
    Patcher.before(ActionSheets, "openLazy", ({ args: [sheet, key, props] }) => {
      if (typeof key !== "string" || !(sheet == null ? void 0 : sheet.then) || !props) return;
      const render = onOpen(key, props);
      if (!render) return;
      sheet.then((module2) => patchModule(module2, render)).catch(() => void 0);
    })
  );
  return () => {
    disposed = true;
    for (const unpatch of unpatches.splice(0)) unpatch();
  };
}
var patch_lazy_sheets_default = patchLazySheets;

// unbound:packages/plugins-shared/src/react/find-element.ts
var MAX_DEPTH = 15;
function isElementNode(value) {
  return typeof value === "object" && value !== null;
}
function getElementName(element) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const { type } = element;
  if (typeof type === "string") {
    return type;
  }
  if (typeof type === "function") {
    return (_a = type.displayName) != null ? _a : type.name;
  }
  return (_j = (_h = (_f = (_d = (_b = type == null ? void 0 : type.displayName) != null ? _b : type == null ? void 0 : type.name) != null ? _d : (_c = type == null ? void 0 : type.render) == null ? void 0 : _c.displayName) != null ? _f : (_e = type == null ? void 0 : type.render) == null ? void 0 : _e.name) != null ? _h : (_g = type == null ? void 0 : type.type) == null ? void 0 : _g.displayName) != null ? _j : (_i = type == null ? void 0 : type.type) == null ? void 0 : _i.name;
}
function findElement(node, predicate, depth = 0) {
  var _a;
  if (depth > MAX_DEPTH || !isElementNode(node)) return;
  if (Array.isArray(node)) {
    for (const child of node) {
      const match = findElement(child, predicate, depth + 1);
      if (match) {
        return match;
      }
    }
    return;
  }
  if (predicate(node)) {
    return node;
  }
  return findElement((_a = node.props) == null ? void 0 : _a.children, predicate, depth + 1);
}

// unbound:packages/plugins-shared/src/action-sheets/row-group.ts
function isRow(value) {
  if (!isElementNode(value) || !isElementNode(value.props) || Array.isArray(value.props)) {
    return false;
  }
  return typeof value.props.label === "string" && typeof value.props.onPress === "function";
}
function isActionSheetRowGroup(value) {
  var _a, _b;
  if (!isElementNode(value) || Array.isArray(value)) {
    return false;
  }
  if (getElementName(value) === "ActionSheetRowGroup") {
    return true;
  }
  const children = (_a = value.props) == null ? void 0 : _a.children;
  if (typeof ((_b = value.props) == null ? void 0 : _b.hasIcons) !== "boolean" || !Array.isArray(children)) {
    return false;
  }
  return children.length > 0 && children.every(isRow);
}

// unbound:packages/plugins/translate/src/patches/action-sheets.tsx
var import_api4 = require("@unbound-app/api");

// unbound:packages/plugins/translate/i18n/en-US.json
var en_US_default = {
  TRANSLATE: "Translate",
  TRANSLATED: "Translated",
  TRANSLATE_ERROR: "Translate Error",
  SHOW_ORIGINAL: "Show Original",
  TRANSLATE_API: "Translate API",
  LANGUAGES: "Languages",
  DISPLAY: "Show Translations",
  SHOW_IN_TOAST: "Copy and show in a toast",
  SHOW_IN_TOAST_SUBTITLE: "Copies the translation and shows it in a notification",
  SHOW_INLINE: "In the message",
  SHOW_INLINE_SUBTITLE: "Adds the translation below the message text until you pick Show Original",
  SHOW_LANGUAGES: "Show languages",
  SHOW_LANGUAGES_SUBTITLE: "End a translation in the message with its languages, such as (en -> de)",
  LANGUAGE_FLAGS: "Show languages as flags",
  LANGUAGE_FLAGS_SUBTITLE: "Use flag emojis instead of language codes where a language has one",
  CONNECT_ACCOUNT: "Connect Discord account",
  RECONNECT_ACCOUNT: "Reconnect Discord account",
  CONNECTING_ACCOUNT: "Connecting Discord account\u2026",
  CONNECT_ACCOUNT_SUBTITLE: "Sign in to enable translation",
  RECONNECT_ACCOUNT_SUBTITLE: "Re-authenticate with Discord",
  CONNECTING_ACCOUNT_SUBTITLE: "Finishing Discord authorization",
  SOURCE_LANGUAGE: "Source Language",
  TARGET_LANGUAGE: "Target Language",
  SELECT_SOURCE_LANGUAGE: "Select source language",
  SELECT_TARGET_LANGUAGE: "Select target language",
  SEARCH_LANGUAGES: "Search languages",
  NO_MATCHES: "No matches",
  AUTO_DETECT: "Auto detect",
  LOGIN_COMPLETED: "Discord login completed.",
  LOGIN_FAILED: "Discord login failed.",
  LOGIN_INVALID_PAYLOAD: "Discord login returned an invalid payload.",
  LOGIN_UNEXPECTED_FAILURE: "Connect flow failed unexpectedly.",
  OAUTH_INCOMPLETE: "OAuth configuration is incomplete.",
  SERVICE_UNAVAILABLE: "The translate service is unavailable (HTTP {status}).",
  NO_REFRESH_TOKEN: "No refresh token configured. Open plugin settings and complete login.",
  REFRESH_FAILED: "Auth refresh failed ({status}): {reason}",
  REFRESH_FAILED_REASON: "refresh failed",
  REFRESH_INVALID_PAYLOAD: "Auth refresh returned an invalid payload.",
  TRANSLATE_FAILED: "Translate failed ({status}): {reason}",
  TRANSLATE_FAILED_REASON: "translation failed",
  TRANSLATE_INVALID_PAYLOAD: "Translation API returned an unexpected payload.",
  SERVICE: "Translation Service",
  SERVICE_AUTO: "Automatic",
  SERVICE_AUTO_SUBTITLE: "Unbound's service once you connect Discord, Google until then",
  SERVICE_UNBOUND: "Unbound",
  SERVICE_UNBOUND_SUBTITLE: "Needs your Discord account",
  SERVICE_NO_ACCOUNT: "Works without an account",
  SERVICE_FAILED: "The translation service failed (HTTP {status}).",
  SERVICE_GOOGLE: "Google Translate",
  SERVICE_MYMEMORY: "MyMemory"
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.translate");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/translate/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  service: import_schema.setting.choice({
    default: "auto",
    hidden: true,
    options: {
      auto: "SERVICE_AUTO",
      unbound: "SERVICE_UNBOUND",
      google: "SERVICE_GOOGLE",
      mymemory: "SERVICE_MYMEMORY"
    }
  }),
  sourceLanguage: import_schema.setting.string({ default: "auto", hidden: true }),
  targetLanguage: import_schema.setting.string({ default: "en", hidden: true }),
  display: import_schema.setting.choice({
    default: "toast",
    hidden: true,
    options: { toast: "SHOW_IN_TOAST", inline: "SHOW_INLINE" }
  }),
  showLanguages: import_schema.setting.boolean({ default: true, hidden: true }),
  languageFlags: import_schema.setting.boolean({ default: false, hidden: true }),
  apiBaseUrl: import_schema.setting.string({ default: "https://translate.unbound.rip", hidden: true }),
  accessToken: import_schema.setting.string({ default: "", hidden: true }),
  refreshToken: import_schema.setting.string({ default: "", hidden: true }),
  expiresAt: import_schema.setting.number({ default: 0, hidden: true })
});

// zc-virtual:@unbound-app/settings
var import_runtime2 = require("@unbound-app/runtime");
var settings = (0, import_runtime2.makeSettings)("unbound.translate", settings_default);
var useSetting = (0, import_runtime2.makeUseSetting)(settings);
var resetSettings = (0, import_runtime2.makeResetSettings)(settings);

// unbound:packages/plugins/translate/src/lib/translate.ts
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins/translate/src/lib/session.ts
function endpoint(path) {
  return settings.apiBaseUrl + path;
}
function saveSession({
  accessToken,
  refreshToken,
  expiresIn
}) {
  if (typeof accessToken !== "string" || typeof refreshToken !== "string" || typeof expiresIn !== "number") {
    return;
  }
  settings.accessToken = accessToken;
  settings.refreshToken = refreshToken;
  settings.expiresAt = Date.now() + expiresIn * 1e3;
  return accessToken;
}
function readSession() {
  const { accessToken, refreshToken, expiresAt } = settings;
  if (!accessToken || !refreshToken || !expiresAt) return null;
  return { accessToken, refreshToken, expiresAt };
}
function clearSession() {
  settings.accessToken = "";
  settings.refreshToken = "";
  settings.expiresAt = 0;
}
async function refreshSession() {
  const { refreshToken } = settings;
  if (!refreshToken) throw new Error(messages.NO_REFRESH_TOKEN);
  const response = await fetch(endpoint("/auth/refresh"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken })
  });
  if (!response.ok) {
    if (response.status === 401) clearSession();
    const reason = await response.text().catch(() => messages.REFRESH_FAILED_REASON);
    throw new Error(format("REFRESH_FAILED", { status: response.status, reason }));
  }
  const accessToken = saveSession(await response.json());
  if (!accessToken) throw new Error(messages.REFRESH_INVALID_PAYLOAD);
  return accessToken;
}
async function getAccessToken() {
  const session = readSession();
  if (session && session.expiresAt - 15e3 > Date.now()) return session.accessToken;
  return refreshSession();
}

// unbound:packages/plugins/translate/src/lib/inline.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/translate/src/lib/flags.ts
var LANGUAGE_COUNTRIES = {
  ar: "SA",
  az: "AZ",
  bg: "BG",
  cs: "CZ",
  da: "DK",
  de: "DE",
  el: "GR",
  en: "GB",
  es: "ES",
  et: "EE",
  fa: "IR",
  fi: "FI",
  fr: "FR",
  he: "IL",
  hi: "IN",
  hu: "HU",
  id: "ID",
  it: "IT",
  ja: "JP",
  ko: "KR",
  lt: "LT",
  lv: "LV",
  nl: "NL",
  pl: "PL",
  pt: "PT",
  ro: "RO",
  ru: "RU",
  sk: "SK",
  sl: "SI",
  sv: "SE",
  tr: "TR",
  uk: "UA",
  zh: "CN"
};
var REGIONAL_INDICATOR_A = 127462;
function countryFlag(country) {
  const upper = country.toUpperCase();
  return String.fromCodePoint(
    REGIONAL_INDICATOR_A + upper.charCodeAt(0) - 65,
    REGIONAL_INDICATOR_A + upper.charCodeAt(1) - 65
  );
}
function languageFlag(code) {
  const [language = "", region] = code.split(/[-_]/);
  const country = region && /^[a-z]{2}$/i.test(region) ? region : LANGUAGE_COUNTRIES[language.toLowerCase()];
  return country ? countryFlag(country) : code;
}

// unbound:packages/plugins/translate/src/lib/inline.ts
var REDRAW_TIMEOUT_MS = 1e3;
var MessageStore = import_api2.flux.getStore("Message");
var translations = /* @__PURE__ */ new Map();
var pendingRenders = /* @__PURE__ */ new Set();
var active = false;
var onRendersHandled;
function rendersHandled() {
  if (!pendingRenders.size) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(finish, REDRAW_TIMEOUT_MS);
    function finish() {
      clearTimeout(timer);
      onRendersHandled = void 0;
      resolve();
    }
    onRendersHandled = finish;
  });
}
function handleRender(messageId) {
  if (!pendingRenders.delete(messageId)) return false;
  if (!pendingRenders.size) onRendersHandled == null ? void 0 : onRendersHandled();
  return true;
}
function redraw(channelId, messageId) {
  const message = MessageStore.getMessage(channelId, messageId);
  if (!message) return Promise.resolve();
  pendingRenders.add(messageId);
  return import_api2.flux.dispatch({
    type: "MESSAGE_UPDATE",
    message: {
      id: messageId,
      channel_id: channelId,
      content: message.content,
      author: message.author
    }
  });
}
function isInlineAvailable() {
  return active;
}
function markInlineAvailable() {
  active = true;
}
function getTranslation(messageId) {
  return translations.get(messageId);
}
function forgetTranslation(messageId) {
  translations.delete(messageId);
}
function isShownInline(messageId) {
  return translations.has(messageId);
}
function withTranslation(original, { text: text2, source, target }, style = { showLanguages: true, flags: false }) {
  const lines = text2.split("\n").map((line) => line.trim()).filter(Boolean).map((line) => `-# *${line}*`);
  const label = style.flags ? languageFlag : (code) => code;
  const codes = style.showLanguages ? `(${label(source)} -> ${label(target)})` : "";
  if (!lines.length) return codes ? `${original}
-# ${codes}` : original;
  if (codes) lines[lines.length - 1] += ` ${codes}`;
  return `${original}
${lines.join("\n")}`;
}
function showInline(channelId, messageId, original, translation) {
  translations.set(messageId, {
    channelId,
    original,
    shown: withTranslation(original, translation, {
      showLanguages: settings.showLanguages,
      flags: settings.languageFlags
    })
  });
  void redraw(channelId, messageId);
}
function hideInline(messageId) {
  const translation = translations.get(messageId);
  if (!translation) return;
  translations.delete(messageId);
  void redraw(translation.channelId, messageId);
}
function redrawOriginalText() {
  if (!active) return Promise.resolve();
  active = false;
  const shown = [...translations];
  translations.clear();
  return Promise.allSettled(
    shown.map(([messageId, { channelId }]) => redraw(channelId, messageId))
  ).then(rendersHandled).then(() => pendingRenders.clear());
}

// unbound:packages/plugins/translate/src/lib/providers.ts
var GOOGLE_URL = "https://clients5.google.com/translate_a/t";
var MYMEMORY_URL = "https://api.mymemory.translated.net/get";
var MYMEMORY_AUTO = "autodetect";
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
function text(value) {
  return typeof value === "string" && value ? value : void 0;
}
function servicesToTry(choice, signedIn) {
  if (choice === "unbound" || choice === "auto" && signedIn) return ["unbound"];
  return choice === "auto" ? ["google", "mymemory"] : [choice];
}
function readGoogle(payload) {
  if (!Array.isArray(payload)) return void 0;
  const [first] = payload;
  if (typeof first === "string") return { text: first };
  if (Array.isArray(first) && typeof first[0] === "string") {
    return { text: first[0], detected: text(first[1]) };
  }
  if (!Array.isArray(first)) return void 0;
  const sentences = first.flatMap(
    (pair) => Array.isArray(pair) && typeof pair[0] === "string" ? [pair[0]] : []
  );
  return sentences.length ? { text: sentences.join(""), detected: text(payload[2]) } : void 0;
}
function readMyMemory(payload) {
  if (!isRecord(payload) || Number(payload.responseStatus) !== 200) return void 0;
  const data = isRecord(payload.responseData) ? payload.responseData : {};
  const translation = text(data.translatedText);
  return translation ? { text: translation, detected: text(data.detectedLanguage) } : void 0;
}
function serviceUrl(service, { text: text2, source, target }) {
  const query = encodeURIComponent(text2);
  if (service === "google") {
    return `${GOOGLE_URL}?client=dict-chrome-ex&sl=${source}&tl=${target}&q=${query}`;
  }
  const pair = encodeURIComponent(`${source === "auto" ? MYMEMORY_AUTO : source}|${target}`);
  return `${MYMEMORY_URL}?langpair=${pair}&q=${query}`;
}
var READERS = {
  google: readGoogle,
  mymemory: readMyMemory
};
async function translateAnonymously(service, request) {
  const response = await fetch(serviceUrl(service, request));
  if (!response.ok) {
    throw new Error(format("SERVICE_FAILED", { status: response.status }));
  }
  const translation = READERS[service](await response.json());
  if (!translation) throw new Error(messages.TRANSLATE_INVALID_PAYLOAD);
  return translation;
}
async function translateWithFallback(services, request) {
  let failure = new Error(messages.TRANSLATE_INVALID_PAYLOAD);
  for (const service of services) {
    try {
      return await translateAnonymously(service, request);
    } catch (error) {
      failure = error;
    }
  }
  throw failure;
}

// unbound:packages/plugins/translate/src/lib/translate.ts
function readTranslation({ translatedText, translations: translations2 }) {
  const first = Array.isArray(translations2) ? translations2[0] : void 0;
  for (const value of [translatedText, first == null ? void 0 : first.translatedText, first == null ? void 0 : first.text]) {
    if (typeof value === "string") return value;
  }
}
function readDetectedLanguage({ detectedLanguage, translations: translations2 }) {
  const first = Array.isArray(translations2) ? translations2[0] : void 0;
  const nested = detectedLanguage == null ? void 0 : detectedLanguage.language;
  for (const value of [nested, detectedLanguage, first == null ? void 0 : first.detectedSourceLanguage]) {
    if (typeof value === "string" && value) return value;
  }
}
async function requestTranslation(text2) {
  var _a, _b;
  const source = settings.sourceLanguage;
  const target = settings.targetLanguage;
  const services = servicesToTry(settings.service, Boolean(settings.refreshToken));
  if (services[0] !== "unbound") {
    const translation2 = await translateWithFallback(services, {
      text: text2,
      source,
      target
    });
    return {
      text: translation2.text,
      source: source === "auto" ? (_a = translation2.detected) != null ? _a : source : source,
      target
    };
  }
  const body = JSON.stringify({ q: text2, source, target });
  function request(token) {
    return fetch(endpoint("/translate"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body
    });
  }
  let response = await request(await getAccessToken());
  if (response.status === 401) {
    response = await request(await refreshSession());
  }
  if (!response.ok) {
    const reason = await response.text().catch(() => messages.TRANSLATE_FAILED_REASON);
    throw new Error(format("TRANSLATE_FAILED", { status: response.status, reason }));
  }
  const payload = await response.json();
  const translation = readTranslation(payload);
  if (translation === void 0) throw new Error(messages.TRANSLATE_INVALID_PAYLOAD);
  return {
    text: translation,
    source: source === "auto" ? (_b = readDetectedLanguage(payload)) != null ? _b : source : source,
    target
  };
}
function showError(error) {
  import_api3.toasts.show({
    title: messages.TRANSLATE_ERROR,
    content: error instanceof Error ? error.message : String(error)
  });
}
async function copyTranslation(content) {
  try {
    const { text: translated } = await requestTranslation(content);
    await import_api3.metro.common.Clipboard.setString(translated);
    import_api3.toasts.show({ title: messages.TRANSLATED, content: translated });
  } catch (error) {
    showError(error);
  }
}
async function showTranslation({
  id,
  channel_id,
  content
}) {
  if (settings.display !== "inline" || !id || !channel_id || !isInlineAvailable()) {
    return copyTranslation(content);
  }
  try {
    showInline(channel_id, id, content, await requestTranslation(content));
  } catch (error) {
    showError(error);
  }
}

// unbound:packages/plugins/translate/src/patches/action-sheets.tsx
function patchActionSheets() {
  const { ActionSheets } = import_api4.metro.api;
  if (!ActionSheets) {
    logger.warn("Translate row skipped: Discord moved ActionSheets.");
    return;
  }
  let message;
  let sheetKey;
  function addTranslateRow(result) {
    var _a, _b;
    const rows = (_b = (_a = findElement(result, isActionSheetRowGroup)) == null ? void 0 : _a.props) == null ? void 0 : _b.children;
    if (!(message == null ? void 0 : message.content.trim()) || !Array.isArray(rows)) return result;
    if (rows.some((row) => (row == null ? void 0 : row.key) === "unbound-translate")) return result;
    const ActionSheetRow = getActionSheetRow();
    const target = message;
    const translated = Boolean(target.id && isShownInline(target.id));
    const icon = import_api4.assets.getIdByName("LanguageIcon");
    function onPress() {
      if (sheetKey) ActionSheets.hideActionSheet(sheetKey);
      if (translated && target.id) hideInline(target.id);
      else void showTranslation(target);
    }
    rows.splice(
      1,
      0,
      /* @__PURE__ */ React.createElement(
        ActionSheetRow,
        {
          key: "unbound-translate",
          label: translated ? messages.SHOW_ORIGINAL : messages.TRANSLATE,
          icon: icon ? /* @__PURE__ */ React.createElement(ActionSheetRow.Icon, { source: icon }) : void 0,
          onPress
        }
      )
    );
    return result;
  }
  patch_lazy_sheets_default(import_api4.patcher, ActionSheets, (key, props) => {
    if (!key.endsWith("MessageLongPressActionSheet")) return;
    if (props.message) message = props.message;
    sheetKey = key;
    return addTranslateRow;
  });
}

// unbound:packages/plugins/translate/src/patches/message-rows.ts
var import_api5 = require("@unbound-app/api");
var CHANGE_TYPE_NONE = 0;
var CHANGE_TYPE_UPDATE = 2;
var generatingTranslation = false;
function translatedContent(generator, input, text2) {
  var _a, _b;
  if (typeof ((_a = input.message) == null ? void 0 : _a.set) !== "function") return null;
  generatingTranslation = true;
  try {
    const row = generator.generate({
      ...input,
      message: input.message.set("content", text2)
    });
    return Array.isArray((_b = row == null ? void 0 : row.message) == null ? void 0 : _b.content) ? row.message.content : null;
  } catch (e) {
    return null;
  } finally {
    generatingTranslation = false;
  }
}
function patchMessageRows() {
  const RowManager = import_api5.metro.findByName("RowManager");
  const ChatManager = import_api5.metro.findByName("ChatManager");
  if (!RowManager || !ChatManager) {
    logger.warn("Inline translation skipped: Discord moved RowManager or ChatManager.");
    return;
  }
  import_api5.patcher.after(RowManager.prototype, "generate", ({ args: [input], result, this: self }) => {
    var _a, _b;
    const row = result;
    const messageId = (_a = row == null ? void 0 : row.message) == null ? void 0 : _a.id;
    const translation = messageId ? getTranslation(messageId) : void 0;
    if (generatingTranslation || !(row == null ? void 0 : row.message) || !messageId || !translation) return;
    if (((_b = input.message) == null ? void 0 : _b.content) !== translation.original) {
      forgetTranslation(messageId);
      return;
    }
    const content = translatedContent(
      self,
      input,
      translation.shown
    );
    if (content) row.message.content = content;
  });
  import_api5.patcher.after(ChatManager.prototype, "determineChangeType", ({ args: [input], result }) => {
    var _a;
    const messageId = (_a = input == null ? void 0 : input.message) == null ? void 0 : _a.id;
    if (!messageId || !handleRender(messageId) || result !== CHANGE_TYPE_NONE) return;
    return CHANGE_TYPE_UPDATE;
  });
  markInlineAvailable();
}

// unbound:packages/plugins-shared/src/action-sheets/open-sheet.ts
var import_api6 = require("@unbound-app/api");

// unbound:packages/plugins/translate/src/components/language-picker-sheet.tsx
var import_components2 = require("@unbound-app/api/metro/components");
var import_api7 = require("@unbound-app/api");
var import_react_native = require("react-native");
var import_react = require("react");

// unbound:packages/plugins-shared/src/oauth/authorize.ts
var import_api8 = require("@unbound-app/api");

// unbound:packages/plugins/translate/src/lib/login.ts
var import_api9 = require("@unbound-app/api");

// unbound:packages/plugins/translate/src/settings.tsx
var import_react2 = require("react");
var import_api10 = require("@unbound-app/api");

// unbound:packages/plugins/translate/src/index.tsx
function start() {
  patchActionSheets();
  patchMessageRows();
}
async function stop() {
  await redrawOriginalText();
  import_api11.patcher.unpatchAll();
}

// zc-virtual:zc-entry:translate
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel2 = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
