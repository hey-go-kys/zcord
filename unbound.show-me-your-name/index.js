/* ZCord build of the Unbound plugin "Show Me Your Name" (show-me-your-name) v1.0.6.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/show-me-your-name
 * Copyright the plugin's authors (rini, TheKodeToad, rae, adrian).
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

// zc-virtual:zc-entry:show-me-your-name
var zc_entry_show_me_your_name_exports = {};
__export(zc_entry_show_me_your_name_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_show_me_your_name_exports);

// unbound:packages/plugins/show-me-your-name/src/index.tsx
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/metro/message-rows.ts
var import_api = require("@unbound-app/api");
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
  const MessageRowData = import_api.metro.findByProps("generateMessageRowData");
  if (!MessageRowData) {
    logger.warn(`${feature} skipped: Discord moved generateMessageRowData.`);
    return () => void 0;
  }
  if (before) {
    unpatches.push(
      import_api.patcher.before(MessageRowData, "generateMessageRowData", ({ args }) => {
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
      import_api.patcher.after(MessageRowData, "generateMessageRowData", ({ args, result }) => {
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

// unbound:packages/plugins/show-me-your-name/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)(
  {
    mode: import_schema.setting.choice({
      default: "nick-user",
      title: "DISPLAY_MODE",
      options: {
        "nick-user": { title: "MODE_NICK_USER", subtitle: "MODE_NICK_USER_SUBTITLE" },
        "user-nick": { title: "MODE_USER_NICK", subtitle: "MODE_USER_NICK_SUBTITLE" },
        user: { title: "MODE_USER", subtitle: "MODE_USER_SUBTITLE" }
      }
    }),
    friendNicknames: import_schema.setting.boolean({
      default: true,
      title: "FRIEND_NICKNAMES",
      subtitle: "FRIEND_NICKNAMES_SUBTITLE"
    }),
    displayNames: import_schema.setting.boolean({
      default: false,
      title: "DISPLAY_NAMES",
      subtitle: "DISPLAY_NAMES_SUBTITLE"
    }),
    inReplies: import_schema.setting.boolean({
      default: false,
      title: "IN_REPLIES",
      subtitle: "IN_REPLIES_SUBTITLE"
    })
  },
  { title: "PREFERENCES" }
);

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.show-me-your-name", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/show-me-your-name/src/patches.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/show-me-your-name/src/lib/constants.ts
var AUTOMOD_MESSAGE_TYPE = 24;

// unbound:packages/plugins/show-me-your-name/src/lib/format-name.ts
function formatName({ displayed, username, nickname, mode }) {
  const prefix = displayed.startsWith("@") ? "@" : "";
  const nick = nickname != null ? nickname : displayed.slice(prefix.length);
  const tag = `@${username}`;
  if (username === nick) return displayed;
  if (mode === "user") return tag;
  if (mode === "user-nick") return `${tag} (${nick})`;
  return `${prefix}${nick} (${tag})`;
}

// unbound:packages/plugins/show-me-your-name/src/patches.ts
var RelationshipStore = import_api2.flux.getStore("Relationship");
var UserStore = import_api2.flux.getStore("User");
function isAutomod(message) {
  const type = message == null ? void 0 : message.type;
  return Number(type) === AUTOMOD_MESSAGE_TYPE || type === "AUTOMOD_ACTION" || type === "AUTO_MODERATION_ACTION" || (message == null ? void 0 : message.isAutomod) === true || (message == null ? void 0 : message.isAutoModAction) === true;
}
function relabel(row, messageAuthor) {
  var _a;
  if (typeof (row == null ? void 0 : row.username) !== "string") return;
  const author = messageAuthor != null ? messageAuthor : row.authorId ? UserStore.getUser(row.authorId) : void 0;
  if (!author) return;
  const username = settings.displayNames && author.globalName ? author.globalName : author.username;
  if (!username) return;
  const nickname = settings.friendNicknames && author.id ? (_a = RelationshipStore.getNickname) == null ? void 0 : _a.call(RelationshipStore, author.id) : null;
  row.username = formatName({
    displayed: row.username,
    username,
    nickname,
    mode: settings.mode
  });
}
function patchMessageRows() {
  onMessageRow({
    feature: "Names",
    after({ message, row }) {
      var _a, _b, _c;
      if (!isAutomod(message)) relabel(row, message == null ? void 0 : message.author);
      if (!settings.inReplies) return;
      const reply = (_b = (_a = message == null ? void 0 : message.referencedMessage) == null ? void 0 : _a.message) != null ? _b : message == null ? void 0 : message.referenced_message;
      if (isAutomod(message) || isAutomod(reply)) return;
      relabel((_c = row == null ? void 0 : row.referencedMessage) == null ? void 0 : _c.message, reply == null ? void 0 : reply.author);
    }
  });
}

// unbound:packages/plugins/show-me-your-name/src/index.tsx
function start() {
  patchMessageRows();
}
function stop() {
  import_api3.patcher.unpatchAll();
}

// unbound:packages/plugins/show-me-your-name/i18n/en-US.json
var en_US_default = {
  PREFERENCES: "Preferences",
  DISPLAY_MODE: "Display Mode",
  MODE_NICK_USER: "Display name then username",
  MODE_NICK_USER_SUBTITLE: "Display Name (@username)",
  MODE_USER_NICK: "Username then display name",
  MODE_USER_NICK_SUBTITLE: "@username (Display Name)",
  MODE_USER: "Username only",
  MODE_USER_SUBTITLE: "@username",
  FRIEND_NICKNAMES: "Show Friend Nicknames",
  FRIEND_NICKNAMES_SUBTITLE: "Prefer a friend\u2019s nickname wherever it applies",
  DISPLAY_NAMES: "Use Global Names",
  DISPLAY_NAMES_SUBTITLE: "Show the account\u2019s global name instead of its username",
  IN_REPLIES: "Apply To Replies",
  IN_REPLIES_SUBTITLE: "Also apply to reply previews"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.show-me-your-name");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:show-me-your-name
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
