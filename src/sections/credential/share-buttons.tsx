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

  const captureElement = async (el: HTMLElement, scale = 3): Promise<string> => {
    await waitForRender(300);
    return toPng(el, {
      quality: 1,
      pixelRatio: scale,
      cacheBust: true,
      backgroundColor: "#000",
    });
  };

  const handleDownloadPNG = async (format: "front" | "both" | "story") => {
    setExporting(format);
    vibrate(20);
    try {
      if (!frontRef.current) throw new Error("No card found");

      let dataUrl: string;
      let filename: string;

      if (format === "front") {
        dataUrl = await captureElement(frontRef.current);
        filename = `credencial-${data.firstName || "voluntarix"}-frente.png`;
      } else if (format === "both") {
        // Crear contenedor temporal con ambas tarjetas
        const container = document.createElement("div");
        container.style.cssText = `position:fixed;left:-99999px;top:0;display:flex;gap:24px;padding:24px;background:#000;`;
        document.body.appendChild(container);

        // Clonar frente
        const frontClone = frontRef.current.cloneNode(true) as HTMLElement;
        frontClone.style.transform = "none";
        frontClone.style.margin = "0";
        container.appendChild(frontClone);

        // Clonar dorso si existe
        if (backRef.current) {
          const backClone = backRef.current.cloneNode(true) as HTMLElement;
          backClone.style.transform = "none";
          backClone.style.margin = "0";
          container.appendChild(backClone);
        }

        await waitForRender(400);
        dataUrl = await toPng(container, {
          quality: 1,
          pixelRatio: 3,
          cacheBust: true,
          backgroundColor: "#000",
        });
        document.body.removeChild(container);
        filename = `credencial-${data.firstName || "voluntarix"}-completa.png`;
      } else {
        // Instagram story 1080x1920
        const container = document.createElement("div");
        container.style.cssText = `position:fixed;left:-99999px;top:0;width:1080px;height:1920px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:60px;background:linear-gradient(180deg,#0E1B3A 0%,#1B3A8C 100%);padding:80px;box-sizing:border-box;`;
        document.body.appendChild(container);

        // Título
        const title = document.createElement("p");
        title.textContent = "Listx para Las Lagunas";
        title.style.cssText = `color:#F5B800;font-family:Arial,sans-serif;font-size:64px;font-weight:900;text-transform:uppercase;text-align:center;letter-spacing:2px;margin:0;`;
        container.appendChild(title);

        // Clonar frente
        const frontClone = frontRef.current.cloneNode(true) as HTMLElement;
        frontClone.style.transform = "none";
        frontClone.style.width = "440px";
        frontClone.style.height = "700px";
        container.appendChild(frontClone);

        // Footer
        const footer = document.createElement("p");
        footer.textContent = "TECHO Argentina · Salta · 2026";
        footer.style.cssText = `color:rgba(255,255,255,0.7);font-family:Arial,sans-serif;font-size:28px;text-align:center;margin:0;`;
        container.appendChild(footer);

        await waitForRender(500);
        dataUrl = await toPng(container, {
          quality: 1,
          pixelRatio: 2,
          cacheBust: true,
          backgroundColor: "#0E1B3A",
        });
        document.body.removeChild(container);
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

  const handleWhatsApp = async () => {
    vibrate(15);
    try {
      if (!frontRef.current) return;
      const dataUrl = await captureElement(frontRef.current);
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
      if (!frontRef.current) return;
      const dataUrl = await captureElement(frontRef.current);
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
      if (!frontRef.current) return;
      const dataUrl = await captureElement(frontRef.current);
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

  const btnClass = "h-10 px-2 text-xs sm:h-12 sm:px-4 sm:text-sm";

  return (
    <div className="space-y-3">
      {/* Export buttons */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Button
          onClick={() => handleDownloadPNG("front")}
          disabled={exporting !== null}
          className={`${btnClass} bg-accent text-black hover:bg-accent/90`}
        >
          <Download className="mr-1.5 h-4 w-4 shrink-0" />
          <span className="truncate">Frente</span>
        </Button>
        <Button
          onClick={() => handleDownloadPNG("both")}
          disabled={exporting !== null}
          variant="outline"
          className={`${btnClass} border-white/30 bg-white/5 text-white hover:bg-white/15`}
        >
          <Download className="mr-1.5 h-4 w-4 shrink-0" />
          <span className="truncate">Completa</span>
        </Button>
        <Button
          onClick={() => handleDownloadPNG("story")}
          disabled={exporting !== null}
          variant="outline"
          className={`${btnClass} border-white/30 bg-white/5 text-white hover:bg-white/15`}
        >
          <Instagram className="mr-1.5 h-4 w-4 shrink-0" />
          <span className="truncate">Historia</span>
        </Button>
      </div>

      {/* Share buttons */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Button
          onClick={handleWhatsApp}
          disabled={exporting !== null}
          variant="outline"
          className={`${btnClass} border-green-600/40 text-green-700 dark:text-green-400 hover:bg-green-600/10`}
        >
          <MessageCircle className="mr-1.5 h-4 w-4 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </Button>
        <Button
          onClick={handleCopyImage}
          disabled={exporting !== null}
          variant="outline"
          className={`${btnClass} border-white/30 text-white hover:bg-white/15`}
        >
          {copied ? <Check className="mr-1.5 h-4 w-4 text-green-500 shrink-0" /> : <Copy className="mr-1.5 h-4 w-4 shrink-0" />}
          <span className="truncate">{copied ? "Copiado" : "Copiar"}</span>
        </Button>
        <Button
          onClick={handleWebShare}
          disabled={exporting !== null}
          variant="outline"
          className={`${btnClass} border-white/30 text-white hover:bg-white/15`}
        >
          <Share2 className="mr-1.5 h-4 w-4 shrink-0" />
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
