"use client";

import Image from "next/image";
import { useState } from "react";
import { PRIMARY_IMAGE } from "@/lib/hotel-data";

type HotelImageProps = {
  src: string;
  fallback?: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export default function HotelImage({
  src,
  fallback = PRIMARY_IMAGE,
  alt,
  fill,
  width,
  height,
  className = "",
  priority = false,
  sizes,
}: HotelImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [useFallback, setUseFallback] = useState(false);

  const handleError = () => {
    if (!useFallback) {
      setImgSrc(fallback);
      setUseFallback(true);
    }
  };

  const isExternal = imgSrc.startsWith("http");

  if (fill) {
    return (
      <Image
        src={imgSrc}
        alt={alt}
        fill
        className={className}
        priority={priority}
        sizes={sizes}
        onError={handleError}
        unoptimized={isExternal}
      />
    );
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={width || 800}
      height={height || 600}
      className={className}
      priority={priority}
      sizes={sizes}
      onError={handleError}
      unoptimized={isExternal}
    />
  );
}
