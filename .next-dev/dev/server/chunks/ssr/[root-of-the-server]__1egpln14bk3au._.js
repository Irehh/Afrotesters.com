module.exports=[(()=>{"use strict";return["[project]/app/google-play-closed-testing/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>GooglePlayClosedTestingPage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-rsc] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sections$2f$FaqSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sections/FaqSection.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Illustrations$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/Illustrations.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/JsonLd.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$TrackedLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/TrackedLink.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/seo.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/siteConfig.ts [app-rsc] (ecmascript)");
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
const metadata = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createPageMetadata"])({
    title: 'Google Play 14-Day Closed Testing Service (12 Testers)',
    description: 'Organize Google Play 14-day closed testing with 12 real testers, dedicated WhatsApp coordination, structured feedback, and a free Post-Testing Questions Blueprint.',
    path: '/google-play-closed-testing',
    ogImage: '/images/google-play-closed-testing-testers.jpg',
    keywords: [
        'Google Play closed testing',
        'Google Play 14-day testing',
        'Google Play 12 testers',
        'find testers for Android apps',
        'closed testing coordination'
    ]
});
function GooglePlayClosedTestingPage() {
    const pkg = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEVELOPER_PACKAGES"][0];
    const whatsapp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDeveloperWhatsAppUrl"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CLOSED_TESTING_WHATSAPP_MESSAGE"]);
    const closedTestingFaqs = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FAQS"].filter((faq)=>faq.category === 'closed-testing' || faq.category === 'general');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildBreadcrumbJsonLd"])([
                    {
                        name: 'Home',
                        path: '/'
                    },
                    {
                        name: 'Google Play Closed Testing',
                        path: '/google-play-closed-testing'
                    }
                ])
            }, void 0, false, {
                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildServiceJsonLd"])({
                    name: 'Google Play 14-Day Closed Testing',
                    description: pkg.summary,
                    path: '/google-play-closed-testing',
                    serviceType: 'Google Play Closed Testing Coordination',
                    audience: 'Android Developers with Personal Google Play Accounts'
                })
            }, void 0, false, {
                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-b border-[#E2E8F0] bg-white py-10 sm:py-14 md:py-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl px-4 sm:px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": "Breadcrumb",
                            className: "text-xs text-[#44506B]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "hover:text-[#0E8A4E] hover:underline",
                                    children: "Home"
                                }, void 0, false, {
                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mx-2",
                                    "aria-hidden": "true",
                                    children: "/"
                                }, void 0, false, {
                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-semibold text-[#14213D]",
                                    children: "Google Play Closed Testing"
                                }, void 0, false, {
                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:col-span-7",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-bold text-[#0E8A4E]",
                                            children: "Package A · 12 Testers · 14 Consecutive Days"
                                        }, void 0, false, {
                                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                            lineNumber: 82,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "mt-3 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]",
                                            children: "Google Play 14-Day Closed Testing, Coordinated Properly."
                                        }, void 0, false, {
                                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                            lineNumber: 85,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-base leading-relaxed text-[#44506B]",
                                            children: "For Android developers with eligible new personal Google Play developer accounts, organizing 12 opted-in testers across 14 consecutive days can feel overwhelming. Afrotesters handles tester recruitment coordination, dedicated WhatsApp communication, participation updates, and structured feedback collection."
                                        }, void 0, false, {
                                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                            lineNumber: 88,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-7 flex flex-col gap-3 sm:flex-row sm:items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$TrackedLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TrackedLink"], {
                                                    href: whatsapp.href,
                                                    isExternal: whatsapp.isExternal,
                                                    eventName: "package_cta_clicked",
                                                    eventLabel: "closed_testing_page_whatsapp",
                                                    className: "inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Start Closed Testing on WhatsApp"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                            lineNumber: 100,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            className: "h-4 w-4",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                            lineNumber: 101,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/how-it-works",
                                                    className: "inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto",
                                                    children: "See 6-Step Process"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                    lineNumber: 104,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:col-span-5",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Illustrations$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["IllustrationFrame"], {
                                        src: "/images/google-play-closed-testing-testers.jpg",
                                        alt: "Illustration of twelve coordinated Android testers supporting a 14-day Google Play closed testing cycle",
                                        width: 1200,
                                        height: 900,
                                        maxWidthClass: "max-w-[360px] sm:max-w-[420px] lg:max-w-full",
                                        priority: true
                                    }, void 0, false, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 114,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/google-play-closed-testing/page.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-b border-[#DCE7F3] bg-[#F0F6FC] py-12 sm:py-16 md:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl px-4 sm:px-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-10 lg:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-3xl border border-[#DCE7F3] bg-white p-6 sm:p-8 lg:col-span-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-display text-2xl font-extrabold text-[#14213D] md:text-3xl",
                                        children: "What Is Included in the 14-Day Closed-Testing Service?"
                                    }, void 0, false, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-4 text-base leading-relaxed text-[#44506B]",
                                        children: "We do not simply hand you a list of email addresses and disappear. Our service is built around coordinated participation and meaningful feedback from Day 1 through Day 14."
                                    }, void 0, false, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 134,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-6 space-y-3",
                                        children: pkg.highlights.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-3 text-sm leading-relaxed text-[#14213D]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "mt-0.5 h-4 w-4 shrink-0 text-[#0E8A4E]",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                        lineNumber: 143,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: item
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                        lineNumber: 147,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, item, true, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 139,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 137,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-6 lg:col-span-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-3xl border border-[#CBEBD8] bg-[#EEF9F3] p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-display text-xl font-extrabold text-[#14213D]",
                                                children: "Who Needs 12 Testers for 14 Days?"
                                            }, void 0, false, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 155,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 text-sm leading-relaxed text-[#44506B]",
                                                children: "Google Play applies the 12-testers-for-14-consecutive-days closed-testing requirement to eligible new personal Google Play developer accounts (created after November 13, 2023) before they can apply for production access. Requirements vary for organization accounts and older personal accounts."
                                            }, void 0, false, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 158,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-3xl border border-[#F2D3E1] bg-[#FDF4F7] p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-display text-xl font-extrabold text-[#14213D]",
                                                children: "Independent Google Play Evaluation"
                                            }, void 0, false, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 164,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 text-sm leading-relaxed text-[#44506B]",
                                                children: "Google independently evaluates every production-access application based on genuine testing engagement, app quality, stability, and Google Play policy compliance. Afrotesters never guarantees production approval and never fabricates testing activity."
                                            }, void 0, false, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 167,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 163,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                        lineNumber: 129,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "post-testing-blueprint",
                className: "border-b border-[#D2EBDD] bg-[#EEF9F3] py-12 sm:py-16 md:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl px-4 sm:px-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid items-center gap-10 rounded-3xl border border-[#CBEBD8] bg-white p-6 sm:p-10 md:p-12 lg:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Illustrations$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlueprintCoverMockup"], {}, void 0, false, {
                                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                    lineNumber: 183,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                lineNumber: 182,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-7",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-bold text-[#C81E6A]",
                                        children: "Free Customer Bonus"
                                    }, void 0, false, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 186,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2 font-display text-2xl font-extrabold text-[#14213D] md:text-3xl",
                                        children: "What Is Included in the Free Closed-Testing Blueprint?"
                                    }, void 0, false, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 189,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-4 text-base leading-relaxed text-[#44506B]",
                                        children: [
                                            "Your testing doesn't end at Day 14. Every eligible customer who completes the 14-day closed-testing engagement receives our",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "font-semibold text-[#14213D]",
                                                children: "Google Play Closed Testing Post-Testing Questions Blueprint (PDF)"
                                            }, void 0, false, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 194,
                                                columnNumber: 17
                                            }, this),
                                            ' ',
                                            "at no extra charge."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 192,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-base leading-relaxed text-[#44506B]",
                                        children: "It provides practical preparation questions and structured guidance to help you document what your testers found, what improvements you shipped, and why your application is ready for the next step—without making guarantees about Google's independent decision."
                                    }, void 0, false, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 199,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 flex flex-col gap-3 sm:flex-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$TrackedLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TrackedLink"], {
                                                href: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].resources.isCustomBlueprintUrlConfigured ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].resources.closedTestingBlueprintUrl : whatsapp.href,
                                                isExternal: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].resources.isCustomBlueprintUrlConfigured ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].resources.closedTestingBlueprintUrl.startsWith('http') : whatsapp.isExternal,
                                                eventName: "blueprint_link_clicked",
                                                eventLabel: "closed_testing_page_blueprint",
                                                className: "inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].resources.isCustomBlueprintUrlConfigured ? 'Access Blueprint Resource' : 'Request Closed Testing + Free Blueprint'
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                        lineNumber: 219,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "h-4 w-4",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                        lineNumber: 224,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 204,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/resources/google-play-closed-testing-guide",
                                                className: "inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] px-6 py-2.5 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto",
                                                children: "Read Full Closed Testing Guide"
                                            }, void 0, false, {
                                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                                lineNumber: 227,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                        lineNumber: 203,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                                lineNumber: 185,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/google-play-closed-testing/page.tsx",
                        lineNumber: 181,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/google-play-closed-testing/page.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sections$2f$FaqSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FaqSection"], {
                title: "Google Play Closed Testing FAQs",
                subtitle: "Direct answers about 12-tester coordination, 14-day timelines, feedback, and Google Play production-access readiness.",
                items: closedTestingFaqs
            }, void 0, false, {
                fileName: "[project]/app/google-play-closed-testing/page.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/google-play-closed-testing/page.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
}),"[project]/components/sections/FaqSection.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FaqSection",
    ()=>FaqSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$FaqAccordion$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/FaqAccordion.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/JsonLd.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/seo.ts [app-rsc] (ecmascript)");
