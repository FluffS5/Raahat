// Browser-side helpers: shrink photos before upload and send them to Supabase Storage.
export async function resize(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not read that photo"))), "image/jpeg", 0.8)
  );
}

// Uploads into "<user id>/<complaint id>/<random>.jpg" and returns the paths.
export async function uploadPhotos(supabase: any, files: File[], complaintId: number): Promise<string[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please sign in again");
  const paths: string[] = [];
  for (const f of files.slice(0, 4)) {
    const blob = await resize(f);
    const path = `${user.id}/${complaintId}/${crypto.randomUUID()}.jpg`;
    const { error } = await supabase.storage.from("complaint-photos").upload(path, blob, { contentType: "image/jpeg" });
    if (error) throw error;
    paths.push(path);
  }
  return paths;
}
