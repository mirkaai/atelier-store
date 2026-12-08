import { stockState, type Product } from "@/lib/catalog";

const copy = {
  in_stock: { label: "In stock", tone: "bg-success" },
  low_stock: { label: "Low stock", tone: "bg-sale" },
  out_of_stock: { label: "Sold out", tone: "bg-subtle" },
} as const;

export function StockStatus({ product }: { product: Pick<Product, "stock"> }) {
  const state = stockState(product);
  const { label, tone } = copy[state];

  return (
    <p className="flex items-center gap-2 text-caption">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${tone}`} />
      <span>
        {label}
        {state === "low_stock" && (
          <span className="text-muted"> — only {product.stock} left</span>
        )}
      </span>
    </p>
  );
}
