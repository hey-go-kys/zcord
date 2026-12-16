/* ZCord build of the Unbound plugin "Client Side Block" (client-side-block) v1.2.6.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/client-side-block
 * Copyright the plugin's authors (Samwich, KamiRu, rushii, Samu, jamesbt365, catcraft, secp192k1, adrian).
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

// zc-virtual:zc-entry:client-side-block
var zc_entry_client_side_block_exports = {};
__export(zc_entry_client_side_block_exports, {
  SettingsPanel: () => SettingsPanel,
  selfTest: () => selfTest,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_client_side_block_exports);

// unbound:packages/plugins-shared/src/lifecycle/chat-rows.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/lifecycle/duplicated-messages.ts
function duplicatedMessages(rows) {
  var _a;
  const seen = /* @__PURE__ */ new Set();
  const duplicated = /* @__PURE__ */ new Set();
  for (const row of rows) {
    const id = (_a = row.message) == null ? void 0 : _a.id;
    if (typeof id !== "string") {
      continue;
    }
    if (seen.has(id)) {
      duplicated.add(id);
    }
    seen.add(id);
  }
  return [...duplicated];
}

// unbound:packages/plugins-shared/src/lifecycle/chat-rows.ts
var lastRows;
function trackChatRows() {
  lastRows = void 0;
  import_api.metro.onModuleLoaded(import_api.metro.filters.byName("ChatManager"), (ChatManager) => {
    const prototype = ChatManager == null ? void 0 : ChatManager.prototype;
    if (!prototype || !("getPreviousRows" in prototype)) return;
    import_api.patcher.after(
      prototype,
      "getPreviousRows",
      ({ result }) => {
        if (Array.isArray(result)) {
          lastRows = result;
        }
      }
    );
  });
}
function chatRowsSelfTest() {
  if (!lastRows) {
    return { ok: true, detail: "no chat rows built yet" };
  }
  const duplicated = duplicatedMessages(lastRows);
  return duplicated.length ? {
    ok: false,
    detail: `${duplicated.length} messages shown twice, such as ${duplicated[0]}`
  } : { ok: true, detail: `${lastRows.length} chat rows, none repeated` };
}

// unbound:packages/plugins/client-side-block/src/index.tsx
var import_api9 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/entities/id-list.ts
function parseIdList(value) {
  if (typeof value !== "string") {
    return [];
  }
  return [...new Set(value.split(/[\s,]+/).filter(Boolean))];
}

// unbound:packages/plugins/client-side-block/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)({
  users: import_schema.setting.string({ default: "", hidden: true }),
  keywords: import_schema.setting.string({ default: "", hidden: true }),
  ignored: import_schema.setting.boolean({
    default: true,
    title: "HIDE_IGNORED",
    subtitle: "HIDE_IGNORED_SUBTITLE"
  }),
  replies: import_schema.setting.boolean({
    default: true,
    title: "HIDE_REPLIES",
    subtitle: "HIDE_REPLIES_SUBTITLE"
  })
});

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.client-side-block", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/client-side-block/src/patches.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/client-side-block/src/lib/hidden.ts
var BLOCKED_ROW = 2;
function contentText(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.map((node) => contentText(node.content)).join("");
}
function isHiddenRow(row, rules) {
  var _a, _b, _c, _d, _e, _f;
  if (!row) return false;
  if (row.type === BLOCKED_ROW) return true;
  const author = (_a = row.message) == null ? void 0 : _a.authorId;
  if (author && rules.isHidden(author)) return true;
  const content = contentText((_b = row.message) == null ? void 0 : _b.content);
  if (content && ((_c = rules.hidesContent) == null ? void 0 : _c.call(rules, content))) return true;
  const repliedTo = (_f = (_e = (_d = row.message) == null ? void 0 : _d.referencedMessage) == null ? void 0 : _e.message) == null ? void 0 : _f.authorId;
  return Boolean(rules.replies && repliedTo && rules.isHidden(repliedTo));
}
function isHiddenMessage(message, rules, currentUserId) {
  var _a, _b, _c, _d;
  const author = (_a = message == null ? void 0 : message.author) == null ? void 0 : _a.id;
  if (!message || !author || author === currentUserId) return false;
  if (rules.isHidden(author)) return true;
  if (message.content && ((_b = rules.hidesContent) == null ? void 0 : _b.call(rules, message.content))) return true;
  const repliedTo = (_d = (_c = message.referenced_message) == null ? void 0 : _c.author) == null ? void 0 : _d.id;
  return Boolean(rules.replies && repliedTo && rules.isHidden(repliedTo));
}

// unbound:packages/plugins/client-side-block/src/lib/keywords.ts
var REGEX_LINE = /^\/(.+)\/([a-z]*)$/;
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function patternOf(line) {
  var _a, _b;
  const regex = REGEX_LINE.exec(line);
  try {
    return regex ? new RegExp((_a = regex[1]) != null ? _a : "", `${((_b = regex[2]) != null ? _b : "").replace("g", "")}i`) : new RegExp(escapeRegExp(line), "i");
  } catch (e) {
    return void 0;
  }
}
function keywordMatcher(text) {
  const patterns = text.split("\n").map((line) => line.trim()).filter(Boolean).map(patternOf).filter((pattern) => pattern !== void 0);
  return (content) => patterns.some((pattern) => pattern.test(content));
}

