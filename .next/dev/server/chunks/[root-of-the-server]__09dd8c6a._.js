module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "db",
    ()=>db
]);
// In-memory storage (in production, use a real database)
const scanHistory = [];
let customRules = [];
const schedules = [];
const db = {
    addScan: (record)=>{
        scanHistory.push(record);
        return record;
    },
    getScanHistory: ()=>scanHistory,
    getScan: (id)=>scanHistory.find((s)=>s.id === id),
    addRule: (rule)=>{
        customRules.push(rule);
        return rule;
    },
    getRules: ()=>customRules,
    deleteRule: (id)=>{
        customRules = customRules.filter((r)=>r.id !== id);
    },
    addSchedule: (schedule)=>{
        schedules.push(schedule);
        return schedule;
    },
    getSchedules: ()=>schedules
};
}),
"[project]/app/api/scan/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-route] (ecmascript)");
;
;
async function POST(req) {
    try {
        const { target } = await req.json();
        const mockResults = {
            subdomains: [
                `www.${target}`,
                `api.${target}`,
                `mail.${target}`,
                `admin.${target}`,
                `cdn.${target}`,
                `dev.${target}`
            ],
            dns: {
                "A Record": "93.184.216.34",
                "AAAA Record": "2606:2800:220:1:248:1893:25c8:1946",
                "MX Record": `mail.${target}`,
                "NS Record": "ns1.example.com, ns2.example.com",
                "TXT Record": "v=spf1 include:_spf.google.com ~all",
                "CNAME Record": "alias.example.com"
            },
            ports: [
                {
                    port: 80,
                    status: "open",
                    service: "HTTP"
                },
                {
                    port: 443,
                    status: "open",
                    service: "HTTPS"
                },
                {
                    port: 22,
                    status: "closed",
                    service: "SSH"
                },
                {
                    port: 8080,
                    status: "open",
                    service: "HTTP-Alt"
                },
                {
                    port: 3306,
                    status: "filtered",
                    service: "MySQL"
                }
            ],
            tech: [
                "Next.js",
                "Node.js",
                "React",
                "Tailwind CSS",
                "PostgreSQL",
                "Nginx",
                "OpenSSL",
                "Docker"
            ],
            whois: {
                registrar: "GoDaddy.com, LLC",
                registrationDate: "2015-03-15",
                expirationDate: "2025-03-15",
                registrant: {
                    name: "Example Organization",
                    email: "admin@example.com",
                    phone: "+1.5555555555",
                    country: "United States",
                    address: "123 Tech Street",
                    city: "San Francisco",
                    state: "CA",
                    postalCode: "94102"
                },
                nameservers: [
                    "ns1.example.com",
                    "ns2.example.com",
                    "ns3.example.com"
                ]
            },
            ssl: {
                issuer: "Let's Encrypt",
                subject: `*.${target}`,
                validFrom: "2024-01-15",
                validTo: "2025-04-15",
                algorithm: "RSA 2048",
                fingerprint: "DA:39:A3:EE:5E:6B:4B:0D:32:55:BF:EF:95:60:18:90:AF:D8:07:09",
                hstsEnabled: true,
                certTransparency: true
            },
            httpHeaders: {
                "X-Frame-Options": "DENY",
                "X-Content-Type-Options": "nosniff",
                "Strict-Transport-Security": "max-age=31536000",
                "Content-Security-Policy": "default-src 'self'",
                "X-XSS-Protection": "1; mode=block",
                "Referrer-Policy": "strict-origin-when-cross-origin",
                "Permissions-Policy": "geolocation=(), microphone=()"
            },
            cves: [
                {
                    id: "CVE-2024-0001",
                    tech: "Next.js",
                    severity: "MEDIUM",
                    score: 6.5
                },
                {
                    id: "CVE-2023-9999",
                    tech: "PostgreSQL",
                    severity: "HIGH",
                    score: 8.2
                }
            ],
            reputation: {
                ipReputation: 95,
                domainReputation: 92,
                malwareDetected: false,
                phishingRisk: "LOW",
                spamScore: 2
            },
            portCVEs: {
                80: [
                    "CVE-2024-1234"
                ],
                443: [
                    "CVE-2023-5678"
                ],
                8080: [
                    "CVE-2024-9999"
                ]
            },
            geolocation: {
                ip: "93.184.216.34",
                country: "United States",
                region: "California",
                city: "Los Angeles",
                latitude: 34.0522,
                longitude: -118.2437,
                timezone: "America/Los_Angeles"
            }
        };
        // Save to mock database
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].addScan({
            id: Date.now().toString(),
            target,
            timestamp: Date.now(),
            results: mockResults,
            tags: [
                "security",
                "scan"
            ]
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(mockResults);
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to process scan request"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__09dd8c6a._.js.map