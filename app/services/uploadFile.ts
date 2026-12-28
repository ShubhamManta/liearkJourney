import { getSupabaseClient } from "@/lib/supabase";

const BUCKET_NAME = "UploadedBlogs";

export async function uploadImage(file: File): Promise<string> {
  if (!file) {
    throw new Error("Please select an image");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Only images are allowed");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be under 5 MB");
  }

  const supabase = getSupabaseClient();
  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const filePath = `${crypto.randomUUID()}.${extension}`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(data.path);

  return urlData.publicUrl;
}
