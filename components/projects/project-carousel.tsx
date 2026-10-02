"use client";

import { ActionIcon } from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import Image from "next/image";
import { useState } from "react";

type ProjectCarouselProps = {
  images: string[];
  name: string;
};

export function ProjectCarousel({ images, name }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const total = images.length;
  const current = images[index];

  const show = (next: number) => {
    setIndex((next + total) % total);
  };

  if (!current) {
    return null;
  }

  return (
    <div
      className="wireframe project-carousel"
      role="region"
      aria-roledescription="carrusel"
      aria-label={`Capturas de ${name}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          show(index - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          show(index + 1);
        }
      }}
    >
      <Image
        key={current}
        src={current}
        alt={`Captura ${index + 1} de ${total}: ${name}`}
        fill
        sizes="(max-width: 62em) 100vw, 50vw"
        className={loaded[index] ? "wireframe-image carousel-image" : "wireframe-image carousel-image is-loading"}
        onLoad={() => setLoaded((state) => ({ ...state, [index]: true }))}
        priority={index === 0}
      />
      <p className="sr-only" aria-live="polite">
        {`Imagen ${index + 1} de ${total}`}
      </p>
      <ActionIcon
        className="carousel-control carousel-control-prev"
        variant="default"
        size="md"
        aria-label="Imagen anterior"
        onClick={() => show(index - 1)}
      >
        <IconChevronLeft size={16} stroke={1.6} />
      </ActionIcon>
      <ActionIcon
        className="carousel-control carousel-control-next"
        variant="default"
        size="md"
        aria-label="Imagen siguiente"
        onClick={() => show(index + 1)}
      >
        <IconChevronRight size={16} stroke={1.6} />
      </ActionIcon>
      <div className="carousel-dots" role="tablist" aria-label="Seleccionar captura">
        {images.map((src, dot) => (
          <button
            key={src}
            type="button"
            className={dot === index ? "carousel-dot is-active" : "carousel-dot"}
            role="tab"
            aria-selected={dot === index}
            aria-label={`Captura ${dot + 1}`}
            onClick={() => show(dot)}
          />
        ))}
      </div>
    </div>
  );
}
