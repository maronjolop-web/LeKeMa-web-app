self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/pages/index.js"
  ],
  "/_error": [
    "static/chunks/pages/_error.js"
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
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/",
    "/_app",
    "/_error",
    "/classrooms",
    "/classrooms/[id]",
    "/leaderboard",
    "/lessons/[id]",
    "/login",
    "/quiz/[id]"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()