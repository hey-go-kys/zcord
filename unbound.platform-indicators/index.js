/* ZCord build of the Unbound plugin "Platform Indicators" (platform-indicators) v1.1.2.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/platform-indicators
 * Copyright the plugin's authors (kemo, sunnie, Nuckyz, V, adrian).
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

// zc-virtual:zc-entry:platform-indicators
var zc_entry_platform_indicators_exports = {};
__export(zc_entry_platform_indicators_exports, {
  SettingsPanel: () => SettingsPanel2,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_platform_indicators_exports);

// unbound:packages/plugins/platform-indicators/src/index.tsx
var import_api12 = require("@unbound-app/api");

// unbound:packages/plugins/platform-indicators/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  memberList: import_schema.setting.boolean({
    default: true,
    title: "MEMBER_LIST",
    subtitle: "MEMBER_LIST_SUBTITLE"
  }),
  profiles: import_schema.setting.boolean({
    default: true,
    title: "PROFILES",
    subtitle: "PROFILES_SUBTITLE"
  }),
  messages: import_schema.setting.boolean({
    default: true,
    title: "MESSAGES",
    subtitle: "MESSAGES_SUBTITLE"
  }),
  colorMobileIndicator: import_schema.setting.boolean({
    default: true,
    title: "COLOR_MOBILE_INDICATOR",
    subtitle: "COLOR_MOBILE_INDICATOR_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.platform-indicators", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/platform-indicators/src/patches/user-profile.tsx
var import_react2 = require("react");
var import_api6 = require("@unbound-app/api");

// unbound:packages/plugins/platform-indicators/src/components/platform-indicators.tsx
var import_api5 = require("@unbound-app/api");

// unbound:packages/plugins/platform-indicators/i18n/en-US.json
var en_US_default = {
  PLATFORM_INDICATORS: "Platform Indicators",
  SHOW_INDICATORS: "Show Indicators",
  MEMBER_LIST: "Member List",
  MEMBER_LIST_SUBTITLE: "After names in the member list and other user lists",
  PROFILES: "Profiles",
  PROFILES_SUBTITLE: "Under the name and badges on profiles",
  MESSAGES: "Messages",
  MESSAGES_SUBTITLE: "After the timestamp on messages",
  STATUS: "Status",
  COLOR_MOBILE_INDICATOR: "Color Mobile Indicator",
  COLOR_MOBILE_INDICATOR_SUBTITLE: "Show the phone status shape for mobile users who are idle or busy too",
  PLATFORM_DESKTOP: "Desktop",
  PLATFORM_MOBILE: "Mobile",
  PLATFORM_WEB: "Web",
  PLATFORM_EMBEDDED: "Embedded (Console or Game)",
  PLATFORM_VR: "VR",
  ONLINE_ON: "Online on {platforms}"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.platform-indicators");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/platform-indicators/src/components/platform-indicators.tsx
var import_react_native = require("react-native");

// unbound:packages/plugins/platform-indicators/src/components/platform-icon.tsx
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins/platform-indicators/src/lib/constants.ts
var MESSAGE_LOCALES = [
  "bg",
  "cs",
  "da",
  "de",
  "el",
  "en-GB",
  "en-US",
  "es-419",
  "es-ES",
  "fi",
  "fr",
  "hi",
  "hr",
  "hu",
  "id",
  "it",
  "ja",
  "ko",
  "lt",
  "nl",
  "no",
  "pl",
  "pt-BR",
  "ro",
  "ru",
  "sv-SE",
  "th",
  "tr",
  "uk",
  "vi",
  "zh-CN",
  "zh-TW"
];
var PLATFORM_ICONS = {
  desktop: {
    path: "M4 2.5c-1.103 0-2 .897-2 2v11c0 1.104.897 2 2 2h7v2H7v2h10v-2h-4v-2h7c1.103 0 2-.896 2-2v-11c0-1.103-.897-2-2-2H4Zm16 2v9H4v-9h16Z",
    viewBox: "0 0 24 24",
    size: 20
  },
  web: {
    path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93Zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39Z",
    viewBox: "0 0 24 24",
    size: 20
  },
  mobile: {
    path: "M 187 0 L 813 0 C 916.277 0 1000 83.723 1000 187 L 1000 1313 C 1000 1416.277 916.277 1500 813 1500 L 187 1500 C 83.723 1500 0 1416.277 0 1313 L 0 187 C 0 83.723 83.723 0 187 0 Z M 125 1000 L 875 1000 L 875 250 L 125 250 Z M 500 1125 C 430.964 1125 375 1180.964 375 1250 C 375 1319.036 430.964 1375 500 1375 C 569.036 1375 625 1319.036 625 1250 C 625 1180.964 569.036 1125 500 1125 Z",
    viewBox: "0 0 1000 1500",
    size: 17
  },
  embedded: {
    path: "M3.06 20.4q-1.53 0-2.37-1.065T.06 16.74l1.26-9q.27-1.8 1.605-2.97T6.06 3.6h11.88q1.8 0 3.135 1.17t1.605 2.97l1.26 9q.21 1.53-.63 2.595T20.94 20.4q-.63 0-1.17-.225T18.78 19.5l-2.7-2.7H7.92l-2.7 2.7q-.45.45-.99.675t-1.17.225Zm14.94-7.2q.51 0 .855-.345T19.2 12q0-.51-.345-.855T18 10.8q-.51 0-.855.345T16.8 12q0 .51.345 .855T18 13.2Zm-2.4-3.6q.51 0 .855-.345T16.8 8.4q0-.51-.345-.855T15.6 7.2q-.51 0-.855.345T14.4 8.4q0 .51.345 .855T15.6 9.6ZM6.9 13.2h1.8v-2.1h2.1v-1.8h-2.1v-2.1h-1.8v2.1h-2.1v1.8h2.1v2.1Z",
    viewBox: "0 0 24 24",
    size: 20
  },
  vr: {
    path: "M8.46 8.64a1 1 0 0 1 1 1c0 .44-.3.8-.72.92l-.11.07c-.08.06-.2.19-.2.41a.99.99 0 0 1-.98.86h-.06a1 1 0 0 1-.94-1.05l.02-.32c.05-1.06.92-1.9 1.99-1.9ZM15.55 5a5.5 5.5 0 0 1 5.15 3.67h.3a2 2 0 0 1 2 2v3.18a2 2 0 0 1-2 1.99h-.2A4.54 4.54 0 0 1 16.55 19a4.45 4.45 0 0 1-3.6-1.83 1.2 1.2 0 0 0-1.9 0 4.44 4.44 0 0 1-3.9 1.82 4.54 4.54 0 0 1-3.94-3.15H3a2 2 0 0 1-2-2v-3.18c0-1.1.9-1.99 2-1.99h.3A5.5 5.5 0 0 1 8.46 5h7.09Zm-7.1 2C6.6 7 5.06 8.5 4.97 10.41l-.02.66v3.18c0 1.43 1.05 2.66 2.34 2.74.85.06 1.63-.32 2.14-1.01a3.2 3.2 0 0 1 2.57-1.3c1 0 1.97.48 2.57 1.3.5.69 1.3 1.08 2.14 1.01 1.3-.08 2.34-1.31 2.34-2.74l-.02-3.84a3.54 3.54 0 0 0-3.49-3.43H8.45Z",
    viewBox: "0 4 24 16",
    size: 20
  }
};
var STATUS_COLOR_TOKENS = {
  online: "STATUS_ONLINE",
  idle: "STATUS_IDLE",
  dnd: "STATUS_DND",
  streaming: "STATUS_STREAMING"
};
var STATUS_FALLBACK_COLORS = {
  online: "#23a55a",
  idle: "#f0b232",
  dnd: "#f23f43",
  streaming: "#593695",
  offline: "#80848e"
};

// unbound:packages/plugins/platform-indicators/src/lib/theme.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/platform-indicators/src/lib/status-colors.ts
function statusColor(status, resolve) {
  var _a, _b;
  const token = (_a = STATUS_COLOR_TOKENS[status]) != null ? _a : "STATUS_OFFLINE";
  const resolved = resolve(token);
  if (typeof resolved === "string" && resolved) return resolved;
  return (_b = STATUS_FALLBACK_COLORS[status]) != null ? _b : STATUS_FALLBACK_COLORS.offline;
}

// unbound:packages/plugins/platform-indicators/src/lib/modules.ts
var import_api = require("@unbound-app/api");
var PresenceStore = import_api.flux.getStore("Presence");
var SessionsStore = import_api.flux.getStore("Sessions");
var ThemeStore = import_api.flux.getStore("Theme");
var UserStore = import_api.flux.getStore("User");
var Theme = import_api.metro.common.Theme;
var { i18n } = import_api.metro.common;

// unbound:packages/plugins/platform-indicators/src/lib/theme.ts
function resolver(theme) {
  return (token) => {
    var _a, _b, _c;
    const value = (_a = Theme.colors) == null ? void 0 : _a[token];
    const resolve = (_b = Theme.internal) == null ? void 0 : _b.resolveSemanticColor;
    if (value === void 0 || typeof resolve !== "function") return;
    return resolve(theme != null ? theme : (_c = Theme.themes) == null ? void 0 : _c.DARK, value);
  };
}
function useStatusColor(status) {
  const theme = import_api2.flux.useStore(ThemeStore, () => ThemeStore.theme);
  return statusColor(status, resolver(theme));
}

// unbound:packages/plugins/platform-indicators/src/components/platform-icon.tsx
function PlatformIcon({ platform, status, small }) {
  var _a;
  const color = useStatusColor(status);
  const { Svg, Path } = import_api3.metro.common.SVG;
  const shape = (_a = PLATFORM_ICONS[platform]) != null ? _a : PLATFORM_ICONS.desktop;
  const size = shape.size - (small ? 3 : 0);
  return /* @__PURE__ */ React.createElement(Svg, { width: size, height: size, viewBox: shape.viewBox, fill: color }, /* @__PURE__ */ React.createElement(Path, { d: shape.path }));
}
var platform_icon_default = PlatformIcon;

