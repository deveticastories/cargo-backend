
import { Router } from "express";
import {
  createBooking,
  getAllBookings,
  getBookingById,
  editBooking,
  deleteBooking,
  updateBookingStatus,
  updatePackageListStatus,
  updateStuffStatus,
  getAllBookingsOutsideUAE,
  bulkUpdateBundleMark,
} from "./bookingController.js";
import verifyToken from "../../middleware/verifyToken";

const router = Router();

/**
 * @swagger
 * /api/bookings:
 *   post:
 *     summary: Create a new booking
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateBookingRequest'
 *     responses:
 *       201:
 *         description: Booking created successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post("/", verifyToken, createBooking);

/**
 * @swagger
 * /api/bookings:
 *   get:
 *     summary: Get all bookings
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: packingStatus
 *         required: false
 *         description: Filter bookings by packing status
 *         schema:
 *           type: string
 *           enum:
 *             - Ready to Ship
 *             - Repacking Required
 *         example: Ready to Ship
 *       - in: query
 *         name: packageListStatus
 *         required: false
 *         description: Filter bookings by package list status
 *         schema:
 *           type: string
 *           enum:
 *             - Added
 *             - Pending
 *         example: Added
 *     responses:
 *       200:
 *         description: Bookings fetched successfully
 *       400:
 *         description: Invalid filter value
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get("/", verifyToken, getAllBookings);

/**
 * @swagger
 * /api/bookings/outside-uae:
 *   get:
 *     summary: Get all stuffed bookings where receiver is outside UAE
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Bookings fetched successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  "/outside-uae",
  verifyToken,
  getAllBookingsOutsideUAE,
);

/**
 * @swagger
 * /api/bookings/{id}:
 *   get:
 *     summary: Get booking by ID
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking MongoDB ID
 *     responses:
 *       200:
 *         description: Booking retrieved successfully
 *       400:
 *         description: Invalid booking ID
 *       404:
 *         description: Booking not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get("/:id", verifyToken, getBookingById);

/**
 * @swagger
 * /api/bookings/{id}:
 *   put:
 *     summary: Update booking
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateBookingRequest'
 *     responses:
 *       200:
 *         description: Booking updated successfully
 *       400:
 *         description: Invalid booking ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", verifyToken, editBooking);

/**
 * @swagger
 * /api/bookings/{id}:
 *   delete:
 *     summary: Delete booking
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking MongoDB ID
 *     responses:
 *       200:
 *         description: Booking deleted successfully
 *       400:
 *         description: Invalid booking ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", verifyToken, deleteBooking);

/**
 * @swagger
 * /api/bookings/{id}/status:
 *   patch:
 *     summary: Update booking active status
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateBookingStatusRequest'
 *     responses:
 *       200:
 *         description: Booking status updated successfully
 *       400:
 *         description: Invalid booking ID or status
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/:id/status",
  verifyToken,
  updateBookingStatus,
);

/**
 * @swagger
 * /api/bookings/{id}/package-list-status:
 *   patch:
 *     summary: Update package list status
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdatePackageListStatusRequest'
 *     responses:
 *       200:
 *         description: Package list status updated successfully
 *       400:
 *         description: Invalid booking ID or package list status
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/:id/package-list-status",
  verifyToken,
  updatePackageListStatus,
);

/**
 * @swagger
 * /api/bookings/{id}/stuff-status:
 *   patch:
 *     summary: Update stuffing status
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateStuffStatusRequest'
 *     responses:
 *       200:
 *         description: Stuff status updated successfully
 *       400:
 *         description: Invalid booking ID or stuff status
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Booking not found
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/:id/stuff-status",
  verifyToken,
  updateStuffStatus,
);


/**
 * @swagger
 * /api/bookings/bundle-mark:
 *   patch:
 *     summary: Bulk update bundle marks for multiple bookings
 *     description: Update bundle marks for multiple bookings in a single request. Each booking can have its own array of bundle marks. Existing bundle marks will be replaced.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             minItems: 1
 *             items:
 *               type: object
 *               required:
 *                 - bookingId
 *                 - bundleMark
 *               properties:
 *                 bookingId:
 *                   type: string
 *                   description: MongoDB ObjectId of the booking
 *                   example: "665c2f8a9b12345678901234"
 *                 bundleMark:
 *                   type: array
 *                   description: Array of bundle mark numbers for this booking
 *                   items:
 *                     type: number
 *                   example: [101, 102, 103]
 *           example:
 *             - bookingId: "665c2f8a9b12345678901234"
 *               bundleMark: [101, 102]
 *             - bookingId: "665c2f8a9b12345678901235"
 *               bundleMark: [103, 104, 105]
 *             - bookingId: "665c2f8a9b12345678901236"
 *               bundleMark: [106, 107]
 *
 *     responses:
 *       200:
 *         description: Bundle marks updated successfully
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
 *                   example: Bundle marks updated successfully
 *                 count:
 *                   type: integer
 *                   example: 3
 *                 bookings:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       bookingId:
 *                         type: string
 *                         example: "BKG-0001"
 *                       bundleMark:
 *                         type: array
 *                         items:
 *                           type: number
 *                         example: [101, 102]
 *
 *       400:
 *         description: Invalid request body, booking ID, duplicate booking ID, or bundle marks
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Each item must contain a valid bookingId
 *
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Unauthorized
 *
 *       404:
 *         description: One or more bookings not found or deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Bookings not found: 665c2f8a9b12345678901234"
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Internal server error
 */
router.patch(
  "/bundle-mark",
  verifyToken,
  bulkUpdateBundleMark,
);


export default router;
