/* ZCord build of the Unbound plugin "ReviewDB" (reviewdb) v2.2.5.
 * Source: https://github.com/marioparaschiv/unbound/tree/3596266058f8bef1c434b73c54374f0bd2fe57cd/packages/plugins/reviewdb
 * Copyright the plugin's authors (mantikafasi, V, adrian).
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

// zc-virtual:zc-entry:reviewdb
var zc_entry_reviewdb_exports = {};
__export(zc_entry_reviewdb_exports, {
  SettingsPanel: () => SettingsPanel,
  start: () => start,
  stop: () => stop
});
module.exports = __toCommonJS(zc_entry_reviewdb_exports);

// unbound:packages/plugins/reviewdb/src/index.tsx
var import_api19 = require("@unbound-app/api");

// unbound:packages/plugins/reviewdb/i18n/en-US.json
var en_US_default = {
  REVIEWDB: "ReviewDB",
  ACCOUNT: "Account",
  AUTHORIZE: "Authorize with ReviewDB",
  AUTHORIZE_SUBTITLE: "Sign in to review users and see your reviews",
  REAUTHORIZE: "Reauthorize with ReviewDB",
  REAUTHORIZE_SUBTITLE: "You are connected to ReviewDB",
  VIEW_MY_REVIEWS: "View My Reviews",
  MANAGE_BLOCKED_USERS: "Manage Blocked Users",
  MANAGE_BLOCKED_USERS_SUBTITLE: "Users you have blocked from leaving reviews",
  PREFERENCES: "Preferences",
  NOTIFY_REVIEWS: "Notify About New Reviews",
  NOTIFY_REVIEWS_SUBTITLE: "Show a toast on startup when you have new reviews",
  HIDE_TIMESTAMPS: "Hide Timestamps",
  HIDE_BLOCKED_USERS: "Hide Reviews From Blocked Users",
  HIDE_BLOCKED_USERS_SUBTITLE: "Hide reviews from users you have blocked on Discord",
  LINKS: "Links",
  WEBSITE: "ReviewDB Website",
  SUPPORT_SERVER: "ReviewDB Support Server",
  YOU: "You",
  USER: "User",
  VIEW_REVIEWS: "View reviews",
  NETWORK_ERROR: "Network error: Failed to connect to ReviewDB.",
  REQUEST_FAILED: "ReviewDB: Request failed with status {status}",
  RATE_LIMITED: "You are sending requests too fast. Wait a few seconds and try again.",
  FETCH_REVIEWS_FAILED: "An error occurred while fetching reviews. Please try again later.",
  AUTHORIZE_TO_REVIEW: "Please authorize to add a review.",
  AUTHORIZE_TO_VOTE: "Please authorize to vote on reviews.",
  USER_BLOCKED: "Successfully blocked user",
  USER_UNBLOCKED: "Successfully unblocked user",
  LOGIN_FAILED: "ReviewDB login failed.",
  LOGIN_INVALID_PAYLOAD: "ReviewDB login returned an invalid payload.",
  LOGIN_SUCCESS: "Successfully authorized with ReviewDB.",
  AUTHORIZATION_FAILED: "Authorization failed.",
  NEW_REVIEWS: "You have new reviews on your profile!",
  BLOCKED: "BLOCKED",
  SHOW_LESS: "Show less",
  READ_MORE: "Read more",
  OWN_REVIEW_VOTE: "You cannot vote on your own review.",
  REPORT: "Report",
  UNBLOCK_USER: "Unblock user",
  BLOCK_USER: "Block user",
  DELETE_REVIEW: "Delete review",
  REVIEWS_FOR: "Reviews for @{name}",
  SERVER_REVIEWS_FOR: "Reviews for {name}",
  REVIEW_COUNT: "{count, plural, one {# review} other {# reviews}}",
  NO_REVIEWS: "No reviews yet",
  NO_REVIEWS_SUBTITLE: "Be the first person to leave feedback.",
  LOAD_MORE: "Load more reviews",
  SIGN_IN_TO_REVIEW: "Sign in to leave a review",
  UPDATE_YOUR_REVIEW: "Update your review",
  LEAVE_A_REVIEW: "Leave a review",
  UPDATE_REPLACES: "Your new text will replace your existing review.",
  UPDATE_PLACEHOLDER: "Update review for @{name}",
  REVIEW_PLACEHOLDER: "Review @{name}",
  UPDATE_REVIEW: "Update review",
  SUBMIT_REVIEW: "Submit review",
  BLOCKED_USERS: "Blocked users",
  NO_BLOCKED_USERS: "No blocked users.",
  UNBLOCK: "Unblock",
  HIDE_SYSTEM_REVIEWS: "Hide the ReviewDB notice",
  HIDE_SYSTEM_REVIEWS_SUBTITLE: "Hides the warning ReviewDB shows above every list of reviews.",
  REVIEWS_TITLE: "Reviews",
  DELETE_REVIEW_BODY: "This removes your review for everyone. You can write a new one later.",
  SERVER_REVIEWS: "Server Reviews"
};

// zc-virtual:@unbound-app/i18n
var import_runtime = require("@unbound-app/runtime");
var r = (0, import_runtime.makeMessages)(en_US_default, "unbound.reviewdb");
var messages = r.messages;
var format = r.format;
var useMessages = r.useMessages;

// unbound:packages/plugins/reviewdb/settings.ts
var import_schema = require("@unbound-app/settings/schema");
var settings_default = (0, import_schema.defineSettings)(
  {
    token: import_schema.setting.string({ default: "", hidden: true }),
    lastReviewId: import_schema.setting.integer({ default: 0, hidden: true }),
    notifyReviews: import_schema.setting.boolean({
      default: true,
      title: "NOTIFY_REVIEWS",
      subtitle: "NOTIFY_REVIEWS_SUBTITLE"
    }),
    hideTimestamps: import_schema.setting.boolean({ default: false, title: "HIDE_TIMESTAMPS" }),
    hideSystemReviews: import_schema.setting.boolean({
      default: false,
      title: "HIDE_SYSTEM_REVIEWS",
      subtitle: "HIDE_SYSTEM_REVIEWS_SUBTITLE"
    }),
    hideBlockedUsers: import_schema.setting.boolean({
      default: true,
      title: "HIDE_BLOCKED_USERS",
      subtitle: "HIDE_BLOCKED_USERS_SUBTITLE"
    }),
    account: import_schema.setting.section(
      { title: "ACCOUNT" },
      {
        authorize: import_schema.setting.button({
          title: "AUTHORIZE",
          subtitle: "AUTHORIZE_SUBTITLE",
          action: "authorize",
          visibleWhen: (settings2) => !settings2.token
        }),
        reauthorize: import_schema.setting.button({
          title: "REAUTHORIZE",
          subtitle: "REAUTHORIZE_SUBTITLE",
          action: "authorize",
          visibleWhen: (settings2) => Boolean(settings2.token)
        }),
        viewMyReviews: import_schema.setting.button({
          title: "VIEW_MY_REVIEWS",
          action: "viewMyReviews"
        }),
        manageBlockedUsers: import_schema.setting.button({
          title: "MANAGE_BLOCKED_USERS",
          subtitle: "MANAGE_BLOCKED_USERS_SUBTITLE",
          action: "manageBlockedUsers",
          disabledWhen: (settings2) => !settings2.token
        })
      }
    ),
    links: import_schema.setting.section(
      { title: "LINKS" },
      {
        website: import_schema.setting.button({ title: "WEBSITE", action: "openWebsite" }),
        supportServer: import_schema.setting.button({
          title: "SUPPORT_SERVER",
          action: "openSupportServer"
        })
      }
    )
  },
  { title: "PREFERENCES" }
);

// zc-virtual:@unbound-app/settings
var import_runtime2 = require("@unbound-app/runtime");
var settings = (0, import_runtime2.makeSettings)("unbound.reviewdb", settings_default);
var useSetting = (0, import_runtime2.makeUseSetting)(settings);
var resetSettings = (0, import_runtime2.makeResetSettings)(settings);

// unbound:packages/plugins/reviewdb/src/lib/new-reviews.ts
var import_api2 = require("@unbound-app/api");

// unbound:packages/plugins/reviewdb/src/lib/api.ts
var import_api = require("@unbound-app/api");

// unbound:packages/plugins/reviewdb/src/lib/constants.ts
var API_URL = "https://manti.vendicated.dev/api/reviewdb";
var AUTH_REDIRECT_URI = `${API_URL}/auth`;
var COMMENT_MAX_LENGTH = 1e3;
var COMMENT_PREVIEW_LENGTH = 200;
var WEBSITE_URL = "https://reviewdb.mantikafasi.dev";
var SUPPORT_SERVER_URL = "https://discord.gg/eWPBSbvznt";

// unbound:packages/plugins/reviewdb/src/lib/votes.ts
function changeVote(current, isUpvote) {
  const step = isUpvote ? 1 : -1;
  if (current === isUpvote) return { vote: null, delta: -step };
  return { vote: isUpvote, delta: current === null ? step : step * 2 };
}
function withVotes(reviews, votes) {
  if (!votes.length) return reviews;
  const voteByReview = new Map(votes.map((vote) => [vote.reviewID, vote.isUpvote]));
  return reviews.map((review) => {
    var _a;
    return { ...review, userVote: (_a = voteByReview.get(review.id)) != null ? _a : null };
  });
}

// unbound:packages/plugins/reviewdb/src/lib/api.ts
var currentUser = null;
function getToken() {
  return settings.token;
}
function showToast(content) {
  import_api.toasts.show({ title: messages.REVIEWDB, content });
}
function getCurrentUser() {
  return currentUser;
}
async function request(path, method = "GET", body) {
  const headers = {
    Accept: "application/json",
    Authorization: getToken()
  };
  if (body) {
    headers["Content-Type"] = "application/json";
  }
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body && JSON.stringify(body)
    });
  } catch (e) {
    showToast(messages.NETWORK_ERROR);
    return null;
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    showToast(
      typeof (data == null ? void 0 : data.message) === "string" ? data.message : format("REQUEST_FAILED", { status: response.status })
    );
    return null;
  }
  return data;
}
function noReviews() {
  return { message: "", reviews: [], hasNextPage: false, reviewCount: 0 };
}
async function getReviewVotes(userId) {
  var _a;
  if (!getToken()) return [];
  const data = await request(`/users/${userId}/reviews/votes`);
  return (_a = data == null ? void 0 : data.votes) != null ? _a : [];
}
async function getReviews(userId, offset) {
  const votes = getReviewVotes(userId);
  const params = new URLSearchParams();
  if (offset) {
    params.append("offset", String(offset));
  }
  params.append("limit", "50");
  let response;
  try {
    response = await fetch(`${API_URL}/users/${userId}/reviews?${params.toString()}`);
  } catch (e) {
    showToast(messages.NETWORK_ERROR);
    return noReviews();
  }
  if (!response.ok) {
    showToast(response.status === 429 ? messages.RATE_LIMITED : messages.FETCH_REVIEWS_FAILED);
    return noReviews();
  }
  const data = await response.json();
  return { ...data, reviews: withVotes(data.reviews, await votes) };
}
async function addReview(userId, comment) {
  if (!getToken()) {
    showToast(messages.AUTHORIZE_TO_REVIEW);
    return null;
  }
  const data = await request(`/users/${userId}/reviews`, "PUT", {
    userid: userId,
    comment
  });
  if (data == null ? void 0 : data.message) {
    showToast(data.message);
  }
  return data;
}
async function deleteReview(reviewId) {
  const data = await request(`/users/${reviewId}/reviews`, "DELETE", {
    reviewid: reviewId
  });
  if (data == null ? void 0 : data.message) {
    showToast(data.message);
  }
  return data;
}
async function reportReview(reviewId) {
  const data = await request("/reports", "PUT", { reviewid: reviewId });
  if (data == null ? void 0 : data.message) {
    showToast(data.message);
  }
}
async function setReviewVote(reviewId, vote) {
  if (!getToken()) {
    showToast(messages.AUTHORIZE_TO_VOTE);
    return false;
  }
  const data = vote === null ? await request(`/reviews/${reviewId}/vote`, "DELETE") : await request(`/reviews/${reviewId}/vote`, "POST", { isUpvote: vote });
  return data != null;
}
async function setUserBlocked(userId, blocked) {
  const action = blocked ? "block" : "unblock";
  const data = await request("/blocks", "PATCH", { action, discordId: userId });
  if (!data) return;
  showToast(blocked ? messages.USER_BLOCKED : messages.USER_UNBLOCKED);
  if (!(currentUser == null ? void 0 : currentUser.blockedUsers)) return;
  currentUser = {
    ...currentUser,
    blockedUsers: blocked ? [...currentUser.blockedUsers, userId] : currentUser.blockedUsers.filter((id) => id !== userId)
  };
}
async function getBlockedUsers() {
  var _a;
  return (_a = await request("/blocks")) != null ? _a : [];
}
async function fetchCurrentUser() {
  if (!getToken()) return null;
  const user = await request("/users", "POST");
  if (user) {
    currentUser = user;
  }
  return user;
}

// unbound:packages/plugins/reviewdb/src/lib/new-reviews.ts
async function notifyNewReviews() {
  const user = await fetchCurrentUser();
  if (!user || !settings.notifyReviews) return;
  const { lastReviewId } = settings;
  if (lastReviewId && lastReviewId < user.lastReviewID) {
    import_api2.toasts.show({ title: messages.REVIEWDB, content: messages.NEW_REVIEWS });
  }
  settings.lastReviewId = user.lastReviewID;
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
var import_api4 = require("@unbound-app/api");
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
      import_api4.metro.onModuleLoaded(import_api4.metro.filters.byFilePath(path), (module2) => {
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

// unbound:packages/plugins-shared/src/action-sheets/sheet-renderer.ts
var MAX_DEPTH2 = 15;
var SHEET_SECTIONS = /* @__PURE__ */ new Set([
  "GuildActionSheetSecondaryActions",
  "UserProfileActionSheetActions"
]);
function createSheetRenderer(Patcher, visit) {
  const unpatches = [];
  const patchedOwners = /* @__PURE__ */ new WeakSet();
  const wrappers = /* @__PURE__ */ new WeakMap();
  const wrapped = /* @__PURE__ */ new WeakSet();
  function wrap(type, depth) {
    var _a;
    let wrapper = wrappers.get(type);
    if (!wrapper) {
      wrapper = (...args) => render(type(...args), depth + 1);
      wrapper.displayName = (_a = type.displayName) != null ? _a : type.name;
      wrappers.set(type, wrapper);
      wrapped.add(wrapper);
    }
    return wrapper;
  }
  function follow(element, depth) {
    if (!isElementNode(element) || Array.isArray(element)) return;
    if (typeof element.type === "function") {
      if (!wrapped.has(element.type)) {
        element.type = wrap(element.type, depth);
      }
      return;
    }
    const target = findRenderTarget(element, "type");
    if (!target || patchedOwners.has(target.holder)) return;
    patchedOwners.add(target.holder);
    unpatches.push(
      Patcher.after(
        target.holder,
        target.key,
        (context) => render(context.result, depth + 1)
      )
    );
  }
  function followSections(node, depth) {
    var _a, _b;
    if (depth >= MAX_DEPTH2 || !isElementNode(node)) return;
    if (Array.isArray(node)) {
      for (const child of node) followSections(child, depth + 1);
      return;
    }
    if (SHEET_SECTIONS.has((_a = getElementName(node)) != null ? _a : "")) follow(node, depth);
    followSections((_b = node.props) == null ? void 0 : _b.children, depth + 1);
  }
  function render(result, depth = 0) {
    var _a;
    visit(result);
    if (depth >= MAX_DEPTH2 || !isElementNode(result) || Array.isArray(result)) {
      return result;
    }
    follow(result, depth);
    followSections((_a = result.props) == null ? void 0 : _a.children, depth + 1);
    return result;
  }
  return {
    render: (result) => render(result),
    dispose() {
      for (const unpatch of unpatches.splice(0)) unpatch();
    }
  };
}

