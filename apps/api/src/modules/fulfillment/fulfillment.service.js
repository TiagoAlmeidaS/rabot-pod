"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fulfillmentService = exports.FulfillmentService = void 0;
/**
 * FulfillmentService
 *
 * Manages shipping labels, shipment tracking, returns, and QC workflow.
 * Integrates with rabot-shipping for carrier-agnostic label generation.
 */
class FulfillmentService {
    /**
     * List all shipments
     */
    listShipments() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Query database
            return [];
        });
    }
    /**
     * Get a shipment with tracking events
     */
    getShipment(id) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch shipment from database
            void id;
            return null;
        });
    }
    /**
     * Generate a shipping label via rabot-shipping API
     * Falls back to direct carrier APIs if rabot-shipping is unavailable
     */
    generateLabel(input) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Call rabot-shipping API: POST /api/v1/labels
            // TODO: Store label in database
            void input;
            throw new Error("Not implemented");
        });
    }
    /**
     * Fetch latest tracking events for a shipment
     */
    refreshTracking(shipmentId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Call carrier tracking API
            // TODO: Update shipment events in database
            void shipmentId;
            return null;
        });
    }
    /**
     * List return requests
     */
    listReturns() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Query database
            return [];
        });
    }
    /**
     * Create a return request
     */
    createReturn(orderId, lineItemIds, reason) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Validate order and line items
            // TODO: Insert return request into database
            void orderId;
            void lineItemIds;
            void reason;
            throw new Error("Not implemented");
        });
    }
    /**
     * Approve or reject a return
     */
    updateReturn(id, status, resolution) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Update return status in database
            // TODO: If approved for reprint, queue new production order
            void id;
            void status;
            void resolution;
            return null;
        });
    }
    /**
     * Get the QC queue (items pending review before production)
     */
    getQCQueue() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch pending QC items from database
            return [];
        });
    }
    /**
     * Approve a QC item — allows it to proceed to production
     */
    approveQCItem(id, reviewedBy) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Update QC item status, trigger production
            void id;
            void reviewedBy;
            return null;
        });
    }
    /**
     * Reject a QC item — flags for review and notifies merchant
     */
    rejectQCItem(id, reviewedBy, notes) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Update QC item status, notify merchant
            void id;
            void reviewedBy;
            void notes;
            return null;
        });
    }
}
exports.FulfillmentService = FulfillmentService;
exports.fulfillmentService = new FulfillmentService();