// unbound:packages/plugins/platform-indicators/src/lib/platforms.ts
var PLATFORM_LABELS = {
  desktop: () => messages.PLATFORM_DESKTOP,
  mobile: () => messages.PLATFORM_MOBILE,
  web: () => messages.PLATFORM_WEB,
  embedded: () => messages.PLATFORM_EMBEDDED,
  vr: () => messages.PLATFORM_VR
};
var STATUS_RANK = { online: 2, idle: 1 };
function rank(status) {
  var _a;
  return (_a = STATUS_RANK[status != null ? status : ""]) != null ? _a : 0;
}
function platformLabel(platform) {
  const label = PLATFORM_LABELS[platform];
  return label ? label() : platform.charAt(0).toUpperCase() + platform.slice(1);
}
function ownClientStatus(sessions) {
  var _a;
  if (typeof sessions !== "object" || sessions === null) return null;
  const sorted = [...Object.values(sessions)].sort(
    (a, b) => rank(a == null ? void 0 : a.status) - rank(b == null ? void 0 : b.status)
  );
  const statuses = {};
  for (const session of sorted) {
    const client = (_a = session == null ? void 0 : session.clientInfo) == null ? void 0 : _a.client;
    if (client && client !== "unknown" && session.status) statuses[client] = session.status;
  }
  return Object.keys(statuses).length ? statuses : { mobile: "online" };
}
function platformStatuses(statusMap) {
  if (!statusMap) return [];
  return Object.entries(statusMap).flatMap(
    ([platform, status]) => typeof status === "string" && status ? [{ platform, status }] : []
  );
}
function statusesKey(statuses) {
  return statuses.map(({ platform, status }) => `${platform}:${status}`).join(",");
}
function parseStatusesKey(key) {
  if (!key) return [];
  return key.split(",").flatMap((entry) => {
    const [platform, status] = entry.split(":");
    return platform && status ? [{ platform, status }] : [];
  });
}
function isMobileShown(statusMap) {
  return (statusMap == null ? void 0 : statusMap.mobile) != null && statusMap.desktop !== "online";
}
function listLocale(locale, shipped = MESSAGE_LOCALES) {
  return shipped.includes(locale) ? locale : "en-US";
}
function describePlatforms(statuses, locale) {
  if (!statuses.length) return "";
  const list = new Intl.ListFormat(listLocale(locale), {
    style: "long",
    type: "conjunction"
  }).format(statuses.map(({ platform }) => platformLabel(platform)));
  return format("ONLINE_ON", { platforms: list });
}

