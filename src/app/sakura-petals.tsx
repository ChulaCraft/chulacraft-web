"use client";

import { useEffect, useRef } from "react";
import { SakuraRain } from "sakura-rain";
import styles from "./home.module.css";

const PETAL_COLORS = ["#ffc2dc", "#ff9cc6", "#f48fb8", "#ffe0ee"];

export function SakuraPetals() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!layer.current) throw new Error("SakuraPetals: petal layer element is missing");
    const rain = new SakuraRain({
      container: layer.current,
      colors: PETAL_COLORS,
      count: 40,
      size: [14, 24],
      opacity: [0.65, 0.95],
      speed: 0.8,
      zIndex: 0,
    });
    return () => rain.destroy();
  }, []);

  return <div ref={layer} className={styles.petals} aria-hidden="true" />;
}
