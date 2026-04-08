import { CatalogService } from "../src/modules/catalog/catalog.service";
import { CreateProductInput } from "../src/modules/catalog/catalog.types";

describe("CatalogService", () => {
  let catalogService: CatalogService;

  beforeEach(() => {
    catalogService = new CatalogService();
  });

  it("should create a new product", async () => {
    const productData: CreateProductInput = {
      name: "Test Product",
      description: "A test product for validation.",
      category: "apparel", // Ensure this is a valid category
    }; // Sample product data

    let product;
    try {
      product = await catalogService.createProduct(productData);
      console.log("Successfully created product:", product);
      expect(product).toBeDefined();
      expect(product.name).toBe("Test Product");
      expect(product.id).toBeDefined();
    } catch (error) {
      console.error("Error creating product:", error);
    }

    expect(product).toBeDefined();
    expect(product?.name).toBe("Test Product");
    expect(product?.id).toBeDefined();
  });

  it("should retrieve a product by ID", async () => {
    const productData: CreateProductInput = {
      name: "Test Product 3",
      description: "A test product for retrieval.",
      category: "apparel",
    };
    const createdProduct = await catalogService.createProduct(productData);
    const retrievedProduct = await catalogService.getProduct(createdProduct.id);
    expect(retrievedProduct).toBeDefined();
    expect(retrievedProduct?.id).toBe(createdProduct.id);
    expect(retrievedProduct?.name).toBe(createdProduct.name);
  });

  it("should list all products", async () => {
    const productData1: CreateProductInput = {
      name: "Test Product 4",
      description: "Test product for listing.",
      category: "apparel",
    };
    const productData2: CreateProductInput = {
      name: "Test Product 5",
      description: "Another test product for listing.",
      category: "apparel",
    };
    await catalogService.createProduct(productData1);
    await catalogService.createProduct(productData2);
    const products = await catalogService.listProducts();
    expect(products.total).toBeGreaterThan(1);
    expect(products.products.length).toBeGreaterThan(1);
  });
});
