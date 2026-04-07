/**
 * Product catalog management page
 * Create and manage products, variants, and print areas
 */
export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
              Catalog
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your print-on-demand product catalog.
            </p>
          </div>
          <button className="px-3 py-1.5 text-sm font-medium bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors">
            Add product
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2">
          {["All", "Apparel", "Accessories", "Packaging", "Labels"].map(
            (cat) => (
              <button
                key={cat}
                className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
              >
                {cat}
              </button>
            )
          )}
        </div>

        {/* Product grid placeholder */}
        <div className="grid grid-cols-3 gap-4">
          <div className="border border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center gap-2 text-center">
            <p className="text-sm text-gray-400">No products yet.</p>
            <button className="text-xs text-gray-900 underline underline-offset-2">
              Import from provider
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
