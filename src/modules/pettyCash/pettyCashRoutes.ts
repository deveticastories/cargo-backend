
import { Router } from "express";
import verifyToken from "../../middleware/verifyToken";
import * as pettyCashController from "./pettyCashController";

const router = Router();

/**
 * @swagger
 * /api/petty-cash:
 *   get:
 *     summary: Get petty cash details
 *     tags:
 *       - Petty Cash
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Petty cash details retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Petty cash not found
 *       500:
 *         description: Internal server error
 */
router.get(
    "/",
    verifyToken,
    pettyCashController.getPettyCashDetails,
);

/**
 * @swagger
 * /api/petty-cash/pickup-payments:
 *   get:
 *     summary: Get paid pickup assignments and total pickup payments
 *     tags:
 *       - Petty Cash
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Pickup payments fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Pickup payments fetched successfully.
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalPickupPayments:
 *                       type: number
 *                       example: 4000
 *                     totalRecords:
 *                       type: number
 *                       example: 2
 *                     payments:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: 6b18f744aec86a26b105a314
 *                           lrNo:
 *                             type: string
 *                             example: LR-2026-00125
 *                           amount:
 *                             type: number
 *                             example: 2500
 *                           paymentStatus:
 *                             type: string
 *                             example: Paid
 *                           paidBy:
 *                             type: object
 *                             properties:
 *                               _id:
 *                                 type: string
 *                                 example: 6b18eb46aec86a26b105a311
 *                               name:
 *                                 type: string
 *                                 example: Test Doe
 *                               email:
 *                                 type: string
 *                                 example: test@example.com
 *                               mobileNumber:
 *                                 type: string
 *                                 example: "9876543210"
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
    "/pickup-payments",
    verifyToken,
    pettyCashController.getPickupPayments,
);

export default router;