// unbound:packages/plugins/platform-indicators/src/lib/status-map.ts
var import_api4 = require("@unbound-app/api");
var import_react = require("react");
function getClientStatus(userId) {
  var _a, _b, _c, _d;
  if (userId === ((_a = UserStore.getCurrentUser()) == null ? void 0 : _a.id)) {
    return ownClientStatus((_c = (_b = SessionsStore).getSessions) == null ? void 0 : _c.call(_b));
  }
  return (_d = PresenceStore.getClientStatus(userId)) != null ? _d : null;
}
function getPlatformStatuses(userId) {
  return platformStatuses(getClientStatus(userId));
}
function usePlatformStatuses(userId) {
  const key = import_api4.flux.useStore(
    [PresenceStore, SessionsStore],
    () => statusesKey(getPlatformStatuses(userId)),
    { deps: [userId] }
  );
  return (0, import_react.useMemo)(() => parseStatusesKey(key), [key]);
}

// unbound:packages/plugins/platform-indicators/src/components/platform-indicators.tsx
function showPlatform(platform) {
  import_api5.toasts.show({
    id: "platform-indicators",
    title: messages.PLATFORM_INDICATORS,
    content: platformLabel(platform)
  });
}
function PlatformIndicators({ setting: setting2, userId, small, pressable, style }) {
  const enabled = useSetting(setting2);
  const statuses = usePlatformStatuses(userId);
  const locale = useMessages();
  if (!enabled || !statuses.length) return null;
  return /* @__PURE__ */ React.createElement(
    import_react_native.View,
    {
      accessible: !pressable,
      accessibilityLabel: describePlatforms(statuses, locale),
      style: [
        { flexDirection: "row", alignItems: "center", gap: 2, marginLeft: small ? 4 : 0 },
        style
      ]
    },
    statuses.map(
      ({ platform, status }) => pressable ? /* @__PURE__ */ React.createElement(
        import_react_native.Pressable,
        {
          key: platform,
          accessibilityRole: "button",
          accessibilityLabel: platformLabel(platform),
          hitSlop: 4,
          onPress: () => showPlatform(platform)
        },
        /* @__PURE__ */ React.createElement(platform_icon_default, { platform, status, small })
      ) : /* @__PURE__ */ React.createElement(
        platform_icon_default,
        {
          key: platform,
          platform,
          status,
          small
        }
      )
    )
  );
}
var platform_indicators_default = PlatformIndicators;

