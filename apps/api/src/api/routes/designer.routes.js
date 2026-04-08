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
exports.designerRouter = void 0;
const express_1 = require("express");
exports.designerRouter = (0, express_1.Router)();
// Templates
exports.designerRouter.get("/templates", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List design templates
    res.json({ templates: [] });
}));
exports.designerRouter.get("/templates/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get a single template with layers and print area config
    res.json({ id: req.params.id });
}));
exports.designerRouter.post("/templates", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Create a new design template
    res.status(201).json({ message: "Template created" });
}));
// Designs (user-created product designs)
exports.designerRouter.get("/designs", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: List saved designs
    res.json({ designs: [] });
}));
exports.designerRouter.post("/designs", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Save a design
    res.status(201).json({ message: "Design saved" });
}));
exports.designerRouter.get("/designs/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get a saved design
    res.json({ id: req.params.id });
}));
exports.designerRouter.put("/designs/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Update a design
    res.json({ id: req.params.id });
}));
// Mockup generation
exports.designerRouter.post("/mockups/generate", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Generate product mockup image from design + template
    // Uses Sharp to composite artwork onto product photograph
    res.status(202).json({ jobId: "mockup_job_placeholder", status: "queued" });
}));
exports.designerRouter.get("/mockups/:jobId", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Get mockup generation job status and result URL
    res.json({ jobId: req.params.jobId, status: "pending" });
}));
// Artwork upload
exports.designerRouter.post("/artwork/upload", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Upload artwork file to S3, return presigned URL
    res.status(201).json({ uploadUrl: "", artworkId: "" });
}));
