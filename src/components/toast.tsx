"use client";

import { useStore } from "@/lib/store";

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast"><span className="toast-dot" /><span>{toast}</span></div>
  );
}
