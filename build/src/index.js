"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const cors_1 = __importDefault(require("cors"));
const serve_favicon_1 = __importDefault(require("serve-favicon"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_themes_1 = require("swagger-themes");
const package_json_1 = __importDefault(require("../package.json"));
const AdultColony_1 = __importDefault(require("./AdultColony"));
const logger_1 = require("./utils/logger");
const endpoint_1 = __importDefault(require("./routes/endpoint"));
const limit_option_1 = require("./utils/limit-option");
dotenv_1.default.config();
const app = (0, express_1.default)();
const adultcolony = new AdultColony_1.default();
const theme = new swagger_themes_1.SwaggerTheme();
// Trust proxy (important for correct IP logging behind reverse proxies)
app.set("trust proxy", 1);
// Serve favicon (make sure the file exists in public/)
const faviconPath = path_1.default.join(__dirname, "..", "public", "favicon.ico");
if (fs_1.default.existsSync(faviconPath)) {
    app.use((0, serve_favicon_1.default)(faviconPath));
}
// Enable CORS
app.use((0, cors_1.default)({ origin: "*" }));
// Serve static files from public (includes Swagger assets and index.html)
app.use(express_1.default.static(path_1.default.join(__dirname, "..", "public")));
// Swagger configuration
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "AdultColony API",
            version: package_json_1.default.version,
            description: "API for scraping various adult websites.\n\nMade with ❤️ by FULLSTACKWAHAB",
            contact: {
                name: "FULLSTACKWAHAB",
                url: "https://t.me/FULLSTACKWAHAB",
            },
        },
        tags: [
            { name: "Xhamster" },
            { name: "Pornhub" },
            { name: "SpankBang" },
            { name: "XNXX" },
            { name: "XVideos" },
            { name: "Eporner" },
            { name: "HentaiFox" },
            { name: "HentaiCity" },
            { name: "XAsiat" },
            { name: "JavHDToday" },
            { name: "JavTsunami" },
            { name: "JavGiga" },
            { name: "MissAv" },
        ],
    },
    apis: ["./src/routes/*.ts", "./src/swagger/*.ts", "./src/models/*.ts"],
};
const swaggerDocs = (0, swagger_jsdoc_1.default)(swaggerOptions);
const swaggerUiOptions = {
    customSiteTitle: "AdultColony API Documentation",
    customCss: `${theme.getBuffer(swagger_themes_1.SwaggerThemeNameEnum.DRACULA)}\n${fs_1.default.readFileSync(path_1.default.join(__dirname, "..", "public", "swagger-custom.css"), "utf8")}`,
    customfavIcon: "/favicon.ico",
    swaggerOptions: {
        filter: true,
        displayRequestDuration: true,
        docExpansion: "none",
        defaultModelsExpandDepth: 0,
        defaultModelExpandDepth: 2,
        tryItOutEnabled: true,
        tagsSorter: "alpha",
        operationsSorter: "alpha",
        deepLinking: true,
        syntaxHighlight: { activate: true, theme: "agate" },
        showExtensions: true,
        showCommonExtensions: true,
    },
};
// Swagger UI route
app.use("/docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerDocs, swaggerUiOptions));
// HTML Dashboard route
app.get("/", (req, res) => {
    res.sendFile(path_1.default.join(__dirname, "..", "public", "index.html"));
});
/**
 * @swagger
 * /api/stats:
 *   get:
 *     summary: Get system statistics
 *     tags: [System]
 *     responses:
 *       200:
 *         description: Successful response with system statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 playground:
 *                   type: string
 *                 date:
 *                   type: string
 *                 rss:
 *                   type: string
 *                 heap:
 *                   type: string
 *                 server:
 *                   type: object
 *                 version:
 *                   type: string
 */
app.get("/api/stats", limit_option_1.slow, limit_option_1.limiter, async (req, res) => {
    const systemInfo = {
        success: true,
        playground: `http://adultcolony.site/docs`,
        date: new Date().toLocaleString(),
        rss: adultcolony.currentProccess().rss,
        heap: adultcolony.currentProccess().heap,
        server: await adultcolony.getServer(),
        version: package_json_1.default.version,
    };
    res.json(systemInfo);
    logger_1.logger.info({
        path: req.path,
        method: req.method,
        ip: req.ip,
        useragent: req.get("User-Agent"),
    });
});
// API endpoints
app.use((0, endpoint_1.default)());
// 404 Not Found Handler
app.use((req, res, next) => {
    logger_1.logger.error({
        path: req.url,
        method: req.method,
        ip: req.ip,
        useragent: req.get("User-Agent"),
    });
    res.status(404).json({
        error: "Page Not Found",
        message: `No route found for ${req.method} ${req.url}`,
    });
});
// Global Error Handler
app.use((error, req, res, next) => {
    logger_1.logger.error({
        error: error.message,
        stack: error.stack,
        path: req.url,
        method: req.method,
    });
    res.status(500).json({
        message: error.message,
        stack: process.env.NODE_ENV === "production" ? undefined : error.stack,
    });
});
// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ ${package_json_1.default.name} is running at http://localhost:${PORT}`);
});
