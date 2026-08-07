self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/pages/index.js"
  ],
  "/admin": [
    "static/chunks/pages/admin.js"
  ],
  "/classrooms": [
    "static/chunks/pages/classrooms.js"
  ],
  "/leaderboard": [
    "static/chunks/pages/leaderboard.js"
  ],
  "/lessons/[id]": [
    "static/chunks/pages/lessons/[id].js"
  ],
  "/login": [
    "static/chunks/pages/login.js"
  ],
  "/members": [
    "static/chunks/pages/members.js"
  ],
  "/message-admin": [
    "static/chunks/pages/message-admin.js"
  ],
  "/profile": [
    "static/chunks/pages/profile.js"
  ],
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/",
    "/_app",
    "/_error",
    "/admin",
    "/classrooms",
    "/classrooms/[id]",
    "/leaderboard",
    "/lessons/[id]",
    "/login",
    "/members",
    "/message-admin",
    "/profile",
    "/quiz/[id]"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()