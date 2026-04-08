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
exports.designerService = exports.DesignerService = void 0;
/**
 * DesignerService
 *
 * Handles template management, design storage, and mockup generation.
 * Mockup generation composites user artwork onto product photography
 * using Sharp for high-quality image processing.
 */
class DesignerService {
    /**
     * List all available design templates
     */
    listTemplates() {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Query database for templates
            // Filter by productId, category, etc.
            return [];
        });
    }
    /**
     * Get a single design template with all print area configuration
     */
    getTemplate(id) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch template from database
            void id;
            return null;
        });
    }
    /**
     * Create a new design template (admin operation)
     */
    createTemplate(data) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Insert template into database
            void data;
            throw new Error("Not implemented");
        });
    }
    /**
     * Save a user's design
     */
    saveDesign(data) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Insert design into database
            void data;
            throw new Error("Not implemented");
        });
    }
    /**
     * Get a saved design by ID
     */
    getDesign(id) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch design from database
            void id;
            return null;
        });
    }
    /**
     * Queue a mockup generation job
     *
     * The mockup worker picks this up from the BullMQ queue,
     * uses Sharp to composite the artwork onto the product mockup base image,
     * and uploads the result to S3.
     */
    queueMockupGeneration(input) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Add job to BullMQ queue
            // TODO: Return job ID for status polling
            void input;
            throw new Error("Not implemented");
        });
    }
    /**
     * Get mockup job status and result URL
     */
    getMockupJob(jobId) {
        return __awaiter(this, void 0, void 0, function* () {
            // TODO: Fetch job status from BullMQ or database
            void jobId;
            return null;
        });
    }
}
exports.DesignerService = DesignerService;
exports.designerService = new DesignerService();