// unbound:packages/plugins/platform-indicators/src/patches/user-profile.tsx
function patchUserProfilePrimaryInfo() {
  const UserProfilePrimaryInfo = import_api6.metro.findByFilePath(
    "modules/user_profile/native/UserProfilePrimaryInfo.tsx"
  );
  if (!UserProfilePrimaryInfo || !Theme) {
    logger.warn("Profiles skipped: Discord moved UserProfilePrimaryInfo or Theme.");
    return;
  }
  import_api6.patcher.react.after(UserProfilePrimaryInfo, "default", ({ props, result }) => {
    var _a;
    const user = props == null ? void 0 : props.user;
    if (!settings.profiles || !result || !(user == null ? void 0 : user.id) || user.bot) return;
    const indicators = /* @__PURE__ */ React.createElement(
      platform_indicators_default,
      {
        key: "platform-indicators",
        setting: "profiles",
        userId: user.id,
        small: false,
        pressable: true,
        style: { marginTop: 8 }
      }
    );
    const element = result;
    const children = (_a = element.props) == null ? void 0 : _a.children;
    if (children === void 0) {
      return /* @__PURE__ */ React.createElement(React.Fragment, null, result, indicators);
    }
    return (0, import_react2.cloneElement)(element, { children: [...[children].flat(), indicators] });
  });
}

