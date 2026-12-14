module.exports=[(()=>{"use strict";return["[project]/app/become-a-tester/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>BecomeATesterPage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-rsc] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-rsc] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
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
const metadata = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createPageMetadata"])({
    title: 'Become an Afrotesters Mobile App Tester',
    description: 'Join the Afrotesters WhatsApp tester community to test real mobile apps, follow structured testing instructions, and share honest usability feedback.',
    path: '/become-a-tester',
    ogImage: '/images/african-testers-collaborating.jpg',
    keywords: [
        'mobile application testers',
        'become an Android app tester',
        'app testing community',
        'Afrotesters testers'
    ]
});
const TESTER_EXPECTATIONS = [
    'Use a real Android smartphone with an active Google Play account',
    'Follow project-specific instructions carefully and respectfully',
    'Test apps genuinely rather than installing and forgetting them',
    'Provide clear, honest feedback on usability, bugs, and clarity',
    'Respect developer confidentiality for unreleased builds and features'
];
function BecomeATesterPage() {
    const testerGroup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTesterGroupUrl"])();
    const testerEmail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTesterEmailHref"])('Tester Community Interest - Afrotesters');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$JsonLd$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JsonLd"], {
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildBreadcrumbJsonLd"])([
                    {
                        name: 'Home',
                        path: '/'
                    },
                    {
                        name: 'Become a Tester',
                        path: '/become-a-tester'
                    }
                ])
            }, void 0, false, {
                fileName: "[project]/app/become-a-tester/page.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-b border-[#F2D3E1] bg-[#FDF4F7] py-10 sm:py-14 md:py-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl px-4 sm:px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": "Breadcrumb",
                            className: "text-xs text-[#44506B]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "hover:text-[#C81E6A] hover:underline",
                                    children: "Home"
                                }, void 0, false, {
                                    fileName: "[project]/app/become-a-tester/page.tsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mx-2",
                                    "aria-hidden": "true",
                                    children: "/"
                                }, void 0, false, {
                                    fileName: "[project]/app/become-a-tester/page.tsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-semibold text-[#14213D]",
                                    children: "Become a Tester"
                                }, void 0, false, {
                                    fileName: "[project]/app/become-a-tester/page.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/become-a-tester/page.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:col-span-7",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-bold text-[#C81E6A]",
                                            children: "Tester Community Pathway"
                                        }, void 0, false, {
                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                            lineNumber: 66,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "mt-3 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]",
                                            children: "Your Next App Testing Opportunity Starts Here."
                                        }, void 0, false, {
                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                            lineNumber: 69,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-base leading-relaxed text-[#44506B]",
                                            children: "Join the Afrotesters community and participate in real application testing. Help developers improve their apps through genuine participation, honest feedback, and useful real-device observations."
                                        }, void 0, false, {
                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                            lineNumber: 72,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-7 flex flex-col gap-3 sm:flex-row sm:items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$TrackedLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TrackedLink"], {
                                                    href: testerGroup.href,
                                                    isExternal: testerGroup.isExternal,
                                                    eventName: "tester_group_cta_clicked",
                                                    eventLabel: "become_tester_page_join",
                                                    className: "inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#C81E6A] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#A61757] sm:w-auto",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Join the Tester Community"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                                            lineNumber: 84,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            className: "h-4 w-4",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                                            lineNumber: 85,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/become-a-tester/page.tsx",
                                                    lineNumber: 77,
                                                    columnNumber: 17
                                                }, this),
                                                testerEmail.isConfigured && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$TrackedLink$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TrackedLink"], {
                                                    href: testerEmail.href,
                                                    isExternal: true,
                                                    eventName: "contact_email_clicked",
                                                    eventLabel: "become_tester_page_email",
                                                    className: "inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                                            className: "h-4 w-4",
                                                            "aria-hidden": "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                                            lineNumber: 96,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Email Tester Team"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                                            lineNumber: 97,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/become-a-tester/page.tsx",
                                                    lineNumber: 89,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/become-a-tester/page.tsx",
                                            lineNumber: 76,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/become-a-tester/page.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:col-span-5",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Illustrations$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["IllustrationFrame"], {
                                        src: "/images/african-testers-collaborating.jpg",
                                        alt: "African mobile app testers collaborating around smartphones and taking usability notes",
                                        width: 1200,
                                        height: 900,
                                        maxWidthClass: "max-w-[380px] sm:max-w-[440px] lg:max-w-full",
                                        priority: true
                                    }, void 0, false, {
                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                        lineNumber: 104,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/become-a-tester/page.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/become-a-tester/page.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/become-a-tester/page.tsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/become-a-tester/page.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "tester-channels",
                className: "border-b border-[#E2E8F0] bg-white py-12 sm:py-16 md:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-6xl px-4 sm:px-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-10 lg:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-display text-2xl font-extrabold text-[#14213D] md:text-3xl",
                                        children: "How Participating as a Tester Works"
                                    }, void 0, false, {
                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                        className: "mt-6 space-y-5",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TESTER_STEPS"].map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C81E6A] font-mono text-xs font-bold text-white tabular-nums",
                                                        children: step.stepNumber
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                                        lineNumber: 130,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-display text-base font-bold text-[#14213D]",
                                                                children: step.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                                lineNumber: 134,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-sm leading-relaxed text-[#44506B]",
                                                                children: step.description
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                                lineNumber: 137,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                                        lineNumber: 133,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, step.stepNumber, true, {
                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                lineNumber: 129,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/become-a-tester/page.tsx",
                                lineNumber: 123,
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
                                                children: "What Makes a Reliable Afrotesters Tester"
                                            }, void 0, false, {
                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                lineNumber: 148,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "mt-4 space-y-3",
                                                children: TESTER_EXPECTATIONS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-start gap-3 text-sm leading-relaxed text-[#14213D]",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                className: "mt-0.5 h-4 w-4 shrink-0 text-[#0E8A4E]",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                                lineNumber: 157,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: item
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                                lineNumber: 161,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, item, true, {
                                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                                        lineNumber: 153,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                lineNumber: 151,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                        lineNumber: 147,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-3xl border border-[#DCE7F3] bg-[#F0F6FC] p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-display text-xl font-extrabold text-[#14213D]",
                                                children: "Community Invitation & Project Terms"
                                            }, void 0, false, {
                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                lineNumber: 168,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 text-sm leading-relaxed text-[#44506B]",
                                                children: "Participation details, project duration, and any project-specific arrangements are shared transparently inside the designated WhatsApp tester community before you opt into a test."
                                            }, void 0, false, {
                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                lineNumber: 171,
                                                columnNumber: 17
                                            }, this),
                                            !__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].availability.hasTesterGroupUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 text-xs leading-relaxed text-[#44506B]",
                                                children: "Direct WhatsApp group invitation link is managed via environment configuration (`NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL`). Check back or reach out via our Contact page once published."
                                            }, void 0, false, {
                                                fileName: "[project]/app/become-a-tester/page.tsx",
                                                lineNumber: 175,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/become-a-tester/page.tsx",
                                        lineNumber: 167,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/become-a-tester/page.tsx",
                                lineNumber: 146,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/become-a-tester/page.tsx",
                        lineNumber: 122,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/become-a-tester/page.tsx",
                    lineNumber: 121,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/become-a-tester/page.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/become-a-tester/page.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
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
}),"[project]/app/become-a-tester/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/become-a-tester/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1-0vzz1sl6exn._.js.map