// unbound:packages/plugins-shared/src/profile/patch-about-card.ts
var import_react = require("react");
var import_api5 = require("@unbound-app/api");
var TRAILING_SECTION = "PolicyLinks";
function sectionName(node) {
  if (!(0, import_react.isValidElement)(node)) {
    return void 0;
  }
  const type = node.type;
  return typeof type === "string" ? type : type.displayName || type.name;
}
function patchAboutCard(section) {
  const AboutCard = import_api5.metro.findByFilePath(
    "modules/user_profile/native/UserProfileAboutMeCard.tsx"
  );
  if (!AboutCard) {
    return false;
  }
  import_api5.patcher.react.after(AboutCard, "default", ({ props, result }) => {
    const userId = props == null ? void 0 : props.userId;
    if (!userId || !(0, import_react.isValidElement)(result)) return;
    const card = result;
    const children = [card.props.children].flat();
    const sections = children.map(sectionName).filter((name) => Boolean(name));
    const added = section.render({ userId, sections });
    if (!added) return;
    const keyed = (0, import_react.isValidElement)(added) ? (0, import_react.cloneElement)(added, { key: section.key }) : added;
    const trailing = children.findIndex((child) => sectionName(child) === TRAILING_SECTION);
    const at = trailing === -1 ? children.length : trailing;
    return (0, import_react.cloneElement)(card, {
      children: [...children.slice(0, at), keyed, ...children.slice(at)]
    });
  });
  return true;
}

