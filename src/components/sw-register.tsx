"use client";

import * as React from "react";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Registra el service worker y avisa cuando hay nueva versión. */
export function ServiceWorkerRegister() {
  const [updateAvailable, setUpdateAvailable] = React.useState(false);
  const [waitingWorker, setWaitingWorker] =
    React.useState<ServiceWorker | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return;

    let reg: ServiceWorkerRegistration | undefined;
    const register = async () => {
      try {
        reg = await navigator.serviceWorker.register("/sw.js");
        reg.addEventListener("updatefound", () => {
          const installing = reg?.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              setWaitingWorker(reg?.waiting ?? null);
              setUpdateAvailable(true);
            }
          });
        });
      } catch {
        // SW registration failed — non-critical
      }
    };
    register();

    const onControllerChange = () => {
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    return () => {
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
    };
  }, []);

  const applyUpdate = () => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: "SKIP_WAITING" });
    }
  };

  React.useEffect(() => {
    if (updateAvailable) {
      toast("Nueva versión disponible", {
        description: "Hay contenido actualizado de la guía.",
        duration: Infinity,
        action: {
          label: "Actualizar",
          onClick: applyUpdate,
        },
      });
    }
  }, [updateAvailable]); // applyUpdate es estable

  return null;
}
