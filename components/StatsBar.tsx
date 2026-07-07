import { Product } from "@/types/product";
import Panel from "@/components/Panel";
import { Boxes, Wallet, TriangleAlert, LayoutGrid } from "lucide-react";

interface Props {
  products: Product[];
}

export default function StatsBar({ products }: Props) {
  const totalValue = products.reduce((s, p) => s + p.price * p.quantity, 0);
  const lowStock = products.filter((p) => p.quantity <= 5).length;
  const categories = new Set(products.map((p) => p.category)).size;

  const stats = [
    {
      label: "Total Products",
      value: products.length.toLocaleString(),
      icon: Boxes,
      tone: "text-ink",
    },
    {
      label: "Inventory Value",
      value: `$${totalValue.toLocaleString()}`,
      icon: Wallet,
      tone: "text-teal",
    },
    {
      label: "Low Stock Alert",
      value: lowStock.toLocaleString(),
      icon: TriangleAlert,
      tone: lowStock > 0 ? "text-accent" : "text-teal",
    },
    {
      label: "Categories Active",
      value: categories.toLocaleString(),
      icon: LayoutGrid,
      tone: "text-ink",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {stats.map((s) => (
        <Panel key={s.label} className="p-4">
          <div className="flex items-start justify-between">
            <p className="text-ink-faint text-[10px] font-mono uppercase tracking-widest mb-2">
              {s.label}
            </p>
            <s.icon className="w-3.5 h-3.5 text-ink-faint" />
          </div>
          <p className={`font-display text-2xl font-semibold ${s.tone}`}>{s.value}</p>
        </Panel>
      ))}
    </div>
  );
}
