import { Router } from "express";

export const designerRouter = Router();

// Templates
designerRouter.get("/templates", async (_req, res) => {
  // TODO: List design templates
  res.json({ templates: [] });
});

designerRouter.get("/templates/:id", async (req, res) => {
  // TODO: Get a single template with layers and print area config
  res.json({ id: req.params.id });
});

designerRouter.post("/templates", async (_req, res) => {
  // TODO: Create a new design template
  res.status(201).json({ message: "Template created" });
});

// Designs (user-created product designs)
designerRouter.get("/designs", async (_req, res) => {
  // TODO: List saved designs
  res.json({ designs: [] });
});

designerRouter.post("/designs", async (_req, res) => {
  // TODO: Save a design
  res.status(201).json({ message: "Design saved" });
});

designerRouter.get("/designs/:id", async (req, res) => {
  // TODO: Get a saved design
  res.json({ id: req.params.id });
});

designerRouter.put("/designs/:id", async (req, res) => {
  // TODO: Update a design
  res.json({ id: req.params.id });
});

// Mockup generation
designerRouter.post("/mockups/generate", async (_req, res) => {
  // TODO: Generate product mockup image from design + template
  // Uses Sharp to composite artwork onto product photograph
  res.status(202).json({ jobId: "mockup_job_placeholder", status: "queued" });
});

designerRouter.get("/mockups/:jobId", async (req, res) => {
  // TODO: Get mockup generation job status and result URL
  res.json({ jobId: req.params.jobId, status: "pending" });
});

// Artwork upload
designerRouter.post("/artwork/upload", async (_req, res) => {
  // TODO: Upload artwork file to S3, return presigned URL
  res.status(201).json({ uploadUrl: "", artworkId: "" });
});