// unbound:packages/plugins/platform-indicators/src/patches/presence-store.ts
var import_api7 = require("@unbound-app/api");
function patchPresenceStore() {
  if (typeof PresenceStore.isMobileOnline !== "function") {
    logger.warn("Mobile status skipped: Discord moved PresenceStore.isMobileOnline.");
    return;
  }
  import_api7.patcher.after(PresenceStore, "isMobileOnline", ({ args: [userId], result }) => {
    if (!settings.colorMobileIndicator || result || typeof userId !== "string") return;
    return isMobileShown(PresenceStore.getClientStatus(userId)) || void 0;
  });
}

// unbound:packages/plugins-shared/src/metro/message-rows.ts
var import_api8 = require("@unbound-app/api");
function rowCall(input, options) {
  var _a;
  return {
    input: input != null ? input : void 0,
    message: (_a = input == null ? void 0 : input.message) != null ? _a : void 0,
    options: options && typeof options === "object" ? options : void 0
  };
}
function onMessageRow(handlers) {
  const { before, after, feature = "Message rows" } = handlers;
  const unpatches = [];
  const MessageRowData = import_api8.metro.findByProps("generateMessageRowData");
  if (!MessageRowData) {
    logger.warn(`${feature} skipped: Discord moved generateMessageRowData.`);
    return () => void 0;
  }
  if (before) {
    unpatches.push(
      import_api8.patcher.before(MessageRowData, "generateMessageRowData", ({ args }) => {
        var _a, _b;
        const [input, options, ...rest] = args;
        const replacement = before(rowCall(input, options));
        if (!replacement) return;
        return [(_a = replacement.input) != null ? _a : input, (_b = replacement.options) != null ? _b : options, ...rest];
      })
    );
  }
  if (after) {
    unpatches.push(
      import_api8.patcher.after(MessageRowData, "generateMessageRowData", ({ args, result }) => {
        var _a;
        const [input, options] = args;
        after({
          ...rowCall(input, options),
          row: (_a = result == null ? void 0 : result.message) != null ? _a : void 0,
          rowData: result != null ? result : void 0
        });
      })
    );
  }
  return () => {
    for (const unpatch of unpatches) unpatch();
  };
}

// unbound:packages/plugins/platform-indicators/src/lib/header.ts
function platformSuffix(statuses, locale) {
  if (!statuses.length) return "";
  return new Intl.ListFormat(listLocale(locale), { style: "short", type: "unit" }).format(
    statuses.map(({ platform }) => platformLabel(platform))
  );
}
function addPlatforms(row, statuses, locale) {
  const suffix = platformSuffix(statuses, locale);
  const timestamp = row.timestamp;
  if (!suffix || typeof timestamp !== "string") return;
  const description = describePlatforms(statuses, locale);
  if (typeof row.timestampAccessibilityLabel === "string" && !row.timestampAccessibilityLabel.endsWith(` \u2022 ${description}`)) {
    row.timestampAccessibilityLabel += ` \u2022 ${description}`;
  }
  if (timestamp.endsWith(` \u2022 ${suffix}`)) return;
  row.timestamp = `${timestamp} \u2022 ${suffix}`;
}

// unbound:packages/plugins/platform-indicators/src/patches/message-rows.ts
function isChatMessage(message) {
  return message.type === 0 || message.type === 19;
}
function patchMessageRows() {
  onMessageRow({
    feature: "Messages",
    after({ message, row }) {
      var _a, _b;
      if (!settings.messages) return;
      const author = message == null ? void 0 : message.author;
      if (!message || !isChatMessage(message) || !(author == null ? void 0 : author.id) || author.bot || author.system)
        return;
      if (!row) return;
      addPlatforms(row, getPlatformStatuses(author.id), (_b = (_a = i18n.intl) == null ? void 0 : _a.currentLocale) != null ? _b : "en-US");
    }
  });
}