// unbound:packages/plugins/client-side-block/src/patches.ts
function createRules() {
  const Relationships2 = import_api2.flux.getStore("Relationship");
  let keywords = { text: "", matches: keywordMatcher("") };
  return {
    isHidden: (userId) => {
      var _a, _b;
      return parseIdList(settings.users).includes(userId) || Boolean(settings.ignored && ((_a = Relationships2.isIgnored) == null ? void 0 : _a.call(Relationships2, userId))) || Boolean((_b = Relationships2.isBlocked) == null ? void 0 : _b.call(Relationships2, userId));
    },
    hidesContent: (content) => {
      if (keywords.text !== settings.keywords) {
        keywords = {
          text: settings.keywords,
          matches: keywordMatcher(settings.keywords)
        };
      }
      return keywords.matches(content);
    },
    get replies() {
      return settings.replies;
    }
  };
}
function patchChatRows() {
  if (!import_api2.metro.findByName("ChatManager")) {
    logger.warn("Client side block skipped: Discord moved ChatManager.");
    return;
  }
  import_api2.metro.onModuleLoaded(import_api2.metro.filters.byName("ChatManager"), (ChatManager) => {
    const { prototype } = ChatManager;
    if (typeof (prototype == null ? void 0 : prototype.createRow) !== "function") {
      logger.warn("Client side block skipped: Discord moved ChatManager.createRow.");
      return;
    }
    const rules = createRules();
    import_api2.patcher.instead(prototype, "createRow", ({ args, original }) => {
      if (isHiddenRow(args[0], rules)) return;
      return original(...args);
    });
  });
}
function dropHiddenMessages() {
  const rules = createRules();
  const Users2 = import_api2.flux.getStore("User");
  return import_api2.flux.interceptAction(
    "MESSAGE_CREATE",
    (action) => {
      var _a, _b;
      return isHiddenMessage(
        action.message,
        rules,
        (_b = (_a = Users2.getCurrentUser) == null ? void 0 : _a.call(Users2)) == null ? void 0 : _b.id
      );
    }
  );
}

// unbound:packages/plugins-shared/src/action-sheets/open-sheet.ts
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/entities/entity-list.tsx
var import_components5 = require("@unbound-app/api/metro/components");
var import_api7 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/entities/entity-picker-sheet.tsx
var import_components4 = require("@unbound-app/api/metro/components");
var import_react2 = require("react");

// unbound:packages/plugins-shared/src/entities/entity-picker-sheet.style.ts
var import_components = require("@unbound-app/api/metro/components");
var entity_picker_sheet_style_default = import_components.Discord.createStyles({
  body: {
    gap: 16,
    paddingTop: 8,
    paddingBottom: 16
  },
  none: {
    textAlign: "center",
    paddingVertical: 24
  }
});

// unbound:packages/plugins-shared/src/entities/describe.ts
var import_api4 = require("@unbound-app/api");
var Users = import_api4.flux.getStore("User");
var Guilds = import_api4.flux.getStore("Guild");
var Channels = import_api4.flux.getStore("Channel");
var SortedGuilds = import_api4.flux.getStore("SortedGuild");
var Relationships = import_api4.flux.getStore("Relationship");
var GuildChannels = import_api4.metro.findByProps("getMutableGuildChannelsForGuild");
var Icons = import_api4.metro.findByProps("getUserAvatarURL", "getGuildIconURL");

// unbound:packages/plugins-shared/src/entities/entity-row.tsx
var import_components3 = require("@unbound-app/api/metro/components");
var import_api5 = require("@unbound-app/api");
var import_react_native = require("react-native");

// unbound:packages/plugins-shared/src/entities/entity-row.style.ts
var import_components2 = require("@unbound-app/api/metro/components");
var entity_row_style_default = import_components2.Discord.createStyles({
  // A server icon is a rounded square in Discord's lists, at the small avatar's size.
  guildIcon: {
    width: 24,
    height: 24,
    borderRadius: 8
  }
});

// unbound:packages/plugins-shared/src/entities/use-entity.ts
var import_react = require("react");
var import_api6 = require("@unbound-app/api");
var Actions = import_api6.metro.findByProps("fetchProfile", "getUser");

// unbound:packages/plugins-shared/src/entities/entity-list.tsx
var ProfileSheet = import_api7.metro.findByFilePath(
  "modules/user_profile/native/showUserProfileActionSheet.tsx"
);

// unbound:packages/plugins/client-side-block/i18n/en-US.json
var en_US_default = {
  HIDDEN_USERS: "Hidden users",
  HIDDEN_USERS_SUBTITLE: "Their messages disappear without blocking them on Discord.",
  HIDE_IGNORED: "Hide ignored users",
  HIDE_IGNORED_SUBTITLE: "Also hides messages from users you ignore on Discord.",
  HIDE_REPLIES: "Hide replies",
  HIDE_REPLIES_SUBTITLE: "Hides replies to anyone this plugin hides.",
  ADD_USER: "Add user",
  SEARCH_USERS: "Search or paste a user ID",
  NO_USERS_FOUND: "No users found",
  UNKNOWN_USER: "Unknown user",
  REMOVE_USER: "Remove user",
  HIDDEN_KEYWORDS: "Hidden keywords",
  HIDDEN_KEYWORDS_SUBTITLE: "Messages containing any of these disappear. One per line; wrap a line in slashes for a regular expression.",
  HIDDEN_KEYWORDS_PLACEHOLDER: "spoiler\n/\\bfree nitro\\b/"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.client-side-block");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/client-side-block/src/settings.tsx
var import_api8 = require("@unbound-app/api");

// unbound:packages/plugins/client-side-block/src/index.tsx
var letMessagesThrough;
function start() {
  patchChatRows();
  trackChatRows();
  letMessagesThrough = dropHiddenMessages();
}
function stop() {
  letMessagesThrough == null ? void 0 : letMessagesThrough();
  letMessagesThrough = void 0;
  import_api9.patcher.unpatchAll();
}
function selfTest() {
  return chatRowsSelfTest();
}

// zc-virtual:zc-entry:client-side-block
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
