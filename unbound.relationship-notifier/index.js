/* ZCord build of the Unbound plugin "Relationship Notifier" (relationship-notifier) v1.0.4.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/relationship-notifier
 * Copyright the plugin's authors (nick, adrian).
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

// zc-virtual:zc-entry:relationship-notifier
var zc_entry_relationship_notifier_exports = {};
__export(zc_entry_relationship_notifier_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_relationship_notifier_exports);

// unbound:packages/plugins/relationship-notifier/src/index.tsx
var import_api6 = require("@unbound-app/api");

// unbound:packages/plugins/relationship-notifier/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)(
  {
    friends: import_schema.setting.boolean({ default: true, title: "FRIENDS", subtitle: "FRIENDS_SUBTITLE" }),
    friendRequestCancels: import_schema.setting.boolean({
      default: true,
      title: "FRIEND_REQUESTS",
      subtitle: "FRIEND_REQUESTS_SUBTITLE"
    }),
    servers: import_schema.setting.boolean({ default: true, title: "SERVERS", subtitle: "SERVERS_SUBTITLE" }),
    groups: import_schema.setting.boolean({ default: true, title: "GROUPS", subtitle: "GROUPS_SUBTITLE" }),
    offlineRemovals: import_schema.setting.boolean({
      default: true,
      title: "OFFLINE_REMOVALS",
      subtitle: "OFFLINE_REMOVALS_SUBTITLE"
    }),
    notices: import_schema.setting.boolean({
      default: false,
      title: "NOTICES",
      subtitle: "NOTICES_SUBTITLE"
    })
  },
  { title: "NOTIFY_WHEN" }
);

// zc-virtual:@unbound-app/settings
var import_runtime = require("@unbound-app/runtime");
var settings = (0, import_runtime.makeSettings)("unbound.relationship-notifier", settings_default);
var useSetting = (0, import_runtime.makeUseSetting)(settings);
var resetSettings = (0, import_runtime.makeResetSettings)(settings);

// unbound:packages/plugins/relationship-notifier/src/flux/listeners.ts
var import_api4 = require("@unbound-app/api");

// unbound:packages/plugins/relationship-notifier/src/lib/constants.ts
var RelationshipType = {
  FRIEND: 1,
  BLOCKED: 2,
  INCOMING_REQUEST: 3,
  OUTGOING_REQUEST: 4
};
var GROUP_DM_CHANNEL_TYPE = 3;
var CDN_URL = "https://cdn.discordapp.com";
var AVATAR_SIZE = 128;
var FALLBACK_ICON = "UserMinusIcon";
var START_CHECK_DELAY = 5e3;
var SAVE_DELAY = 1e3;
var SNAPSHOT_DIRECTORY = "Unbound/Data/relationship-notifier";

// unbound:packages/plugins/relationship-notifier/src/lib/modules.ts
var import_api = require("@unbound-app/api");
var UserStore = import_api.flux.getStore("User", { lazy: true });
var GuildStore = import_api.flux.getStore("Guild", { lazy: true });
var GuildMemberStore = import_api.flux.getStore("GuildMember", { lazy: true });
var ChannelStore = import_api.flux.getStore("Channel", { lazy: true });
var RelationshipStore = import_api.flux.getStore("Relationship", { lazy: true });
var GuildAvailabilityStore = import_api.flux.getStore("GuildAvailability", { lazy: true });
var GatewayConnectionStore = import_api.flux.getStore("GatewayConnection", { lazy: true });
var LurkingStore = import_api.flux.getStore("Lurking", { lazy: true });
var { AsyncUsers, Profiles } = import_api.metro.api;

// unbound:packages/plugins/relationship-notifier/src/lib/snapshot.ts
function isJoinedGuild(guild, { isMember, isLurking }) {
  return isMember && !isLurking && guild.lurker !== true;
}
function emptySnapshot() {
  return { guilds: [], groups: [], friends: [], requests: [] };
}
function guildIconURL(id, icon) {
  return icon ? `${CDN_URL}/icons/${id}/${icon}.png` : void 0;
}
function groupIconURL(id, icon) {
  return icon ? `${CDN_URL}/channel-icons/${id}/${icon}.png` : void 0;
}
function snapshotGuilds(guilds, isJoined) {
  return Object.entries(guilds != null ? guilds : {}).filter(([id, guild]) => isJoined(id, guild)).map(([id, guild]) => {
    var _a;
    return {
      id,
      name: (_a = guild.name) != null ? _a : id,
      iconURL: guildIconURL(id, guild.icon)
    };
  });
}
function groupName(channel) {
  var _a;
  if (channel.name) return channel.name;
  const usernames = ((_a = channel.rawRecipients) != null ? _a : []).flatMap(
    (recipient) => recipient.username ? [recipient.username] : []
  );
  return usernames.length ? new Intl.ListFormat("en", { type: "unit" }).format(usernames) : channel.id;
}
function snapshotGroups(channels) {
  return Array.from(channels != null ? channels : []).filter((channel) => channel.type === GROUP_DM_CHANNEL_TYPE).map((channel) => ({
    id: channel.id,
    name: groupName(channel),
    iconURL: groupIconURL(channel.id, channel.icon)
  }));
}
function relationshipTypeOf(value) {
  var _a;
  if (typeof value === "number") return value;
  return (_a = value == null ? void 0 : value.type) != null ? _a : 0;
}
function snapshotRelationships(relationships) {
  const entries2 = relationships instanceof Map ? Array.from(relationships) : Object.entries(relationships != null ? relationships : {});
  const friends = [];
  const requests = [];
  for (const [id, value] of entries2) {
    const type = relationshipTypeOf(value);
    if (type === RelationshipType.FRIEND) friends.push(id);
    else if (type === RelationshipType.INCOMING_REQUEST) requests.push(id);
  }
  return { friends, requests };
}
function isEntry(value) {
  const entry = value;
  return typeof (entry == null ? void 0 : entry.id) === "string" && typeof entry.name === "string" && (entry.iconURL === void 0 || typeof entry.iconURL === "string");
}
function entries(value) {
  return Array.isArray(value) ? value.filter(isEntry) : [];
}
function ids(value) {
  return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
}
function parseSnapshot(text) {
  let value;
  try {
    value = JSON.parse(text);
  } catch (e) {
    return void 0;
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const saved = value;
  return {
    guilds: entries(saved.guilds),
    groups: entries(saved.groups),
    friends: ids(saved.friends),
    requests: ids(saved.requests)
  };
}

// unbound:packages/plugins/relationship-notifier/src/lib/discord.ts
function currentUserId() {
  var _a;
  return (_a = UserStore.getCurrentUser()) == null ? void 0 : _a.id;
}
function readGuilds(userId) {
  return snapshotGuilds(
    GuildStore.getGuilds(),
    (id, guild) => {
      var _a, _b;
      return isJoinedGuild(guild, {
        isMember: GuildMemberStore.isMember(id, userId) === true,
        isLurking: ((_b = (_a = LurkingStore).isLurking) == null ? void 0 : _b.call(_a, id)) === true
      });
    }
  );
}
function readGroups() {
  var _a, _b, _c, _d;
  const store = ChannelStore;
  const channels = (_d = (_a = store.getSortedPrivateChannels) == null ? void 0 : _a.call(store)) != null ? _d : Object.values((_c = (_b = store.getMutablePrivateChannels) == null ? void 0 : _b.call(store)) != null ? _c : {});
  return snapshotGroups(channels);
}
function readRelationships() {
  var _a, _b, _c;
  const store = RelationshipStore;
  return snapshotRelationships((_c = (_a = store.getMutableRelationships) == null ? void 0 : _a.call(store)) != null ? _c : (_b = store.getRelationships) == null ? void 0 : _b.call(store));
}
var readers = {
  guilds: (userId) => ({ guilds: readGuilds(userId) }),
  groups: () => ({ groups: readGroups() }),
  relationships: () => readRelationships()
};
function readPart(part, userId) {
  return readers[part](userId);
}
function readSnapshot(userId) {
  return { guilds: readGuilds(userId), groups: readGroups(), ...readRelationships() };
}
function isConnected() {
  var _a, _b, _c;
  return (_c = (_b = (_a = GatewayConnectionStore).isConnected) == null ? void 0 : _b.call(_a)) != null ? _c : true;
}
var warnedAvailabilityUnknown = false;
function warnAvailabilityUnknown() {
  if (warnedAvailabilityUnknown) return;
  warnedAvailabilityUnknown = true;
  logger.warn(
    "GuildAvailabilityStore.isUnavailable was not found, so servers missing while offline are not reported."
  );
}
function isGuildUnavailable(id) {
  const isUnavailable = GuildAvailabilityStore.isUnavailable;
  if (typeof isUnavailable !== "function") {
    warnAvailabilityUnknown();
    return void 0;
  }
  return isUnavailable.call(GuildAvailabilityStore, id) === true;
}
function relationshipType(id) {
  var _a;
  return (_a = RelationshipStore.getRelationshipType(id)) != null ? _a : 0;
}
async function resolveUser(id) {
  const cached = UserStore.getUser(id);
  if (cached) return cached;
  try {
    await AsyncUsers.getUser(id);
  } catch (e) {
    return void 0;
  }
  return UserStore.getUser(id);
}
function avatarURL(user) {
  var _a;
  const url = (_a = user.getAvatarURL) == null ? void 0 : _a.call(user, void 0, AVATAR_SIZE, false);
  return typeof url === "string" ? url : void 0;
}
function openProfile(userId) {
  var _a, _b;
  (_b = (_a = Profiles).showUserProfile) == null ? void 0 : _b.call(_a, { userId });
}

// unbound:packages/plugins/relationship-notifier/src/lib/removals.ts
var SETTLED_REQUEST_TYPES = [
  RelationshipType.FRIEND,
  RelationshipType.BLOCKED,
  RelationshipType.OUTGOING_REQUEST
];
function missingEntries(previous, current2) {
  const present = new Set(current2.map((entry) => entry.id));
  return previous.filter((entry) => !present.has(entry.id));
}
function missingIds(previous, current2) {
  const present = new Set(current2);
  return previous.filter((id) => !present.has(id));
}
function findOfflineRemovals(previous, current2, { settings: settings2, isGuildUnavailable: isGuildUnavailable2, relationshipType: relationshipType2 }) {
  const none = { groups: [], guilds: [], friends: [], requests: [] };
  if (!settings2.offlineRemovals) return none;
  return {
    groups: settings2.groups ? missingEntries(previous.groups, current2.groups) : [],
    guilds: settings2.servers ? missingEntries(previous.guilds, current2.guilds).filter(
      (guild) => isGuildUnavailable2(guild.id) === false
    ) : [],
    friends: settings2.friends ? missingIds(previous.friends, current2.friends) : [],
    requests: settings2.friendRequestCancels ? missingIds(previous.requests, current2.requests).filter(
      (id) => !SETTLED_REQUEST_TYPES.includes(relationshipType2(id))
    ) : []
  };
}
var IMPLAUSIBLE_SHARE = 0.5;
var IMPLAUSIBLE_MINIMUM = 4;
function implausible(previous, missing) {
  return missing >= IMPLAUSIBLE_MINIMUM && missing >= previous * IMPLAUSIBLE_SHARE;
}
function looksUnloaded(previous, removals) {
  return implausible(previous.friends.length, removals.friends.length) || implausible(previous.guilds.length, removals.guilds.length) || implausible(previous.groups.length, removals.groups.length) || implausible(previous.requests.length, removals.requests.length);
}
function keepUnconfirmedGuilds(previous, current2, isGuildUnavailable2) {
  const kept = missingEntries(previous.guilds, current2.guilds).filter(
    (guild) => isGuildUnavailable2(guild.id) !== false
  );
  return kept.length ? { ...current2, guilds: [...current2.guilds, ...kept] } : current2;
}
function relationshipRemovalKind(type, settings2) {
  if (type === RelationshipType.FRIEND && settings2.friends) return "friend";
  if (type === RelationshipType.INCOMING_REQUEST && settings2.friendRequestCancels)
    return "request";
  return void 0;
}
function createManualRemovals() {
  const marked = /* @__PURE__ */ new Set();
  return {
    mark: (id) => void marked.add(id),
    consume: (id) => marked.delete(id),
    clear: () => marked.clear()
  };
}

