// ☁️ Upload ảnh lên Cloudinary
export async function uploadToCloudinary(localUri: string): Promise<string> {
  const CLOUD_NAME = "dlw4wn23l";
  const UPLOAD_PRESET = "club_members";

  const formData = new FormData();
  formData.append("file", {
    uri: localUri,
    type: "image/jpeg",
    name: "avatar.jpg",
  } as any);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload Cloudinary thất bại");
  const json = await res.json();
  return json.secure_url as string;
}
