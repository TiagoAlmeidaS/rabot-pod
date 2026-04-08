"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProductsPage;
/**
 * Products listing page
 */
function ProductsPage() {
    return (<main className="max-w-5xl mx-auto px-6 py-12 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Products
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Choose a product to customize and order.
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {["All", "Apparel", "Accessories", "Packaging"].map((cat) => (<button key={cat} className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
            {cat}
          </button>))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* TODO: Render product cards */}
        <div className="border border-dashed border-gray-200 rounded-lg p-8 text-center">
          <p className="text-sm text-gray-400">Products coming soon.</p>
        </div>
      </div>
    </main>);
}