// unbound:packages/plugins/relationship-notifier/src/lib/snapshot-file.ts
var import_api2 = require("@unbound-app/api");
function snapshotPath(userId) {
  return `${SNAPSHOT_DIRECTORY}/${userId}.json`;
}
async function loadSnapshot(userId) {
  const path = snapshotPath(userId);
  try {
    return await import_api2.fs.exists(path) ? parseSnapshot(await import_api2.fs.readFile(path)) : void 0;
  } catch (e) {
    return void 0;
  }
}
async function saveSnapshot(userId, snapshot) {
  await import_api2.fs.writeFile(snapshotPath(userId), JSON.stringify(snapshot)).catch((error) => {
    logger.error("Failed to save the snapshot:", error);
  });
}

// unbound:packages/plugins/relationship-notifier/src/lib/session.ts
function createSession() {
  return {
    active: true,
    snapshot: emptySnapshot(),
    checked: false,
    manual: {
      friends: createManualRemovals(),
      guilds: createManualRemovals(),
      groups: createManualRemovals()
    }
  };
}
function flushSave(session) {
  if (session.saveTimer === void 0) return Promise.resolve();
  clearTimeout(session.saveTimer);
  session.saveTimer = void 0;
  return session.userId ? saveSnapshot(session.userId, session.snapshot) : Promise.resolve();
}
function scheduleSave(session) {
  if (!session.active) return;
  if (session.saveTimer !== void 0) clearTimeout(session.saveTimer);
  session.saveTimer = setTimeout(() => void flushSave(session), SAVE_DELAY);
}
function refresh(session, part, goneGuildId) {
  const userId = currentUserId();
  if (!session.active || !session.checked || !userId || userId !== session.userId) return;
  const next = { ...session.snapshot, ...readPart(part, userId) };
  session.snapshot = part === "guilds" ? keepUnconfirmedGuilds(
    session.snapshot,
    next,
    (id) => id === goneGuildId ? false : isGuildUnavailable(id)
  ) : next;
  scheduleSave(session);
}
var current = createSession();
function getSession() {
  return current;
}
function openSession() {
  current = createSession();
}
function closeSession() {
  const session = current;
  session.active = false;
  for (const removals of Object.values(session.manual)) removals.clear();
  return flushSave(session);
}

