import { Cpu } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-surface-1/90 backdrop-blur border-b border-border px-4 md:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="relative bg-accent-soft border border-accent/30 p-2 rounded-lg">
          <Cpu className="text-accent w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display font-semibold text-ink text-lg leading-none tracking-tight">
            PCPartsHub
          </h1>
          <p className="text-ink-faint text-[11px] font-mono uppercase tracking-widest mt-1">
            Inventory Management
          </p>
        </div>
      </div>

      <UserButton
        appearance={{
          variables: {
            colorPrimary: "#F5A623",
            colorBackground: "#12151B",
            colorForeground: "#E8EAED",
          },
          elements: {
            avatarBox: "w-9 h-9",
          },
        }}
      />
    </nav>
  );
}