;
;
;
;
;
function FaqSection({ title = 'Frequently Asked Questions', subtitle = 'Clear answers for Android developers organizing closed or custom testing and testers looking to participate.', items = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FAQS"] }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "faq",
        className: "bg-[#F8FAFC] py-12 sm:py-16 md:py-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildFaqJsonLd"])(items)
            }, void 0, false, {
                fileName: "[project]/components/sections/FaqSection.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-4xl px-4 sm:px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-2xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-bold text-[#0E8A4E]",
                                children: "Questions & Answers"
                            }, void 0, false, {
                                fileName: "[project]/components/sections/FaqSection.tsx",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D] md:text-4xl",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/components/sections/FaqSection.tsx",
                                lineNumber: 26,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-4 text-base leading-relaxed text-[#44506B]",
                                children: subtitle
                            }, void 0, false, {
                                fileName: "[project]/components/sections/FaqSection.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/sections/FaqSection.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-8 sm:mt-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$FaqAccordion$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FaqAccordion"], {
                            items: items
                        }, void 0, false, {
                            fileName: "[project]/components/sections/FaqSection.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/sections/FaqSection.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/sections/FaqSection.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/sections/FaqSection.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),"[project]/components/ui/FaqAccordion.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FaqAccordion",
    ()=>FaqAccordion
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const FaqAccordion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call FaqAccordion() from the server but FaqAccordion is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ui/FaqAccordion.tsx", "FaqAccordion");
}),"[project]/components/ui/FaqAccordion.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$FaqAccordion$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/ui/FaqAccordion.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$FaqAccordion$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/components/ui/Illustrations.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BlueprintCoverMockup",
    ()=>BlueprintCoverMockup,
    "IllustrationFrame",
    ()=>IllustrationFrame
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const BlueprintCoverMockup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call BlueprintCoverMockup() from the server but BlueprintCoverMockup is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ui/Illustrations.tsx", "BlueprintCoverMockup");
const IllustrationFrame = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call IllustrationFrame() from the server but IllustrationFrame is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ui/Illustrations.tsx", "IllustrationFrame");
}),"[project]/components/ui/Illustrations.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Illustrations$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/ui/Illustrations.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Illustrations$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/lib/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEVELOPER_JOURNEY_STEPS",
    ()=>DEVELOPER_JOURNEY_STEPS,
    "DEVELOPER_PACKAGES",
    ()=>DEVELOPER_PACKAGES,
    "EXPERIENCE_HIGHLIGHTS",
    ()=>EXPERIENCE_HIGHLIGHTS,
    "FAQS",
    ()=>FAQS,
    "RESOURCE_ARTICLES",
    ()=>RESOURCE_ARTICLES,
    "TESTER_STEPS",
    ()=>TESTER_STEPS,
    "THREE_PILLARS",
    ()=>THREE_PILLARS,
    "WHY_AFROTESTERS_BENEFITS",
    ()=>WHY_AFROTESTERS_BENEFITS
]);
const THREE_PILLARS = [
    {
        number: '01',
        title: 'Coordinated App Testing',
        description: 'We organize and coordinate testing activities so developers do not have to recruit participants, chase daily check-ins, or manage every operational detail themselves.'
    },
    {
        number: '02',
        title: 'Real Tester Participation',
        description: 'We focus on genuine people participating in application testing on real mobile devices, following project instructions and engaging naturally with your app.'
    },
    {
        number: '03',
        title: 'Meaningful Feedback',
        description: 'We facilitate the structured collection of testing observations, usability feedback, bug reports, and participation updates throughout your testing phase.'
    }
];
const DEVELOPER_PACKAGES = [
    {
        id: 'closed-testing',
        title: 'Google Play 14-Day Closed Testing',
        subtitle: 'For Android developers preparing eligible personal Play Console apps',
        audience: 'Android Developers',
        summary: 'Structured tester coordination for the 14-day closed testing phase required for eligible new personal Google Play developer accounts, backed by dedicated WhatsApp communication and real feedback collection.',
        highlights: [
            '12 real testers coordinated for 14 consecutive days',
            'Tester email addresses provided for your Play Console closed test track',
            'Dedicated WhatsApp group for transparent testing coordination',
            'Regular participation updates and communication throughout the cycle',
            'Structured usability feedback and bug observations collected',
            'Clear evidence of participation summarizing the testing engagement',
            'FREE Post-Testing Questions Blueprint (PDF) on successful completion'
        ],
        ctaLabel: 'Organize 14-Day Closed Testing',
        href: '/google-play-closed-testing',
        disclaimer: 'Applicable to eligible new personal Google Play developer accounts. Google independently reviews and decides all production-access applications; Afrotesters does not guarantee approval.'
    },
    {
        id: 'custom-testing',
        title: 'Custom App Testing',
        subtitle: 'Flexible scope beyond standard 14-day closed testing',
        audience: 'Product Teams & Solo Builders',
        summary: 'Tailored mobile application testing engagements designed around your release schedule, feature set, tester count, and usability goals.',
        highlights: [
            'Custom tester quantities matched to your app scope',
            'Flexible testing duration from focused sprints to multi-week cycles',
            'Functional testing across core user flows and edge cases',
            'Usability testing and user experience observations',
            'Actionable bug identification with reproduction context',
            'Coordinated participant communication and progress summaries'
        ],
        ctaLabel: 'Discuss Your Testing Needs',
        href: '/custom-app-testing',
        disclaimer: 'Pricing and project scope are agreed directly after reviewing your application, testing objectives, and timeline.'
    }
];
const DEVELOPER_JOURNEY_STEPS = [
    {
        stepNumber: 1,
        title: 'Tell Us About Your App',
        description: 'Contact us through WhatsApp and share your app details, Google Play closed-testing requirements, or custom testing objectives.',
        detail: 'Share app context, platform track, and timeline.'
    },
    {
        stepNumber: 2,
        title: "Let's Plan Your Testing",
        description: 'We discuss your requirements together and agree on the testing package, pricing, timeline, and participant expectations.',
        detail: 'Clear agreement with zero hidden surprises.'
    },
    {
        stepNumber: 3,
        title: 'We Get Things Organized',
        description: 'Once agreed, we provide the required tester email addresses and help coordinate the closed or custom test setup.',
        detail: 'You configure access and share testing instructions.'
    },
    {
        stepNumber: 4,
        title: 'Testing Begins',
        description: 'We organize communication through a dedicated WhatsApp group, coordinate active participation, and keep testing moving smoothly.',
        detail: 'No need to chase individual testers yourself.'
    },
    {
        stepNumber: 5,
        title: 'Receive Updates and Feedback',
        description: 'Get regular testing progress updates, participation evidence, usability observations, and bug reports from real testers.',
        detail: 'Structured feedback organized for quick review.'
    },
    {
        stepNumber: 6,
        title: 'Move Forward with Confidence',
        description: 'Complete your testing engagement, review your feedback summary, and prepare for your next milestone. Eligible closed-testing customers receive our free Post-Testing Questions Blueprint.',
        detail: 'Google independently makes the final production-access decision.'
    }
];
const EXPERIENCE_HIGHLIGHTS = [
    'No need to individually chase testers across social media or forums',
    'No need to coordinate every participant setup detail alone',
    'No need to manage fragmented testing messages across dozens of DMs',
    'Receive organized updates on participation throughout the engagement',
    'Collect actionable feedback and real-world usability observations',
    'Keep visibility into progress while focusing on refining your app'
];
const WHY_AFROTESTERS_BENEFITS = [
    {
        title: 'Coordinated Testing Over Disorganized Recruitment',
        description: 'Instead of scrambling to find random contacts one by one, you work with a structured coordination process built around accountability.'
    },
    {
        title: 'Real Tester Participation',
        description: 'Genuine human testers install your app, follow your onboarding instructions, and interact with real user journeys on Android devices.'
    },
    {
        title: 'Meaningful Feedback',
        description: 'Beyond checking an enrollment box, testers share usability notes, confusing screens, and bug observations you can actually fix.'
    },
    {
        title: 'Direct WhatsApp Communication',
        description: 'Every project has straightforward WhatsApp communication so questions, build updates, and clarifications move quickly.'
    },
    {
        title: 'Testing Progress Visibility',
        description: 'Stay informed with organized participation updates rather than wondering whether testers are actively engaging with your app.'
    },
    {
        title: 'Flexible Service Arrangements',
        description: 'Choose the standard 14-day Google Play closed-testing coordination or scope a custom testing plan tailored to your product.'
    },
    {
        title: 'Reduced Administrative Burden',
        description: 'You still provide your build, access, and testing instructions, while Afrotesters handles participant organization and follow-up.'
    },
    {
        title: 'Free Closed-Testing Questions Blueprint',
        description: 'Eligible closed-testing customers receive a practical PDF guide to help prepare thoughtful answers for post-testing production access questions.'
    },
    {
        title: 'A Clear Path to Your Next Milestone',
        description: 'Identify issues early and move toward release readiness with confidence—remembering that Google independently evaluates all Play Store submissions.'
    }
];
const TESTER_STEPS = [
    {
        stepNumber: 1,
        title: 'Express Interest',
        description: 'Review what it means to participate as a responsible mobile app tester with Afrotesters.'
    },
    {
        stepNumber: 2,
        title: 'Join the WhatsApp Tester Community',
        description: 'Enter our designated tester community channel where upcoming app testing cycles are announced.'
    },
    {
        stepNumber: 3,
        title: 'Receive Testing Opportunities',
        description: 'See project briefs, device requirements, testing durations, and participation expectations before opting in.'
    },
    {
        stepNumber: 4,
        title: 'Follow Project Instructions',
        description: 'Install the app via the official test link, explore key features genuinely, and respect developer confidentiality.'
    },
    {
        stepNumber: 5,
        title: 'Share Honest Feedback',
        description: 'Provide clear usability observations, report bugs you encounter, and help developers ship better mobile apps.'
    }
];
const FAQS = [
    {
        id: 'what-is-afrotesters',
        category: 'general',
        question: 'What is Afrotesters?',
        answer: 'Afrotesters is an independent mobile application testing service that helps developers organize Google Play closed testing and custom app testing through real tester participation, coordinated communication, and meaningful feedback.'
    },
    {
        id: 'what-is-coordinated-testing',
        category: 'general',
        question: 'What is coordinated app testing?',
        answer: 'Coordinated app testing means Afrotesters manages tester organization, dedicated group communication, participation tracking updates, and feedback collection—so you are not left chasing individual testers on your own.'
    },
    {
        id: 'what-is-closed-testing',
        category: 'closed-testing',
        question: 'What is Google Play closed testing?',
        answer: 'Google Play closed testing is a pre-release testing track inside Google Play Console that lets developers share an Android app with a specific group of invited testers to gather feedback and verify readiness before applying for production access.'
    },
    {
        id: 'why-12-testers-14-days',
        category: 'closed-testing',
        question: 'Why do I need 12 testers for 14 days?',
        answer: 'Google Play requires developers with eligible new personal developer accounts (created after November 13, 2023) to run a closed test with at least 12 opted-in testers continuously for 14 days before applying for production access. Requirements can vary by account type and Google Play policy updates.'
    },
    {
        id: 'how-provide-testers',
        category: 'closed-testing',
        question: 'How does Afrotesters provide testers?',
        answer: 'Once we agree on your testing plan, Afrotesters supplies the required tester email addresses for your Google Play Console closed-test list or custom testing setup and coordinates genuine participant onboarding through a dedicated WhatsApp group.'
    },
    {
        id: 'how-coordination-works',
        category: 'general',
        question: 'How does the testing coordination process work?',
        answer: 'You contact us on WhatsApp with your app details, agree on scope and timeline, add the provided tester emails and share your test link/instructions, and Afrotesters coordinates active participation, communication, and feedback reporting.'
    },
    {
        id: 'receive-feedback',
        category: 'general',
        question: 'Will I receive feedback from testers?',
        answer: 'Yes. Collecting meaningful feedback is a core pillar of Afrotesters. Depending on your engagement, you receive usability observations, bug reports with reproduction context, and participation updates gathered from testers.'
    },
    {
        id: 'included-in-closed-package',
        category: 'closed-testing',
        question: 'What is included in the closed-testing package?',
        answer: 'The Google Play 14-Day Closed Testing package includes 12 testers for 14 consecutive days, tester email addresses, full testing coordination, a dedicated WhatsApp group, participation updates, feedback collection, evidence of participation, and the free Post-Testing Questions Blueprint (PDF) upon successful completion.'
    },
    {
        id: 'what-is-blueprint',
        category: 'closed-testing',
        question: 'What is the free closed-testing questions blueprint?',
        answer: 'It is a practical PDF resource containing preparation questions and structured guidance to help eligible closed-testing customers think through and prepare their answers when applying for Google Play production access after Day 14.'
    },
    {
        id: 'guarantee-approval',
        category: 'closed-testing',
        question: 'Does Afrotesters guarantee Google Play production approval?',
        answer: 'No. Afrotesters is an independent testing service and is not affiliated with Google, Android, or Google Play. Google independently evaluates every production-access application based on app quality, testing engagement, and policy compliance.'
    },
    {
        id: 'custom-app-testing',
        category: 'custom-testing',
        question: 'Can I request custom app testing?',
        answer: 'Yes. If your app needs a custom number of testers, flexible testing duration, focused functional checks, or deeper usability observations outside the standard 14-day closed test, we can scope a Custom App Testing arrangement via WhatsApp.'
    },
    {
        id: 'become-a-tester',
        category: 'testers',
        question: 'How can I become an Afrotesters tester?',
        answer: 'Visit our Become a Tester page and click Join the Tester Community to enter our designated WhatsApp tester group. There you will see available testing opportunities, project instructions, and how to submit honest feedback.'
    }
];
const RESOURCE_ARTICLES = [
    {
        slug: 'google-play-closed-testing-guide',
        title: 'Understanding Google Play 14-Day Closed Testing Requirements',
        summary: 'A practical breakdown of how closed testing works for eligible new personal Google Play accounts, what developers need to prepare, and how genuine tester feedback supports release readiness.',
        category: 'Google Play Closed Testing',
        readingTime: '6 min read',
        status: 'published',
        href: '/resources/google-play-closed-testing-guide'
    },
    {
        slug: 'prepare-for-google-play-production-access',
        title: 'How to Prepare for Google Play Production Access Questions',
        summary: 'How to document real testing insights, app refinements, and closed-test learnings before submitting your production-access application.',
        category: 'Production Readiness',
        readingTime: 'Upcoming guide',
        status: 'upcoming'
    },
    {
        slug: 'why-genuine-tester-participation-matters',
        title: 'Why Genuine Tester Participation Matters More Than Raw Installs',
        summary: 'Why active exploration, meaningful feedback, and iterative bug fixes protect app quality far better than passive opt-ins.',
        category: 'Testing Quality',
        readingTime: 'Upcoming guide',
        status: 'upcoming'
    },
    {
        slug: 'collect-useful-feedback-during-app-testing',
        title: 'How to Collect Useful Feedback During Mobile App Testing',
        summary: 'Practical tips for writing clear test instructions so mobile testers uncover real usability friction and reproducible bugs.',
        category: 'Usability Testing',
        readingTime: 'Upcoming guide',
        status: 'upcoming'
    },
    {
        slug: 'common-mistakes-during-closed-testing',
        title: 'Common Mistakes Android Developers Make During Closed Testing',
        summary: 'Avoid setup delays, unclear test builds, unaddressed feedback, and last-minute confusion during your 14-day testing window.',
        category: 'Best Practices',
        readingTime: 'Upcoming guide',
        status: 'upcoming'
    }
];
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/google-play-closed-testing/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/google-play-closed-testing/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1egpln14bk3au._.js.map