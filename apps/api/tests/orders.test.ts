// orders.test.ts
console.log("Testing Orders Service...");

console.log("Attempting to import OrdersService...");
import { OrdersService } from "../src/modules/orders/orders.service";
console.log("Attempting to import Order...");
import { Order, CreateOrderInput } from "../src/modules/orders/orders.types";

describe("OrdersService", () => {
  let ordersService: OrdersService;

  beforeEach(() => {
    ordersService = new OrdersService();
  });

  it("should create a new order", async () => {
    const orderData: CreateOrderInput = {
      source: "api",
      shippingAddress: {
        name: "John Doe",
        line1: "123 Main St",
        city: "Anytown",
        postalCode: "12345",
        country: "USA",
      },
      lineItems: [
        {
          productId: "123",
          variantId: "abc",
          designId: "design-123",
          quantity: 2,
          unitPrice: 19.99,
          currency: "USD",
        },
      ],
    }; // Sample order data

    let order;
    try {
      order = await ordersService.createOrder(orderData);
      console.log("Successfully created order:", order);
      expect(order).toBeDefined();
      if (order) {
        expect(order.id).toBeDefined();
      } else {
        throw new Error("Order creation failed.");
      }
    } catch (error) {
      console.error("Error creating order:", error);
      throw new Error("Order creation failed.");
    }
  });
});
