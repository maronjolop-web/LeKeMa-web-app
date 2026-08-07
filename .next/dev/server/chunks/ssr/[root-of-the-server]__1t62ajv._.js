module.exports = [
"[externals]/next/dist/compiled/next-server/pages-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/react [external] (react, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("react", () => require("react"));

module.exports = mod;
}),
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[externals]/react/jsx-runtime [external] (react/jsx-runtime, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("react/jsx-runtime", () => require("react/jsx-runtime"));

module.exports = mod;
}),
"[project]/components/Navbar.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$_app$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/pages/_app.js [ssr] (ecmascript)");
;
;
;
;
function Navbar() {
    const { locale, setLocale, t } = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$_app$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["I18nContext"]);
    const { user, logout } = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$_app$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["AuthContext"]);
    const { theme, setTheme } = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$_app$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["ThemeContext"]);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const links = [
        {
            href: '/',
            label: '🏠 Home'
        },
        {
            href: '/lessons/atoms',
            label: '📚 Lessons'
        },
        {
            href: '/classrooms',
            label: '🏫 Classrooms'
        },
        {
            href: '/members',
            label: '👥 Members'
        },
        {
            href: '/leaderboard',
            label: '🏆 Leaderboard'
        },
        {
            href: '/message-admin',
            label: '💬 Message Admin'
        }
    ];
    if (user && user.role === 'admin') {
        links.push({
            href: '/admin',
            label: '🛡️ Admin'
        });
    }
    const languages = [
        {
            code: 'en',
            label: '🇬🇧 English'
        },
        {
            code: 'ja',
            label: '🇯🇵 Japanese'
        },
        {
            code: 'zh',
            label: '🇨🇳 Chinese'
        },
        {
            code: 'es',
            label: '🇪🇸 Spanish'
        },
        {
            code: 'fr',
            label: '🇫🇷 French'
        },
        {
            code: 'tl',
            label: '🇵🇭 Tagalog'
        },
        {
            code: 'ceb',
            label: '🇵🇭 Bisaya'
        },
        {
            code: 'hil',
            label: '🇵🇭 Hiligaynon'
        }
    ];
    const avatar = user?.avatar || '';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("nav", {
        className: "nav",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "brand",
                children: "LeKeMa"
            }, void 0, false, {
                fileName: "[project]/components/Navbar.js",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "links desktop-links",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        children: t('nav.home')
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/lessons/atoms",
                        children: t('nav.lessons')
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/classrooms",
                        children: "Classrooms"
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/members",
                        children: "Members"
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/leaderboard",
                        children: t('nav.leaderboard')
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/message-admin",
                        children: "💬 Message Admin"
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    user && user.role === 'admin' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/admin",
                        children: "🛡️ Admin"
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 49,
                        columnNumber: 43
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                        value: locale,
                        onChange: (e)=>setLocale(e.target.value),
                        children: languages.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: l.code,
                                children: l.label
                            }, l.code, false, {
                                fileName: "[project]/components/Navbar.js",
                                lineNumber: 51,
                                columnNumber: 31
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/profile",
                                className: "profile-link",
                                children: avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                    src: avatar,
                                    className: "avatar-sm",
                                    alt: "profile"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 56,
                                    columnNumber: 25
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "avatar-sm avatar-placeholder",
                                    children: user.name?.[0]?.toUpperCase() || 'U'
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 56,
                                    columnNumber: 84
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/Navbar.js",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                className: "btn ghost small",
                                onClick: logout,
                                children: "Logout"
                            }, void 0, false, {
                                fileName: "[project]/components/Navbar.js",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/login",
                        className: "btn small",
                        children: t('nav.login')
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 60,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Navbar.js",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                className: "hamburger",
                onClick: ()=>setOpen(!open),
                "aria-label": "Menu",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {}, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {}, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {}, void 0, false, {
                        fileName: "[project]/components/Navbar.js",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Navbar.js",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "dropdown-menu",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "dropdown-scroll",
                    children: [
                        user && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/profile",
                            className: "dropdown-profile",
                            onClick: ()=>setOpen(false),
                            children: [
                                avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                    src: avatar,
                                    className: "avatar-md",
                                    alt: "profile"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 77,
                                    columnNumber: 27
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "avatar-md avatar-placeholder",
                                    children: user.name?.[0]?.toUpperCase() || 'U'
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 77,
                                    columnNumber: 86
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                            children: user.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/Navbar.js",
                                            lineNumber: 79,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "muted small",
                                            children: user.role
                                        }, void 0, false, {
                                            fileName: "[project]/components/Navbar.js",
                                            lineNumber: 80,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 78,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 76,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "dropdown-divider"
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 85,
                            columnNumber: 13
                        }, this),
                        links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: l.href,
                                className: "dropdown-item",
                                onClick: ()=>setOpen(false),
                                children: l.label
                            }, l.href, false, {
                                fileName: "[project]/components/Navbar.js",
                                lineNumber: 88,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "dropdown-divider"
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 93,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "dropdown-theme",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "dropdown-label",
                                    children: "🌓 Theme"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "theme-toggle",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            className: theme === 'light' ? 'theme-btn active' : 'theme-btn',
                                            onClick: ()=>setTheme('light'),
                                            children: "☀️ Light"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Navbar.js",
                                            lineNumber: 99,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            className: theme === 'dark' ? 'theme-btn active' : 'theme-btn',
                                            onClick: ()=>setTheme('dark'),
                                            children: "🌙 Dark"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Navbar.js",
                                            lineNumber: 105,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 96,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "dropdown-locale",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "dropdown-label",
                                    children: "🌐 Language"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 116,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                    value: locale,
                                    onChange: (e)=>setLocale(e.target.value),
                                    children: languages.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                            value: l.code,
                                            children: l.label
                                        }, l.code, false, {
                                            fileName: "[project]/components/Navbar.js",
                                            lineNumber: 118,
                                            columnNumber: 37
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.js",
                                    lineNumber: 117,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 115,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "dropdown-divider"
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 122,
                            columnNumber: 13
                        }, this),
                        user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                            className: "btn ghost small dropdown-item-btn",
                            onClick: ()=>{
                                logout();
                                setOpen(false);
                            },
                            children: "Logout"
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 125,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/login",
                            className: "btn small dropdown-item-btn",
                            onClick: ()=>setOpen(false),
                            children: t('nav.login')
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.js",
                            lineNumber: 127,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Navbar.js",
                    lineNumber: 73,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Navbar.js",
                lineNumber: 72,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Navbar.js",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
}),
"[project]/locales/ceb.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "Moderno ug interaktibo nga pagkat-on sa kemistri.",
        "startLearning": "Sugdi Pagkat-on",
        "takeQuiz": "Pagkuha og Quiz",
        "open": "Ablihi",
        "leaderboard": "Leaderboard"
    },
    "nav": {
        "home": "Balay",
        "lessons": "Mga Leksyon",
        "leaderboard": "Leaderboard",
        "login": "Log-in"
    },
    "login": {
        "title": "Mag-log-in",
        "username": "Ngalan",
        "signIn": "Log-in"
    },
    "lessons": {
        "atoms": {
            "title": "Atomo ug Molekula"
        },
        "periodic": {
            "title": "Periodic Table"
        },
        "commonDesc": "Mubo nga interaktibo nga mga leksyon nga adunay mga pananglitan."
    },
    "elements": {
        "H": "Hydrogen — pinakagaan nga elemento",
        "O": "Oxygen — nagsuporta sa pagsunog",
        "C": "Carbon — base sa organikong kemistri",
        "N": "Nitrogen — kasagarang gas sa atmospera"
    },
    "quiz": {
        "noQuiz": "Wala nakit-an nga quiz."
    },
    "leaderboard": {
        "title": "Leaderboard"
    }
};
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
"[project]/locales/es.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "Aprendizaje de química moderno e interactivo.",
        "startLearning": "Empezar a aprender",
        "takeQuiz": "Hacer un cuestionario",
        "open": "Abrir",
        "leaderboard": "Clasificación"
    },
    "nav": {
        "home": "Inicio",
        "lessons": "Lecciones",
        "leaderboard": "Clasificación",
        "login": "Iniciar sesión"
    },
    "login": {
        "title": "Iniciar sesión",
        "username": "Nombre",
        "signIn": "Iniciar sesión"
    },
    "lessons": {
        "atoms": {
            "title": "Átomos y Moléculas"
        },
        "periodic": {
            "title": "Tabla Periódica"
        },
        "commonDesc": "Lecciones interactivas cortas con ejemplos."
    },
    "elements": {
        "H": "Hidrógeno — elemento más ligero",
        "O": "Oxígeno — soporta la combustión",
        "C": "Carbono — base de la química orgánica",
        "N": "Nitrógeno — gas atmosférico común"
    },
    "quiz": {
        "noQuiz": "No se encontró ningún cuestionario."
    },
    "leaderboard": {
        "title": "Clasificación"
    }
};
}),
"[project]/locales/fr.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "Apprentissage de la chimie moderne et interactif.",
        "startLearning": "Commencer à apprendre",
        "takeQuiz": "Faire un quiz",
        "open": "Ouvrir",
        "leaderboard": "Classement"
    },
    "nav": {
        "home": "Accueil",
        "lessons": "Leçons",
        "leaderboard": "Classement",
        "login": "Connexion"
    },
    "login": {
        "title": "Se connecter",
        "username": "Nom",
        "signIn": "Se connecter"
    },
    "lessons": {
        "atoms": {
            "title": "Atomes et Molécules"
        },
        "periodic": {
            "title": "Tableau Périodique"
        },
        "commonDesc": "Leçons interactives courtes avec exemples."
    },
    "elements": {
        "H": "Hydrogène — élément le plus léger",
        "O": "Oxygène — soutient la combustion",
        "C": "Carbone — base de la chimie organique",
        "N": "Azote — gaz atmosphérique courant"
    },
    "quiz": {
        "noQuiz": "Aucun quiz trouvé."
    },
    "leaderboard": {
        "title": "Classement"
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
"[project]/locales/ja.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "モダンでインタラクティブな化学学習。",
        "startLearning": "学習を始める",
        "takeQuiz": "クイズを受ける",
        "open": "開く",
        "leaderboard": "ランキング"
    },
    "nav": {
        "home": "ホーム",
        "lessons": "レッスン",
        "leaderboard": "ランキング",
        "login": "ログイン"
    },
    "login": {
        "title": "サインイン",
        "username": "名前",
        "signIn": "サインイン"
    },
    "lessons": {
        "atoms": {
            "title": "原子と分子"
        },
        "periodic": {
            "title": "周期表"
        },
        "commonDesc": "例を使った短いインタラクティブなレッスン。"
    },
    "elements": {
        "H": "水素 — 最も軽い元素",
        "O": "酸素 — 燃焼を支える",
        "C": "炭素 — 有機化学の基礎",
        "N": "窒素 — 一般的な大気ガス"
    },
    "quiz": {
        "noQuiz": "クイズが見つかりません。"
    },
    "leaderboard": {
        "title": "ランキング"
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
"[project]/locales/zh.json.[json].cjs [ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "home": {
        "tagline": "现代互动式化学学习。",
        "startLearning": "开始学习",
        "takeQuiz": "参加测验",
        "open": "打开",
        "leaderboard": "排行榜"
    },
    "nav": {
        "home": "首页",
        "lessons": "课程",
        "leaderboard": "排行榜",
        "login": "登录"
    },
    "login": {
        "title": "登录",
        "username": "姓名",
        "signIn": "登录"
    },
    "lessons": {
        "atoms": {
            "title": "原子与分子"
        },
        "periodic": {
            "title": "元素周期表"
        },
        "commonDesc": "带示例的简短互动课程。"
    },
    "elements": {
        "H": "氢 — 最轻的元素",
        "O": "氧 — 支持燃烧",
        "C": "碳 — 有机化学的基础",
        "N": "氮 — 常见大气气体"
    },
    "quiz": {
        "noQuiz": "未找到测验。"
    },
    "leaderboard": {
        "title": "排行榜"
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
    "ThemeContext",
    ()=>ThemeContext,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Navbar$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Navbar.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$en$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/en.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$tl$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/tl.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$hil$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/hil.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$ja$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/ja.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$zh$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/zh.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$es$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/es.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$fr$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/fr.json.[json].cjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$ceb$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/locales/ceb.json.[json].cjs [ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
const I18nContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])();
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])();
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])();
function loadCurrentUser() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
function loadLocale() {
    if ("TURBOPACK compile-time truthy", 1) return 'en';
    //TURBOPACK unreachable
    ;
}
function loadTheme() {
    if ("TURBOPACK compile-time truthy", 1) return 'light';
    //TURBOPACK unreachable
    ;
}
function MyApp({ Component, pageProps }) {
    const [locale, setLocale] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('en');
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])('light');
    const translations = {
        en: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$en$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        tl: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$tl$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        hil: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$hil$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        ja: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$ja$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        zh: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$zh$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        es: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$es$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        fr: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$fr$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"],
        ceb: __TURBOPACK__imported__module__$5b$project$5d2f$locales$2f$ceb$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"]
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
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setUser(loadCurrentUser());
        setLocale(loadLocale());
        setTheme(loadTheme());
        setHydrated(true);
        const handler = ()=>setUser(loadCurrentUser());
        window.addEventListener('storage', handler);
        return ()=>window.removeEventListener('storage', handler);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        document.documentElement.setAttribute('data-theme', theme);
    }, [
        theme
    ]);
    const changeLocale = (l)=>{
        localStorage.setItem('le_kema_locale', l);
        setLocale(l);
    };
    const changeTheme = (th)=>{
        localStorage.setItem('le_kema_theme', th);
        setTheme(th);
    };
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
            setLocale: changeLocale,
            t
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ThemeContext.Provider, {
            value: {
                theme,
                setTheme: changeTheme
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(AuthContext.Provider, {
                value: {
                    user,
                    login,
                    logout,
                    hydrated
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Navbar$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/pages/_app.js",
                        lineNumber: 74,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Component, {
                        ...pageProps
                    }, void 0, false, {
                        fileName: "[project]/pages/_app.js",
                        lineNumber: 75,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/_app.js",
                lineNumber: 73,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/pages/_app.js",
            lineNumber: 72,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/pages/_app.js",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = MyApp;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1t62ajv._.js.map