import { useState, useRef, useCallback } from "react";
import ReactCrop, { Crop, PixelCrop, centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Loader2, Check, X } from "lucide-react";

interface Props {
  file: File;
  onConfirm: (cropped: File) => Promise<void>;
  onCancel: () => void;
  circular?: boolean;
}

function initCrop(w: number, h: number): Crop {
  return centerCrop(
    makeAspectCrop({ unit: "%", width: 90 }, 1, w, h),
    w,
    h
  );
}

async function cropToFile(img: HTMLImageElement, px: PixelCrop, originalName: string): Promise<File> {
  const canvas = document.createElement("canvas");
  const size = Math.min(px.width, px.height, 800); // máx 800px
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const scaleX = img.naturalWidth / img.width;
  const scaleY = img.naturalHeight / img.height;
  ctx.drawImage(
    img,
    px.x * scaleX, px.y * scaleY,
    px.width * scaleX, px.height * scaleY,
    0, 0, size, size
  );
  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(new File([blob!], originalName.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" })),
      "image/jpeg",
      0.88
    );
  });
}

export function ImageCropModal({ file, onConfirm, onCancel, circular = false }: Props) {
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [uploading, setUploading] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const srcUrl = useRef(URL.createObjectURL(file)).current;

  const onImageLoad = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    setCrop(initCrop(width, height));
  }, []);

  async function handleConfirm() {
    if (!completedCrop || !imgRef.current) return;
    setUploading(true);
    try {
      const cropped = await cropToFile(imgRef.current, completedCrop, file.name);
      await onConfirm(cropped);
    } finally {
      setUploading(false);
      URL.revokeObjectURL(srcUrl);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-sm flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <div>
            <p className="font-bold text-gray-800 dark:text-gray-100">Recortar imagem</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {circular ? "Ajuste o círculo para enquadrar a logo" : "Ajuste o quadrado para enquadrar o produto"}
            </p>
          </div>
          <button onClick={onCancel} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Crop area */}
        <div className="px-4 pb-2 flex justify-center bg-gray-950">
          <ReactCrop
            crop={crop}
            onChange={setCrop}
            onComplete={setCompletedCrop}
            aspect={1}
            minWidth={40}
            circularCrop={circular}
          >
            <img
              ref={imgRef}
              src={srcUrl}
              alt="recorte"
              onLoad={onImageLoad}
              style={{ maxHeight: "55vh", maxWidth: "100%", display: "block" }}
            />
          </ReactCrop>
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-4">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 border dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={uploading || !completedCrop?.width}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition disabled:opacity-50"
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
            {uploading ? "Enviando..." : "Confirmar"}
          </button>
        </div>
      </div>
    </div>
  );
}
