"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = StorefrontPage;
/**
 * Storefront home — browse and order custom print-on-demand products
 */
function StorefrontPage() {
    return (<main className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <div className="space-y-3">
        <h1 className="text-4xl font-light tracking-tight text-gray-900">
          Custom products.
          <br />
          Made to order.
        </h1>
        <p className="text-lg text-gray-500 max-w-md">
          Browse our catalog and design your own custom products. Every order is
          printed and shipped on demand.
        </p>
      </div>

      {/* Product grid */}
      <div className="space-y-4">
        <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
          All products
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {/* TODO: Fetch products from API and render ProductCard components */}
          <div className="border border-dashed border-gray-200 rounded-lg aspect-square flex items-center justify-center">
            <p className="text-sm text-gray-400">No products available</p>
          </div>
        </div>
      </div>
    </main>);
}
