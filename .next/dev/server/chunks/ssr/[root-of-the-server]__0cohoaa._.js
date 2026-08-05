module.exports = [
"[externals]/react [external] (react, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("react", () => require("react"));

module.exports = mod;
}),
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/locales/en.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "Modern, interactive chemistry learning.",
        "startLearning": "Start Learning",
        "takeQuiz": "Take a Quiz",
        "open": "Open",
        "leaderboard": "Leaderboard"
    },
    "nav": {
        "home": "Home",
        "lessons": "Lessons",
        "leaderboard": "Leaderboard",
        "login": "Login"
    },
    "login": {
        "title": "Sign In",
        "username": "Name",
        "signIn": "Sign in"
    },
    "lessons": {
        "atoms": {
            "title": "Atoms & Molecules"
        },
        "periodic": {
            "title": "Periodic Table"
        },
        "commonDesc": "Short interactive lessons with examples."
    },
    "elements": {
        "H": "Hydrogen — lightest element",
        "O": "Oxygen — supports combustion",
        "C": "Carbon — basis of organic chemistry",
        "N": "Nitrogen — common atmospheric gas"
    },
    "quiz": {
        "noQuiz": "No quiz found."
    },
    "leaderboard": {
        "title": "Leaderboard"
    }
};
}),
"[project]/locales/hil.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "Modern nga interaktibo nga pagtuon sang kimika.",
        "startLearning": "Sugdi",
        "takeQuiz": "Kuhaa ang Quiz",
        "open": "Buksan",
        "leaderboard": "Leaderboard"
    },
    "nav": {
        "home": "Balay",
        "lessons": "Leccion",
        "leaderboard": "Leaderboard",
        "login": "Login"
    },
    "login": {
        "title": "Mag-login",
        "username": "Ngaran",
        "signIn": "Login"
    },
    "lessons": {
        "atoms": {
            "title": "Atoms kag Molecules"
        },
        "periodic": {
            "title": "Periodic Table"
        },
        "commonDesc": "Mabungahon nga interaktibo nga leksiyon."
    },
    "elements": {
        "H": "Hydrogen — pinaka-magaan nga elemento",
        "O": "Oxygen — naga-suporta sang pagkasunog",
        "C": "Carbon — base sang organiko nga kimika",
        "N": "Nitrogen — kasagarang gas sa kalibutan"
    },
    "quiz": {
        "noQuiz": "Wala sang quiz."
    },
    "leaderboard": {
        "title": "Leaderboard"
    }
};
}),
"[project]/locales/tl.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "Makabagong interaktibong pag-aaral ng kimika.",
        "startLearning": "Magsimula",
        "takeQuiz": "Kumuha ng Pagsusulit",
        "open": "Buksan",
        "leaderboard": "Leaderboard"
    },
    "nav": {
        "home": "Bahay",
        "lessons": "Aralin",
        "leaderboard": "Leaderboard",
        "login": "Mag-login"
    },
    "login": {
        "title": "Mag-sign In",
        "username": "Pangalan",
        "signIn": "Mag-sign in"
    },
    "lessons": {
        "atoms": {
            "title": "Atomo at Molekula"
        },
        "periodic": {
            "title": "Periodic Table"
        },
        "commonDesc": "Maikling interaktibong aralin."
    },
    "elements": {
        "H": "Hydrogen — pinakamagaan",
        "O": "Oxygen — sumusuporta sa pagsunog",
        "C": "Carbon — base ng organikong kimika",
        "N": "Nitrogen — karaniwang gas sa atmospera"
    },
    "quiz": {
        "noQuiz": "Walang quiz."
    },
    "leaderboard": {
        "title": "Leaderboard"
    }
};
}),
"[project]/pages/_app.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthContext",
    ()=>AuthContext,
    "I18nContext",
    ()=>I18nContext,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$en$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/en.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$tl$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/tl.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$hil$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/hil.json.[json].cjs [ssr] (ecmascript)");
;
;
;
;
;
;
const I18nContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])();
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])();
function loadCurrentUser() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
function MyApp({ Component, pageProps }) {
    const [locale, setLocale] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('en');
    const translations = {
        en: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$en$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        tl: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$tl$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        hil: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$hil$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"]
    };
    const t = (key)=>{
        const parts = key.split('.');
        let cur = translations[locale];
        for (const p of parts){
            cur = cur?.[p];
            if (!cur) return key;
        }
        return cur;
    };
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(()=>loadCurrentUser());
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const handler = ()=>setUser(loadCurrentUser());
        window.addEventListener('storage', handler);
        return ()=>window.removeEventListener('storage', handler);
    }, []);
    const login = (u)=>{
        localStorage.setItem('le_kema_user', JSON.stringify(u));
        setUser(u);
    };
    const logout = ()=>{
        localStorage.removeItem('le_kema_user');
        setUser(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(I18nContext.Provider, {
        value: {
            locale,
            setLocale,
            t
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(AuthContext.Provider, {
            value: {
                user,
                login,
                logout
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Component, {
                ...pageProps
            }, void 0, false, {
                fileName: "[project]/pages/_app.js",
                lineNumber: 43,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/pages/_app.js",
            lineNumber: 42,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/pages/_app.js",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = MyApp;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0cohoaa._.js.map