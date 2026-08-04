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
}

export function ShareButtons({ data }: Props) {
  const [exporting, setExporting] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const vibrate = useVibrate();

  const renderCredentialToImage = async (
    content: React.ReactNode,
    width: number,
    height: number
  ): Promise<string> => {
    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.left = "-9999px";
    container.style.top = "0";
    container.style.width = `${width}px`;
    container.style.height = `${height}px`;
    container.style.pointerEvents = "none";
    document.body.appendChild(container);

    // Render React content
    const { createRoot } = await import("react-dom/client");
    const root = createRoot(container);
    await new Promise<void>((resolve) => {
      root.render(
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#000" }}>
          {content}
        </div>
      );
      setTimeout(resolve, 200);
    });

    const dataUrl = await toPng(container, {
      quality: 0.95,
      pixelRatio: 2,
      cacheBust: true,
      width,
      height,
    });

    root.unmount();
    document.body.removeChild(container);
    return dataUrl;
  };

  const handleDownloadPNG = async (format: "front" | "both" | "story") => {
    setExporting(true);
    vibrate(20);
    try {
      let dataUrl: string;
      let filename: string;

      if (format === "front") {
        dataUrl = await renderCredentialToImage(
          <CredentialFront data={data} />,
          340,
          540
        );
        filename = `credencial-${data.firstName || "voluntarix"}-frente.png`;
      } else if (format === "both") {
        dataUrl = await renderCredentialToImage(
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <CredentialFront data={data} />
            <CredentialBack data={data} />
          </div>,
          720,
          540
        );
        filename = `credencial-${data.firstName || "voluntarix"}-completa.png`;
      } else {
        // Instagram story 1080x1920
        dataUrl = await renderCredentialToImage(
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30, height: "100%" }}>
            <p style={{ color: "#F5B800", fontFamily: "Arial", fontSize: 48, fontWeight: 900, textTransform: "uppercase" }}>
              Listx para Las Lagunas
            </p>
            <CredentialFront data={data} />
            <p style={{ color: "#fff", fontFamily: "Arial", fontSize: 24, opacity: 0.7 }}>
              TECHO Argentina · Salta · 2026
            </p>
          </div>,
          1080,
          1920
        );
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
      setExporting(false);
    }
  };

  const handleWhatsApp = async () => {
    vibrate(15);
    try {
      const dataUrl = await renderCredentialToImage(
        <CredentialFront data={data} />,
        340,
        540
      );
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `credencial-${data.firstName || "voluntarix"}.png`, { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          text: `¡Mi credencial para la Construcción Colectiva Las Lagunas! 🏗️`,
        });
      } else {
        // Fallback: open WhatsApp with text
        const text = `¡Estoy listx para la Construcción Colectiva Las Lagunas! 🏗️\n${data.firstName} ${data.lastName} · ${data.role}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
        // Also download the image
        handleDownloadPNG("front");
      }
    } catch {
      toast.error("No se pudo compartir");
    }
  };

  const handleCopyImage = async () => {
    vibrate(15);
    try {
      const dataUrl = await renderCredentialToImage(
        <CredentialFront data={data} />,
        340,
        540
      );
      const blob = await (await fetch(dataUrl)).blob();
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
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
      const dataUrl = await renderCredentialToImage(
        <CredentialFront data={data} />,
        340,
        540
      );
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
      {/* Export buttons */}
      <div className="grid grid-cols-3 gap-2">
        <Button
          onClick={() => handleDownloadPNG("front")}
          disabled={exporting}
          className="h-12 bg-accent text-black hover:bg-accent/90"
        >
          <Download className="mr-1.5 h-4 w-4" /> Frente
        </Button>
        <Button
          onClick={() => handleDownloadPNG("both")}
          disabled={exporting}
          variant="outline"
          className="h-12 border-white/30 bg-white/5 text-white hover:bg-white/15"
        >
          <Download className="mr-1.5 h-4 w-4" /> Completa
        </Button>
        <Button
          onClick={() => handleDownloadPNG("story")}
          disabled={exporting}
          variant="outline"
          className="h-12 border-white/30 bg-white/5 text-white hover:bg-white/15"
        >
          <Instagram className="mr-1.5 h-4 w-4" /> Historia
        </Button>
      </div>

      {/* Share buttons */}
      <div className="grid grid-cols-3 gap-2">
        <Button
          onClick={handleWhatsApp}
          disabled={exporting}
          variant="outline"
          className="h-11 border-green-600/40 text-green-700 dark:text-green-400 hover:bg-green-600/10"
        >
          <MessageCircle className="mr-1.5 h-4 w-4" /> WhatsApp
        </Button>
        <Button
          onClick={handleCopyImage}
          disabled={exporting}
          variant="outline"
          className="h-11 border-white/30 text-white hover:bg-white/15"
        >
          {copied ? <Check className="mr-1.5 h-4 w-4 text-green-500" /> : <Copy className="mr-1.5 h-4 w-4" />}
          {copied ? "Copiado" : "Copiar"}
        </Button>
        <Button
          onClick={handleWebShare}
          disabled={exporting}
          variant="outline"
          className="h-11 border-white/30 text-white hover:bg-white/15"
        >
          <Share2 className="mr-1.5 h-4 w-4" /> Compartir
        </Button>
      </div>

      {/* Privacy note */}
      <p className="text-center text-[11px] text-white/40">
        🔒 Tus datos nunca salen de este dispositivo.
      </p>
    </div>
  );
}
