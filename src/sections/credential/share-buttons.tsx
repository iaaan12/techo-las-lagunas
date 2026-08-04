"use client";

import * as React from "react";
import { Download, Share2, MessageCircle, Instagram, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toPng } from "html-to-image";
import type { CredentialData } from "./types";
import { CredentialFront } from "./credential-front";
import { CredentialBack } from "./credential-back";
import { toast } from "sonner";
import { useVibrate } from "@/hooks/use-vibrate";

interface Props {
  data: CredentialData;
  frontRef: React.RefObject<HTMLDivElement | null>;
  backRef: React.RefObject<HTMLDivElement | null>;
}

export function ShareButtons({ data, frontRef, backRef }: Props) {
  const [exporting, setExporting] = React.useState<null | string>(null);
  const [copied, setCopied] = React.useState(false);
  const vibrate = useVibrate();

  const waitForRender = (ms: number) => new Promise((r) => setTimeout(r, ms));

  /**
   * Captura un elemento del DOM real (no clonado).
   * Mueve el elemento a una posición visible temporalmente si está oculto.
   */
  const captureRealElement = async (
    el: HTMLElement,
    options?: { scale?: number; bg?: string }
  ): Promise<string> => {
    const scale = options?.scale ?? 3;
    const bg = options?.bg ?? "#000";

    // Buscar el contenedor oculto (left: -99999px)
    const hiddenContainer = document.querySelector('[style*="-99999"]') as HTMLElement | null;

    if (hiddenContainer) {
      // Reposicionar el contenedor a posición visible
      const origLeft = hiddenContainer.style.left;
      hiddenContainer.style.left = "0";

      await waitForRender(600);

      try {
        const dataUrl = await toPng(el, {
          quality: 1,
          pixelRatio: scale,
          cacheBust: true,
          backgroundColor: bg,
          width: el.offsetWidth,
          height: el.offsetHeight,
        });
        return dataUrl;
      } finally {
        hiddenContainer.style.left = origLeft;
      }
    }

    // Si no hay contenedor oculto, capturar directamente
    await waitForRender(300);
    return toPng(el, {
      quality: 1,
      pixelRatio: scale,
      cacheBust: true,
      backgroundColor: bg,
      width: el.offsetWidth,
      height: el.offsetHeight,
    });
  };

  const handleDownloadPNG = async (format: "front" | "both" | "story") => {
    setExporting(format);
    vibrate(20);
    try {
      // Buscar los elementos de credencial en la sección oculta de exportación
      const hiddenContainer = document.querySelector('[style*="-99999"]');
      if (!hiddenContainer) {
        toast.error("No se encontró la credencial");
        return;
      }

      // El primer div con width:340px es el frente, el segundo es el dorso
      const cards = hiddenContainer.querySelectorAll('div[style*="340"]');
      const frontEl = cards[0] as HTMLElement;
      const backEl = cards[1] as HTMLElement;

      if (!frontEl) {
        toast.error("No se encontró el frente de la credencial");
        return;
      }

      toast.info("Generando imagen...", { description: format });

      let dataUrl: string;
      let filename: string;


      if (format === "front") {
        dataUrl = await captureRealElement(frontEl, { bg: "#000" });
        filename = `credencial-${data.firstName || "voluntarix"}-frente.png`;
      } else if (format === "both") {
        if (!backEl) {
          toast.error("No se encontró el dorso");
          return;
        }

        const frontUrl = await captureRealElement(frontEl, { bg: "#000" });
        const backUrl = await captureRealElement(backEl, { bg: "#000" });

        const frontImg = await loadImage(frontUrl);
        const backImg = await loadImage(backUrl);

        const gap = 24;
        const padding = 24;
        const canvas = document.createElement("canvas");
        canvas.width = frontImg.width + backImg.width + gap + padding * 2;
        canvas.height = Math.max(frontImg.height, backImg.height) + padding * 2;
        const ctx = canvas.getContext("2d")!;

        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(frontImg, padding, padding);
        ctx.drawImage(backImg, frontImg.width + gap + padding, padding);

        dataUrl = canvas.toDataURL("image/png");
        filename = `credencial-${data.firstName || "voluntarix"}-completa.png`;
      } else {
        // Historia Instagram 1080x1920
        const frontUrl = await captureRealElement(frontEl, { bg: "#000" });
        const frontImg = await loadImage(frontUrl);

        const storyW = 1080;
        const storyH = 1920;
        const credW = 440;
        const credH = Math.round((frontImg.height / frontImg.width) * credW);

        const canvas = document.createElement("canvas");
        canvas.width = storyW;
        canvas.height = storyH;
        const ctx = canvas.getContext("2d")!;

        const grad = ctx.createLinearGradient(0, 0, 0, storyH);
        grad.addColorStop(0, "#0E1B3A");
        grad.addColorStop(1, "#1B3A8C");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, storyW, storyH);

        ctx.fillStyle = "#F5B800";
        ctx.font = "900 64px Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("LISTX PARA LAS LAGUNAS", storyW / 2, 200);

        ctx.drawImage(frontImg, (storyW - credW) / 2, (storyH - credH) / 2, credW, credH);

        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.font = "400 28px Arial, sans-serif";
        ctx.fillText("TECHO Argentina · Salta · 2026", storyW / 2, storyH - 120);

        dataUrl = canvas.toDataURL("image/png");
        filename = `historia-${data.firstName || "voluntarix"}-las-lagunas.png`;
      }

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();
      toast.success("Descargado", { description: filename });
    } catch (err) {
      console.error(err);
      toast.error("No se pudo generar la imagen");
    } finally {
      setExporting(null);
    }
  };

  const getFrontElement = (): HTMLElement | null => {
    const hiddenContainer = document.querySelector('[style*="-99999"]');
    if (!hiddenContainer) return null;
    const cards = hiddenContainer.querySelectorAll('div[style*="340"]');
    return (cards[0] as HTMLElement) || null;
  };

  const handleWhatsApp = async () => {
    vibrate(15);
    try {
      const frontEl = getFrontElement();
      if (!frontEl) { toast.error("No se encontró la credencial"); return; }
      const dataUrl = await captureRealElement(frontEl, { bg: "#000" });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `credencial-${data.firstName || "voluntarix"}.png`, { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          text: `¡Mi credencial para la Construcción Colectiva Las Lagunas! 🏗️`,
        });
      } else {
        const text = `¡Estoy listx para la Construcción Colectiva Las Lagunas! 🏗️\n${data.firstName} ${data.lastName} · ${data.role}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
        handleDownloadPNG("front");
      }
    } catch {
      toast.error("No se pudo compartir");
    }
  };

  const handleCopyImage = async () => {
    vibrate(15);
    try {
      const frontEl = getFrontElement();
      if (!frontEl) { toast.error("No se encontró la credencial"); return; }
      const dataUrl = await captureRealElement(frontEl, { bg: "#000" });
      const blob = await (await fetch(dataUrl)).blob();
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        setCopied(true);
        toast.success("Imagen copiada al portapapeles");
        setTimeout(() => setCopied(false), 2000);
      } else {
        toast.error("Tu navegador no soporta copiar imágenes");
      }
    } catch {
      toast.error("No se pudo copiar");
    }
  };

  const handleWebShare = async () => {
    vibrate(15);
    try {
      const frontEl = getFrontElement();
      if (!frontEl) { toast.error("No se encontró la credencial"); return; }
      const dataUrl = await captureRealElement(frontEl, { bg: "#000" });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `credencial-${data.firstName || "voluntarix"}.png`, { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Mi credencial TECHO",
          text: `¡Estoy listx para Las Lagunas! 🏗️`,
        });
      } else {
        handleDownloadPNG("front");
      }
    } catch {
      // user cancelled
    }
  };

  return (
    <div className="space-y-3">
      {/* Export buttons — 1 columna en móvil, 3 en desktop */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Button
          onClick={() => handleDownloadPNG("front")}
          disabled={exporting !== null}
          className="h-12 bg-accent text-black hover:bg-accent/90"
        >
          <Download className="mr-2 h-4 w-4 shrink-0" />
          <span className="truncate">Frente</span>
        </Button>
        <Button
          onClick={() => handleDownloadPNG("both")}
          disabled={exporting !== null}
          variant="outline"
          className="h-12 border-white/30 bg-white/5 text-white hover:bg-white/15"
        >
          <Download className="mr-2 h-4 w-4 shrink-0" />
          <span className="truncate">Completa</span>
        </Button>
        <Button
          onClick={() => handleDownloadPNG("story")}
          disabled={exporting !== null}
          variant="outline"
          className="h-12 border-white/30 bg-white/5 text-white hover:bg-white/15"
        >
          <Instagram className="mr-2 h-4 w-4 shrink-0" />
          <span className="truncate">Historia</span>
        </Button>
      </div>

      {/* Share buttons — 1 columna en móvil, 3 en desktop */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Button
          onClick={handleWhatsApp}
          disabled={exporting !== null}
          variant="outline"
          className="h-11 border-green-600/40 text-green-700 dark:text-green-400 hover:bg-green-600/10"
        >
          <MessageCircle className="mr-2 h-4 w-4 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </Button>
        <Button
          onClick={handleCopyImage}
          disabled={exporting !== null}
          variant="outline"
          className="h-11 border-white/30 text-white hover:bg-white/15"
        >
          {copied ? <Check className="mr-2 h-4 w-4 text-green-500 shrink-0" /> : <Copy className="mr-2 h-4 w-4 shrink-0" />}
          <span className="truncate">{copied ? "Copiado" : "Copiar"}</span>
        </Button>
        <Button
          onClick={handleWebShare}
          disabled={exporting !== null}
          variant="outline"
          className="h-11 border-white/30 text-white hover:bg-white/15"
        >
          <Share2 className="mr-2 h-4 w-4 shrink-0" />
          <span className="truncate">Compartir</span>
        </Button>
      </div>

      {/* Privacy note */}
      <p className="text-center text-[11px] text-white/40">
        🔒 Tus datos nunca salen de este dispositivo.
      </p>
    </div>
  );
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
