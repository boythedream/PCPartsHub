import { HTMLAttributes } from "react";

interface Props extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section";
}

/**
 * Base surface for cards, tables, and modals. The four corner ticks are the
 * app's signature detail: a nod to the connector pins / test-pads on a PCB,
 * used consistently instead of drop shadows to give panels a "component"
 * feel appropriate to a hardware inventory tool.
 */
export default function Panel({ className = "", children, ...rest }: Props) {
  return (
    <div
      className={`relative bg-surface-1 border border-border rounded-xl ${className}`}
      {...rest}
    >
      <span className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-accent/70 rounded-tl-[2px]" />
      <span className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 border-accent/70 rounded-tr-[2px]" />
      <span className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-accent/70 rounded-bl-[2px]" />
      <span className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-accent/70 rounded-br-[2px]" />
      {children}
    </div>
  );
}
