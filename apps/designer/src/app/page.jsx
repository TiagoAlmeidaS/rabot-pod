"use strict";
/**
 * Rabot POD Designer — Main page
 *
 * The product designer is a canvas-based tool for creating print-ready artwork.
 * It uses Fabric.js for canvas manipulation and composites designs onto product mockups.
 *
 * Layout: Left sidebar (tools/layers) | Canvas | Right panel (properties/variants)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DesignerPage;
function DesignerPage() {
    return (<div className="flex h-screen bg-white text-gray-900">
      {/* Left sidebar — tools */}
      <aside className="w-16 border-r border-gray-100 flex flex-col items-center py-4 gap-2">
        {/* TODO: Tool buttons — select, text, shape, upload artwork */}
        <div className="w-8 h-8 bg-gray-100 rounded" title="Select"/>
        <div className="w-8 h-8 bg-gray-100 rounded" title="Text"/>
        <div className="w-8 h-8 bg-gray-100 rounded" title="Upload artwork"/>
      </aside>

      {/* Layer panel */}
      <aside className="w-56 border-r border-gray-100 flex flex-col">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Layers
          </h2>
        </div>
        <div className="flex-1 overflow-auto p-2">
          {/* TODO: Layer list from designer store */}
        </div>
      </aside>

      {/* Main canvas area */}
      <main className="flex-1 flex flex-col items-center justify-center bg-gray-50">
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Product Designer
          </h1>
          <p className="text-sm text-gray-500 max-w-xs">
            Select a product template to start designing. Your artwork will be
            composited onto the product mockup automatically.
          </p>
          <button className="px-4 py-2 text-sm font-medium bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors">
            Choose a product
          </button>
        </div>
        {/* TODO: Fabric.js canvas — renders when a template is selected */}
        {/* <DesignerCanvas templateId={templateId} /> */}
      </main>

      {/* Right panel — properties and variant selector */}
      <aside className="w-72 border-l border-gray-100 flex flex-col">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Product
          </h2>
        </div>
        <div className="flex-1 overflow-auto p-4 space-y-4">
          {/* TODO: Variant picker (color swatches, size buttons) */}
          {/* TODO: Print area selector (front/back/sleeve tabs) */}
          {/* TODO: Element properties (selected layer position, size, rotation) */}
        </div>

        <div className="p-4 border-t border-gray-100">
          <button className="w-full px-4 py-2 text-sm font-medium bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors">
            Generate mockup
          </button>
        </div>
      </aside>
    </div>);
}
