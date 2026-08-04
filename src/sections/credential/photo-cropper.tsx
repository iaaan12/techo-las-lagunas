"use client";

import * as React from "react";
import Cropper from "react-easy-crop";
import { Upload, Trash2, ZoomIn, RotateCw, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
  photo: string;
  onChange: (photo: string) => void;
}

export function PhotoCropper({ photo, onChange }: Props) {
  const [open, setOpen] = React.useState(false);
  const [rawImage, setRawImage] = React.useState<string>("");
  const [crop, setCrop] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(1);
  const [rotation, setRotation] = React.useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = React.useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setRawImage(reader.result as string);
      setOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const onCropComplete = (_: unknown, area: { x: number; y: number; width: number; height: number }) => {
    setCroppedAreaPixels(area);
  };

  const handleCrop = async () => {
    if (!rawImage || !croppedAreaPixels) return;
    const cropped = await cropImage(rawImage, croppedAreaPixels, rotation);
    // Convert to grayscale
    const gray = await toGrayscale(cropped);
    onChange(gray);
    setOpen(false);
    setRawImage("");
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
  };

  const handleRemove = () => {
    onChange("");
  };

  return (
    <>
      <input ref={fileRef} type="file" accept="image/*" onChange={onFileChange} className="hidden" />

      {photo ? (
        <div className="flex items-center gap-3">
          <div className="h-16 w-16 overflow-hidden rounded-xl border-2 border-accent">
            <img src={photo} alt="Foto" className="h-full w-full object-cover grayscale" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Button size="sm" variant="outline" onClick={() => fileRef.current?.click()} className="border-white/20 bg-white/5 text-white hover:bg-white/15">
              <Upload className="mr-1.5 h-3.5 w-3.5" /> Cambiar
            </Button>
            <Button size="sm" variant="ghost" onClick={handleRemove} className="text-destructive hover:bg-destructive/10">
              <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Eliminar
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-white/5 text-white/40 transition-colors hover:border-accent hover:text-accent"
        >
          <Upload className="h-5 w-5" />
        </button>
      )}

      {/* Crop modal */}
      {open && rawImage && (
        <div className="fixed inset-0 z-[90] flex flex-col bg-black">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 p-4">
            <h3 className="font-display text-lg uppercase text-white">Recortar foto</h3>
            <button onClick={() => setOpen(false)} className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Cropper */}
          <div className="relative flex-1">
            <Cropper
              image={rawImage}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onRotationChange={setRotation}
              onCropComplete={onCropComplete}
              cropShape="rect"
              showGrid={false}
              style={{ containerStyle: { backgroundColor: "#000" } }}
            />
          </div>

          {/* Controls */}
          <div className="space-y-3 border-t border-white/10 p-4">
            <div className="flex items-center gap-3">
              <ZoomIn className="h-4 w-4 text-white/60" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="flex-1 accent-accent"
              />
            </div>
            <div className="flex items-center gap-3">
              <RotateCw className="h-4 w-4 text-white/60" />
              <input
                type="range"
                min={0}
                max={360}
                step={1}
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="flex-1 accent-accent"
              />
            </div>
            <Button onClick={handleCrop} className="w-full bg-accent text-black hover:bg-accent/90">
              <Check className="mr-2 h-4 w-4" /> Confirmar recorte
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

async function cropImage(
  imageSrc: string,
  pixelCrop: { x: number; y: number; width: number; height: number },
  rotation: number
): Promise<string> {
  const image = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;

  const safeArea = Math.max(image.width, image.height) * 2;
  canvas.width = safeArea;
  canvas.height = safeArea;

  ctx.translate(safeArea / 2, safeArea / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.translate(-safeArea / 2, -safeArea / 2);
  ctx.drawImage(image, safeArea / 2 - image.width / 2, safeArea / 2 - image.height / 2);

  const data = ctx.getImageData(0, 0, safeArea, safeArea);

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  ctx.putImageData(
    data,
    Math.round(0 - safeArea / 2 + image.width / 2 - pixelCrop.x),
    Math.round(0 - safeArea / 2 + image.height / 2 - pixelCrop.y)
  );

  return canvas.toDataURL("image/png");
}

async function toGrayscale(dataUrl: string): Promise<string> {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = imageData.data;
  for (let i = 0; i < d.length; i += 4) {
    const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
    d[i] = gray;
    d[i + 1] = gray;
    d[i + 2] = gray;
  }
  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
