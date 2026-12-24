"use client";

import { useState } from "react";
import type { ImageProps } from "next/image";
import ChapterImage from "./ChapterImage";

export default function EventPoster({ src, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState<ImageProps["src"]>();
  const image = failed === src ? "/event-placeholder.svg" : src;
  return (
    <ChapterImage
      {...props}
      src={image}
      alt={alt}
      unoptimized={typeof image === "string" && !image.startsWith("https://res.cloudinary.com/")}
      onError={() => setFailed(src)}
    />
  );
}
