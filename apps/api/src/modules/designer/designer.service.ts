import type {
  Design,
  DesignTemplate,
  GenerateMockupInput,
  MockupJob,
} from "./designer.types";

/**
 * DesignerService
 *
 * Handles template management, design storage, and mockup generation.
 * Mockup generation composites user artwork onto product photography
 * using Sharp for high-quality image processing.
 */
export class DesignerService {
  /**
   * List all available design templates
   */
  async listTemplates(): Promise<DesignTemplate[]> {
    // TODO: Query database for templates
    // Filter by productId, category, etc.
    return [];
  }

  /**
   * Get a single design template with all print area configuration
   */
  async getTemplate(id: string): Promise<DesignTemplate | null> {
    // TODO: Fetch template from database
    void id;
    return null;
  }

  /**
   * Create a new design template (admin operation)
   */
  async createTemplate(
    data: Omit<DesignTemplate, "id" | "createdAt" | "updatedAt">
  ): Promise<DesignTemplate> {
    // TODO: Insert template into database
    void data;
    throw new Error("Not implemented");
  }

  /**
   * Save a user's design
   */
  async saveDesign(
    data: Omit<Design, "id" | "createdAt" | "updatedAt">
  ): Promise<Design> {
    // TODO: Insert design into database
    void data;
    throw new Error("Not implemented");
  }

  /**
   * Get a saved design by ID
   */
  async getDesign(id: string): Promise<Design | null> {
    // TODO: Fetch design from database
    void id;
    return null;
  }

  /**
   * Queue a mockup generation job
   *
   * The mockup worker picks this up from the BullMQ queue,
   * uses Sharp to composite the artwork onto the product mockup base image,
   * and uploads the result to S3.
   */
  async queueMockupGeneration(input: GenerateMockupInput): Promise<MockupJob> {
    // TODO: Add job to BullMQ queue
    // TODO: Return job ID for status polling
    void input;
    throw new Error("Not implemented");
  }

  /**
   * Get mockup job status and result URL
   */
  async getMockupJob(jobId: string): Promise<MockupJob | null> {
    // TODO: Fetch job status from BullMQ or database
    void jobId;
    return null;
  }
}

export const designerService = new DesignerService();
