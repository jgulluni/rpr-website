"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const NOW_PLAYING_URL = "https://www.radiojar.com/api/stations/2mzetfabxceuv/now_playing/";
const POLL_INTERVAL = 15_000;
const GOLD = "#9A8B4F";

interface TrackInfo {
  artist: string;
  title: string;
}

async function fetchNowPlaying(): Promise<TrackInfo | null> {
  try {
    const res = await fetch(NOW_PLAYING_URL);
    if (!res.ok) return null;
    const data = await res.json();
    const artist = data?.song?.artist_name ?? data?.artist ?? "";
    const title = data?.song?.title ?? data?.title ?? "";
    if (!artist && !title) return null;
    return { artist, title };
  } catch {
    return null;
  }
}

export default function Hero() {
  const [track, setTrack] = useState<TrackInfo | null>(null);

  useEffect(() => {
    fetchNowPlaying().then(setTrack);
    const id = setInterval(() => fetchNowPlaying().then(setTrack), POLL_INTERVAL);
    return () => clearInterval(id);
  }, []);

  const scrollToRadio = () => {
    document.querySelector("#radio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="portada"
      className="relative h-screen w-full overflow-hidden cursor-pointer"
      onClick={scrollToRadio}
      role="button"
      aria-label="Ir al reproductor"
    >
      <Image
        src="/images/bourel-rpr-triada.png"
        alt="RPR — Matthieu Bourel"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {track && (
        <div className="absolute bottom-8 right-8 flex flex-col items-end gap-1">
          {track.artist && (
            <p className="font-sans text-xs tracking-[0.2em] uppercase" style={{ color: GOLD }}>
              {track.artist}
            </p>
          )}
          {track.title && (
            <p className="font-sans text-xs tracking-[0.2em] uppercase" style={{ color: GOLD }}>
              {track.title}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
