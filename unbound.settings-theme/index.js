/* ZCord build of the Unbound plugin "Settings Theme" (settings-theme) v1.0.4.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/settings-theme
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

// zc-virtual:zc-entry:settings-theme
var zc_entry_settings_theme_exports = {};
__export(zc_entry_settings_theme_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_settings_theme_exports);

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

// unbound:packages/plugins/settings-theme/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  dim: import_schema.setting.number({
    default: 55,
    min: 0,
    max: 90,
    step: 5,
    title: "DIM",
    subtitle: "DIM_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.settings-theme", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/settings-theme/src/index.tsx
var import_api = require("@unbound-app/api");
var import_react_native = require("react-native");
var import_react2 = require("react");

// unbound:packages/plugins/settings-theme/src/lib/navigator.ts
var import_react = require("react");
var TRANSPARENT = { backgroundColor: "transparent" };
var MAX_DEPTH = 8;
function withTransparentContent(options) {
  const headerStyle = typeof (options == null ? void 0 : options.headerStyle) === "object" ? options.headerStyle : {};
  return {
    ...options,
    contentStyle: TRANSPARENT,
    headerStyle: { ...headerStyle, ...TRANSPARENT },
    headerTransparent: true
  };
}
function transparentOptions(options) {
  if (typeof options === "function") {
    return (...args) => withTransparentContent(options(...args));
  }
  return withTransparentContent(options);
}
function withTransparentScreens(children) {
  return Array.isArray(children) ? children.map(withTransparentScreens) : (0, import_react.isValidElement)(children) && "name" in children.props ? (0, import_react.cloneElement)(children, { options: transparentOptions(children.props.options) }) : children;
}
function wrapLayout(own, layout) {
  return ({ children }) => layout({ children: own ? own({ children }) : children });
}
function withTransparentNavigator(node, id, layout, depth = 0) {
  if (!(0, import_react.isValidElement)(node) || depth > MAX_DEPTH) return node;
  const { props } = node;
  if (props.id === id) {
    return (0, import_react.cloneElement)(node, {
      screenOptions: transparentOptions(props.screenOptions),
      screenLayout: wrapLayout(props.screenLayout, layout),
      children: withTransparentScreens(props.children)
    });
  }
  if (!props.children) return node;
  const children = Array.isArray(props.children) ? props.children.map((child) => withTransparentNavigator(child, id, layout, depth + 1)) : withTransparentNavigator(props.children, id, layout, depth + 1);
  return (0, import_react.cloneElement)(node, {
    children,
    ...props.style === void 0 ? {} : { style: [props.style, TRANSPARENT] }
  });
}

// unbound:packages/plugins/settings-theme/src/index.tsx
var NAVIGATOR_ID = "settings-navigator";
var TRANSPARENT2 = { backgroundColor: "transparent" };
function isThemeActive() {
  var _a, _b;
  const custom = import_api.flux.getStore("CustomThemeMobile");
  const gradient = import_api.flux.getStore("ClientThemesBackground");
  return Boolean(((_a = custom == null ? void 0 : custom.getCustomTheme) == null ? void 0 : _a.call(custom)) || ((_b = gradient == null ? void 0 : gradient.getLinearGradient) == null ? void 0 : _b.call(gradient)));
}
var headerContexts;
function findHeaderContexts() {
  var _a;
  if (headerContexts) return headerContexts;
  const modules = (_a = import_api.metro.findByProps("HeaderHeightContext", { all: true })) != null ? _a : [];
  headerContexts = [
    ...new Set(
      modules.flatMap(
        (module2) => module2.HeaderHeightContext ? [module2.HeaderHeightContext] : []
      )
    )
  ];
  return headerContexts;
}
function HeaderHeight({
  contexts,
  children
}) {
  var _a;
  const [first, ...rest] = contexts;
  const height = (_a = (0, import_react2.useContext)(first != null ? first : NoHeaderHeight)) != null ? _a : 0;
  if (!rest.length) return children(height);
  return /* @__PURE__ */ React.createElement(HeaderHeight, { contexts: rest }, (other) => children(Math.max(height, other)));
}
var NoHeaderHeight = (0, import_react2.createContext)(void 0);
function ThemeBackdrop() {
  var _a;
  const Gradient = (_a = import_api.metro.findByFilePath("modules/client_themes/native/ThemedGradient.tsx", {
    interop: false
  })) == null ? void 0 : _a.default;
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(import_react_native.View, { pointerEvents: "none", style: [import_react_native.StyleSheet.absoluteFill, { overflow: "hidden" }] }, Gradient ? /* @__PURE__ */ React.createElement(Gradient, { style: { flex: 1 } }) : null), /* @__PURE__ */ React.createElement(
    import_react_native.View,
    {
      pointerEvents: "none",
      style: [
        import_react_native.StyleSheet.absoluteFill,
        { backgroundColor: `rgba(0,0,0,${settings.dim / 100})` }
      ]
    }
  ));
}
function ThemedScreen({ children }) {
  return /* @__PURE__ */ React.createElement(import_react_native.View, { style: { flex: 1 } }, /* @__PURE__ */ React.createElement(ThemeBackdrop, null), /* @__PURE__ */ React.createElement(HeaderHeight, { contexts: findHeaderContexts() }, (headerHeight) => /* @__PURE__ */ React.createElement(import_react_native.View, { style: { flex: 1, paddingTop: headerHeight } }, children)));
}
function ThemedSettings({ children }) {
  var _a, _b;
  const useThemeActive = (_a = import_api.metro.findByFilePath("modules/client_themes/native/useActiveTheme.tsx", {
    interop: false
  })) == null ? void 0 : _a.useIsClientThemeOrCustomThemeActive;
  const active = (_b = useThemeActive == null ? void 0 : useThemeActive()) != null ? _b : false;
  return active ? withTransparentNavigator(children, NAVIGATOR_ID, ThemedScreen) : children;
}
function transparentList(result) {
  if (!(0, import_react2.isValidElement)(result)) return result;
  return (0, import_react2.cloneElement)(result, {
    style: [result.props.style, TRANSPARENT2],
    contentContainerStyle: [result.props.contentContainerStyle, TRANSPARENT2]
  });
}
function patchSettingsLists() {
  const lists = import_api.metro.findByFilePath("modules/settings/native/renderer/SettingListRenderer.tsx", {
    interop: false
  });
  if (!lists)
    return logger.warn(
      "Settings theme could not clear page backgrounds: Discord moved SettingsList."
    );
  for (const name of ["SettingsList", "SearchableSettingsList"]) {
    const target = findRenderTarget(lists, name);
    if (target)
      import_api.patcher.after(
        target.holder,
        target.key,
        ({ result }) => isThemeActive() ? transparentList(result) : result
      );
  }
}
function start() {
  patchSettingsLists();
  const module2 = import_api.metro.findByFilePath("modules/user_settings/core/native/SettingsNavigator.tsx", {
    interop: false
  });
  const render = module2 ? findRenderTarget(module2) : null;
  if (!render) {
    logger.warn("Settings theme skipped: Discord moved SettingsNavigator.");
    return;
  }
  import_api.patcher.after(
    render.holder,
    render.key,
    ({ result }) => result == null ? result : /* @__PURE__ */ React.createElement(ThemedSettings, null, result)
  );
}
function stop() {
  import_api.patcher.unpatchAll();
}

// unbound:packages/plugins/settings-theme/i18n/en-US.json
var en_US_default = {
  DIM: "Dim the theme",
  DIM_SUBTITLE: "How much darker the theme looks behind settings, so text stays readable, in percent."
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.settings-theme");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:settings-theme
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