// unbound:packages/plugins/platform-indicators/src/patches/user-row.tsx
var import_react3 = require("react");
var import_api9 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/values/is-record.ts
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// unbound:packages/plugins/platform-indicators/src/lib/label-tree.ts
var MAX_DEPTH = 8;
function rewriteChildren(children, rewrite) {
  if (!Array.isArray(children)) {
    const next2 = rewrite(children);
    return next2 === void 0 ? { children, changed: false } : { children: next2, changed: true };
  }
  let changed = false;
  const next = children.map((child) => {
    if (changed) return child;
    const rewritten = rewrite(child);
    if (rewritten === void 0) return child;
    changed = true;
    return rewritten;
  });
  return { children: changed ? next : children, changed };
}
function appendToLabel(node, suffix, clone, depth = 0) {
  if (depth > MAX_DEPTH || !isRecord(node) || !node.props) return;
  if (node.props.label != null) {
    return clone(node, { label: [node.props.label, suffix] });
  }
  const { children, changed } = rewriteChildren(
    node.props.children,
    (child) => appendToLabel(child, suffix, clone, depth + 1)
  );
  return changed ? clone(node, { children }) : void 0;
}

// unbound:packages/plugins/platform-indicators/src/patches/user-row.tsx
function cloneNode(node, props) {
  return (0, import_react3.cloneElement)(node, props);
}
function patchUserRow() {
  const UserRow = import_api9.metro.findByFilePath(
    "modules/main_tabs_v2/native/shared_components/user_list/UserRow.tsx"
  );
  if (!UserRow || !Theme) {
    logger.warn("Member list skipped: Discord moved UserRow or Theme.");
    return;
  }
  import_api9.patcher.react.after(UserRow, "default", ({ props, result }) => {
    const user = props == null ? void 0 : props.user;
    if (!settings.memberList || !(user == null ? void 0 : user.id) || user.bot) return;
    return appendToLabel(
      result,
      /* @__PURE__ */ React.createElement(
        platform_indicators_default,
        {
          key: "platform-indicators",
          setting: "memberList",
          userId: user.id,
          small: true,
          pressable: false
        }
      ),
      cloneNode
    );
  });
}

// unbound:packages/plugins/platform-indicators/src/native/name-room.ts
var import_api10 = require("@unbound-app/api");

// unbound:packages/plugins/platform-indicators/src/native/android/name-room.ts
function keepAndroidNameRoom(_native) {
  return () => void 0;
}

// unbound:packages/plugins-shared/src/native/report-worklet-error.ts
function reportWorkletError(plugin, error) {
  "worklet";
  if (Reflect.get(Object(error), "code") === "NATIVE_PLUGIN_SCOPE_DISPOSED") {
    return;
  }
  console.error(`[${plugin}] ${String(error)}`);
}

// unbound:packages/plugins/platform-indicators/src/lib/name-room.ts
var MIN_NAME_WIDTH = 64;
var MIN_TIMESTAMP_WIDTH = 40;
var MIN_TAGS_WIDTH = 24;
var TOLERANCE = 0.5;
function grown(frame, dx, dw) {
  "worklet";
  return { ...frame, x: frame.x + dx, width: frame.width + dw };
}
function roomForName(header, natural) {
  "worklet";
  const { row, container, name, label, tags, timestamp } = header;
  const wanted = Math.min(natural, MIN_NAME_WIDTH);
  const crowded = timestamp.x >= container.x + container.width - TOLERANCE && timestamp.x + timestamp.width >= row.width - TOLERANCE;
  if (!crowded || name.width >= wanted - TOLERANCE) return void 0;
  const need = wanted - name.width;
  const fromTimestamp = Math.min(need, Math.max(0, timestamp.width - MIN_TIMESTAMP_WIDTH));
  const fromTags = tags ? Math.min(need - fromTimestamp, Math.max(0, tags.width - MIN_TAGS_WIDTH)) : 0;
  const take = fromTimestamp + fromTags;
  if (take < TOLERANCE) return void 0;
  return {
    row,
    container: grown(container, 0, fromTimestamp),
    name: grown(name, 0, take),
    label: grown(label, 0, take),
    ...tags ? { tags: grown(tags, take, -fromTags) } : {},
    timestamp: grown(timestamp, fromTimestamp, -fromTimestamp)
  };
}

