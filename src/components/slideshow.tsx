"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function Slideshow({ images, interval = 5000 }: { images: string[]; interval?: number }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <div className="absolute inset-0">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`object-cover transition-[opacity,scale] duration-[1500ms] ${
            i === active ? "scale-110 opacity-100" : "scale-100 opacity-0"
          }`}
          style={{ transitionTimingFunction: "ease-in-out" }}
        />
      ))}
    </div>
  );
}
