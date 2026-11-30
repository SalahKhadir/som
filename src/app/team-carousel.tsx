"use client";

import { useState, type ReactNode } from "react";
import FlexCarousel from "./_flex-carousel/FlexCarousel";
import styles from "./home.module.css";

export type TeamSlide = {
  src: string | null;
  title: string;
  subtitle?: string;
  artwork?: boolean;
  aspect?: number;
};

export function TeamCarousel({
  slides,
  fallback,
}: {
  slides: TeamSlide[];
  fallback: ReactNode;
}) {
  const [available, setAvailable] = useState(false);

  return (
    <div className={styles.teamGallery}>
      <div className={styles.teamCarousel} data-available={available} inert={!available}>
        <FlexCarousel
          items={slides}
          label="Team members by category"
          onAvailabilityChange={setAvailable}
          preset="liquid"
          intro="rise"
          fit="natural"
          cardHeight={0.5}
          gap={12}
          squeeze={0.2}
          focusOnClick
          captions
          captureWheel={false}
        />
      </div>
      {!available && fallback}
    </div>
  );
}