// unbound:packages/plugins/platform-indicators/src/native/ios/worklets.ts
var CELL_CLASS = "DCDMessageTableViewCell";
var TAG_VIEW_CLASS = "DiscordChat.MessageTagView";
var MAX_TAG_DEPTH = 8;
var UNBOUNDED = 1e4;
var TRUNCATE_MIDDLE = 5;
var SYMBOLS_SEPARATOR = " \u2022 ";
var TRUNCATED_KEY = "__unboundPlatformIndicatorsTimestamps";
var IVARS = {
  container: "_usernameContainerView",
  name: "_usernameView",
  label: "_usernameLabel",
  tags: "_tagsAfterUsernameView",
  timestamp: "_timestampLabel"
};
function frameOf(objc, view) {
  "worklet";
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const raw = objc.invoke(view, "frame", []);
  const value = (_a = raw == null ? void 0 : raw.value) != null ? _a : raw;
  const origin = (_c = (_b = value == null ? void 0 : value.origin) == null ? void 0 : _b.value) != null ? _c : value == null ? void 0 : value.origin;
  const size = (_e = (_d = value == null ? void 0 : value.size) == null ? void 0 : _d.value) != null ? _e : value == null ? void 0 : value.size;
  return {
    x: Number((_f = origin == null ? void 0 : origin.x) != null ? _f : 0),
    y: Number((_g = origin == null ? void 0 : origin.y) != null ? _g : 0),
    width: Number((_h = size == null ? void 0 : size.width) != null ? _h : 0),
    height: Number((_i = size == null ? void 0 : size.height) != null ? _i : 0)
  };
}
function setFrameOf(objc, view, { x, y, width, height }) {
  "worklet";
  objc.invoke(view, "setFrame:", [
    objc.struct("CGRect", { origin: { x, y }, size: { width, height } })
  ]);
}
function truncation() {
  "worklet";
  var _a;
  const holder = globalThis;
  (_a = holder[TRUNCATED_KEY]) != null ? _a : holder[TRUNCATED_KEY] = { labels: [], stopped: false };
  return holder[TRUNCATED_KEY];
}
function keepSymbolsVisible(objc, timestamp) {
  "worklet";
  const text = objc.invoke(timestamp, "text", []);
  const mode = Number(objc.invoke(timestamp, "lineBreakMode", []));
  const { labels, stopped } = truncation();
  if (stopped) return false;
  const index = labels.findIndex(({ label }) => objc.call(label, "isEqual:", timestamp));
  if (typeof text !== "string" || !text.includes(SYMBOLS_SEPARATOR)) {
    if (index >= 0) {
      objc.invoke(timestamp, "setLineBreakMode:", [labels[index].mode]);
      labels.splice(index, 1);
    }
    return false;
  }
  if (mode === TRUNCATE_MIDDLE) return false;
  if (index < 0) labels.push({ label: timestamp, mode });
  objc.invoke(timestamp, "setLineBreakMode:", [TRUNCATE_MIDDLE]);
  return true;
}
function restoreTimestamps(scope) {
  "worklet";
  const objc = scope.objc;
  const state = truncation();
  state.stopped = true;
  for (const { label, mode } of state.labels.splice(0)) {
    try {
      objc.invoke(label, "setLineBreakMode:", [mode]);
      objc.invoke(label, "setNeedsLayout", []);
    } catch (error) {
      reportWorkletError("Platform Indicators", error);
    }
  }
}
function naturalWidth(objc, label) {
  "worklet";
  var _a, _b, _c;
  const raw = objc.invoke(label, "sizeThatFits:", [
    objc.struct("CGSize", { width: UNBOUNDED, height: UNBOUNDED })
  ]);
  return Math.ceil(Number((_c = (_b = (_a = raw == null ? void 0 : raw.value) != null ? _a : raw) == null ? void 0 : _b.width) != null ? _c : 0));
}
function keepNameRoom(objc, cell) {
  "worklet";
  const views = {};
  for (const part of Object.keys(IVARS)) {
    const view = objc.getIvar(cell, IVARS[part]);
    if (view) views[part] = view;
  }
  const { container, name, label, timestamp } = views;
  const row = container ? objc.invoke(container, "superview", []) : null;
  if (!container || !name || !label || !timestamp || !row) return;
  if (objc.invoke(row, "isHidden", []) || Number(objc.invoke(timestamp, "alpha", [])) === 0)
    return;
  if (keepSymbolsVisible(objc, timestamp)) {
    objc.invoke(cell, "setNeedsLayout", []);
    return;
  }
  const header = roomForName(
    {
      row: frameOf(objc, row),
      container: frameOf(objc, container),
      name: frameOf(objc, name),
      label: frameOf(objc, label),
      ...views.tags ? { tags: frameOf(objc, views.tags) } : {},
      timestamp: frameOf(objc, timestamp)
    },
    naturalWidth(objc, label)
  );
  if (!header) return;
  if (views.tags && header.tags) objc.invoke(views.tags, "setClipsToBounds:", [true]);
  for (const part of Object.keys(IVARS)) {
    const view = views[part];
    const frame = header[part];
    if (view && frame) setFrameOf(objc, view, frame);
  }
}
function cellOf(objc, view) {
  "worklet";
  let current = objc.invoke(view, "superview", []);
  for (let depth = 0; current && depth < MAX_TAG_DEPTH; depth++) {
    if (objc.className(current) === CELL_CLASS) return current;
    current = objc.invoke(current, "superview", []);
  }
  return void 0;
}
function installNameRoom(scope) {
  "worklet";
  const objc = scope.objc;
  truncation().stopped = false;
  if (objc.getClass(TAG_VIEW_CLASS)) {
    objc.hook(TAG_VIEW_CLASS, "layoutSubviews", {
      after: ({ self }) => {
        try {
          const cell = cellOf(objc, self);
          if (cell) keepNameRoom(objc, cell);
        } catch (error) {
          reportWorkletError("Platform Indicators", error);
        }
      }
    });
  }
  objc.hook(CELL_CLASS, "layoutSubviews", {
    after: ({ self }) => {
      try {
        keepNameRoom(objc, self);
      } catch (error) {
        reportWorkletError("Platform Indicators", error);
      }
    }
  });
}

