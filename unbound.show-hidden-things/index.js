/* ZCord build of the Unbound plugin "Show Hidden Things" (show-hidden-things) v1.0.7.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/show-hidden-things
 * Copyright the plugin's authors (Dolfies, adrian).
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

// zc-virtual:zc-entry:show-hidden-things
var zc_entry_show_hidden_things_exports = {};
__export(zc_entry_show_hidden_things_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_show_hidden_things_exports);

// unbound:packages/plugins/show-hidden-things/src/index.tsx
var import_api3 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/members/timeout-deadline.ts
function getTimeoutDeadline(until, now = Date.now()) {
  if (!until) return null;
  const deadline = new Date(until).getTime();
  return deadline > now ? deadline : null;
}
var timeout_deadline_default = getTimeoutDeadline;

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

// unbound:packages/plugins/show-hidden-things/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)(
  {
    showTimeouts: import_schema.setting.boolean({
      default: true,
      title: "SHOW_TIMEOUTS",
      subtitle: "SHOW_TIMEOUTS_SUBTITLE"
    }),
    showInvitesPaused: import_schema.setting.boolean({
      default: true,
      title: "SHOW_INVITES_PAUSED",
      subtitle: "SHOW_INVITES_PAUSED_SUBTITLE"
    })
  },
  { title: "VISIBILITY" }
);

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.show-hidden-things", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/show-hidden-things/src/patches.ts
var import_api2 = require("@unbound-app/api");
function patchMessageRows() {
  const GuildMemberStore = import_api2.flux.getStore("GuildMember");
  const ChannelStore = import_api2.flux.getStore("Channel");
  onMessageRow({
    feature: "Timeout icons",
    after({ message, row }) {
      var _a, _b, _c, _d, _e, _f, _g;
      if (!settings.showTimeouts || !row || !message) return;
      const channelId = (_a = message.channel_id) != null ? _a : message.channelId;
      const guildId = (_d = (_b = message.guild_id) != null ? _b : message.guildId) != null ? _d : channelId ? (_c = ChannelStore.getChannel(channelId)) == null ? void 0 : _c.guild_id : void 0;
      const userId = (_g = (_f = (_e = message.author) == null ? void 0 : _e.id) != null ? _f : message.authorId) != null ? _g : row.authorId;
      if (!guildId || !userId) return;
      const member = GuildMemberStore.getMember(guildId, userId);
      if (timeout_deadline_default(member == null ? void 0 : member.communicationDisabledUntil))
        row.communicationDisabled = true;
    }
  });
}
function patchInvitePermissions() {
  const InvitePermissions = import_api2.metro.findByProps("useInvitesDisabledPermission");
  if (!InvitePermissions) {
    logger.warn("Paused invites skipped: Discord moved InvitePermissions.");
    return;
  }
  import_api2.patcher.after(
    InvitePermissions,
    "useInvitesDisabledPermission",
    ({ result }) => settings.showInvitesPaused ? true : result
  );
}

// unbound:packages/plugins/show-hidden-things/src/index.tsx
function start() {
  patchMessageRows();
  patchInvitePermissions();
}
function stop() {
  import_api3.patcher.unpatchAll();
}

// unbound:packages/plugins/show-hidden-things/i18n/en-US.json
var en_US_default = {
  SHOW_INVITES_PAUSED: "Show Paused Invites",
  SHOW_INVITES_PAUSED_SUBTITLE: "Show the Pause Invites setting in Server Settings to everyone",
  SHOW_TIMEOUTS: "Show Timeout Icons",
  SHOW_TIMEOUTS_SUBTITLE: "Show member timeout icons in chat",
  VISIBILITY: "Visibility"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.show-hidden-things");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:show-hidden-things
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions);
