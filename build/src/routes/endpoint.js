"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const cors_1 = __importDefault(require("cors"));
const limit_option_1 = require("../utils/limit-option");
const xhamsterGet_1 = require("../controllers/xhamster/xhamsterGet");
const xhamsterSearch_1 = require("../controllers/xhamster/xhamsterSearch");
const pornhubGet_1 = require("../controllers/pornhub/pornhubGet");
const pornhubSearch_1 = require("../controllers/pornhub/pornhubSearch");
const pornhubRandom_1 = require("../controllers/pornhub/pornhubRandom");
const spankbangSearch_1 = require("../controllers/spankbang/spankbangSearch");
const spankbangGet_1 = require("../controllers/spankbang/spankbangGet");
const xnxxGet_1 = require("../controllers/xnxx/xnxxGet");
const xnxxSearch_1 = require("../controllers/xnxx/xnxxSearch");
const xvideosGet_1 = require("../controllers/xvideos/xvideosGet");
const xvideosSearch_1 = require("../controllers/xvideos/xvideosSearch");
const epornerGet_1 = require("../controllers/eporner/epornerGet");
const epornerSearch_1 = require("../controllers/eporner/epornerSearch");
const xasiatGet_1 = require("../controllers/xasiat/xasiatGet");
const xasiatSearch_1 = require("../controllers/xasiat/xasiatSearch");
const javhdtodayGet_1 = require("../controllers/javhdtoday/javhdtodayGet");
const javhdtodaySearch_1 = require("../controllers/javhdtoday/javhdtodaySearch");
const javtsunamiGet_1 = require("../controllers/javtsunami/javtsunamiGet");
const javtsunamiSearch_1 = require("../controllers/javtsunami/javtsunamiSearch");
const javgigaGet_1 = require("../controllers/javgiga/javgigaGet");
const javgigaSearch_1 = require("../controllers/javgiga/javgigaSearch");
const hentaicityGet_1 = require("../controllers/hentaicity/hentaicityGet");
const hentaicitySearch_1 = require("../controllers/hentaicity/hentaicitySearch");
const hentaifoxGet_1 = require("../controllers/hentaifox/hentaifoxGet");
const hentaifoxSearch_1 = require("../controllers/hentaifox/hentaifoxSearch");
const hentaifoxRandom_1 = require("../controllers/hentaifox/hentaifoxRandom");
const missavGet_1 = require("../controllers/missav/missavGet");
const missavSearch_1 = require("../controllers/missav/missavSearch");
/**
 * @swagger
 * tags:
 *   - name: Xhamster
 *     description: Operations related to Xhamster
 *   - name: Pornhub
 *     description: Operations related to Pornhub
 *   - name: SpankBang
 *     description: Operations related to SpankBang
 *   - name: XNXX
 *     description: Operations related to XNXX
 *   - name: XVideos
 *     description: Operations related to XVideos
 *   - name: Eporner
 *     description: Operations related to Eporner
 *   - name: HentaiFox
 *     description: Operations related to HentaiFox
 *   - name: HentaiCity
 *     description: Operations related to HentaiCity
 *   - name: XAsiat
 *     description: Operations related to XAsiat
 *   - name: JavHDToday
 *     description: Operations related to JavHDToday
 *   - name: JavTsunami
 *     description: Operations related to JavTsunami
 *   - name: JavGiga
 *     description: Operations related to JavGiga
 *   - name: MissAv
 *     description: Operations related to MissAv
 */
