"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

// Resize at the source so a cold Next.js cache never has to download multi-MB originals.
function cloudinaryLoader({ src, width, quality }: ImageLoaderProps) {
  const transform = ["f_webp", "q_" + (quality ?? "auto"), "w_" + Math.min(width, 1920), "c_limit"];
  return src.replace("/image/upload/", "/image/upload/" + transform.join(",") + "/");
}

export default function ChapterImage(props: ImageProps) {
  if (typeof props.src === "string" && /^\/(team|gallery)\/.*\.webp$/.test(props.src)) {
    return <Image {...props} unoptimized />;
  }
  const cloudinary = typeof props.src === "string" &&
    /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/v\d+\//.test(props.src);
  return <Image {...props} loader={cloudinary ? cloudinaryLoader : undefined} />;
}
