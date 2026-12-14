module.exports=[(()=>{"use strict";return["[project]/app/robots--route-entry.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GET"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/app/robots--route-entry.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/robots.ts [app-route] (ecmascript)");
}),"[project]/app/robots--route-entry.js [app-route] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/robots.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/metadata/resolve-route-data.js [app-route] (ecmascript)");
;
;
;
const contentType = "text/plain";
const cacheControl = "public, max-age=0, must-revalidate";
const fileType = "robots";
if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"] !== 'function') {
    throw new Error('Default export is missing in "./robots.ts"');
}
async function GET() {
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
    const content = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveRouteData"])(data, fileType);
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](content, {
        headers: {
            'Content-Type': contentType,
            'Cache-Control': cacheControl
        }
    });
}
;
}),"[project]/app/robots.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>robots
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/siteConfig.ts [app-route] (ecmascript)");
;
function robots() {
    const allowTrainingCrawlers = process.env.AI_TRAINING_CRAWL_POLICY?.toLowerCase() === 'allow';
    const trainingRule = allowTrainingCrawlers ? {
        allow: '/'
    } : {
        disallow: '/'
    };
    return {
        rules: [
            {
                userAgent: 'Googlebot',
                allow: '/'
            },
            {
                userAgent: 'Bingbot',
                allow: '/'
            },
            {
                userAgent: 'OAI-SearchBot',
                allow: '/'
            },
            {
                userAgent: 'ChatGPT-User',
                allow: '/'
            },
            {
                userAgent: 'PerplexityBot',
                allow: '/'
            },
            {
                userAgent: 'Claude-SearchBot',
                allow: '/'
            },
            {
                userAgent: 'ClaudeBot',
                allow: '/'
            },
            {
                userAgent: 'GPTBot',
                ...trainingRule
            },
            {
                userAgent: 'Google-Extended',
                ...trainingRule
            },
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/api/'
                ]
            }
        ],
        sitemap: `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$siteConfig$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["siteConfig"].siteUrl}/sitemap.xml`
    };
}
}),"[project]/lib/siteConfig.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CLOSED_TESTING_WHATSAPP_MESSAGE",
    ()=>CLOSED_TESTING_WHATSAPP_MESSAGE,
    "CUSTOM_TESTING_WHATSAPP_MESSAGE",
    ()=>CUSTOM_TESTING_WHATSAPP_MESSAGE,
    "DEFAULT_DEVELOPER_WHATSAPP_MESSAGE",
    ()=>DEFAULT_DEVELOPER_WHATSAPP_MESSAGE,
    "getBusinessEmailHref",
    ()=>getBusinessEmailHref,
    "getDeveloperWhatsAppUrl",
    ()=>getDeveloperWhatsAppUrl,
    "getTesterEmailHref",
    ()=>getTesterEmailHref,
    "getTesterGroupUrl",
    ()=>getTesterGroupUrl,
    "siteConfig",
    ()=>siteConfig,
    "validateSiteConfig",
    ()=>validateSiteConfig
]);
const DEFAULT_SITE_URL = 'https://afrotesters.com';
const DEFAULT_DEVELOPER_WHATSAPP_MESSAGE = 'Hello Afrotesters. I am interested in your app testing services. I would like to discuss my application and testing requirements.';
const CLOSED_TESTING_WHATSAPP_MESSAGE = 'Hello Afrotesters. I would like to organize the Google Play 14-Day Closed Testing package for my Android application.';
const CUSTOM_TESTING_WHATSAPP_MESSAGE = 'Hello Afrotesters. I would like to discuss custom app testing requirements for my mobile application.';
function normalizeSiteUrl(rawUrl) {
    const candidate = (rawUrl || '').trim();
    if (!candidate) {
        return DEFAULT_SITE_URL;
    }
    try {
        const parsed = new URL(candidate.startsWith('http') ? candidate : `https://${candidate}`);
        return parsed.toString().replace(/\/+$/, '');
    } catch  {
        return DEFAULT_SITE_URL;
    }
}
function sanitizePhoneNumber(rawNumber) {
    const digits = (rawNumber || '').replace(/[^\d]/g, '');
    return digits.length >= 7 ? digits : '';
}
function sanitizeHttpUrl(rawUrl) {
    const value = (rawUrl || '').trim();
    if (!value) return '';
    try {
        const parsed = new URL(value);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.toString();
        }
        return '';
    } catch  {
        return '';
    }
}
function sanitizeEmail(rawEmail) {
    const value = (rawEmail || '').trim();
    if (!value) return '';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : '';
}
function sanitizeAssetPathOrUrl(rawValue, fallbackPath = '') {
    const value = (rawValue || '').trim();
    if (!value) return fallbackPath;
    if (value.startsWith('/')) return value;
    const httpUrl = sanitizeHttpUrl(value);
    return httpUrl || fallbackPath;
}
const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL);
const whatsappBusinessNumber = sanitizePhoneNumber(process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER);
const whatsappTestersGroupUrl = sanitizeHttpUrl(process.env.NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL);
const businessEmail = sanitizeEmail(process.env.NEXT_PUBLIC_BUSINESS_EMAIL);
const testerRecruitmentEmail = sanitizeEmail(process.env.NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL);
const closedTestingBlueprintUrl = sanitizeAssetPathOrUrl(process.env.NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL, '/resources/closed-testing-questions-blueprint.pdf');
const siteConfig = {
    brandName: 'Afrotesters',
    tagline: 'Coordinated App Testing. Real Tester Participation. Meaningful Feedback.',
    description: 'Afrotesters is an independent mobile application testing service that helps developers organize Google Play closed testing and custom app testing through real tester participation, coordinated communication, and structured feedback.',
    siteUrl,
    serviceArea: 'Nigeria and Global Android Developers',
    contact: {
        whatsappBusinessNumber,
        whatsappTestersGroupUrl,
        businessEmail,
        testerRecruitmentEmail
    },
    resources: {
        closedTestingBlueprintUrl,
        isCustomBlueprintUrlConfigured: Boolean(process.env.NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL?.trim())
    },
    availability: {
        hasWhatsAppBusiness: Boolean(whatsappBusinessNumber),
        hasTesterGroupUrl: Boolean(whatsappTestersGroupUrl),
        hasBusinessEmail: Boolean(businessEmail),
        hasTesterEmail: Boolean(testerRecruitmentEmail)
    }
};
function getDeveloperWhatsAppUrl(message = DEFAULT_DEVELOPER_WHATSAPP_MESSAGE) {
    if (!siteConfig.contact.whatsappBusinessNumber) {
        return {
            href: '/contact#developer-contact',
            isExternal: false
        };
    }
    const encoded = encodeURIComponent(message);
    return {
        href: `https://wa.me/${siteConfig.contact.whatsappBusinessNumber}?text=${encoded}`,
        isExternal: true
    };
}
function getTesterGroupUrl() {
    if (!siteConfig.contact.whatsappTestersGroupUrl) {
        return {
            href: '/become-a-tester#tester-channels',
            isExternal: false
        };
    }
    return {
        href: siteConfig.contact.whatsappTestersGroupUrl,
        isExternal: true
    };
}
function getBusinessEmailHref(subject) {
    if (!siteConfig.contact.businessEmail) {
        return {
            href: '/contact#developer-contact',
            email: '',
            isConfigured: false
        };
    }
    const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
    return {
        href: `mailto:${siteConfig.contact.businessEmail}${query}`,
        email: siteConfig.contact.businessEmail,
        isConfigured: true
    };
}
function getTesterEmailHref(subject) {
    if (!siteConfig.contact.testerRecruitmentEmail) {
        return {
            href: '/become-a-tester#tester-channels',
            email: '',
            isConfigured: false
        };
    }
    const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
    return {
        href: `mailto:${siteConfig.contact.testerRecruitmentEmail}${query}`,
        email: siteConfig.contact.testerRecruitmentEmail,
        isConfigured: true
    };
}
function validateSiteConfig() {
    const missingVars = [];
    if (!process.env.NEXT_PUBLIC_SITE_URL) missingVars.push('NEXT_PUBLIC_SITE_URL');
    if (!siteConfig.contact.whatsappBusinessNumber) {
        missingVars.push('NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER');
    }
    if (!siteConfig.contact.whatsappTestersGroupUrl) {
        missingVars.push('NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL');
    }
    if (!siteConfig.contact.businessEmail) {
        missingVars.push('NEXT_PUBLIC_BUSINESS_EMAIL');
    }
    if (!siteConfig.contact.testerRecruitmentEmail) {
        missingVars.push('NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL');
    }
    return {
        valid: missingVars.length === 0,
        missingVars
    };
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__06k89a1l1nvzu._.js.map