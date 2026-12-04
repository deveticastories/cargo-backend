
import { Router } from "express";
import verifyToken from "../../../middleware/verifyToken";
import * as dailyVisitController from "./dailyVsitController.js";


const router = Router();

/**
 * @swagger
 * /api/crm/daily-visits:
 *   post:
 *     summary: Create a daily visit
 *     tags:
 *       - Daily Visits
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateDailyVisitRequest"
 *     responses:
 *       201:
 *         description: Daily visit created successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post(
    "/",
    verifyToken,
    dailyVisitController.createDailyVisit,
);

/**
 * @swagger
 * /api/crm/daily-visits:
 *   get:
 *     summary: Get all daily visits
 *     tags:
 *       - Daily Visits
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: fromDate
 *         schema:
 *           type: string
 *         example: 2026-12-01
 *
 *       - in: query
 *         name: toDate
 *         schema:
 *           type: string
 *         example: 2026-12-31
 *
 *       - in: query
 *         name: salesman
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *
 *       - in: query
 *         name: shipmentCategory
 *         schema:
 *           type: string
 *           enum: [AIR, SEA]
 *
 *       - in: query
 *         name: positionPossibility
 *         schema:
 *           type: string
 *           enum:
 *             - New Enquiry
 *             - Quoted
 *             - Negotiation
 *             - Likely to Close
 *             - Won
 *             - Lost
 *
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         example: Dubai
 *
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum:
 *             - date_newest
 *             - date_oldest
 *             - priority
 *             - lead_az
 *             - lead_za
 *
 *     responses:
 *       200:
 *         description: Daily visits retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
    "/",
    verifyToken,
    dailyVisitController.getAllDailyVisits,
);

/**
 * @swagger
 * /api/crm/daily-visits/{id}:
 *   get:
 *     summary: Get daily visit by ID
 *     tags:
 *       - Daily Visits
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Daily visit ID
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *     responses:
 *       200:
 *         description: Daily visit retrieved successfully
 *       400:
 *         description: Invalid daily visit ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Daily visit not found
 *       500:
 *         description: Internal server error
 */
router.get(
    "/:id",
    verifyToken,
    dailyVisitController.getDailyVisitById,
);

/**
 * @swagger
 * /api/crm/daily-visits/{id}:
 *   put:
 *     summary: Update daily visit
 *     tags:
 *       - Daily Visits
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Daily visit ID
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UpdateDailyVisitRequest"
 *     responses:
 *       200:
 *         description: Daily visit updated successfully
 *       400:
 *         description: Invalid daily visit ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Daily visit not found
 *       500:
 *         description: Internal server error
 */
router.put(
    "/:id",
    verifyToken,
    dailyVisitController.editDailyVisit,
);

/**
 * @swagger
 * /api/crm/daily-visits/{id}:
 *   delete:
 *     summary: Delete daily visit
 *     tags:
 *       - Daily Visits
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Daily visit ID
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *     responses:
 *       200:
 *         description: Daily visit deleted successfully
 *       400:
 *         description: Invalid daily visit ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Daily visit not found
 *       500:
 *         description: Internal server error
 */
router.delete(
    "/:id",
    verifyToken,
    dailyVisitController.deleteDailyVisit,
);

export default router;
