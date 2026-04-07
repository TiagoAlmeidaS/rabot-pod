import { Express } from "express";
import { catalogRouter } from "./catalog.routes";
import { designerRouter } from "./designer.routes";
import { ordersRouter } from "./orders.routes";
import { providersRouter } from "./providers.routes";
import { fulfillmentRouter } from "./fulfillment.routes";
import { pricingRouter } from "./pricing.routes";

export function configureRoutes(app: Express): void {
  const apiPrefix = "/api/v1";

  app.use(`${apiPrefix}/catalog`, catalogRouter);
  app.use(`${apiPrefix}/designer`, designerRouter);
  app.use(`${apiPrefix}/orders`, ordersRouter);
  app.use(`${apiPrefix}/providers`, providersRouter);
  app.use(`${apiPrefix}/fulfillment`, fulfillmentRouter);
  app.use(`${apiPrefix}/pricing`, pricingRouter);
}
