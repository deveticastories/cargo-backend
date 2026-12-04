
import { Router } from "express";
import verifyToken from "../../../middleware/verifyToken.js";
import * as followUpCallController from "./followUpCallController.js";

const router = Router();

/**
 * @swagger
 * /api/crm/follow-up-calls:
 *   post:
 *     summary: Create a follow-up call
 *     tags:
 *       - Follow-up Calls
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateFollowUpCallRequest"
 *     responses:
 *       201:
 *         description: Follow-up call created successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post(
  "/",
  verifyToken,
  followUpCallController.createFollowUpCall,
);

/**
 * @swagger
 * /api/crm/follow-up-calls:
 *   get:
 *     summary: Get all follow-up calls with filters
 *     tags:
 *       - Follow-up Calls
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: customer
 *         description: Filter by customer ID
 *         required: false
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *
 *       - in: query
 *         name: dailyVisit
 *         description: Filter by daily visit ID
 *         required: false
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *
 *       - in: query
 *         name: assignedTo
 *         description: Filter by assigned employee ID
 *         required: false
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *
 *       - in: query
 *         name: followUpStatus
 *         description: Filter by follow-up status
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - Pending
 *             - In Progress
 *             - Completed
 *             - Cancelled
 *
 *       - in: query
 *         name: callOutcome
 *         description: Filter by call outcome
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - Interested
 *             - Will confirm later
 *             - Shipment planned
 *             - Not interested
 *             - No answer – retry
 *
 *       - in: query
 *         name: fromDate
 *         description: Filter from assigned date
 *         required: false
 *         schema:
 *           type: string
 *           format: date
 *         example: 2026-12-01
 *
 *       - in: query
 *         name: toDate
 *         description: Filter up to assigned date
 *         required: false
 *         schema:
 *           type: string
 *           format: date
 *         example: 2026-12-04
 *
 *     responses:
 *       200:
 *         description: Follow-up calls retrieved successfully
 *       400:
 *         description: Invalid filter parameters
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  "/",
  verifyToken,
  followUpCallController.getAllFollowUpCalls,
);

/**
 * @swagger
 * /api/crm/follow-up-calls/{id}:
 *   get:
 *     summary: Get follow-up call by ID
 *     tags:
 *       - Follow-up Calls
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Follow-up call ID
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *     responses:
 *       200:
 *         description: Follow-up call retrieved successfully
 *       400:
 *         description: Invalid follow-up call ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Follow-up call not found
 *       500:
 *         description: Internal server error
 */
router.get(
  "/:id",
  verifyToken,
  followUpCallController.getFollowUpCallById,
);

/**
 * @swagger
 * /api/crm/follow-up-calls/{id}:
 *   put:
 *     summary: Update follow-up call
 *     tags:
 *       - Follow-up Calls
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Follow-up call ID
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UpdateFollowUpCallRequest"
 *     responses:
 *       200:
 *         description: Follow-up call updated successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Follow-up call not found
 *       500:
 *         description: Internal server error
 */
router.put(
  "/:id",
  verifyToken,
  followUpCallController.editFollowUpCall,
);

/**
 * @swagger
 * /api/crm/follow-up-calls/{id}/status:
 *   patch:
 *     summary: Update follow-up call status
 *     tags:
 *       - Follow-up Calls
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Follow-up call ID
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UpdateFollowUpCallStatusRequest"
 *     responses:
 *       200:
 *         description: Follow-up call status updated successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Follow-up call not found
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/:id/status",
  verifyToken,
  followUpCallController.updateFollowUpCallStatus,
);

/**
 * @swagger
 * /api/crm/follow-up-calls/{id}:
 *   delete:
 *     summary: Delete follow-up call
 *     tags:
 *       - Follow-up Calls
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Follow-up call ID
 *         schema:
 *           type: string
 *         example: 665c2f8a9b12345678901234
 *     responses:
 *       200:
 *         description: Follow-up call deleted successfully
 *       400:
 *         description: Invalid follow-up call ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Follow-up call not found
 *       500:
 *         description: Internal server error
 */
router.delete(
  "/:id",
  verifyToken,
  followUpCallController.deleteFollowUpCall,
);

export default router;
