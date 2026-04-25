"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const STREAM_URL = "http://stream.radiojar.com/2mzetfabxceuv";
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

export default function Radio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState<TrackInfo | null>(null);

  useEffect(() => {
    fetchNowPlaying().then(setTrack);
    const id = setInterval(() => fetchNowPlaying().then(setTrack), POLL_INTERVAL);
    return () => clearInterval(id);
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.src = STREAM_URL;
      audio.play().catch(() => {});
      setPlaying(true);
    }
  };

  const scrollToPortada = () => {
    document.querySelector("#portada")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="radio"
      className="relative h-screen w-full overflow-hidden flex items-center justify-center cursor-pointer"
      onClick={scrollToPortada}
      role="button"
      aria-label="Volver a la portada"
    >
      <Image
        src="/images/bourel-rpr-triada.png"
        alt="RPR Radio"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Station name */}
        <div className="text-center">
          <p className="font-sans text-xs tracking-[0.35em] uppercase" style={{ color: GOLD }}>
            Radio Proyectiva Real
          </p>
          <p className="font-sans text-xs tracking-[0.35em] uppercase mt-1" style={{ color: GOLD }}>
            Buenos Aires
          </p>
        </div>

        {/* Play / pause */}
        <button
          onClick={toggle}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-opacity hover:opacity-70"
          style={{ border: `1px solid ${GOLD}` }}
          aria-label={playing ? "Pausar radio" : "Reproducir radio"}
        >
          {playing ? (
            <span className="flex gap-1.5">
              <span className="w-1 h-5" style={{ background: GOLD }} />
              <span className="w-1 h-5" style={{ background: GOLD }} />
            </span>
          ) : (
            <span
              className="w-0 h-0 ml-1"
              style={{
                borderTop: "9px solid transparent",
                borderBottom: "9px solid transparent",
                borderLeft: `15px solid ${GOLD}`,
              }}
            />
          )}
        </button>

        {/* Track info */}
        <div className="text-center min-h-[2rem] flex flex-col items-center justify-center gap-1">
          {track && (
            <>
              {track.artist && (
                <p
                  className="font-sans text-xs tracking-[0.2em] uppercase"
                  style={{ color: GOLD }}
                >
                  {track.artist}
                </p>
              )}
              {track.title && (
                <p
                  className="font-sans text-xs tracking-[0.2em] uppercase"
                  style={{ color: GOLD }}
                >
                  {track.title}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <audio ref={audioRef} preload="none" />
    </section>
  );
}