// unbound:packages/plugins/relationship-notifier/src/lib/messages.ts
function uniqueUsername({ username, discriminator }) {
  return !discriminator || discriminator === "0" ? username : `${username}#${discriminator}`;
}
var messages = {
  removedFriend: (name) => `${name} removed you as a friend.`,
  removedRequest: (name) => `A friend request from ${name} has been removed.`,
  removedFromServer: (name) => `You were removed from the server ${name}.`,
  removedFromGroup: (name) => `You were removed from the group ${name}.`,
  offlineServer: (name) => `You are no longer in the server ${name}.`,
  offlineGroup: (name) => `You are no longer in the group ${name}.`,
  offlineFriend: (name) => `You are no longer friends with ${name}.`,
  offlineRequest: (name) => `Friend request from ${name} has been revoked.`
};

// unbound:packages/plugins/relationship-notifier/src/lib/notify.ts
var import_api3 = require("@unbound-app/api");
var nextId = 0;
function buttons(handle, persistent, userId) {
  const profile = userId ? [
    {
      content: "View Profile",
      variant: "secondary",
      onPress: () => {
        handle().close();
        openProfile(userId);
      }
    }
  ] : [];
  const dismiss = persistent ? [{ content: "OK", onPress: () => handle().close() }] : [];
  return [...profile, ...dismiss];
}
function notify(text, iconURL, userId) {
  const persistent = settings.notices;
  const actions2 = buttons(() => handle, persistent, userId);
  const handle = import_api3.toasts.show({
    id: `relationship-notifier-${nextId++}`,
    title: addon.name,
    content: text,
    icon: iconURL ? { uri: iconURL } : FALLBACK_ICON,
    tintedIcon: !iconURL,
    duration: persistent ? 0 : void 0,
    buttons: actions2.length ? actions2 : void 0
  });
}
function notifyAboutUser(text, user) {
  notify(text, avatarURL(user), user.id);
}