// unbound:packages/plugins/platform-indicators/src/native/ios/name-room.ts
function keepIOSNameRoom(native2) {
  const scope = native2.ui.createScope();
  native2.ui.run(installNameRoom, scope);
  return async () => {
    if (typeof native2.ui.call === "function") {
      await native2.ui.call(restoreTimestamps, scope).catch(() => void 0);
    } else {
      native2.ui.run(restoreTimestamps, scope);
    }
    scope.dispose();
  };
}

// unbound:packages/plugins/platform-indicators/src/native/name-room.ts
var keepNameRoom2 = import_api10.native.definePlatform({ ios: keepIOSNameRoom, android: keepAndroidNameRoom });
var release;
function startNameRoom(context) {
  try {
    release = keepNameRoom2(context.native);
  } catch (error) {
    logger.error("Failed to keep room for message names:", error);
  }
}
async function stopNameRoom() {
  const current = release;
  release = void 0;
  await (current == null ? void 0 : current());
}

// unbound:packages/plugins/platform-indicators/src/settings.tsx
var import_api11 = require("@unbound-app/api");

// unbound:packages/plugins/platform-indicators/src/index.tsx
function start(context) {
  patchUserRow();
  patchUserProfilePrimaryInfo();
  patchMessageRows();
  patchPresenceStore();
  startNameRoom(context);
}
async function stop() {
  await stopNameRoom();
  import_api12.patcher.unpatchAll();
}

// zc-virtual:zc-entry:platform-indicators
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel2 = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
