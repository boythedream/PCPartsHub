"use client";
import { useEffect, useState, useCallback } from "react";
import { Product, ProductFormData, Category } from "@/types/product";
import Navbar from "@/components/Navbar";
import StatsBar from "@/components/StatsBar";
import ProductTable from "@/components/ProductTable";
import ProductForm from "@/components/ProductForm";
import DeleteModal from "@/components/DeleteModal";
import Panel from "@/components/Panel";
import { Plus, Search, CircleCheck, CircleX } from "lucide-react";

const CATEGORIES: Category[] = ["CPU","GPU","RAM","SSD","HDD","Motherboard","PSU","Case","Cooling","Other"];

export default function HomePage() {
  const [products, setProducts]     = useState<Product[]>([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);
  const [search, setSearch]         = useState("");
  const [filterCat, setFilterCat]   = useState("All");
  const [showForm, setShowForm]     = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [delTarget, setDelTarget]   = useState<Product | null>(null);
  const [saving, setSaving]         = useState(false);
  const [toast, setToast]           = useState<{ msg: string; ok: boolean } | null>(null);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filterCat !== "All") params.set("category", filterCat);
      if (search) params.set("search", search);
      const res = await fetch(`/api/products?${params}`);
      const json = await res.json();
      if (json.success) {
        setProducts(json.data);
      } else {
        setError(json.error ?? "Failed to load products");
      }
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, [filterCat, search]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional fetch-on-mount/filter-change
    fetchProducts();
  }, [fetchProducts]);

  const handleAdd = async (form: ProductFormData) => {
    setSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price), quantity: Number(form.quantity) }),
      });
      const json = await res.json();
      if (json.success) {
        fetchProducts();
        setShowForm(false);
        showToast("Product added");
      } else {
        showToast(json.error ?? "Couldn't add product", false);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async (form: ProductFormData) => {
    if (!editTarget) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/products/${editTarget.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price), quantity: Number(form.quantity) }),
      });
      const json = await res.json();
      if (json.success) {
        fetchProducts();
        setEditTarget(null);
        showToast("Product updated");
      } else {
        showToast(json.error ?? "Couldn't update product", false);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!delTarget) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/products/${delTarget.id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        fetchProducts();
        setDelTarget(null);
        showToast("Product deleted");
      } else {
        showToast(json.error ?? "Couldn't delete product", false);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <StatsBar products={products} />

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint w-4 h-4" />
            <input
              className="w-full bg-surface-1 border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition-colors"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {["All", ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setFilterCat(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
                  filterCat === c
                    ? "bg-accent text-[#14100a]"
                    : "bg-surface-1 text-ink-muted border border-border hover:border-ink-faint"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-hover text-[#14100a] rounded-xl text-sm font-semibold shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <Panel className="py-16 text-center text-ink-faint text-sm">Loading products…</Panel>
        ) : error ? (
          <Panel className="py-16 text-center">
            <p className="text-danger text-sm mb-3">{error}</p>
            <button
              onClick={fetchProducts}
              className="text-xs font-mono text-ink-muted hover:text-ink border border-border rounded-lg px-3 py-1.5"
            >
              Retry
            </button>
          </Panel>
        ) : (
          <ProductTable
            products={products}
            onEdit={(p) => setEditTarget(p)}
            onDelete={(p) => setDelTarget(p)}
          />
        )}
      </main>

      {/* Add Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div onClick={() => setShowForm(false)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <Panel className="relative p-6 w-full max-w-lg mx-4">
            <h2 className="font-display text-ink font-semibold text-lg mb-5">Add New Product</h2>
            <ProductForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} loading={saving} />
          </Panel>
        </div>
      )}

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div onClick={() => setEditTarget(null)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <Panel className="relative p-6 w-full max-w-lg mx-4">
            <h2 className="font-display text-ink font-semibold text-lg mb-5">Edit Product</h2>
            <ProductForm initial={editTarget} onSubmit={handleEdit} onCancel={() => setEditTarget(null)} loading={saving} />
          </Panel>
        </div>
      )}

      {/* Delete Modal */}
      {delTarget && (
        <DeleteModal productName={delTarget.name} onConfirm={handleDelete} onCancel={() => setDelTarget(null)} loading={saving} />
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-surface-1 border border-border text-ink px-4 py-3 rounded-xl shadow-xl text-sm flex items-center gap-2">
          {toast.ok ? (
            <CircleCheck className="w-4 h-4 text-teal shrink-0" />
          ) : (
            <CircleX className="w-4 h-4 text-danger shrink-0" />
          )}
          {toast.msg}
        </div>
      )}
    </div>
  );
}