// unbound:packages/plugins/relationship-notifier/src/lib/checks.ts
async function notifyUsers(ids2, text) {
  for (const id of ids2) {
    const user = await resolveUser(id);
    if (user) notifyAboutUser(text(uniqueUsername(user)), user);
  }
}
async function report(removals) {
  for (const group of removals.groups) notify(messages.offlineGroup(group.name), group.iconURL);
  for (const guild of removals.guilds) notify(messages.offlineServer(guild.name), guild.iconURL);
  await notifyUsers(removals.friends, messages.offlineFriend);
  await notifyUsers(removals.requests, messages.offlineRequest);
}
async function check(session) {
  const userId = currentUserId();
  if (!userId) return;
  const sameUser = session.checked && session.userId === userId;
  if (!sameUser) await flushSave(session);
  const previous = sameUser ? session.snapshot : await loadSnapshot(userId);
  if (!session.active || currentUserId() !== userId) return;
  const current2 = readSnapshot(userId);
  const removals = previous ? findOfflineRemovals(previous, current2, { settings, isGuildUnavailable, relationshipType }) : void 0;
  session.userId = userId;
  session.checked = true;
  if (previous && removals && looksUnloaded(previous, removals)) {
    logger.info(
      "Skipped the offline check: Discord has not finished loading friends and servers."
    );
    session.snapshot = previous;
    return;
  }
  session.snapshot = previous ? keepUnconfirmedGuilds(previous, current2, isGuildUnavailable) : current2;
  scheduleSave(session);
  if (!removals || !session.active) return;
  await report(removals);
}
function syncAndRunChecks(session) {
  var _a;
  (_a = session.checking) != null ? _a : session.checking = check(session).catch((error) => {
    logger.error("The offline check failed:", error);
  }).finally(() => {
    session.checking = void 0;
  });
  return session.checking;
}
function scheduleStartCheck() {
  const session = getSession();
  setTimeout(() => {
    if (isConnected()) void syncAndRunChecks(session);
  }, START_CHECK_DELAY);
}

