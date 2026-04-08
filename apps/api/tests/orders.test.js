"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done
          ? resolve(result.value)
          : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
Object.defineProperty(exports, "__esModule", { value: true });
// orders.test.ts
console.log("Testing Orders Service...");
console.log("Attempting to import OrdersService...");
const orders_service_1 = require("../src/modules/orders/orders.service");
console.log("Attempting to import Order...");
describe("OrdersService", () => {
  let ordersService;
  beforeEach(() => {
    ordersService = new orders_service_1.OrdersService();
  });
  it("should create a new order", () =>
    __awaiter(void 0, void 0, void 0, function* () {
      const orderData = {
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
        order = yield ordersService.createOrder(orderData);
        console.log("Successfully created order:", order);
        expect(order).toBeDefined();
        expect(order.productId).toBe("123");
        expect(order.id).toBeDefined();
      } catch (error) {
        console.error("Error creating order:", error);
      }
      expect(order).toBeDefined();
      expect(order.productId).toBe("123");
      expect(order.id).toBeDefined();
    }));
});
