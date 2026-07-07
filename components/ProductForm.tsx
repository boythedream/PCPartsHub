"use client";
import { useState } from "react";
import { ProductFormData, Category } from "@/types/product";

const CATEGORIES: Category[] = ["CPU","GPU","RAM","SSD","HDD","Motherboard","PSU","Case","Cooling","Other"];

interface Props {
  initial?: Partial<ProductFormData>;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function ProductForm({ initial, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState<ProductFormData>({
    name:        initial?.name        ?? "",
    category:    initial?.category    ?? "CPU",
    brand:       initial?.brand       ?? "",
    price:       initial?.price       ?? "",
    quantity:    initial?.quantity    ?? "",
    description: initial?.description ?? "",
  });

  const field =
    "w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-ink text-sm placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition-colors";
  const label = "text-ink-faint text-[11px] font-mono uppercase tracking-widest block mb-1.5";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={label}>Product Name *</label>
        <input
          required
          className={field}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="e.g. Ryzen 9 7950X"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={label}>Category *</label>
          <select
            className={field}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>Brand *</label>
          <input
            required
            className={field}
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            placeholder="e.g. AMD"
          />
        </div>
        <div>
          <label className={label}>Price ($) *</label>
          <input
            required
            className={`${field} font-mono`}
            type="number"
            step="0.01"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="0.00"
            min={0}
          />
        </div>
        <div>
          <label className={label}>Qty in Stock *</label>
          <input
            required
            className={`${field} font-mono`}
            type="number"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            placeholder="0"
            min={0}
          />
        </div>
      </div>

      <div>
        <label className={label}>Description</label>
        <textarea
          className={`${field} h-20 resize-none`}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Short product description..."
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-ink-muted bg-surface-2 border border-border rounded-lg text-sm hover:text-ink hover:border-ink-faint transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 bg-accent hover:bg-accent-hover text-[#14100a] rounded-lg text-sm font-semibold disabled:opacity-50 transition-colors"
        >
          {loading ? "Saving…" : initial?.name ? "Update Product" : "Add Product"}
        </button>
      </div>
    </form>
  );
}