// unbound:packages/plugins/relationship-notifier/src/flux/listeners.ts
var SNAPSHOT_ACTIONS = {
  GUILD_CREATE: "guilds",
  CHANNEL_CREATE: "groups",
  RELATIONSHIP_ADD: "relationships",
  RELATIONSHIP_UPDATE: "relationships"
};
async function reportUser(id, kind, session) {
  const user = await resolveUser(id);
  if (!user || !session.active) return;
  const name = uniqueUsername(user);
  notifyAboutUser(
    kind === "friend" ? messages.removedFriend(name) : messages.removedRequest(name),
    user
  );
}
function listenToSnapshotChanges() {
  const session = getSession();
  for (const [type, part] of Object.entries(SNAPSHOT_ACTIONS)) {
    import_api4.flux.onAction(type, () => refresh(session, part));
  }
}
function listenToGuildDelete() {
  const session = getSession();
  import_api4.flux.onAction("GUILD_DELETE", ({ guild }) => {
    const id = guild == null ? void 0 : guild.id;
    if (!id || guild.unavailable || isGuildUnavailable(id) === true) return;
    const known = session.snapshot.guilds.find((entry) => entry.id === id);
    const manual = session.manual.guilds.consume(id);
    refresh(session, "guilds", id);
    if (known && !manual && settings.servers) {
      notify(messages.removedFromServer(known.name), known.iconURL);
    }
  });
}
function listenToChannelDelete() {
  const session = getSession();
  import_api4.flux.onAction("CHANNEL_DELETE", ({ channel }) => {
    const id = channel == null ? void 0 : channel.id;
    if (!id || channel.type !== GROUP_DM_CHANNEL_TYPE) return;
    const known = session.snapshot.groups.find((entry) => entry.id === id);
    const manual = session.manual.groups.consume(id);
    refresh(session, "groups");
    if (known && !manual && settings.groups) {
      notify(messages.removedFromGroup(known.name), known.iconURL);
    }
  });
}
function listenToRelationshipRemove() {
  const session = getSession();
  import_api4.flux.onAction(
    "RELATIONSHIP_REMOVE",
    ({ relationship }) => {
      var _a;
      const id = relationship == null ? void 0 : relationship.id;
      refresh(session, "relationships");
      if (!id || session.manual.friends.consume(id)) return;
      const kind = relationshipRemovalKind((_a = relationship.type) != null ? _a : 0, settings);
      if (kind) void reportUser(id, kind, session);
    }
  );
}
function listenToConnectionOpen() {
  const session = getSession();
  import_api4.flux.onAction("CONNECTION_OPEN", () => void syncAndRunChecks(session));
}

// unbound:packages/plugins/relationship-notifier/src/patches.ts
var import_api5 = require("@unbound-app/api");

