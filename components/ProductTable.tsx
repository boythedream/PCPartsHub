"use client";
import { Product } from "@/types/product";
import Panel from "@/components/Panel";
import { Pencil, Trash2, PackageOpen } from "lucide-react";

const CAT_COLORS: Record<string, string> = {
  CPU: "bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/25",
  GPU: "bg-purple-500/15 text-purple-400 ring-1 ring-purple-500/25",
  RAM: "bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/25",
  SSD: "bg-teal/15 text-teal ring-1 ring-teal/25",
  HDD: "bg-yellow-500/15 text-yellow-400 ring-1 ring-yellow-500/25",
  Motherboard: "bg-red-500/15 text-red-400 ring-1 ring-red-500/25",
  PSU: "bg-pink-500/15 text-pink-400 ring-1 ring-pink-500/25",
  Case: "bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/25",
  Cooling: "bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/25",
  Other: "bg-ink-faint/15 text-ink-muted ring-1 ring-ink-faint/25",
};

interface Props {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
}

export default function ProductTable({ products, onEdit, onDelete }: Props) {
  if (products.length === 0) {
    return (
      <Panel className="py-16 text-center">
        <PackageOpen className="w-10 h-10 text-ink-faint mx-auto mb-3" strokeWidth={1.5} />
        <p className="text-ink-muted text-sm">No products found. Add one to get started.</p>
      </Panel>
    );
  }

  return (
    <Panel className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2/50">
              {["Product", "Category", "Brand", "Price", "Stock", "Description", ""].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-ink-faint text-[11px] font-mono uppercase tracking-widest font-medium"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b border-border-soft last:border-b-0 hover:bg-surface-2/40 transition-colors"
              >
                <td className="px-4 py-3 text-ink font-medium whitespace-nowrap">{p.name}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-md text-[11px] font-semibold ${CAT_COLORS[p.category]}`}>
                    {p.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-muted whitespace-nowrap">{p.brand}</td>
                <td className="px-4 py-3 text-teal font-mono font-medium whitespace-nowrap">
                  ${p.price.toLocaleString()}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`font-mono font-medium ${p.quantity <= 5 ? "text-accent" : "text-ink-muted"}`}
                  >
                    {p.quantity}
                  </span>
                  {p.quantity <= 5 && (
                    <span className="ml-2 text-[10px] font-mono text-accent/80 uppercase tracking-wide">
                      Low
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-ink-faint max-w-[220px] truncate">{p.description || "—"}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => onEdit(p)}
                      aria-label={`Edit ${p.name}`}
                      className="p-1.5 bg-surface-2 hover:bg-accent-soft border border-border hover:border-accent/40 text-ink-muted hover:text-accent rounded-lg transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDelete(p)}
                      aria-label={`Delete ${p.name}`}
                      className="p-1.5 bg-surface-2 hover:bg-danger-soft border border-border hover:border-danger/40 text-ink-muted hover:text-danger rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
