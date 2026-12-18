import { useState } from 'react';
import { Play } from 'lucide-react';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  playLabel: string;
}

/**
 * Click-to-load YouTube player (16:9).
 *
 * Until the visitor clicks Play we render only YouTube's thumbnail with a
 * play overlay, like the VSL component. The iframe, and every script YouTube
 * pulls in with it, loads only after that click, so the page stays fast on
 * mobile. Uses youtube-nocookie.com so no YouTube cookies are set before
 * playback.
 */
export default function YouTubeEmbed({ videoId, title, playLabel }: YouTubeEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);

  if (loaded) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black ring-1 ring-black/10">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label={playLabel}
      className="group relative block w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-brand-dark-green ring-1 ring-black/10 focus:outline-none focus:ring-4 focus:ring-brand-copper/40"
    >
      <img
        src={thumb}
        alt=""
        loading="lazy"
        decoding="async"
        // maxresdefault doesn't exist for every video; YouTube then serves a
        // 120x90 placeholder, so fall back to the always-present hqdefault.
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth <= 120 && thumb.includes('maxresdefault')) {
            setThumb(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
          }
        }}
        onError={() => setThumb(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <span className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-copper text-white shadow-2xl transition-transform group-hover:scale-110 group-active:scale-95">
          <Play className="w-7 h-7 sm:w-9 sm:h-9 ml-1" fill="white" />
        </span>
      </span>
    </button>
  );
}