// unbound:packages/plugins-shared/src/action-sheets/action-sheet-row.ts
var import_components = require("@unbound-app/api/metro/components");
function getActionSheetRow() {
  return import_components.BottomSheets.ActionSheetRow;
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

// unbound:packages/plugins-shared/src/action-sheets/sheet-section.ts
var import_react2 = require("react");
var UNBOUND_SECTION_KEY = "unbound-sheet-rows";
var MAX_DEPTH3 = 15;
function placeAfter(node, target, section, depth = 0) {
  if (depth > MAX_DEPTH3 || !isElementNode(node)) return false;
  if (Array.isArray(node)) {
    const index = node.indexOf(target);
    if (index !== -1) {
      node.splice(index + 1, 0, section);
      return true;
    }
    return node.some((child) => placeAfter(child, target, section, depth + 1));
  }
  const { props } = node;
  if (!props) return false;
  if (props.children === target) {
    props.children = [target, section];
    return true;
  }
  return placeAfter(props.children, target, section, depth + 1);
}
function wrapWithSection(group, section) {
  try {
    const original = { ...group };
    group.type = import_react2.Fragment;
    group.props = { children: [original, section] };
    return true;
  } catch (e) {
    return false;
  }
}
function sectionRows(result, Group) {
  var _a, _b;
  const existing = findElement(result, (element) => element.key === UNBOUND_SECTION_KEY);
  if (existing) return (_a = existing.props) == null ? void 0 : _a.children;
  const group = findElement(result, isActionSheetRowGroup);
  if (!group) return void 0;
  const children = [];
  const section = (0, import_react2.createElement)(Group, { key: UNBOUND_SECTION_KEY, hasIcons: true, children });
  if (placeAfter(result, group, section) || wrapWithSection(group, section)) return children;
  return Array.isArray((_b = group.props) == null ? void 0 : _b.children) ? group.props.children : void 0;
}

// unbound:packages/plugins-shared/src/action-sheets/sheet-rows.ts
var import_api6 = require("@unbound-app/api");
var import_react3 = require("react");
function insertSheetRows(result, specs) {
  if (!specs.length) return;
  const ActionSheetRow = getActionSheetRow();
  const rows = sectionRows(result, ActionSheetRow.Group);
  if (!rows) return;
  for (const spec of specs) {
    if (rows.some((row) => isElementNode(row) && row.key === spec.key)) {
      continue;
    }
    const icon2 = import_api6.assets.getIdByName(spec.icon);
    rows.push(
      (0, import_react3.createElement)(ActionSheetRow, {
        key: spec.key,
        label: spec.label,
        icon: icon2 ? (0, import_react3.createElement)(ActionSheetRow.Icon, { source: icon2 }) : void 0,
        onPress: spec.onPress
      })
    );
  }
}

// unbound:packages/plugins-shared/src/profile/about-section.ts
var import_react4 = require("react");
var import_react_native = require("react-native");
var import_components2 = require("@unbound-app/api/metro/components");
var import_api7 = require("@unbound-app/api");
var ROW = { flexDirection: "row", alignItems: "center", columnGap: 6 };
var HEADING_SPACING = 8;
function iconComponent(name) {
  var _a;
  return (_a = import_api7.metro.findByProps(name)) == null ? void 0 : _a[name];
}
function AboutSection({
  title,
  icon: icon2,
  children,
  onPress,
  link = false,
  accessibilityHint
}) {
  const Icon = icon2 ? iconComponent(icon2) : void 0;
  const row = (0, import_react4.createElement)(
    import_react_native.View,
    { style: ROW },
    Icon ? (0, import_react4.createElement)(Icon, { size: "xs" }) : null,
    (0, import_react4.createElement)(
      import_components2.Discord.Text,
      { variant: "body-md/normal", color: link ? "text-link" : "text-default" },
      children
    )
  );
  return (0, import_react4.createElement)(
    import_react_native.View,
    null,
    (0, import_react4.createElement)(
      import_components2.Discord.Text,
      {
        accessibilityRole: "header",
        variant: "body-sm/semibold",
        color: "user-profile-about-me-heading-text",
        style: { marginBottom: HEADING_SPACING }
      },
      title
    ),
    onPress ? (0, import_react4.createElement)(
      import_react_native.Pressable,
      { accessibilityRole: "button", accessibilityHint, onPress },
      row
    ) : row
  );
}

// unbound:packages/plugins-shared/src/values/as-id.ts
function asId(value) {
  return typeof value === "string" && value ? value : void 0;
}

// unbound:packages/plugins/reviewdb/src/patches.tsx
var import_api18 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/action-sheets/open-sheet.ts
var import_api8 = require("@unbound-app/api");
function openSheet(key, Sheet, props) {
  const { ActionSheets } = import_api8.metro.api;
  ActionSheets.openLazy(Promise.resolve({ default: Sheet }), key, {
    ...props,
    onClose: () => ActionSheets.hideActionSheet(key)
  });
}

// unbound:packages/plugins/reviewdb/src/components/reviews-sheet.tsx
var import_react_native5 = require("react-native");
var import_components8 = require("@unbound-app/api/metro/components");
var import_react7 = require("react");

// unbound:packages/plugins/reviewdb/src/components/review-composer.tsx
var import_components4 = require("@unbound-app/api/metro/components");
var import_react_native2 = require("react-native");
var import_react5 = require("react");

// unbound:packages/plugins/reviewdb/src/components/reviews-sheet.style.ts
var import_components3 = require("@unbound-app/api/metro/components");
var reviews_sheet_style_default = import_components3.Discord.createStyles(() => ({
  list: { paddingHorizontal: 16, paddingBottom: 32, rowGap: 8 },
  empty: { alignItems: "center", rowGap: 4, paddingVertical: 24 },
  composer: { rowGap: 12, paddingTop: 8 }
}));

// unbound:packages/plugins/reviewdb/src/components/review-composer.tsx
function textOf(change) {
  return typeof change === "string" ? change : change.nativeEvent.text;
}
function ReviewComposer({ discordId, name, isUpdate, onSubmitted }) {
  const styles = reviews_sheet_style_default();
  const [comment, setComment] = (0, import_react5.useState)("");
  const [submitting, setSubmitting] = (0, import_react5.useState)(false);
  const trimmed = comment.trim();
  async function submit() {
    if (!trimmed) return;
    setSubmitting(true);
    try {
      if (await addReview(discordId, trimmed)) {
        setComment("");
        onSubmitted();
      }
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ React.createElement(import_react_native2.View, { style: styles.composer }, /* @__PURE__ */ React.createElement(
    import_components4.Discord.TextArea,
    {
      label: isUpdate ? messages.UPDATE_YOUR_REVIEW : messages.LEAVE_A_REVIEW,
      description: isUpdate ? messages.UPDATE_REPLACES : void 0,
      placeholder: isUpdate ? format("UPDATE_PLACEHOLDER", { name }) : format("REVIEW_PLACEHOLDER", { name }),
      maxLength: COMMENT_MAX_LENGTH,
      value: comment,
      onChange: (change) => setComment(textOf(change))
    }
  ), /* @__PURE__ */ React.createElement(
    import_components4.Discord.Button,
    {
      text: isUpdate ? messages.UPDATE_REVIEW : messages.SUBMIT_REVIEW,
      disabled: !trimmed,
      loading: submitting,
      onPress: () => void submit()
    }
  ));
}
var review_composer_default = ReviewComposer;

// unbound:packages/plugins/reviewdb/src/lib/modules.ts
var import_api10 = require("@unbound-app/api");
var RelationshipStore = import_api10.flux.getStore("Relationship");
var UserStore = import_api10.flux.getStore("User");

// unbound:packages/plugins/reviewdb/src/components/review-item.tsx
var import_components7 = require("@unbound-app/api/metro/components");
var import_api13 = require("@unbound-app/api");
var import_react_native4 = require("react-native");
var import_react6 = require("react");

// unbound:packages/plugins/reviewdb/src/components/review-item.style.ts
var import_components5 = require("@unbound-app/api/metro/components");
var import_api11 = require("@unbound-app/api");
var review_item_style_default = import_components5.Discord.createStyles(() => {
  const { colors } = import_api11.metro.common.Theme;
  return {
    row: { flexDirection: "row", columnGap: 12, paddingVertical: 8 },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors == null ? void 0 : colors.BACKGROUND_MOD_SUBTLE
    },
    body: { flex: 1, rowGap: 2 },
    header: { flexDirection: "row", alignItems: "center", columnGap: 6, flexWrap: "wrap" },
    name: { flexShrink: 1 },
    footer: { flexDirection: "row", alignItems: "center", columnGap: 16, marginTop: 6 },
    vote: { flexDirection: "row", alignItems: "center", columnGap: 4 },
    idle: { color: colors == null ? void 0 : colors.INTERACTIVE_ICON_DEFAULT },
    upvoted: { color: colors == null ? void 0 : colors.TEXT_FEEDBACK_POSITIVE },
    downvoted: { color: colors == null ? void 0 : colors.TEXT_FEEDBACK_CRITICAL }
  };
});

// unbound:packages/plugins/reviewdb/src/components/vote-controls.tsx
var import_components6 = require("@unbound-app/api/metro/components");
var import_react_native3 = require("react-native");
var import_api12 = require("@unbound-app/api");
function icon(name) {
  var _a;
  return (_a = import_api12.metro.findByProps(name)) == null ? void 0 : _a[name];
}
function VoteControls({ vote, score, busy, onVote }) {
  const styles = review_item_style_default();
  const Up = icon("ThumbsUpIcon");
  const Down = icon("ThumbsDownIcon");
  return /* @__PURE__ */ React.createElement(import_react_native3.View, { style: styles.footer }, /* @__PURE__ */ React.createElement(
    import_react_native3.Pressable,
    {
      accessibilityRole: "button",
      disabled: busy,
      hitSlop: 8,
      onPress: () => onVote(true),
      style: styles.vote
    },
    Up ? /* @__PURE__ */ React.createElement(Up, { size: "xs", color: (vote === true ? styles.upvoted : styles.idle).color }) : null,
    /* @__PURE__ */ React.createElement(
      import_components6.Discord.Text,
      {
        variant: "body-sm/semibold",
        color: vote === true ? "text-feedback-positive" : "text-muted"
      },
      String(score)
    )
  ), /* @__PURE__ */ React.createElement(
    import_react_native3.Pressable,
    {
      accessibilityRole: "button",
      disabled: busy,
      hitSlop: 8,
      onPress: () => onVote(false),
      style: styles.vote
    },
    Down ? /* @__PURE__ */ React.createElement(
      Down,
      {
        size: "xs",
        color: (vote === false ? styles.downvoted : styles.idle).color
      }
    ) : null
  ));
}
var vote_controls_default = VoteControls;

// unbound:packages/plugins/reviewdb/src/lib/permissions.ts
function getReviewPermissions(review, profileId, viewer) {
  const vote = review.id !== 0;
  if (viewer.id === void 0) {
    return { vote, delete: false, report: false, block: false };
  }
  const isAuthor = review.sender.discordID === viewer.id;
  const isOwnProfile = profileId === viewer.id;
  return {
    vote,
    delete: isOwnProfile || isAuthor || viewer.isAdmin,
    report: !isAuthor,
    block: isOwnProfile && !isAuthor
  };
}

// unbound:packages/plugins/reviewdb/src/components/review-item.tsx
function ReviewItem({ review, profileId, hideTimestamps, onChanged }) {
  var _a, _b, _c, _d, _e, _f;
  const styles = review_item_style_default();
  const [expanded, setExpanded] = (0, import_react6.useState)(false);
  const [busy, setBusy] = (0, import_react6.useState)(false);
  const [vote, setVote] = (0, import_react6.useState)((_a = review.userVote) != null ? _a : null);
  const [score, setScore] = (0, import_react6.useState)((_b = review.score) != null ? _b : 0);
  const myId = (_c = UserStore.getCurrentUser()) == null ? void 0 : _c.id;
  const account = getCurrentUser();
  const author = review.sender.discordID;
  const isAuthorBlocked = (_e = (_d = account == null ? void 0 : account.blockedUsers) == null ? void 0 : _d.includes(author)) != null ? _e : false;
  const can = getReviewPermissions(review, profileId, {
    id: myId,
    isAdmin: (account == null ? void 0 : account.type) === 1 /* Admin */
  });
  const comment = (_f = review.comment) != null ? _f : "";
  const isLong = comment.length > COMMENT_PREVIEW_LENGTH;
  const showTimestamp = !hideTimestamps && review.timestamp > 0;
  async function run(action) {
    if (busy) return;
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
    }
  }
  function handleVote(isUpvote) {
    void run(async () => {
      if (author === myId) {
        import_api13.toasts.show({ title: messages.REVIEWDB, content: messages.OWN_REVIEW_VOTE });
        return;
      }
      const change = changeVote(vote, isUpvote);
      if (!await setReviewVote(review.id, change.vote)) return;
      setVote(change.vote);
      setScore((current) => current + change.delta);
    });
  }
  async function confirmDelete() {
    const confirmed = await import_api13.dialogs.confirm("DELETE_REVIEW", {
      body: "DELETE_REVIEW_BODY",
      confirm: "DELETE_REVIEW",
      destructive: true
    });
    if (confirmed && await deleteReview(review.id)) onChanged();
  }
  function openActions() {
    const options = [
      can.report && {
        label: messages.REPORT,
        icon: import_api13.assets.getIdByName("FlagIcon"),
        onPress: () => void run(() => reportReview(review.id))
      },
      can.block && {
        label: isAuthorBlocked ? messages.UNBLOCK_USER : messages.BLOCK_USER,
        icon: import_api13.assets.getIdByName("DenyIcon"),
        onPress: () => void run(async () => {
          await setUserBlocked(author, !isAuthorBlocked);
          onChanged();
        })
      },
      can.delete && {
        label: messages.DELETE_REVIEW,
        icon: import_api13.assets.getIdByName("TrashIcon"),
        isDestructive: true,
        onPress: () => void run(confirmDelete)
      }
    ].filter(Boolean);
    if (!options.length) return;
    import_components7.Discord.showSimpleActionSheet({
      key: "reviewdb-review-actions",
      header: { title: review.sender.username },
      options
    });
  }
  return /* @__PURE__ */ React.createElement(import_react_native4.Pressable, { delayLongPress: 350, onLongPress: openActions, style: styles.row }, /* @__PURE__ */ React.createElement(import_react_native4.Image, { source: { uri: review.sender.profilePhoto }, style: styles.avatar }), /* @__PURE__ */ React.createElement(import_react_native4.View, { style: styles.body }, /* @__PURE__ */ React.createElement(import_react_native4.View, { style: styles.header }, /* @__PURE__ */ React.createElement(
    import_components7.Discord.Text,
    {
      variant: "body-md/semibold",
      color: "text-strong",
      numberOfLines: 1,
      style: styles.name
    },
    review.sender.username
  ), isAuthorBlocked ? /* @__PURE__ */ React.createElement(import_components7.Discord.Badge, { type: { text: messages.BLOCKED } }) : null, showTimestamp ? /* @__PURE__ */ React.createElement(import_components7.Discord.Text, { variant: "body-xs/medium", color: "text-muted" }, new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(
    review.timestamp * 1e3
  )) : null), /* @__PURE__ */ React.createElement(import_components7.Discord.Text, { variant: "body-md/normal", color: "text-default" }, isLong && !expanded ? `${comment.slice(0, COMMENT_PREVIEW_LENGTH)}\u2026` : comment), isLong ? /* @__PURE__ */ React.createElement(import_react_native4.Pressable, { hitSlop: 6, onPress: () => setExpanded((value) => !value) }, /* @__PURE__ */ React.createElement(import_components7.Discord.Text, { variant: "body-sm/semibold", color: "text-link" }, expanded ? messages.SHOW_LESS : messages.READ_MORE)) : null, can.vote ? /* @__PURE__ */ React.createElement(vote_controls_default, { vote, score, busy, onVote: handleVote }) : null));
}
var review_item_default = ReviewItem;

// unbound:packages/plugins-shared/src/oauth/authorize.ts
var import_api15 = require("@unbound-app/api");
function authorize({
  clientId,
  redirectUri,
  scopes,
  state
}) {
  return new Promise((resolve) => {
    import_api15.metro.api.OAuth2.openOAuth2Modal({
      clientId,
      redirectUri,
      scopes,
      state,
      responseType: "code",
      permissions: /* @__PURE__ */ BigInt("0"),
      cancelCompletesFlow: false,
      callback: ({ location, canceled }) => {
        resolve(canceled || !location ? void 0 : location);
      },
      onClose: () => resolve(void 0)
    });
  });
}

// unbound:packages/plugins-shared/src/oauth/query.ts
function readQuery(location) {
  var _a, _b;
  const query = (_b = (_a = location.split("#")[0]) == null ? void 0 : _a.split("?")[1]) != null ? _b : "";
  const params = {};
  for (const pair of query.split("&")) {
    const [key = "", value = ""] = pair.split("=");
    const name = decodeURIComponent(key);
    if (name && !(name in params)) {
      params[name] = decodeURIComponent(value.replace(/\+/g, " "));
    }
  }
  return params;
}

// unbound:packages/plugins/reviewdb/src/lib/login.ts
var import_api16 = require("@unbound-app/api");
function notify(content) {
  import_api16.toasts.show({ title: messages.REVIEWDB, content });
}
async function finishLogin(location) {
  const { error, error_description: description } = readQuery(location);
  if (error) {
    if (error !== "access_denied") notify(description != null ? description : error);
    return false;
  }
  if (!location.startsWith(AUTH_REDIRECT_URI)) return false;
  const response = await fetch(`${location}&clientMod=enmity`, {
    headers: { Accept: "application/json" }
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    notify(typeof (payload == null ? void 0 : payload.message) === "string" ? payload.message : messages.LOGIN_FAILED);
    return false;
  }
  if (typeof (payload == null ? void 0 : payload.token) !== "string") {
    notify(messages.LOGIN_INVALID_PAYLOAD);
    return false;
  }
  settings.token = payload.token;
  notify(messages.LOGIN_SUCCESS);
  return true;
}
async function signIn(onSuccess) {
  try {
    const location = await authorize({
      clientId: "915703782174752809",
      redirectUri: AUTH_REDIRECT_URI,
      scopes: ["identify"]
    });
    if (location && await finishLogin(location)) onSuccess == null ? void 0 : onSuccess();
  } catch (error) {
    notify(error instanceof Error ? error.message : messages.AUTHORIZATION_FAILED);
  }
}

// unbound:packages/plugins/reviewdb/src/components/reviews-sheet.tsx
function ReviewsSheet({ discordId, name, server = false, onClose }) {
  var _a, _b, _c, _d;
  const hideSystemReviews = useSetting("hideSystemReviews");
  const styles = reviews_sheet_style_default();
  const [data, setData] = (0, import_react7.useState)(null);
  const [loading, setLoading] = (0, import_react7.useState)(true);
  const myId = (_a = UserStore.getCurrentUser()) == null ? void 0 : _a.id;
  const authorized = Boolean(useSetting("token"));
  const hideBlockedUsers = useSetting("hideBlockedUsers");
  const hideTimestamps = useSetting("hideTimestamps");
  const isOwnProfile = discordId === myId;
  const load = (0, import_react7.useCallback)(
    async (offset) => {
      setLoading(true);
      const page = await getReviews(discordId, offset);
      setData(
        (previous) => offset && previous ? { ...page, reviews: [...previous.reviews, ...page.reviews] } : page
      );
      setLoading(false);
    },
    [discordId]
  );
  (0, import_react7.useEffect)(() => {
    void load(0);
  }, [load]);
  function refetch() {
    void load(0);
  }
  function startSignIn() {
    onClose();
    void signIn(() => openReviewsSheet(discordId, name));
  }
  const reviews = ((_b = data == null ? void 0 : data.reviews) != null ? _b : []).filter(
    (review) => {
      var _a2, _b2;
      return (!hideBlockedUsers || !((_b2 = (_a2 = RelationshipStore).isBlocked) == null ? void 0 : _b2.call(_a2, review.sender.discordID))) && (!hideSystemReviews || review.type !== 3 /* System */);
    }
  );
  const hasOwnReview = reviews.some((review) => review.sender.discordID === myId);
  const systemReviews = ((_c = data == null ? void 0 : data.reviews) != null ? _c : []).filter(
    (review) => review.type === 3 /* System */ && !hideSystemReviews
  );
  const userReviews = reviews.filter((review) => review.type !== 3 /* System */);
  return /* @__PURE__ */ React.createElement(import_components8.Discord.ActionSheet, { startExpanded: true }, /* @__PURE__ */ React.createElement(
    import_components8.Discord.BottomSheetTitleHeader,
    {
      title: format(server ? "SERVER_REVIEWS_FOR" : "REVIEWS_FOR", { name }),
      subtitle: format("REVIEW_COUNT", {
        count: (_d = data == null ? void 0 : data.reviewCount) != null ? _d : userReviews.length
      })
    }
  ), /* @__PURE__ */ React.createElement(import_react_native5.ScrollView, { contentContainerStyle: styles.list, keyboardShouldPersistTaps: "handled" }, systemReviews.map((review) => /* @__PURE__ */ React.createElement(
    import_components8.Discord.InlineNotice,
    {
      key: review.id,
      type: "info",
      title: review.sender.username,
      message: review.comment
    }
  )), loading ? /* @__PURE__ */ React.createElement(import_react_native5.ActivityIndicator, null) : null, !loading && !userReviews.length ? /* @__PURE__ */ React.createElement(import_react_native5.View, { style: styles.empty }, /* @__PURE__ */ React.createElement(import_components8.Discord.Text, { variant: "heading-md/semibold", color: "text-strong" }, messages.NO_REVIEWS), /* @__PURE__ */ React.createElement(import_components8.Discord.Text, { variant: "body-sm/normal", color: "text-muted" }, messages.NO_REVIEWS_SUBTITLE)) : null, userReviews.map((review) => /* @__PURE__ */ React.createElement(
    review_item_default,
    {
      key: review.id,
      review,
      profileId: discordId,
      hideTimestamps,
      onChanged: refetch
    }
  )), (data == null ? void 0 : data.hasNextPage) && !loading ? /* @__PURE__ */ React.createElement(
    import_components8.Discord.Button,
    {
      text: messages.LOAD_MORE,
      variant: "secondary",
      onPress: () => void load(data.reviews.length)
    }
  ) : null, !isOwnProfile && authorized ? /* @__PURE__ */ React.createElement(
    review_composer_default,
    {
      discordId,
      name,
      isUpdate: hasOwnReview,
      onSubmitted: refetch
    }
  ) : null, !isOwnProfile && !authorized ? /* @__PURE__ */ React.createElement(
    import_components8.Discord.Button,
    {
      text: messages.SIGN_IN_TO_REVIEW,
      variant: "secondary",
      onPress: startSignIn
    }
  ) : null));
}
function openReviewsSheet(discordId, name, server = false) {
  openSheet(`unbound-reviewdb-${discordId}-${Date.now()}`, ReviewsSheet, {
    discordId,
    name,
    server
  });
}

// unbound:packages/plugins/reviewdb/src/patches.tsx
function openReviews(userId) {
  var _a, _b;
  const user = UserStore.getUser(userId);
  openReviewsSheet(userId, (_b = (_a = user == null ? void 0 : user.globalName) != null ? _a : user == null ? void 0 : user.username) != null ? _b : messages.USER);
}
function patchUserProfileCard() {
  const found = patchAboutCard({
    key: "reviewdb-reviews",
    render: ({ userId }) => /* @__PURE__ */ React.createElement(
      AboutSection,
      {
        title: messages.REVIEWS_TITLE,
        icon: "StarIcon",
        link: true,
        onPress: () => openReviews(userId)
      },
      messages.VIEW_REVIEWS
    )
  });
  if (!found) logger.warn("Reviews section skipped: Discord moved UserProfileAboutMeCard.");
}
var GuildStore = import_api18.flux.getStore("Guild");
function openGuildReviews(guildId) {
  var _a, _b;
  openReviewsSheet(guildId, (_b = (_a = GuildStore.getGuild(guildId)) == null ? void 0 : _a.name) != null ? _b : messages.SERVER_REVIEWS, true);
}
function guildSheetId(key, props) {
  var _a, _b, _c;
  if (!/^GuildActionSheet:/i.test(key)) return void 0;
  return (_c = (_b = asId((_a = props.guild) == null ? void 0 : _a.id)) != null ? _b : asId(props.guildId)) != null ? _c : asId(key.slice(key.indexOf(":") + 1));
}
function patchGuildSheet() {
  const { ActionSheets } = import_api18.metro.api;
  if (!ActionSheets) {
    logger.warn("Server Reviews row skipped: Discord moved its action sheets.");
    return;
  }
  let open;
  const { render } = createSheetRenderer(import_api18.patcher, (result) => {
    const current = open;
    if (!current) return;
    insertSheetRows(result, [
      {
        key: "reviewdb-server-reviews",
        label: messages.SERVER_REVIEWS,
        icon: "StarIcon",
        onPress: () => {
          ActionSheets.hideActionSheet(current.key);
          openGuildReviews(current.guildId);
        }
      }
    ]);
  });
  patchLazySheets(import_api18.patcher, ActionSheets, (key, props) => {
    const guildId = guildSheetId(key, props);
    open = guildId ? { key, guildId } : void 0;
    return guildId ? render : void 0;
  });
}
function patchGuildMenu() {
  const ContextMenus = import_api18.metro.findByProps(
    "showContextMenu",
    "hideContextMenu"
  );
  const Icons = import_api18.metro.findByProps("StarIcon");
  if (!ContextMenus || !Icons) {
    logger.warn("Server Reviews item skipped: Discord moved showContextMenu or StarIcon.");
    return;
  }
  import_api18.patcher.before(ContextMenus, "showContextMenu", ({ args: [menu] }) => {
    const guildId = asId(menu == null ? void 0 : menu.key);
    if (!menu || !Array.isArray(menu.items) || !guildId || !GuildStore.getGuild(guildId))
      return;
    if (menu.items.some((item) => item.label === messages.SERVER_REVIEWS)) return;
    menu.items.push({
      label: messages.SERVER_REVIEWS,
      IconComponent: Icons.StarIcon,
      action: () => {
        ContextMenus.hideContextMenu();
        openGuildReviews(guildId);
      }
    });
  });
}

// unbound:packages/plugins/reviewdb/src/index.tsx
function start() {
  void notifyNewReviews();
  patchUserProfileCard();
  patchGuildSheet();
  patchGuildMenu();
}
function stop() {
  import_api19.patcher.unpatchAll();
}

// zc-virtual:zc-entry:reviewdb
var import_runtime3 = require("@unbound-app/runtime");

// unbound:packages/plugins/reviewdb/src/actions.ts
var actions_exports = {};
__export(actions_exports, {
  authorize: () => authorize2,
  manageBlockedUsers: () => manageBlockedUsers,
  openSupportServer: () => openSupportServer,
  openWebsite: () => openWebsite,
  viewMyReviews: () => viewMyReviews
});
var import_api22 = require("@unbound-app/api");

// unbound:packages/plugins-shared/src/entities/entity-row.tsx
var import_components10 = require("@unbound-app/api/metro/components");
var import_api20 = require("@unbound-app/api");
var import_react_native6 = require("react-native");

// unbound:packages/plugins-shared/src/entities/entity-row.style.ts
var import_components9 = require("@unbound-app/api/metro/components");
var entity_row_style_default = import_components9.Discord.createStyles({
  // A server icon is a rounded square in Discord's lists, at the small avatar's size.
  guildIcon: {
    width: 24,
    height: 24,
    borderRadius: 8
  }
});

// unbound:packages/plugins-shared/src/entities/entity-row.tsx
function EntityRow({ entity, id, unknownLabel, onPress, trailing }) {
  var _a;
  const styles = entity_row_style_default();
  const { Avatar, AvatarSizes } = import_components10.Avatars;
  function icon2() {
    var _a2;
    if ((entity == null ? void 0 : entity.kind) === "user" && entity.image) {
      return /* @__PURE__ */ React.createElement(Avatar, { source: { uri: entity.image }, size: AvatarSizes.SMALL });
    }
    if (entity == null ? void 0 : entity.image) {
      return /* @__PURE__ */ React.createElement(import_react_native6.Image, { source: { uri: entity.image }, style: styles.guildIcon });
    }
    return /* @__PURE__ */ React.createElement(import_components10.Discord.TableRow.Icon, { source: import_api20.assets.getIdByName((_a2 = entity == null ? void 0 : entity.icon) != null ? _a2 : "ServerIcon") });
  }
  return /* @__PURE__ */ React.createElement(
    import_components10.Discord.TableRow,
    {
      label: (_a = entity == null ? void 0 : entity.name) != null ? _a : id,
      subLabel: entity ? entity.detail : unknownLabel,
      labelLineClamp: 1,
      subLabelLineClamp: 1,
      icon: icon2(),
      arrow: Boolean(onPress) && !trailing,
      trailing,
      onPress
    }
  );
}
var entity_row_default = EntityRow;

// unbound:packages/plugins/reviewdb/src/components/blocked-users-sheet.tsx
var import_components12 = require("@unbound-app/api/metro/components");
var import_react_native7 = require("react-native");
var import_react8 = require("react");

// unbound:packages/plugins/reviewdb/src/components/blocked-users-sheet.style.ts
var import_components11 = require("@unbound-app/api/metro/components");
var blocked_users_sheet_style_default = import_components11.Discord.createStyles({
  body: {
    gap: 16,
    paddingTop: 8,
    paddingBottom: 16
  },
  note: {
    textAlign: "center",
    paddingVertical: 12
  }
});

// unbound:packages/plugins/reviewdb/src/components/blocked-users-sheet.tsx
function BlockedUsersSheet() {
  const styles = blocked_users_sheet_style_default();
  const { ActionSheet, BottomSheetTitleHeader } = import_components12.BottomSheets;
  const { BottomSheetScrollView: ScrollView2 } = import_components12.GorhomSheet;
  const [users, setUsers] = (0, import_react8.useState)(null);
  const [busyId, setBusyId] = (0, import_react8.useState)(null);
  (0, import_react8.useEffect)(() => {
    void getBlockedUsers().then(setUsers);
  }, []);
  async function unblock(userId) {
    if (busyId) return;
    setBusyId(userId);
    try {
      await setUserBlocked(userId, false);
      setUsers((current) => {
        var _a;
        return (_a = current == null ? void 0 : current.filter((user) => user.discordID !== userId)) != null ? _a : null;
      });
    } finally {
      setBusyId(null);
    }
  }
  return /* @__PURE__ */ React.createElement(ActionSheet, { scrollable: true }, /* @__PURE__ */ React.createElement(BottomSheetTitleHeader, { title: messages.BLOCKED_USERS }), /* @__PURE__ */ React.createElement(ScrollView2, { contentContainerStyle: styles.body }, users === null ? /* @__PURE__ */ React.createElement(import_react_native7.ActivityIndicator, { style: styles.note }) : null, (users == null ? void 0 : users.length) ? /* @__PURE__ */ React.createElement(import_components12.Discord.TableRowGroup, { hasIcons: true }, users.map((user) => /* @__PURE__ */ React.createElement(
    entity_row_default,
    {
      key: user.discordID,
      entity: {
        kind: "user",
        id: user.discordID,
        name: user.username,
        image: user.profilePhoto
      },
      id: user.discordID,
      unknownLabel: user.discordID,
      trailing: /* @__PURE__ */ React.createElement(
        import_components12.Discord.Button,
        {
          text: messages.UNBLOCK,
          variant: "destructive",
          size: "sm",
          loading: busyId === user.discordID,
          disabled: Boolean(busyId),
          onPress: () => void unblock(user.discordID)
        }
      )
    }
  ))) : null, (users == null ? void 0 : users.length) === 0 ? /* @__PURE__ */ React.createElement(import_components12.Discord.Text, { variant: "body-sm/medium", color: "text-muted", style: styles.note }, messages.NO_BLOCKED_USERS) : null));
}
function openBlockedUsersSheet() {
  openSheet(`unbound-reviewdb-blocked-${Date.now()}`, BlockedUsersSheet, {});
}

// unbound:packages/plugins/reviewdb/src/actions.ts
async function authorize2() {
  await signIn();
}
function viewMyReviews() {
  var _a;
  const myId = (_a = UserStore.getCurrentUser()) == null ? void 0 : _a.id;
  if (myId) openReviewsSheet(myId, messages.YOU);
}
function manageBlockedUsers() {
  openBlockedUsersSheet();
}
async function openWebsite() {
  await import_api22.metro.api.Linking.openURL(WEBSITE_URL);
}
async function openSupportServer() {
  await import_api22.metro.api.Linking.openURL(SUPPORT_SERVER_URL);
}

// zc-virtual:zc-entry:reviewdb
var SettingsPanel = (0, import_runtime3.makeSettingsPanel)(settings, settings_default, messages, actions_exports);
