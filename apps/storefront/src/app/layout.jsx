"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
exports.default = RootLayout;
const google_1 = require("next/font/google");
require("./globals.css");
const inter = (0, google_1.Inter)({ subsets: ["latin"] });
exports.metadata = {
    title: "Custom Products",
    description: "Design and order custom print-on-demand products",
};
function RootLayout({ children, }) {
    return (<html lang="en">
      <body className={inter.className}>
        <header className="border-b border-gray-100 px-6 py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <span className="font-semibold text-gray-900">Custom Products</span>
            <nav className="flex items-center gap-4 text-sm text-gray-500">
              <a href="/products" className="hover:text-gray-900 transition-colors">
                Products
              </a>
              <a href="/cart" className="hover:text-gray-900 transition-colors">
                Cart
              </a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-gray-100 px-6 py-8 mt-16">
          <div className="max-w-5xl mx-auto text-xs text-gray-400 text-center">
            Powered by{" "}
            <a href="https://github.com/rabot-town/rabot-pod" className="underline underline-offset-2 hover:text-gray-600 transition-colors">
              Rabot POD
            </a>
          </div>
        </footer>
      </body>
    </html>);
}
