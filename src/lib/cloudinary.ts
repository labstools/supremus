const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string;
const PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string;

export async function uploadImage(file: File): Promise<string> {
  if (file.size > 10 * 1024 * 1024) throw new Error("Imagem muito grande (máx. 10MB)");
  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`, {
    method: "POST",
    body,
  });
  if (!res.ok) throw new Error(`Cloudinary: ${res.status}`);
  const data = await res.json();
  return data.secure_url as string;
}
