"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProvidersPage;
/**
 * Print providers management page
 * Connect and configure print provider integrations
 */
function ProvidersPage() {
    const providers = [
        {
            id: "printful",
            name: "Printful",
            description: "Global fulfillment with 300+ products. Warehousing available.",
            status: "not_connected",
        },
        {
            id: "printify",
            name: "Printify",
            description: "Marketplace model with 900+ products from 90+ print providers.",
            status: "not_connected",
        },
        {
            id: "gelato",
            name: "Gelato",
            description: "Local fulfillment in 32 countries. Sustainable global network.",
            status: "not_connected",
        },
        {
            id: "gooten",
            name: "Gooten",
            description: "B2B POD platform with supply chain automation.",
            status: "not_connected",
        },
    ];
    return (<div className="min-h-screen bg-white">
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Print Providers
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Connect print providers to route orders for fulfillment.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {providers.map((provider) => (<div key={provider.id} className="border border-gray-100 rounded-lg p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">{provider.name}</h3>
                <span className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                  Not connected
                </span>
              </div>
              <p className="text-sm text-gray-500">{provider.description}</p>
              <button className="text-xs font-medium text-gray-900 underline underline-offset-2">
                Connect
              </button>
            </div>))}
        </div>

        <div className="border border-dashed border-gray-200 rounded-lg p-6 text-center">
          <p className="text-sm text-gray-500">
            Building a custom integration?
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Implement the{" "}
            <code className="bg-gray-50 px-1 rounded">PrintProviderAdapter</code>{" "}
            interface to add any provider.
          </p>
        </div>
      </main>
    </div>);
}
