/**
 * Designer page for a specific product template
 * Route: /[productId]
 */

interface Props {
  params: { productId: string };
}

export default function ProductDesignerPage({ params }: Props) {
  // TODO: Fetch template data for params.productId
  // TODO: Render DesignerCanvas with template
  return (
    <div className="flex h-screen bg-white text-gray-900">
      <main className="flex-1 flex items-center justify-center">
        <p className="text-sm text-gray-500">
          Loading designer for product {params.productId}...
        </p>
      </main>
    </div>
  );
}
