import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Cargo Backend API",
      version: "1.0.0",
      description: "API documentation for Cargo Backend",
    },

    servers: [
      {
        url: `http://localhost:${process.env.PORT}`,
        description: "Local development server",
      },
    ],

    tags: [
      {
        name: "Auth",
        description: "Authentication APIs",
      },

      {
        name: "Employees",
        description: "Employee management APIs",
      },
      {
        name: "Receipt Entries",
        description: "Receipt entry management APIs",
      },
      {
        name: "Daily Expenses",
        description: "Daily expense management APIs",
      },
      {
        name: "Pickup Partners",
        description: "Pickup partner management APIs",
      },
      {
        name: "Customers",
        description: "Customer management APIs",
      },
      {
        name: "Stores",
        description: "Store management APIs",
      },
      {
        name: "Countries",
        description: "Country management APIs",
      },
      {
        name: "Delivery Partners",
        description: "Delivery partner management APIs",
      },
      {
        name: "Fabrics",
        description: "Fabric management APIs",
      },
      {
        name: "Pricing",
        description: "Pricing management APIs",
      },
      {
        name: "Products",
        description: "Product management APIs",
      },
      {
        name: "Pickup Assigns",
        description: "Pickup assignment management APIs",
      },

      {
        name: "Reports",
        description: "Reports management APIs",
      },

      {
        name: "Packages",
        description: "Package management APIs",
      },
      {
        name: "Containers",
        description: "Container management APIs",
      },
      {
        name: "Stuffings",
        description: "Stuffing management APIs",
      },
      {
        name: "Invoices",
        description: "Invoice management APIs",
      },
      {
        name: "Credit Notes",
        description: "Credit note management APIs",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      parameters: {
        ContainerId: {
          name: "containerId",
          in: "query",
          required: false,
          description: "Filter stuffing records by container MongoDB ObjectId",
          schema: {
            type: "string",
            example: "65f123456789abcdef123456",
          },
        },
      },

      schemas: {
        // =========================
        // AUTH
        // =========================

        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "superadmincargo@gmail.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "Cargo@123",
            },
            location: {
              type: "object",
              required: ["latitude", "longitude"],
              properties: {
                latitude: {
                  type: "number",
                  example: 8.5241,
                },
                longitude: {
                  type: "number",
                  example: 76.9366,
                },
                accuracy: {
                  type: "number",
                  example: 20,
                },
              },
            },
          },
        },

        LoginResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Login successful",
            },
            token: {
              type: "string",
              example: "eyJhbGciOiJIUzI1NiIs...",
            },
            user: {
              $ref: "#/components/schemas/User",
            },
          },
        },
        Fabric: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            name: {
              type: "string",
              example: "Cotton",
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateFabricRequest: {
          type: "object",
          required: ["name"],
          properties: {
            name: {
              type: "string",
              example: "Cotton",
            },
          },
        },

        UpdateFabricRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "Premium Cotton",
            },
          },
        },

        UpdateFabricStatusRequest: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "boolean",
              example: false,
            },
          },
        },

        Reports: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            bookingId: {
              type: "string",
              example: "BK001",
            },
            sender: {
              type: "object",
              description: "Populated sender customer details",
            },
            receiver: {
              type: "object",
              description: "Populated receiver customer details",
            },
            pickupOption: {
              type: "object",
              description: "Populated pickup option details",
            },
            date: {
              type: "string",
              format: "date-time",
            },
            billOption: {
              type: "string",
              enum: ["With Bill", "Without Bill"],
            },
            bundleCount: {
              type: "integer",
            },
            bundleType: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
            },
            bundle: {
              type: "number",
              nullable: true,
            },
            productType: {
              type: "string",
              enum: ["Branded", "Normal"],
            },
            packingStatus: {
              type: "string",
              enum: ["Ready to Ship", "Repacking Required"],
            },
            packageListStatus: {
              type: "string",
              enum: ["Added", "Pending"],
            },
            stuffStatus: {
              type: "string",
              enum: ["Pending", "Stuffed", "Ready to Stuff"],
            },
            stuffed: {
              type: "boolean",
            },
            sentToStuffing: {
              type: "boolean",
            },
            brandHandlingCharge: {
              type: "number",
            },
            pickupCharge: {
              type: "number",
            },
            bundleHandlingCharge: {
              type: "number",
            },
            status: {
              type: "boolean",
            },
            isDeleted: {
              type: "boolean",
            },
            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        ReportsResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Report fetched successfully",
            },
            count: {
              type: "integer",
              example: 2,
            },
            bookings: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Reports",
              },
            },
          },
        },


        Country: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            name: {
              type: "string",
              example: "UAE",
            },
            location: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "AJMAN",
                "SHARJAH",
                "ABUDHABI",
                "FUJAIRAH",
                "DUBAI",
              ],
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateCountryRequest: {
          type: "object",
          required: ["name"],
          properties: {
            name: {
              type: "string",
              example: "UAE",
            },
            location: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "AJMAN",
                "SHARJAH",
                "ABUDHABI",
                "FUJAIRAH",
                "DUBAI",
              ],
            },
          },
        },

        UpdateCountryRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "UAE",
            },
            location: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "AJMAN",
                "SHARJAH",
                "ABUDHABI",
                "FUJAIRAH",
                "DUBAI",
              ],
            },
          },
        },

        UpdateCountryStatusRequest: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "boolean",
              example: false,
            },
          },
        },
        User: {
          type: "object",
          properties: {
            id: {
              type: "string",
              example: "65f123456789abcdef123456",
            },
            email: {
              type: "string",
              format: "email",
              example: "admin@example.com",
            },
            role: {
              type: "string",
              enum: ["SuperAdmin", "Admin", "Employee"],
              example: "SuperAdmin",
            },
          },
        },
        DeliveryPartner: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            name: {
              type: "string",
              example: "DHL Express",
            },

            whatsapp: {
              type: "string",
              example: "+919876543210",
            },

            from: {
              $ref: "#/components/schemas/Country",
            },

            toCountry: {
              $ref: "#/components/schemas/Country",
            },

            charge: {
              type: "number",
              example: 500,
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateDeliveryPartnerRequest: {
          type: "object",
          required: [
            "name",
            "whatsapp",
            "from",
            "toCountry",
          ],
          properties: {
            name: {
              type: "string",
              example: "DHL Express",
            },

            whatsapp: {
              type: "string",
              example: "+919876543210",
            },

            from: {
              type: "string",
              description: "Country ID",
              example: "665c2f8a9b12345678901234",
            },

            toCountry: {
              type: "string",
              description: "Destination country ID",
              example: "665c2f8a9b12345678901235",
            },

            charge: {
              type: "number",
              example: 500,
            },
          },
        },

        UpdateDeliveryPartnerRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "DHL Express",
            },

            whatsapp: {
              type: "string",
              example: "+919876543210",
            },

            from: {
              type: "string",
              description: "Country ID",
              example: "665c2f8a9b12345678901234",
            },

            toCountry: {
              type: "string",
              description: "Destination country ID",
              example: "665c2f8a9b12345678901235",
            },

            charge: {
              type: "number",
              example: 750,
            },
          },
        },


        DailyVisit: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            date: {
              type: "string",
              format: "date-time",
              example: "2026-12-04T09:00:00.000Z",
            },

            salesman: {
              type: "string",
              description: "Salesman User ID",
              example: "665c2f8a9b12345678901235",
            },

            country: {
              type: "string",
              description: "Country ID",
              example: "665c2f8a9b12345678901236",
            },

            location: {
              type: "string",
              example: "Dubai, UAE",
            },

            leadName: {
              type: "string",
              example: "ABC Trading LLC",
            },

            businessCategory: {
              type: "string",
              enum: [
                "Garments",
                "Electronics",
                "Spices & Food",
                "Auto Parts",
                "Machinery",
                "Pharma",
                "Handicrafts",
                "Other",
              ],
              example: "Garments",
            },

            shipmentCategory: {
              type: "string",
              enum: ["AIR", "SEA"],
              example: "SEA",
            },

            positionPossibility: {
              type: "string",
              enum: [
                "New Enquiry",
                "Quoted",
                "Negotiation",
                "Likely to Close",
                "Won",
                "Lost",
              ],
              example: "Negotiation",
            },

            followUpPriority: {
              type: "string",
              enum: ["Low", "Medium", "High"],
              example: "High",
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateDailyVisitRequest: {
          type: "object",
          required: [
            "salesman",
            "country",
            "location",
            "leadName",
            "businessCategory",
            "shipmentCategory",
          ],
          properties: {
            date: {
              type: "string",
              format: "date-time",
              example: "2026-12-04T09:00:00.000Z",
            },

            salesman: {
              type: "string",
              description: "Salesman User ID",
              example: "665c2f8a9b12345678901235",
            },

            country: {
              type: "string",
              description: "Country ID",
              example: "665c2f8a9b12345678901236",
            },

            location: {
              type: "string",
              example: "Dubai, UAE",
            },

            leadName: {
              type: "string",
              example: "ABC Trading LLC",
            },

            businessCategory: {
              type: "string",
              enum: [
                "Garments",
                "Electronics",
                "Spices & Food",
                "Auto Parts",
                "Machinery",
                "Pharma",
                "Handicrafts",
                "Other",
              ],
              example: "Garments",
            },

            shipmentCategory: {
              type: "string",
              enum: ["AIR", "SEA"],
              example: "SEA",
            },

            positionPossibility: {
              type: "string",
              enum: [
                "New Enquiry",
                "Quoted",
                "Negotiation",
                "Likely to Close",
                "Won",
                "Lost",
              ],
              example: "New Enquiry",
            },

            followUpPriority: {
              type: "string",
              enum: ["Low", "Medium", "High"],
              example: "Medium",
            },
          },
        },

        UpdateDailyVisitRequest: {
          type: "object",
          properties: {
            date: {
              type: "string",
              format: "date-time",
              example: "2026-12-04T09:00:00.000Z",
            },

            salesman: {
              type: "string",
              description: "Salesman User ID",
              example: "665c2f8a9b12345678901235",
            },

            country: {
              type: "string",
              description: "Country ID",
              example: "665c2f8a9b12345678901236",
            },

            location: {
              type: "string",
              example: "Dubai, UAE",
            },

            leadName: {
              type: "string",
              example: "ABC Trading LLC",
            },

            businessCategory: {
              type: "string",
              enum: [
                "Garments",
                "Electronics",
                "Spices & Food",
                "Auto Parts",
                "Machinery",
                "Pharma",
                "Handicrafts",
                "Other",
              ],
              example: "Electronics",
            },

            shipmentCategory: {
              type: "string",
              enum: ["AIR", "SEA"],
              example: "AIR",
            },

            positionPossibility: {
              type: "string",
              enum: [
                "New Enquiry",
                "Quoted",
                "Negotiation",
                "Likely to Close",
                "Won",
                "Lost",
              ],
              example: "Quoted",
            },

            followUpPriority: {
              type: "string",
              enum: ["Low", "Medium", "High"],
              example: "High",
            },
          },
        },
        FollowUpCall: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            dailyVisit: {
              $ref: "#/components/schemas/DailyVisit",
            },

            assignedTo: {
              type: "string",
              description: "Assigned employee ID",
              example: "665c2f8a9b12345678901235",
            },

            instructionNote: {
              type: "string",
              example: "Contact customer regarding the quotation.",
            },

            followUpStatus: {
              type: "string",
              enum: ["Pending", "In Progress", "Completed", "Cancelled", "Assigned"],
              example: "Pending",
            },

            assignedDate: {
              type: "string",
              format: "date-time",
              example: "2026-12-04T09:00:00.000Z",
            },

            completedDate: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-12-05T10:30:00.000Z",
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateFollowUpCallRequest: {
          type: "object",
          required: ["assignedTo"],
          properties: {
            customer: {
              type: "string",
              description: "Customer ID",
              example: "665c2f8a9b12345678901230",
              nullable: true,
            },

            dailyVisit: {
              type: "string",
              description: "Daily Visit ID",
              example: "665c2f8a9b12345678901234",
              nullable: true,
            },

            assignedTo: {
              type: "string",
              description: "Assigned employee ID",
              example: "665c2f8a9b12345678901235",
            },

            instructionNote: {
              type: "string",
              example: "Contact customer regarding the quotation.",
            },

            followUpStatus: {
              type: "string",
              enum: [
                "Pending",
                "In Progress",
                "Completed",
                "Cancelled",
                "Assigned",

              ],
              default: "Pending",
              example: "Pending",
            },

            assignedDate: {
              type: "string",
              format: "date-time",
              example: "2026-12-04T09:00:00.000Z",
            },
          },
        },

        UpdateFollowUpCallRequest: {
          type: "object",
          properties: {
            customer: {
              type: "string",
              description: "Customer ID",
              example: "665c2f8a9b12345678901230",
              nullable: true,
            },

            dailyVisit: {
              type: "string",
              description: "Daily Visit ID",
              example: "665c2f8a9b12345678901234",
              nullable: true,
            },

            assignedTo: {
              type: "string",
              description: "Assigned employee ID",
              example: "665c2f8a9b12345678901235",
            },

            customerVisitAssignedTo: {
              type: "string",
              description: "User ID assigned to the customer visit",
              example: "665c2f8a9b12345678901236",
              nullable: true,
            },

            instructionNote: {
              type: "string",
              example: "Call customer again regarding the quotation.",
            },

            followUpStatus: {
              type: "string",
              enum: [
                "Pending",
                "In Progress",
                "Completed",
                "Cancelled",
                "Assigned",
              ],
              example: "In Progress",
            },

            callOutcome: {
              type: "string",
              enum: [
                "Interested",
                "Will confirm later",
                "Shipment planned",
                "Not interested",
                "No answer – retry",
              ],
              nullable: true,
              example: "Shipment planned",
            },

            assignedDate: {
              type: "string",
              format: "date-time",
            },

            completedDate: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
          },
        },
        UpdateFollowUpCallStatusRequest: {
          type: "object",
          required: ["followUpStatus"],
          properties: {
            followUpStatus: {
              type: "string",
              enum: ["Pending", "In Progress", "Completed", "Cancelled", "Assigned"],
              example: "Completed",
            },
          },
        },

        WhatsAppRecipient: {
          type: "object",
          properties: {
            phoneNumber: {
              type: "string",
              example: "+919876543210",
            },

            deliveryStatus: {
              type: "string",
              enum: [
                "Pending",
                "Queued",
                "Sending",
                "Sent",
                "Delivered",
                "Read",
                "Failed",
                "Undelivered",
              ],
              example: "Delivered",
            },

            messageSid: {
              type: "string",
              nullable: true,
              example: "SM123456789abcdef",
            },

            errorMessage: {
              type: "string",
              nullable: true,
              example: "Invalid WhatsApp number",
            },
          },
        },


        WhatsAppMessage: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "674abc123456789012345680",
            },

            groupIds: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "674abc123456789012345678",
                "674abc123456789012345679",
              ],
            },

            templateSid: {
              type: "string",
              example: "HX76ba8d2c35f1e63cd561a583a40408c1",
            },

            totalRecipients: {
              type: "number",
              example: 100,
            },

            sentCount: {
              type: "number",
              example: 95,
            },

            failedCount: {
              type: "number",
              example: 5,
            },

            campaignStatus: {
              type: "string",
              enum: [
                "Processing",
                "Completed",
                "Partially Failed",
                "Failed",
              ],
              example: "Partially Failed",
            },

            recipients: {
              type: "array",
              items: {
                $ref: "#/components/schemas/WhatsAppRecipient",
              },
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateWhatsAppMessageRequest: {
          type: "object",
          required: ["groupIds", "templateSid"],
          properties: {
            groupIds: {
              type: "array",
              minItems: 1,
              items: {
                type: "string",
              },
              example: [
                "674abc123456789012345678",
                "674abc123456789012345679",
              ],
            },

            templateSid: {
              type: "string",
              example: "HX76ba8d2c35f1e63cd561a583a40408c1",
            },

            contentVariables: {
              type: "object",
              additionalProperties: {
                type: "string",
              },
              example: {
                "1": "Customer",
                "2": "Christmas",
              },
            },
          },
        },

        WhatsAppMessageResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            message: {
              type: "string",
              example: "WhatsApp campaign processed successfully",
            },

            data: {
              $ref: "#/components/schemas/WhatsAppMessage",
            },
          },
        },

        WhatsAppMessagesResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            message: {
              type: "string",
              example: "WhatsApp message history fetched successfully",
            },

            data: {
              type: "array",
              items: {
                $ref: "#/components/schemas/WhatsAppMessage",
              },
            },
          },
        },


        PickupAssign: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            transport: {
              $ref: "#/components/schemas/PickupPartner",
            },

            sender: {
              type: "string",
              nullable: true,
              description: "Sender ID",
              example: "665c2f8a9b12345678901235",
            },

            receiver: {
              type: "string",
              nullable: true,
              description: "Receiver ID",
              example: "665c2f8a9b12345678901236",
            },

            lrNo: {
              type: "string",
              example: "LR-2026-00125",
            },

            bundleCount: {
              type: "number",
              example: 10,
            },

            amount: {
              type: "number",
              example: 2500,
            },

            paymentStatus: {
              type: "string",
              enum: ["Unpaid", "Paid"],
              example: "Unpaid",
            },

            pickupStatus: {
              type: "string",
              enum: ["Pending", "Partially Collected", "Collected"],
              example: "Pending",
            },

            collectedBundle: {
              type: "number",
              example: 0,
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreatePickupAssignRequest: {
          type: "object",
          required: [
            "transport",
            "lrNo",
            "bundleCount",
            "amount",
          ],
          properties: {
            transport: {
              type: "string",
              description: "Pickup Partner ID",
              example: "665c2f8a9b12345678901234",
            },

            sender: {
              type: "string",
              nullable: true,
              description: "Sender ID (Optional)",
              example: "665c2f8a9b12345678901235",
            },

            receiver: {
              type: "string",
              nullable: true,
              description: "Receiver ID (Optional)",
              example: "665c2f8a9b12345678901236",
            },

            lrNo: {
              type: "string",
              example: "LR-2026-00125",
            },

            bundleCount: {
              type: "number",
              minimum: 1,
              example: 10,
            },

            amount: {
              type: "number",
              minimum: 0,
              example: 2500,
            },

            paymentStatus: {
              type: "string",
              enum: ["Unpaid", "Paid"],
              example: "Unpaid",
            },

            collectedBundle: {
              type: "number",
              minimum: 0,
              example: 0,
            },
          },
        },

        UpdatePickupAssignRequest: {
          type: "object",
          properties: {
            transport: {
              type: "string",
              description: "Pickup Partner ID",
              example: "665c2f8a9b12345678901234",
            },

            sender: {
              type: "string",
              nullable: true,
              description: "Sender ID (Optional)",
              example: "665c2f8a9b12345678901235",
            },

            receiver: {
              type: "string",
              nullable: true,
              description: "Receiver ID (Optional)",
              example: "665c2f8a9b12345678901236",
            },

            lrNo: {
              type: "string",
              example: "LR-2026-00125",
            },

            bundleCount: {
              type: "number",
              minimum: 1,
              example: 15,
            },

            amount: {
              type: "number",
              minimum: 0,
              example: 3000,
            },

            paymentStatus: {
              type: "string",
              enum: ["Unpaid", "Paid"],
              example: "Paid",
            },

            pickupStatus: {
              type: "string",
              enum: ["Pending", "Partially Collected", "Collected"],
              example: "Pending",
            },

            collectedBundle: {
              type: "number",
              minimum: 0,
              example: 5,
            },
          },
        },


        UpdatePickupAssignStatusRequest: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "boolean",
              example: false,
            },
          },
        },

        UpdatePickupPaymentStatusRequest: {
          type: "object",
          required: ["paymentStatus"],
          properties: {
            paymentStatus: {
              type: "string",
              enum: ["Unpaid", "Paid"],
              example: "Paid",
            },
          },
        },

        MarkPickupCollectedRequest: {
          type: "object",
          required: ["collectedBundle"],
          properties: {
            collectedBundle: {
              type: "number",
              minimum: 0,
              example: 10,
              description:
                "Number of bundles actually collected. Cannot exceed bundleCount.",
            },
          },
        },

        PreBooking: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "6ac60a656955d9a90ad2f41c",
            },

            preBookingId: {
              type: "string",
              example: "PBK-0006",
            },

            sender: {
              $ref: "#/components/schemas/Customer",
            },

            phoneNumber: {
              type: "string",
              example: "+919876543210",
            },

            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-07T10:30:00.000Z",
            },

            bundleCount: {
              type: "number",
              example: 10,
            },

            bundleType: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "Bundle",
            },

            preBookingStatus: {
              type: "string",
              enum: ["Pending", "Collected", "Canceled"],
              example: "Collected",
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreatePreBookingRequest: {
          type: "object",
          required: [
            "sender",
            "phoneNumber",
            "date",
            "bundleCount",
            "bundleType",
          ],
          properties: {
            sender: {
              type: "string",
              description: "Customer ID",
              example: "665c2f8a9b12345678901234",
            },

            phoneNumber: {
              type: "string",
              example: "+919876543210",
            },

            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-07T10:30:00.000Z",
            },

            bundleCount: {
              type: "number",
              minimum: 1,
              example: 10,
            },

            bundleType: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "Bundle",
            },
          },
        },

        UpdatePreBookingRequest: {
          type: "object",
          properties: {
            sender: {
              type: "string",
              description: "Customer ID",
              example: "665c2f8a9b12345678901234",
            },

            phoneNumber: {
              type: "string",
              example: "+919876543210",
            },

            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-07T10:30:00.000Z",
            },

            bundleCount: {
              type: "number",
              minimum: 1,
              example: 15,
            },

            bundleType: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "Box",
            },
          },
        },

        UpdatePreBookingStatusRequest: {
          type: "object",
          required: ["preBookingStatus"],
          properties: {
            preBookingStatus: {
              type: "string",
              enum: ["Pending", "Collected", "Canceled"],
              example: "Collected",
            },
          },
        },

        WhatsAppGroup: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            name: {
              type: "string",
              example: "Kerala Customers",
            },

            mobilenumbers: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "9876543210",
                "9876543211",
                "9876543212",
              ],
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            createdBy: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            updatedBy: {
              type: "string",
              nullable: true,
              example: "665c2f8a9b12345678901235",
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateWhatsAppGroupRequest: {
          type: "object",

          required: ["name"],

          properties: {
            name: {
              type: "string",
              example: "Kerala Customers",
            },

            mobilenumbers: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "9876543210",
                "9876543211",
              ],
            },
          },
        },

        UpdateWhatsAppGroupRequest: {
          type: "object",

          properties: {
            name: {
              type: "string",
              example: "Updated Kerala Customers",
            },

            addNumbers: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "9876543212",
                "9876543213",
              ],
            },

            removeNumbers: {
              type: "array",
              items: {
                type: "string",
              },
              example: [
                "9876543210",
              ],
            },
          },
        },

        WhatsAppGroupResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            message: {
              type: "string",
              example: "WhatsApp group fetched successfully",
            },

            data: {
              $ref: "#/components/schemas/WhatsAppGroup",
            },
          },
        },

        WhatsAppGroupsResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            message: {
              type: "string",
              example: "WhatsApp groups fetched successfully",
            },

            data: {
              type: "array",
              items: {
                $ref: "#/components/schemas/WhatsAppGroup",
              },
            },
          },
        },

        UserLocation: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "676a12345678901234567890",
            },

            userId: {
              type: "string",
              example: "676a12345678901234567891",
            },

            latitude: {
              type: "number",
              example: 8.5241,
            },

            longitude: {
              type: "number",
              example: 76.9366,
            },

            accuracy: {
              type: "number",
              example: 20,
            },

            capturedAt: {
              type: "string",
              format: "date-time",
              example: "2026-12-23T04:30:00.000Z",
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        UpdateLocationRequest: {
          type: "object",

          required: ["latitude", "longitude"],

          properties: {
            latitude: {
              type: "number",
              minimum: -90,
              maximum: 90,
              example: 8.5241,
            },

            longitude: {
              type: "number",
              minimum: -180,
              maximum: 180,
              example: 76.9366,
            },

            accuracy: {
              type: "number",
              minimum: 0,
              example: 20,
            },
          },
        },

        UpdateLocationResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            message: {
              type: "string",
              example: "Location updated successfully",
            },

            data: {
              $ref: "#/components/schemas/UserLocation",
            },
          },
        },

        LocationHistoryResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            locations: {
              type: "array",
              items: {
                $ref: "#/components/schemas/UserLocation",
              },
            },

            total: {
              type: "number",
              example: 25,
            },

            page: {
              type: "number",
              example: 1,
            },

            limit: {
              type: "number",
              example: 10,
            },

            totalPages: {
              type: "number",
              example: 3,
            },
          },
        },

        AllLatestLocationsResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            total: {
              type: "number",
              example: 5,
            },

            data: {
              type: "array",
              items: {
                allOf: [
                  {
                    $ref: "#/components/schemas/UserLocation",
                  },
                  {
                    type: "object",
                    properties: {
                      user: {
                        type: "object",
                        properties: {
                          name: {
                            type: "string",
                            example: "Rahul",
                          },
                          empId: {
                            type: "string",
                            example: "EMP001",
                          },
                          contact: {
                            type: "string",
                            example: "9876543210",
                          },
                        },
                      },
                    },
                  },
                ],
              },
            },
          },
        },

        Booking: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            bookingId: {
              type: "string",
              example: "INT-0001",
            },

            sender: {
              type: "object",
              description: "Populated sender customer",
            },

            receiver: {
              type: "object",
              description: "Populated receiver customer",
            },

            pickupOption: {
              type: "object",
              nullable: true,
              description: "Populated pickup assign",
            },

            pickupPartner: {
              type: "object",
              nullable: true,
              description: "Populated pickup partner (set when booked straight with a partner)",
            },

            pickupVia: {
              type: "string",
              enum: ["Our Pickup Boy", "Direct to Store", "Pickup Partner"],
            },

            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-07T10:30:00.000Z",
            },

            billOption: {
              type: "string",
              enum: ["With Bill", "Without Bill"],
              example: "With Bill",
            },

            bundleCount: {
              type: "number",
              example: 12,
            },

            bundleType: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "Bundle",
            },

            bundle: {
              type: "number",
              nullable: true,
              example: 12,
              description:
                "Final bundle quantity. Null when packing requires repacking.",
            },

            productType: {
              type: "string",
              enum: ["Branded", "Normal"],
              example: "Branded",
            },

            packingStatus: {
              type: "string",
              enum: ["Ready to Ship", "Repacking Required"],
              example: "Ready to Ship",
            },

            packageListStatus: {
              type: "string",
              enum: ["Added", "Pending"],
              example: "Pending",
            },

            stuffStatus: {
              type: "string",
              enum: ["Pending", "Stuffed", "Ready to Stuff"],
              example: "Pending",
            },

            stuffed: {
              type: "boolean",
              example: false,
            },

            sentToStuffing: {
              type: "boolean",
              example: false,
            },

            brandHandlingCharge: {
              type: "number",
              example: 100,
            },

            pickupCharge: {
              type: "number",
              example: 50,
            },

            bundleHandlingCharge: {
              type: "number",
              example: 25,
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateBookingRequest: {
          type: "object",

          required: [
            "sender",
            "receiver",
            "date",
            "billOption",
            "bundleCount",
            "bundleType",
            "productType",
          ],

          properties: {
            sender: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            receiver: {
              type: "string",
              example: "665c2f8a9b12345678901235",
            },

            pickupOption: {
              type: "string",
              nullable: true,
              description: "PickupAssign id — when pickupVia is 'Pickup Partner', either this or pickupPartner is required on create",
              example: "665c2f8a9b12345678901236",
            },

            pickupPartner: {
              type: "string",
              nullable: true,
              description: "PickupPartner id — used when the partner has no pickup assign",
              example: "665c2f8a9b12345678901237",
            },

            pickupVia: {
              type: "string",
              enum: ["Our Pickup Boy", "Direct to Store", "Pickup Partner"],
              default: "Our Pickup Boy",
              example: "Direct to Store",
            },

            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-07T10:30:00.000Z",
            },

            billOption: {
              type: "string",
              enum: ["With Bill", "Without Bill"],
              example: "With Bill",
            },

            bundleCount: {
              type: "number",
              minimum: 1,
              example: 12,
            },

            bundleType: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "Bundle",
            },

            productType: {
              type: "string",
              enum: ["Branded", "Normal"],
              example: "Branded",
            },

            packingStatus: {
              type: "string",
              enum: ["Ready to Ship", "Repacking Required"],
              example: "Repacking Required",
            },

            packageListStatus: {
              type: "string",
              enum: ["Added", "Pending"],
              example: "Pending",
            },

            stuffStatus: {
              type: "string",
              enum: ["Pending", "Stuffed"],
              example: "Pending",
            },

            stuffed: {
              type: "boolean",
              example: false,
            },

            sentToStuffing: {
              type: "boolean",
              example: false,
            },

            brandHandlingCharge: {
              type: "number",
              minimum: 0,
              example: 100,
            },

            pickupCharge: {
              type: "number",
              minimum: 0,
              example: 50,
            },

            bundleHandlingCharge: {
              type: "number",
              minimum: 0,
              example: 25,
            },
          },
        },

        UpdateBookingRequest: {
          type: "object",

          properties: {
            sender: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            receiver: {
              type: "string",
              example: "665c2f8a9b12345678901235",
            },

            pickupOption: {
              type: "string",
              nullable: true,
              description: "PickupAssign id — when pickupVia is 'Pickup Partner', either this or pickupPartner is required on create",
              example: "665c2f8a9b12345678901236",
            },

            pickupPartner: {
              type: "string",
              nullable: true,
              description: "PickupPartner id — used when the partner has no pickup assign",
              example: "665c2f8a9b12345678901237",
            },

            pickupVia: {
              type: "string",
              enum: ["Our Pickup Boy", "Direct to Store", "Pickup Partner"],
              default: "Our Pickup Boy",
              example: "Direct to Store",
            },

            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-07T10:30:00.000Z",
            },

            billOption: {
              type: "string",
              enum: ["With Bill", "Without Bill"],
            },

            bundleCount: {
              type: "number",
              minimum: 1,
            },

            bundleType: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
            },

            productType: {
              type: "string",
              enum: ["Branded", "Normal"],
            },

            packingStatus: {
              type: "string",
              enum: ["Ready to Ship", "Repacking Required"],
            },

            packageListStatus: {
              type: "string",
              enum: ["Added", "Pending"],
            },

            stuffStatus: {
              type: "string",
              enum: ["Pending", "Stuffed"],
            },

            stuffed: {
              type: "boolean",
            },

            sentToStuffing: {
              type: "boolean",
            },

            brandHandlingCharge: {
              type: "number",
              minimum: 0,
            },

            pickupCharge: {
              type: "number",
              minimum: 0,
            },

            bundleHandlingCharge: {
              type: "number",
              minimum: 0,
            },
          },
        },

        UpdateBookingStatusRequest: {
          type: "object",

          required: ["status"],

          properties: {
            status: {
              type: "boolean",
              example: true,
            },
          },
        },

        UpdatePackageListStatusRequest: {

          type: "object",

          required: ["packageListStatus"],

          properties: {
            packageListStatus: {
              type: "string",
              enum: ["Added", "Pending"],
              example: "Added",
            },
          },
        },

        UpdateStuffStatusRequest: {
          type: "object",

          required: ["stuffStatus"],

          properties: {
            stuffStatus: {
              type: "string",
              enum: ["Pending", "Stuffed", "Ready to Stuff"],
              example: "Stuffed",
            },
          },
        },
        CreateCreditNoteRequest: {
          type: "object",
          required: ["amount"],
          properties: {
            amount: {
              type: "number",
              minimum: 0,
              example: 1500,
            },
            description: {
              type: "string",
              example: "Credit note for customer refund",
            },
            assigned: {
              type: "string",
              enum: ["Our Pickup Boy", "Salesman", "Other"],
              default: "Other",
              example: "Salesman",
            },
            salesman: {
              type: "string",
              description: "User ID of the assigned salesman",
              example: "675abc123456789012345678",
            },
          },
        },

        UpdateCreditNoteRequest: {
          type: "object",
          minProperties: 1,
          properties: {
            amount: {
              type: "number",
              minimum: 0,
              example: 2000,
            },
            description: {
              type: "string",
              example: "Updated credit note description",
            },
            assigned: {
              type: "string",
              enum: ["Our Pickup Boy", "Salesman", "Other"],
              example: "Salesman",
            },
            salesman: {
              type: "string",
              nullable: true,
              description: "User ID of the assigned salesman",
              example: "675abc123456789012345678",
            },
          },
        },
        CreateDailyExpenseRequest: {
          type: "object",
          required: ["date", "expenseType", "paymentType", "amount"],
          properties: {
            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-08T10:30:00.000Z",
            },
            expenseType: {
              type: "string",
              example: "Fuel",
            },
            paymentType: {
              type: "string",
              enum: ["Cash", "UPI"],
              example: "UPI",
            },
            amount: {
              type: "number",
              minimum: 0,
              example: 1500,
            },
            description: {
              type: "string",
              example: "Vehicle fuel expense",
            },
          },
        },

        UpdateDailyExpenseRequest: {
          type: "object",
          minProperties: 1,
          properties: {
            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-08T10:30:00.000Z",
            },
            expenseType: {
              type: "string",
              example: "Maintenance",
            },
            paymentType: {
              type: "string",
              enum: ["Cash", "UPI"],
              example: "Cash",
            },
            amount: {
              type: "number",
              minimum: 0,
              example: 2000,
            },
            description: {
              type: "string",
              example: "Updated expense description",
            },
          },
        },
        // =========================
        // EMPLOYEE
        // =========================
        Stuffing: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f123456789abcdef123456",
            },
            container: {
              type: "string",
              description: "Container MongoDB ObjectId",
              example: "65f123456789abcdef123456",
            },
            bookings: {
              type: "array",
              items: {
                type: "string",
              },
              description: "Array of booking MongoDB ObjectIds",
            },
            date: {
              type: "string",
              format: "date-time",
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateStuffingRequest: {
          type: "object",
          required: ["container", "bookings"],
          properties: {
            container: {
              type: "string",
              example: "65f123456789abcdef123456",
            },
            bookings: {
              type: "array",
              minItems: 1,
              items: {
                type: "string",
              },
              example: [
                "65f123456789abcdef123457",
                "65f123456789abcdef123458",
              ],
            },
            date: {
              type: "string",
              format: "date-time",
            },
          },

        },

        PackageProduct: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "6ac5cc549c7d9b82ddfd8bc9",
            },

            product: {
              type: "object",
              description: "Populated product",
              properties: {
                _id: {
                  type: "string",
                  example: "6ac5cc549c7d9b82ddfd8bc6",
                },
                name: {
                  type: "string",
                  example: "MENS T SHIRT",
                },
              },
            },

            quantity: {
              type: "number",
              example: 10,
            },

            unit: {
              type: "object",
              description: "Populated unit",
              properties: {
                _id: {
                  type: "string",
                  example: "6ac5cc619c7d9b82ddfd8bc8",
                },
                name: {
                  type: "string",
                  example: "Pieces",
                },
              },
            },

            fabric: {
              type: "object",
              nullable: true,
              description: "Populated fabric",
              properties: {
                _id: {
                  type: "string",
                  example: "6ac5cc619c7d9b82ddfd8bc7",
                },
                name: {
                  type: "string",
                  example: "Cotton",
                },
              },
            },

            description: {
              type: "string",
              nullable: true,
              example: "Cotton shirts",
            },
          },
        },
        PackageBundle: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "6ac5cc549c7d9b82ddfd8bc9",
            },

            bundleNo: {
              type: "number",
              example: 1,
            },

            netWeight: {
              type: "number",
              example: 20,
            },

            grossWeight: {
              type: "number",
              example: 22,
            },

            products: {
              type: "array",
              items: {
                $ref: "#/components/schemas/PackageProduct",
              },
            },
          },
        },
        InvoiceCreateRequest: {
          type: "object",
          required: ["container", "booking", "deliveryPartner"],
          properties: {
            container: {
              type: "string",
              example: "66f123456789abcdef123456",
            },
            booking: {
              type: "string",
              example: "66f123456789abcdef123457",
            },
            deliveryPartner: {
              type: "string",
              example: "66f123456789abcdef123458",
            },
          },
        },

        Invoice: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "66f123456789abcdef123459",
            },
            invoiceNo: {
              type: "string",
              example: "INV-0001",
            },
            container: {
              type: "string",
              example: "66f123456789abcdef123456",
            },
            booking: {
              type: "string",
              example: "66f123456789abcdef123457",
            },
            subtotal: {
              type: "number",
              example: 500,
            },
            additionalCharges: {
              type: "number",
              example: 80,
            },
            receivableDiscount: {
              type: "number",
              example: 30,
            },
            deliveryPartner: {
              type: "string",
              example: "66f123456789abcdef123458",
            },
            total: {
              type: "number",
              example: 550,
            },
          },
        },
        Package: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f123456789abcdef123456",
            },

            booking: {
              type: "object",
              description: "Populated booking",
              properties: {
                _id: {
                  type: "string",
                  example: "65f123456789abcdef123456",
                },

                bookingId: {
                  type: "string",
                  example: "INT-0034",
                },

                date: {
                  type: "string",
                  format: "date-time",
                  example: "2026-10-08T00:00:00.000Z",
                },

                sender: {
                  type: "object",
                  properties: {
                    _id: {
                      type: "string",
                      example: "65f123456789abcdef123401",
                    },

                    name: {
                      type: "string",
                      example: "Muthu",
                    },

                    whatsapp: {
                      type: "string",
                      example: "+919876543210",
                    },

                    alternativeNo: {
                      type: "string",
                      nullable: true,
                      example: "+919876543211",
                    },

                    country: {
                      type: "string",
                      example: "India",
                    },

                    location: {
                      type: "string",
                      example: "Kerala",
                    },
                  },
                },

                receiver: {
                  type: "object",
                  properties: {
                    _id: {
                      type: "string",
                      example: "65f123456789abcdef123402",
                    },

                    name: {
                      type: "string",
                      example: "AL SLATER RAHEEM",
                    },

                    whatsapp: {
                      type: "string",
                      example: "+97338392623",
                    },

                    alternativeNo: {
                      type: "string",
                      nullable: true,
                    },

                    country: {
                      type: "string",
                      example: "BAHRAIN",
                    },

                    location: {
                      type: "string",
                      nullable: true,
                    },
                  },
                },

                pickupOption: {
                  type: "object",
                  properties: {
                    _id: {
                      type: "string",
                      example: "65f123456789abcdef123403",
                    },

                    name: {
                      type: "string",
                      example: "Pickup Partner",
                    },

                    whatsapp: {
                      type: "string",
                      example: "+919876543210",
                    },
                  },
                },
              },
            },
            repackedBy: {
              type: "string",
              description: "Name of the person who repacked the package",
              example: "John",
            },
            bundles: {
              type: "array",
              items: {
                $ref: "#/components/schemas/PackageBundle",
              },
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreatePackageRequest: {
          type: "object",

          required: [
            "booking",
            "bundles",
          ],

          properties: {
            booking: {
              type: "string",
              description: "Booking ObjectId",
              example: "65f123456789abcdef123456",
            },

            repackedBy: {
              type: "string",
              description: "Name of the person who repacked the package",
              example: "John",
            },

            bundles: {
              type: "array",

              items: {
                type: "object",

                required: [
                  "bundleNo",
                  "products",
                ],

                properties: {
                  bundleNo: {
                    type: "number",
                    example: 1,
                  },

                  netWeight: {
                    type: "number",
                    example: 20,
                  },

                  grossWeight: {
                    type: "number",
                    example: 22,
                  },

                  products: {
                    type: "array",

                    items: {
                      type: "object",

                      required: [
                        "product",
                        "quantity",
                        "unit",
                      ],

                      properties: {
                        product: {
                          type: "string",
                          example: "6ac5cc549c7d9b82ddfd8bc6",
                        },

                        quantity: {
                          type: "number",
                          example: 10,
                        },

                        unit: {
                          type: "string",
                          description: "Unit ObjectId",
                          example: "6ac5cc619c7d9b82ddfd8bc8",
                        },

                        fabric: {
                          type: "string",
                          nullable: true,
                          example: "6ac5cc619c7d9b82ddfd8bc7",
                        },

                        description: {
                          type: "string",
                          nullable: true,
                          example: "Cotton shirts",
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },

        UpdatePackageRequest: {
          type: "object",

          properties: {
            booking: {
              type: "string",
              description: "Booking ObjectId",
              example: "65f123456789abcdef123456",
            },

            repackedBy: {
              type: "string",
              description: "Name of the person who repacked the package",
              example: "John",
            },

            bundles: {
              type: "array",

              items: {
                type: "object",

                properties: {
                  bundleNo: {
                    type: "number",
                    example: 1,
                  },

                  netWeight: {
                    type: "number",
                    example: 20,
                  },

                  grossWeight: {
                    type: "number",
                    example: 22,
                  },

                  products: {
                    type: "array",

                    items: {
                      type: "object",

                      properties: {
                        product: {
                          type: "string",
                          example: "6ac5cc549c7d9b82ddfd8bc6",
                        },

                        quantity: {
                          type: "number",
                          example: 10,
                        },

                        unit: {
                          type: "string",
                          description: "Unit ObjectId",
                          example: "6ac5cc619c7d9b82ddfd8bc8",
                        },

                        fabric: {
                          type: "string",
                          nullable: true,
                          example: "6ac5cc619c7d9b82ddfd8bc7",
                        },

                        description: {
                          type: "string",
                          nullable: true,
                          example: "Cotton shirts",
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },

        PickupPartner: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },

            name: {
              type: "string",
              example: "ABC Pickup Services",
            },

            whatsapp: {
              type: "string",
              example: "+919876543210",
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreatePickupPartnerRequest: {
          type: "object",
          required: [
            "name",
            "whatsapp",
          ],
          properties: {
            name: {
              type: "string",
              example: "ABC Pickup Services",
            },

            whatsapp: {
              type: "string",
              example: "+919876543210",
            },
          },
        },

        UpdatePickupPartnerRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "ABC Pickup Services",
            },

            whatsapp: {
              type: "string",
              example: "+919876543210",
            },
          },
        },

        UpdatePickupPartnerStatusRequest: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "boolean",
              example: false,
            },
          },
        },
        Employee: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            empId: {
              type: "string",
              example: "EMP001",
            },
            contact: {
              type: "string",
              example: "9876543210",
            },
            bloodGroup: {
              type: "string",
              example: "O+",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            role: {
              type: "string",
              enum: ["SuperAdmin", "Admin", "Employee"],
              example: "Employee",
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateEmployeeRequest: {
          type: "object",
          required: [
            "name",
            "empId",
            "contact",
            "email",
            "password",
          ],
          properties: {
            name: {
              type: "string",
              example: "John Doe",
            },
            empId: {
              type: "string",
              example: "EMP001",
            },
            contact: {
              type: "string",
              example: "9876543210",
            },
            bloodGroup: {
              type: "string",
              example: "O+",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "Password@123",
            },
            role: {
              type: "string",
              enum: ["SuperAdmin", "Admin", "Employee"],
              example: "Employee",
            },
          },
        },

        UpdateEmployeeRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "John Doe",
            },
            empId: {
              type: "string",
              example: "EMP001",
            },
            contact: {
              type: "string",
              example: "9876543210",
            },
            bloodGroup: {
              type: "string",
              example: "O+",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "NewPassword@123",
            },
            role: {
              type: "string",
              enum: ["SuperAdmin", "Admin", "Employee"],
              example: "Employee",
            },
          },
        },

        UpdateEmployeeStatusRequest: {
          type: "object",
          properties: {
            status: {
              type: "boolean",
              example: true,
            },
          },
        },
        Store: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            location: {
              type: "string",
              example: "Kochi",
            },
            contact: {
              type: "string",
              example: "+91 9876543210",
            },
            inCharge: {
              type: "string",
              example: "John Doe",
            },
            status: {
              type: "string",
              enum: ["Active", "Inactive"],
              example: "Active",
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateStoreRequest: {
          type: "object",
          required: ["location", "contact", "inCharge"],
          properties: {
            location: {
              type: "string",
              example: "Kochi",
            },
            contact: {
              type: "string",
              example: "+91 9876543210",
            },
            inCharge: {
              type: "string",
              example: "John Doe",
            },
            status: {
              type: "string",
              enum: ["Active", "Inactive"],
              default: "Active",
              example: "Active",
            },
          },
        },

        UpdateStoreRequest: {
          type: "object",
          properties: {
            location: {
              type: "string",
              example: "Dubai",
            },
            contact: {
              type: "string",
              example: "+971 501234567",
            },
            inCharge: {
              type: "string",
              example: "John Doe",
            },
            status: {
              type: "string",
              enum: ["Active", "Inactive"],
              example: "Active",
            },
          },
        },

        UpdateStoreStatusRequest: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "string",
              enum: ["Active", "Inactive"],
              example: "Inactive",
            },
          },
        },
        Pricing: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            from: {
              type: "string",
              example: "India",
            },
            to: {
              type: "string",
              example: "UAE",
            },
            uom: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "Bundle",
            },
            price: {
              type: "number",
              example: 500,
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreatePricingRequest: {
          type: "object",
          required: ["from", "to", "uom", "price"],
          properties: {
            from: {
              type: "string",
              example: "India",
            },
            to: {
              type: "string",
              example: "UAE",
            },
            uom: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "Bundle",
            },
            price: {
              type: "number",
              example: 500,
            },
          },
        },

        UpdatePricingRequest: {
          type: "object",
          properties: {
            from: {
              type: "string",
              example: "India",
            },
            to: {
              type: "string",
              example: "UAE",
            },
            uom: {
              type: "string",
              enum: ["Bundle", "Box", "CBM", "KG"],
              example: "KG",
            },
            price: {
              type: "number",
              example: 750,
            },
          },
        },
        Container: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f123456789abcdef123456",
            },

            containerCode: {
              type: "string",
              example: "CNT-0001",
            },

            company: {
              type: "string",
              example: "INTROLINES PVT LTD",
            },

            stuffingCode: {
              type: "string",
              nullable: true,
              example: "STF-0001",
            },

            stuffingDate: {
              type: "string",
              format: "date-time",
              example: "2026-10-08T00:00:00.000Z",
            },

            cutOffDate: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-10T00:00:00.000Z",
            },

            etaCok: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-12T00:00:00.000Z",
            },

            etdCok: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-13T00:00:00.000Z",
            },

            etaUae: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-20T00:00:00.000Z",
            },

            containerStatus: {
              type: "string",
              enum: [
                "Active",
                "Inactive",
                "Stuffed",
              ],
              example: "Active",
            },

            status: {
              type: "boolean",
              example: true,
            },

            isDeleted: {
              type: "boolean",
              example: false,
            },

            createdBy: {
              type: "string",
              nullable: true,
              example: "65f123456789abcdef123401",
            },

            updatedBy: {
              type: "string",
              nullable: true,
              example: "65f123456789abcdef123401",
            },

            deletedBy: {
              type: "string",
              nullable: true,
              example: null,
            },

            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: null,
            },

            createdAt: {
              type: "string",
              format: "date-time",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateContainerRequest: {
          type: "object",

          required: [
            "company",
            "stuffingDate",
          ],

          properties: {
            company: {
              type: "string",
              example: "INTROLINES PVT LTD",
            },

            stuffingCode: {
              type: "string",
              example: "STF-0001",
            },

            stuffingDate: {
              type: "string",
              format: "date-time",
              example: "2026-10-08T00:00:00.000Z",
            },

            cutOffDate: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-10T00:00:00.000Z",
            },

            etaCok: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-12T00:00:00.000Z",
            },

            etdCok: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-13T00:00:00.000Z",
            },

            etaUae: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-20T00:00:00.000Z",
            },

            containerStatus: {
              type: "string",
              enum: [
                "Active",
                "Inactive",
                "Stuffed",
              ],
              example: "Active",
            },
          },
        },

        UpdateContainerRequest: {
          type: "object",

          properties: {
            company: {
              type: "string",
              example: "INTROLINES PVT LTD",
            },

            stuffingCode: {
              type: "string",
              example: "STF-0001",
            },

            stuffingDate: {
              type: "string",
              format: "date-time",
              example: "2026-10-08T00:00:00.000Z",
            },

            cutOffDate: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-10T00:00:00.000Z",
            },

            etaCok: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-12T00:00:00.000Z",
            },

            etdCok: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-13T00:00:00.000Z",
            },

            etaUae: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-10-20T00:00:00.000Z",
            },

            containerStatus: {
              type: "string",
              enum: [
                "Active",
                "Inactive",
                "Stuffed",
              ],
              example: "Active",
            },
          },
        },

        UpdateContainerStatusRequest: {
          type: "object",

          required: [
            "containerStatus",
          ],

          properties: {
            containerStatus: {
              type: "string",
              enum: [
                "Active",
                "Inactive",
                "Stuffed",
              ],
              example: "Stuffed",
            },
          },
        },
        Product: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            name: {
              type: "string",
              example: "Electronics",
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateProductRequest: {
          type: "object",
          required: ["name"],
          properties: {
            name: {
              type: "string",
              example: "Electronics",
            },
          },
        },

        UpdateProductRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "Mobile Accessories",
            },
          },
        },

        UpdateProductStatusRequest: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "boolean",
              example: false,
            },
          },
        },

        ReceiptEntry: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            invoice: {
              type: "string",
              example: "665c2f8a9b12345678901235",
            },
            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-14T00:00:00.000Z",
            },
            receivableAmount: {
              type: "number",
              example: 15000,
            },
            receivedAmount: {
              type: "number",
              example: 10000,
            },
            balanceAmount: {
              type: "number",
              example: 5000,
            },
            receivedDate: {
              type: "string",
              format: "date-time",
              example: "2026-10-14T00:00:00.000Z",
            },
            deliveryPartnerAmount: {
              type: "number",
              example: 500,
            },
            deliveryPartnerStatus: {
              type: "string",
              enum: ["Pending", "Paid"],
              example: "Pending",
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            deletedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateReceiptEntryRequest: {
          type: "object",
          required: ["invoice", "receivableAmount", "receivedAmount"],
          properties: {
            invoice: {
              type: "string",
              example: "665c2f8a9b12345678901235",
            },
            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-14T00:00:00.000Z",
            },
            receivableAmount: {
              type: "number",
              minimum: 0,
              example: 15000,
            },
            receivedAmount: {
              type: "number",
              minimum: 0,
              example: 10000,
            },
            receivedDate: {
              type: "string",
              format: "date-time",
              example: "2026-10-14T00:00:00.000Z",
            },
            deliveryPartnerAmount: {
              type: "number",
              minimum: 0,
              example: 500,
            },
            deliveryPartnerStatus: {
              type: "string",
              enum: ["Pending", "Paid"],
              example: "Pending",
            },
          },
        },

        UpdateReceiptEntryRequest: {
          type: "object",
          properties: {
            invoice: {
              type: "string",
              example: "665c2f8a9b12345678901235",
            },
            date: {
              type: "string",
              format: "date-time",
              example: "2026-10-14T00:00:00.000Z",
            },
            receivableAmount: {
              type: "number",
              minimum: 0,
              example: 15000,
            },
            receivedAmount: {
              type: "number",
              minimum: 0,
              example: 10000,
            },
            receivedDate: {
              type: "string",
              format: "date-time",
              example: "2026-10-14T00:00:00.000Z",
            },
            deliveryPartnerAmount: {
              type: "number",
              minimum: 0,
              example: 500,
            },
            deliveryPartnerStatus: {
              type: "string",
              enum: ["Pending", "Paid"],
              example: "Paid",
            },
          },
        },
        UpdateDeliveryPartnerStatusRequest: {
          type: "object",
          required: ["deliveryPartnerStatus"],
          properties: {
            deliveryPartnerStatus: {
              type: "string",
              enum: ["Pending", "Paid"],
              example: "Paid",
            },
          },
        },


        Customer: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "665c2f8a9b12345678901234",
            },
            customerType: {
              type: "string",
              enum: ["Sender", "Receiver"],
              example: "Sender",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            whatsapp: {
              type: "string",
              example: "9876543210",
            },
            alternativeNo: {
              type: "string",
              example: "9123456780",
            },
            country: {
              type: "object",
              properties: {
                _id: {
                  type: "string",
                  example: "674abc123456789012345678",
                },
                name: {
                  type: "string",
                  example: "India",
                },
                location: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                  example: ["Kochi", "Mumbai", "Delhi"],
                },
              },
            },
            location: {
              type: "string",
              example: "Kochi",
            },
            discount: {
              type: "number",
              example: 10,
            },
            status: {
              type: "boolean",
              example: true,
            },
            isDeleted: {
              type: "boolean",
              example: false,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateCustomerRequest: {
          type: "object",
          properties: {
            customerType: {
              type: "string",
              enum: ["Sender", "Receiver"],
              example: "Sender",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            whatsapp: {
              type: "string",
              example: "9876543210",
            },
            alternativeNo: {
              type: "string",
              example: "9123456780",
            },
            country: {
              type: "string",
              example: "674abc123456789012345678",
              description: "Country ObjectId",
            },
            location: {
              type: "string",
              example: "Kochi",
            },
            discount: {
              type: "number",
              example: 10,
            },
            status: {
              type: "boolean",
              example: true,
            },
          },
        },

        UpdateCustomerRequest: {
          type: "object",
          properties: {
            customerType: {
              type: "string",
              enum: ["Sender", "Receiver"],
              example: "Receiver",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            whatsapp: {
              type: "string",
              example: "9876543210",
            },
            alternativeNo: {
              type: "string",
              example: "9123456780",
            },
            country: {
              type: "string",
              example: "674abc123456789012345678",
              description: "Country ObjectId",
            },
            location: {
              type: "string",
              example: "Dubai",
            },
            discount: {
              type: "number",
              example: 10,
            },
            status: {
              type: "boolean",
              example: true,
            },
          },
        },

        UpdateCustomerStatusRequest: {
          type: "object",
          properties: {
            status: {
              type: "boolean",
              example: true,
            },
          },
        },

      },
    },
  },

  apis: ["./src/**/*.ts"],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export default swaggerSpec;