"use client";

import * as React from "react";
import { Download, Share2, MessageCircle, Instagram, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toPng } from "html-to-image";
import type { CredentialData } from "./types";
import { VARIANT_STYLES } from "./variants";
import { toast } from "sonner";
import { useVibrate } from "@/hooks/use-vibrate";

interface Props {
  data: CredentialData;
  frontRef: React.RefObject<HTMLDivElement | null>;
  backRef: React.RefObject<HTMLDivElement | null>;
}

export function ShareButtons({ data }: Props) {
  const [exporting, setExporting] = React.useState<null | string>(null);
  const [copied, setCopied] = React.useState(false);
  const vibrate = useVibrate();

  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  /** Busca el contenedor oculto y devuelve front/back elements. */
  const getCards = (): { front: HTMLElement; back: HTMLElement } | null => {
    const hidden = document.querySelector('[style*="-99999"]') as HTMLElement | null;
    if (!hidden) return null;
    const cards = hidden.querySelectorAll("div");
    let front: HTMLElement | null = null;
    let back: HTMLElement | null = null;
    cards.forEach((el) => {
      if (el.style.width === "340px" && el.style.height === "540px") {
        if (!front) front = el as HTMLElement;
        else if (!back) back = el as HTMLElement;
      }
    });
    if (!front) return null;
    return { front, back: back || front };
  };

  /** Precarga todas las imágenes dentro de un elemento (incluye data URLs). */
  const preloadImages = async (el: HTMLElement): Promise<void> => {
    const imgs = el.querySelectorAll("img");
    await Promise.all(
      Array.from(imgs).map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete && img.naturalWidth > 0) {
              resolve();
            } else {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            }
          })
      )
    );
  };

  /** Captura un elemento. Reposiciona el contenedor padre temporalmente. */
  const capture = async (el: HTMLElement): Promise<string> => {
    const hidden = el.parentElement;
    if (!hidden) throw new Error("No parent");

    const variantStyle = VARIANT_STYLES[data.variant];
    const bgColor = variantStyle.cardBg;

    const origCss = hidden.style.cssText;
    hidden.style.cssText = "position:fixed;left:0;top:0;z-index:99999;pointer-events:none;";

    // Precargar todas las imágenes (foto del usuario, logo, fondo) antes de capturar
    await preloadImages(el);
    await wait(400);

    try {
      const dataUrl = await toPng(el, {
        pixelRatio: 3,
        cacheBust: false,
        width: 340,
        height: 540,
        backgroundColor: bgColor,
      });
      return dataUrl;
    } finally {
      hidden.style.cssText = origCss;
    }
  };

  /** Descarga un dataURL como archivo. Funciona en móvil y desktop. */
  const downloadDataUrl = (dataUrl: string, filename: string) => {
    // Convertir a blob para mejor compatibilidad móvil
    const byteString = atob(dataUrl.split(",")[1]);
    const mimeString = dataUrl.split(",")[0].split(":")[1].split(";")[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeString });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Limpiar blob URL después de un delay
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownload = async (format: "front" | "both" | "story") => {
    setExporting(format);
    vibrate(20);
    try {
      const cards = getCards();
      if (!cards) {
        toast.error("No se encontró la credencial. Recargá la página.");
        return;
      }

      toast.info("Generando imagen...");

      if (format === "front") {
        const dataUrl = await capture(cards.front);
        const filename = `credencial-${data.firstName || "voluntarix"}-frente.png`;
        downloadDataUrl(dataUrl, filename);
        toast.success("Descargado ✓");
      } else if (format === "both") {
        // Capturar frente
        const frontUrl = await capture(cards.front);
        // Esperar antes de capturar dorso
        await wait(300);
        const backUrl = await capture(cards.back);

        // Combinar en canvas
        const frontImg = await loadImage(frontUrl);
        const backImg = await loadImage(backUrl);

        const gap = 20;
        const pad = 20;
        const canvas = document.createElement("canvas");
        canvas.width = frontImg.width + backImg.width + gap + pad * 2;
        canvas.height = Math.max(frontImg.height, backImg.height) + pad * 2;
        const ctx = canvas.getContext("2d")!;

        ctx.fillStyle = "#111";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(frontImg, pad, pad);
        ctx.drawImage(backImg, frontImg.width + gap + pad, pad);

        const dataUrl = canvas.toDataURL("image/png");
        const filename = `credencial-${data.firstName || "voluntarix"}-completa.png`;
        downloadDataUrl(dataUrl, filename);
        toast.success("Descargado ✓");
      } else {
        // Historia Instagram 1080x1920
        const frontUrl = await capture(cards.front);
        const frontImg = await loadImage(frontUrl);

        const W = 1080;
        const H = 1920;
        const credW = 460;
        const credH = Math.round((frontImg.height / frontImg.width) * credW);

        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d")!;

        // Fondo gradiente
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#0E1B3A");
        grad.addColorStop(0.5, "#1B3A8C");
        grad.addColorStop(1, "#0E1B3A");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Título
        ctx.fillStyle = "#F5B800";
        ctx.font = "900 56px Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("LISTX PARA", W / 2, 220);
        ctx.fillText("LAS LAGUNAS", W / 2, 290);

        // Credencial centrada
        const credX = (W - credW) / 2;
        const credY = (H - credH) / 2 + 50;
        ctx.drawImage(frontImg, credX, credY, credW, credH);

        // Footer
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.font = "400 26px Arial, sans-serif";
        ctx.fillText("TECHO Argentina · Salta · 2026", W / 2, H - 100);

        const dataUrl = canvas.toDataURL("image/png");
        const filename = `historia-${data.firstName || "voluntarix"}-las-lagunas.png`;
        downloadDataUrl(dataUrl, filename);
        toast.success("Descargado ✓");
      }
    } catch (err) {
      console.error("[download]", err);
      toast.error("No se pudo generar la imagen");
    } finally {
      setExporting(null);
    }
  };

  const handleShare = async (method: "whatsapp" | "copy" | "share") => {
    vibrate(15);
    try {
      const cards = getCards();
      if (!cards) {
        toast.error("No se encontró la credencial");
        return;
      }

      const dataUrl = await capture(cards.front);
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `credencial-${data.firstName || "voluntarix"}.png`, { type: "image/png" });

      if (method === "whatsapp") {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            text: `¡Mi credencial para la Construcción Colectiva Las Lagunas! 🏗️`,
          });
        } else {
          const text = `¡Estoy listx para la Construcción Colectiva Las Lagunas! 🏗️\n${data.firstName} ${data.lastName} · ${data.role}`;
          window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
          handleDownload("front");
        }
      } else if (method === "copy") {
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
          setCopied(true);
          toast.success("Imagen copiada ✓");
          setTimeout(() => setCopied(false), 2000);
        } else {
          toast.error("Tu navegador no soporta copiar imágenes");
        }
      } else if (method === "share") {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "Mi credencial TECHO",
            text: `¡Estoy listx para Las Lagunas! 🏗️`,
          });
        } else {
          handleDownload("front");
        }
      }
    } catch {
      // user cancelled or error
    }
  };

  return (
    <div className="space-y-3">
      {/* Export buttons */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button
          onClick={() => handleDownload("front")}
          disabled={exporting !== null}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-black transition-colors hover:bg-accent/90 disabled:opacity-50"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span className="truncate">Frente</span>
        </button>
        <button
          onClick={() => handleDownload("both")}
          disabled={exporting !== null}
          className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 disabled:opacity-50"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span className="truncate">Completa</span>
        </button>
        <button
          onClick={() => handleDownload("story")}
          disabled={exporting !== null}
          className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 disabled:opacity-50"
        >
          <Instagram className="h-4 w-4 shrink-0" />
          <span className="truncate">Historia</span>
        </button>
      </div>

      {/* Share buttons */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button
          onClick={() => handleShare("whatsapp")}
          disabled={exporting !== null}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-green-500/50 bg-green-500/10 px-4 text-sm font-bold text-green-400 transition-colors hover:bg-green-500/20 disabled:opacity-50"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </button>
        <button
          onClick={() => handleShare("copy")}
          disabled={exporting !== null}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 disabled:opacity-50"
        >
          {copied ? <Check className="h-4 w-4 shrink-0 text-green-400" /> : <Copy className="h-4 w-4 shrink-0" />}
          <span className="truncate">{copied ? "Copiado" : "Copiar"}</span>
        </button>
        <button
          onClick={() => handleShare("share")}
          disabled={exporting !== null}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 disabled:opacity-50"
        >
          <Share2 className="h-4 w-4 shrink-0" />
          <span className="truncate">Compartir</span>
        </button>
      </div>

      {/* Privacy note */}
      <p className="text-center text-[11px] text-white/50">
        🔒 Tus datos nunca salen de este dispositivo.
      </p>
    </div>
  );
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}
