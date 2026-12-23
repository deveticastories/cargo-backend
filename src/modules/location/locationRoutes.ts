
import express from "express";

import * as locationController from "./locationController.js";
import verifyToken from "../../middleware/verifyToken.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     UpdateLocationRequest:
 *       type: object
 *       required:
 *         - latitude
 *         - longitude
 *       properties:
 *         latitude:
 *           type: number
 *           example: 8.5241
 *         longitude:
 *           type: number
 *           example: 76.9366
 *         accuracy:
 *           type: number
 *           example: 20
 *
 *     UserLocation:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 676a12345678901234567890
 *         userId:
 *           type: string
 *           example: 676a12345678901234567890
 *         latitude:
 *           type: number
 *           example: 8.5241
 *         longitude:
 *           type: number
 *           example: 76.9366
 *         accuracy:
 *           type: number
 *           example: 20
 *         capturedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/location/update:
 *   post:
 *     summary: Update salesman location
 *     description: Save the current GPS location of the authenticated salesman.
 *     tags:
 *       - Location
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateLocationRequest'
 *     responses:
 *       201:
 *         description: Location updated successfully
 *       400:
 *         description: Invalid coordinates or unauthorized role
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post(
    "/update",
    verifyToken,
    locationController.updateLocation,
);

/**
 * @swagger
 * /api/location/latest/{userId}:
 *   get:
 *     summary: Get latest salesman location
 *     description: Get the latest recorded location of a salesman. Admin and Super Admin only.
 *     tags:
 *       - Location
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: Salesman user ID
 *     responses:
 *       200:
 *         description: Latest location retrieved successfully
 *       403:
 *         description: Access denied
 *       404:
 *         description: Location not found
 *       500:
 *         description: Internal server error
 */
router.get(
    "/latest/:userId",
    verifyToken,
    locationController.getLatestLocation,
);

/**
 * @swagger
 * /api/location/history/{userId}:
 *   get:
 *     summary: Get salesman location history
 *     description: Get paginated location history of a salesman. Admin and Super Admin only.
 *     tags:
 *       - Location
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: Salesman user ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Location history retrieved successfully
 *       403:
 *         description: Access denied
 *       500:
 *         description: Internal server error
 */
router.get(
    "/history/:userId",
    verifyToken,
    locationController.getLocationHistory,
);

/**
 * @swagger
 * /api/location/all-latest:
 *   get:
 *     summary: Get all salesmen latest locations
 *     description: Get the latest recorded location of every salesman. Admin and Super Admin only.
 *     tags:
 *       - Location
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All latest locations retrieved successfully
 *       403:
 *         description: Access denied
 *       500:
 *         description: Internal server error
 */
router.get(
    "/all-latest",
    verifyToken,
    locationController.getAllLatestLocations,
);

export default router;
