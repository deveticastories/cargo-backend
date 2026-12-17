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

/**
 * @swagger
 * /api/petty-cash/salesman-payments:
 *   get:
 *     summary: Get salesman credit notes and total salesman payments
 *     tags:
 *       - Petty Cash
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Salesman payments fetched successfully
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
 *                   example: Salesman payments fetched successfully.
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalSalesmanPayments:
 *                       type: number
 *                       example: 15000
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
 *                             example: 675abc123456789012345678
 *                           amount:
 *                             type: number
 *                             example: 10000
 *                           description:
 *                             type: string
 *                             example: Sales collection
 *                           assigned:
 *                             type: string
 *                             example: Salesman
 *                           salesman:
 *                             type: object
 *                             properties:
 *                               _id:
 *                                 type: string
 *                                 example: 675abc123456789012345679
 *                               name:
 *                                 type: string
 *                                 example: John
 *                               empId:
 *                                 type: string
 *                                 example: EMP001
 *                               contact:
 *                                 type: string
 *                                 example: "9876543210"
 *                               email:
 *                                 type: string
 *                                 example: john@example.com
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *                           updatedAt:
 *                             type: string
 *                             format: date-time
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
    "/salesman-payments",
    verifyToken,
    pettyCashController.getSalesmanPayments,
);

export default router;