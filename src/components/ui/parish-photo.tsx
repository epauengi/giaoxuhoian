"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

const src = "/nha-tho-hoi-an.webp";

export function ParishPhoto({ isEn, alt }: { isEn: boolean; alt: string }) {
  return (
    <Zoom
      a11yNameButtonZoom={isEn ? "Enlarge photo" : "Phóng to ảnh"}
      a11yNameButtonUnzoom={isEn ? "Close photo" : "Đóng ảnh"}
      IconZoom={Maximize2}
      IconUnzoom={X}
      zoomImg={{ src }}
      zoomMargin={16}
    >
      <Image src={src} alt={alt} loading="eager" fill sizes="(min-width: 1024px) 450px, 100vw" className="object-cover" />
    </Zoom>
  );
}
