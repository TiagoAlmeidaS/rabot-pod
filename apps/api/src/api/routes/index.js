"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureRoutes = configureRoutes;
const catalog_routes_1 = require("./catalog.routes");
const designer_routes_1 = require("./designer.routes");
const orders_routes_1 = require("./orders.routes");
const providers_routes_1 = require("./providers.routes");
const fulfillment_routes_1 = require("./fulfillment.routes");
const pricing_routes_1 = require("./pricing.routes");
function configureRoutes(app) {
    const apiPrefix = "/api/v1";
    app.use(`${apiPrefix}/catalog`, catalog_routes_1.catalogRouter);
    app.use(`${apiPrefix}/designer`, designer_routes_1.designerRouter);
    app.use(`${apiPrefix}/orders`, orders_routes_1.ordersRouter);
    app.use(`${apiPrefix}/providers`, providers_routes_1.providersRouter);
    app.use(`${apiPrefix}/fulfillment`, fulfillment_routes_1.fulfillmentRouter);
    app.use(`${apiPrefix}/pricing`, pricing_routes_1.pricingRouter);
}
