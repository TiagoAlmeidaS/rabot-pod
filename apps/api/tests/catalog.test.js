// catalog.test.js
console.log("Testing Catalog Service...");

console.log("Attempting to import CatalogService...");
const { CatalogService } = require("../src/modules/catalog/catalog.service");
console.log("Attempting to import Product...");
const {
  Product,
  CreateProductInput,
} = require("../src/modules/catalog/catalog.types");

describe("CatalogService", () => {
  let catalogService;

  beforeEach(() => {
    catalogService = new CatalogService();
  });

  it("should create a new product", () =>
    __awaiter(void 0, void 0, void 0, function* () {
      const productData = {
        name: "Test Product",
        variant: "Size M",
        printArea: "Front",
        description: "A test product for validation.",
        category: "apparel", // Ensure this is a valid category
      }; // Sample product data
      let product;
      try {
        product = yield catalogService.createProduct(productData);
        console.log("Successfully created product:", product);
        expect(product).toBeDefined();
        expect(product.name).toBe("Test Product");
        expect(product.id).toBeDefined();
      } catch (error) {
        console.error("Error creating product:", error);
      }
      expect(product).toBeDefined();
      expect(product.name).toBe("Test Product");
      expect(product.id).toBeDefined();
    }));

  it("should retrieve created products", () =>
    __awaiter(void 0, void 0, void 0, function* () {
      const productData = {
        name: "Test Product 2",
        variant: "Size L",
        printArea: "Back",
        description: "Another test product for validation.",
        category: "accessories", // Ensure this is a valid category
      };
      yield catalogService.createProduct(productData);
      const products = yield catalogService.listProducts();
      expect(products.total).toBeGreaterThan(0);
      expect(products.products.length).toBeGreaterThan(0);
    }));
});
