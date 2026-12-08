"use client";

import { useRouter } from "next/navigation";
import { createSupabaseBrowserAuthClient } from "@/lib/supabase/auth-browser";

// Floating sign-out, top-left so it clears the ops overlay (top-right). Sits
// above the fullscreen iframe.
export function SignOutButton() {
  const router = useRouter();
  async function signOut() {
    try {
      await createSupabaseBrowserAuthClient().auth.signOut();
    } finally {
      router.replace("/login");
      router.refresh();
    }
  }
  return (
    <button
      onClick={signOut}
      style={{
        position: "fixed",
        bottom: 12,
        left: 12,
        zIndex: 2147483647,
        padding: "6px 12px",
        borderRadius: 8,
        // Brand tokens (truck-wrap palette): deep green ground, cream text.
        border: "1px solid rgba(246,240,225,0.25)",
        background: "rgba(18,51,36,0.88)",
        color: "#F6F0E1",
        font: "12px ui-sans-serif, system-ui, sans-serif",
        cursor: "pointer",
      }}
    >
      Sign out
    </button>
  );
}
