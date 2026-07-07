import { TriangleAlert } from "lucide-react";
import Panel from "@/components/Panel";

interface Props {
  productName: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function DeleteModal({ productName, onConfirm, onCancel, loading }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div onClick={onCancel} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <Panel className="relative p-6 w-full max-w-sm mx-4">
        <div className="text-center">
          <div className="w-11 h-11 rounded-full bg-danger-soft border border-danger/30 flex items-center justify-center mx-auto mb-4">
            <TriangleAlert className="w-5 h-5 text-danger" />
          </div>
          <h3 className="font-display text-ink font-semibold text-lg mb-2">Delete Product</h3>
          <p className="text-ink-muted text-sm mb-6">
            Delete <span className="text-ink font-medium">&ldquo;{productName}&rdquo;</span> from
            inventory? This can&rsquo;t be undone.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-2 bg-surface-2 border border-border text-ink-muted rounded-lg text-sm hover:text-ink transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 py-2 bg-danger hover:bg-danger-hover text-white rounded-lg text-sm font-semibold disabled:opacity-50 transition-colors"
            >
              {loading ? "Deleting…" : "Delete"}
            </button>
          </div>
        </div>
      </Panel>
    </div>
  );
}
