/**
 * Dashboard home — overview of orders, fulfillment status, and recent activity
 */

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top nav */}
      <header className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-semibold text-gray-900">Rabot POD</span>
          <nav className="flex items-center gap-4 text-sm text-gray-500">
            <a href="/orders" className="hover:text-gray-900 transition-colors">Orders</a>
            <a href="/catalog" className="hover:text-gray-900 transition-colors">Catalog</a>
            <a href="/providers" className="hover:text-gray-900 transition-colors">Providers</a>
            <a href="/fulfillment" className="hover:text-gray-900 transition-colors">Fulfillment</a>
            <a href="/pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="http://localhost:3001"
            className="px-3 py-1.5 text-sm font-medium bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors"
          >
            Open designer
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Page title */}
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Overview
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Your print-on-demand operation at a glance.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Orders today", value: "—" },
            { label: "In production", value: "—" },
            { label: "Shipped this week", value: "—" },
            { label: "Pending QC", value: "—" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-gray-100 rounded-lg p-4"
            >
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                {stat.label}
              </p>
              <p className="text-3xl font-light text-gray-900 mt-2">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Recent orders table placeholder */}
        <div className="border border-gray-100 rounded-lg">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-medium text-gray-900">Recent orders</h2>
          </div>
          <div className="px-5 py-10 text-center">
            <p className="text-sm text-gray-400">No orders yet.</p>
            <p className="text-xs text-gray-400 mt-1">
              Connect a storefront or create an order via the API.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
