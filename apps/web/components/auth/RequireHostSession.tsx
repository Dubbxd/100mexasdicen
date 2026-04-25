"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";

/**
 * Client-side guard for host-only screens. Redirects to /host/login if no JWT
 * is present in the persisted auth store. After login, the user is bounced
 * back via the `next` query param.
 *
 * Note: this is a UX guard. The API still enforces authorization on every
 * request and on the socket handshake.
 */
export function RequireHostSession({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAuthStore((state) => state.token);

  // zustand/persist exposes `persist.hasHydrated()` on the store object, but
  // it is undefined during SSR. We track hydration via a local flag set on
  // mount + onFinishHydration to avoid flashing a redirect.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const persist = (useAuthStore as unknown as {
      persist?: {
        hasHydrated: () => boolean;
        onFinishHydration: (cb: () => void) => () => void;
      };
    }).persist;
    if (!persist) {
      setHydrated(true);
      return;
    }
    if (persist.hasHydrated()) {
      setHydrated(true);
      return;
    }
    const unsub = persist.onFinishHydration(() => setHydrated(true));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!token) {
      const next = encodeURIComponent(pathname || "/host/dashboard");
      router.replace(`/host/login?next=${next}`);
    }
  }, [hydrated, token, pathname, router]);

  if (!hydrated) {
    return (
      <div className="grid min-h-[40vh] place-items-center text-sm text-slate-400">Cargando sesión…</div>
    );
  }
  if (!token) {
    return (
      <div className="grid min-h-[40vh] place-items-center text-sm text-slate-400">Redirigiendo al login…</div>
    );
  }
  return <>{children}</>;
}