// unbound:packages/plugins/relationship-notifier/src/lib/own-removal-routes.ts
var API_PREFIX = /^(?:https?:\/\/[^/]+)?(?:\/api(?:\/v\d+)?)?/i;
var ROUTES = [
  { method: "del", pattern: /^\/users\/@me\/relationships\/(\d+)$/, kind: "friends" },
  { method: "del", pattern: /^\/users\/@me\/guilds\/(\d+)$/, kind: "guilds" },
  { method: "post", pattern: /^\/guilds\/(\d+)\/delete$/, kind: "guilds" },
  { method: "del", pattern: /^\/guilds\/(\d+)$/, kind: "guilds" },
  { method: "del", pattern: /^\/channels\/(\d+)$/, kind: "groups" }
];
function requestPath(request) {
  const url = typeof request === "string" ? request : request == null ? void 0 : request.url;
  if (typeof url !== "string") return void 0;
  const [path = ""] = url.split(/[?#]/);
  return path.replace(API_PREFIX, "").replace(/\/+$/, "");
}
function ownRemovalFromRequest(method, request) {
  var _a;
  const path = requestPath(request);
  if (!path) return void 0;
  for (const route of ROUTES) {
    const id = route.method === method ? (_a = route.pattern.exec(path)) == null ? void 0 : _a[1] : void 0;
    if (id) return { kind: route.kind, id };
  }
  return void 0;
}

// unbound:packages/plugins/relationship-notifier/src/patches.ts
var REST_METHODS = ["del", "post"];
function markOnCall(feature, filter, methods, removals) {
  import_api5.metro.onModuleLoaded(
    filter,
    (module2) => {
      for (const method of methods) {
        if (typeof module2[method] !== "function") continue;
        import_api5.patcher.before(module2, method, ({ args: [id] }) => {
          if (typeof id === "string") removals.mark(id);
        });
      }
    },
    { onMissing: () => logger.warn(`${feature} skipped: Discord moved ${methods[0]}.`) }
  );
}
function patchRelationshipActions() {
  markOnCall(
    "Own friend removals",
    import_api5.metro.filters.byProps("removeRelationship"),
    ["removeRelationship", "removeFriend", "cancelFriendRequest", "rejectFriendRequest"],
    getSession().manual.friends
  );
}
function patchGuildActions() {
  markOnCall(
    "Own server removals",
    import_api5.metro.filters.byProps("leaveGuild"),
    ["leaveGuild", "deleteGuild"],
    getSession().manual.guilds
  );
}
function patchPrivateChannelActions() {
  markOnCall(
    "Own group removals",
    import_api5.metro.filters.byProps("closePrivateChannel"),
    ["closePrivateChannel"],
    getSession().manual.groups
  );
}
function patchRest() {
  const REST = import_api5.metro.common.REST;
  if (!REST) {
    logger.warn("Own removals by request skipped: Discord moved REST.");
    return;
  }
  const session = getSession();
  for (const method of REST_METHODS) {
    if (typeof REST[method] !== "function") continue;
    import_api5.patcher.before(REST, method, ({ args: [request] }) => {
      const removal = ownRemovalFromRequest(method, request);
      if (removal) session.manual[removal.kind].mark(removal.id);
    });
  }
}

// unbound:packages/plugins/relationship-notifier/src/index.tsx
function start() {
  openSession();
  patchRelationshipActions();
  patchGuildActions();
  patchPrivateChannelActions();
  patchRest();
  listenToSnapshotChanges();
  listenToGuildDelete();
  listenToChannelDelete();
  listenToRelationshipRemove();
  listenToConnectionOpen();
  scheduleStartCheck();
}
async function stop() {
  import_api6.patcher.unpatchAll();
  await closeSession();
}

// unbound:packages/plugins/relationship-notifier/i18n/en-US.json
var en_US_default = {
  NOTIFY_WHEN: "Notify When",
  FRIENDS: "Friends",
  FRIENDS_SUBTITLE: "A friend removes you",
  FRIEND_REQUESTS: "Friend Requests",
  FRIEND_REQUESTS_SUBTITLE: "A friend request to you is cancelled",
  SERVERS: "Servers",
  SERVERS_SUBTITLE: "You are removed from a server",
  GROUPS: "Group Chats",
  GROUPS_SUBTITLE: "You are removed from a group chat",
  OFFLINE_REMOVALS: "Offline Removals",
  OFFLINE_REMOVALS_SUBTITLE: "When Discord opens, report removals that happened while it was closed",
  NOTICES: "Persistent Notices",
  NOTICES_SUBTITLE: "Keep each notification on screen until you dismiss it"
};

// zc-virtual:@unbound-app/i18n
var import_runtime2 = require("@unbound-app/runtime");
var r = (0, import_runtime2.makeMessages)(en_US_default, "unbound.relationship-notifier");
var messages2 = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// zc-virtual:zc-entry:relationship-notifier
var import_runtime3 = require("@unbound-app/runtime");
var actions = {};
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages2, actions);
