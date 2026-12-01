"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import CircularCarousel from "./_circular-carousel/CircularCarousel";
import styles from "./home.module.css";

export type TeamSlide = {
  id: string;
  src: string | null;
  title: string;
  subtitle?: string;
  artwork?: boolean;
  aspect?: number;
  position?: string;
};

export function TeamCarousel({
  slides,
  fallback,
}: {
  slides: TeamSlide[];
  fallback: ReactNode;
}) {
  const [available, setAvailable] = useState(false);
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.teamGallery}>
      <div className={styles.teamCarousel} data-available={available} inert={!available}>
        <CircularCarousel
          items={slides}
          onReady={setAvailable}
          preset="panorama"
          intro="rise"
          cardWidth={340}
          aspectRatio={0.8}
          autoplay={paused ? "off" : "drift"}
          speed={14}
          fadeColor="#122658"
          captions
        />
        <button
          className={styles.teamPlayback}
          type="button"
          aria-label={paused ? "Resume team carousel" : "Pause team carousel"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
        </button>
      </div>
      {!available && fallback}
    </div>
  );
}