/**
 * @swagger
 * /xhamster/get:
 *   get:
 *     summary: Get content from Xhamster
 *     tags: [Xhamster]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /xhamster/search:
 *   get:
 *     summary: Search content on Xhamster
 *     tags: [Xhamster]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /pornhub/get:
 *   get:
 *     summary: Get content from Pornhub
 *     tags: [Pornhub]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /pornhub/search:
 *   get:
 *     summary: Search content on Pornhub
 *     tags: [Pornhub]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /pornhub/random:
 *   get:
 *     summary: Get random content from Pornhub
 *     tags: [Pornhub]
 *     responses:
 *       200:
 *         description: Successfully retrieved random content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /spankbang/get:
 *   get:
 *     summary: Get content from SpankBang
 *     tags: [SpankBang]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /spankbang/search:
 *   get:
 *     summary: Search content on SpankBang
 *     tags: [SpankBang]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /xnxx/get:
 *   get:
 *     summary: Get content from XNXX
 *     tags: [XNXX]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /xnxx/search:
 *   get:
 *     summary: Search content on XNXX
 *     tags: [XNXX]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /xvideos/get:
 *   get:
 *     summary: Get content from XVideos
 *     tags: [XVideos]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /xvideos/search:
 *   get:
 *     summary: Search content on XVideos
 *     tags: [XVideos]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /eporner/get:
 *   get:
 *     summary: Get content from Eporner
 *     tags: [Eporner]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /eporner/search:
 *   get:
 *     summary: Search content on Eporner
 *     tags: [Eporner]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /xasiat/get:
 *   get:
 *     summary: Get content from XAsiat
 *     tags: [XAsiat]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /xasiat/search:
 *   get:
 *     summary: Search content on XAsiat
 *     tags: [XAsiat]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /missav/get:
 *   get:
 *     summary: Get content from MissAv
 *     tags: [MissAv]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /missav/search:
 *   get:
 *     summary: Search content on MissAv
 *     tags: [MissAv]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /javhdtoday/get:
 *   get:
 *     summary: Get content from JavHDToday
 *     tags: [JavHDToday]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /javhdtoday/search:
 *   get:
 *     summary: Search content on JavHDToday
 *     tags: [JavHDToday]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /javtsunami/get:
 *   get:
 *     summary: Get content from JavTsunami
 *     tags: [JavTsunami]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /javtsunami/search:
 *   get:
 *     summary: Search content on JavTsunami
 *     tags: [JavTsunami]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /javgiga/get:
 *   get:
 *     summary: Get content from JavGiga
 *     tags: [JavGiga]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /javgiga/search:
 *   get:
 *     summary: Search content on JavGiga
 *     tags: [JavGiga]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /hentaicity/get:
 *   get:
 *     summary: Get content from HentaiCity
 *     tags: [HentaiCity]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /hentaicity/search:
 *   get:
 *     summary: Search content on HentaiCity
 *     tags: [HentaiCity]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /hentaifox/get:
 *   get:
 *     summary: Get content from HentaiFox
 *     tags: [HentaiFox]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the content to retrieve
 *     responses:
 *       200:
 *         description: Successfully retrieved content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /hentaifox/search:
 *   get:
 *     summary: Search content on HentaiFox
 *     tags: [HentaiFox]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Successfully retrieved search results
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SearchResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /hentaifox/random:
 *   get:
 *     summary: Get random content from HentaiFox
 *     tags: [HentaiFox]
 *     responses:
 *       200:
 *         description: Successfully retrieved random content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DetailResponse'
 *       429:
 *         description: Too many requests
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     DetailResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           description: Indicates if the request was successful
 *         data:
 *           type: object
 *           properties:
 *             title:
 *               type: string
 *               description: Title of the content
 *             duration:
 *               type: string
 *               description: Duration of the content
 *             thumbnail:
 *               type: string
 *               description: URL of the thumbnail
 *             source:
 *               type: string
 *               description: Source website
 *             streams:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   url:
 *                     type: string
 *                     description: URL of the stream
 *                   quality:
 *                     type: string
 *                     description: Quality of the stream
 *             tags:
 *               type: array
 *               items:
 *                 type: string
 *               description: Tags associated with the content
 *     SearchResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           description: Indicates if the request was successful
 *         data:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 description: Title of the content
 *               url:
 *                 type: string
 *                 description: URL of the content
 *               duration:
 *                 type: string
 *                 description: Duration of the content
 *               thumbnail:
 *                 type: string
 *                 description: URL of the thumbnail
 *               source:
 *                 type: string
 *                 description: Source website
 *         pagination:
 *           type: object
 *           properties:
 *             totalPages:
 *               type: integer
 *               description: Total number of pages
 *             currentPage:
 *               type: integer
 *               description: Current page number
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           description: Indicates if the request was successful (false in this case)
 *         message:
 *           type: string
 *           description: Error message
 */
function scrapeRoutes() {
    const router = (0, express_1.Router)();
    router.get("/xhamster/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xhamsterGet_1.getXhamster);
    router.get("/xhamster/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xhamsterSearch_1.searchXhamster);
    router.get("/pornhub/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, pornhubGet_1.getPornhub);
    router.get("/pornhub/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, pornhubSearch_1.searchPornhub);
    router.get("/pornhub/random", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, pornhubRandom_1.randomPornhub);
    router.get("/spankbang/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, spankbangSearch_1.searchSpankBang);
    router.get("/spankbang/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, spankbangGet_1.getSpankbang);
    router.get("/xnxx/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xnxxGet_1.getXnxx);
    router.get("/xnxx/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xnxxSearch_1.searchXnxx);
    router.get("/xvideos/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xvideosGet_1.getXvideos);
    router.get("/xvideos/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xvideosSearch_1.searchXvideos);
    router.get("/eporner/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, epornerGet_1.getEporner);
    router.get("/eporner/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, epornerSearch_1.searchEporner);
    router.get("/hentaifox/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, hentaifoxGet_1.getHentaifox);
    router.get("/hentaifox/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, hentaifoxSearch_1.searchHentaifox);
    router.get("/hentaifox/random", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, hentaifoxRandom_1.randomHentaifox);
    router.get("/hentaicity/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, hentaicityGet_1.getHentaiCity);
    router.get("/hentaicity/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, hentaicitySearch_1.searchHentaiCity);
    router.get("/xasiat/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xasiatGet_1.getXasiat);
    router.get("/xasiat/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, xasiatSearch_1.searchXasiat);
    router.get("/javhdtoday/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, javhdtodayGet_1.getJavhdToday);
    router.get("/javhdtoday/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, javhdtodaySearch_1.searchJavhdToday);
    router.get("/javtsunami/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, javtsunamiGet_1.getJavTsunami);
    router.get("/javtsunami/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, javtsunamiSearch_1.searchJavTsunami);
    router.get("/javgiga/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, javgigaGet_1.getJavGiga);
    router.get("/javgiga/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, javgigaSearch_1.searchJavGiga);
    router.get("/missav/get", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, missavGet_1.getMissav);
    router.get("/missav/search", (0, cors_1.default)(), limit_option_1.slow, limit_option_1.limiter, missavSearch_1.searchMissav);
    return router;
}
exports.default = scrapeRoutes;
