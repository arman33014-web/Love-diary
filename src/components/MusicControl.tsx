import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music2 } from 'lucide-react';
import type { MusicConfiguration } from '../types/diary';

interface MusicControlProps {
  config: MusicConfiguration;
}

type AudioStatus = 'idle' | 'playing' | 'paused' | 'missing';

export function MusicControl({ config }: MusicControlProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<AudioStatus>('idle');
  const [volume, setVolume] = useState<number>(config.defaultVolume ?? 0.45);
  const [showSlider, setShowSlider] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(1, volume));
  }, [volume]);

  useEffect(() => {
    // Reset notice whenever configured source changes
    setStatus('idle');
    setNotice(null);
  }, [config.src]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (status === 'playing') {
      audio.pause();
      setStatus('paused');
      return;
    }

    try {
      audio.loop = config.loop;
      audio.volume = Math.max(0, Math.min(1, volume));
      await audio.play();
      setStatus('playing');
      setNotice(null);
    } catch {
      setStatus('missing');
      setNotice(`No audio file found at public${config.src}`);
    }
  };

  const handleAudioError = () => {
    if (status === 'playing') {
      setStatus('missing');
      setNotice(`Place your file at public${config.src}`);
    }
  };

  const isPlaying = status === 'playing';

  return (
    <div
      className="music-control"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
    >
      <audio
        ref={audioRef}
        src={config.src}
        preload="none"
        loop={config.loop}
        onError={handleAudioError}
        onEnded={() => {
          if (!config.loop) setStatus('paused');
        }}
      />

      {showSlider && isPlaying && (
        <div className="music-volume-pop" aria-label="Music volume">
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume"
          />
        </div>
      )}

      <button
        type="button"
        className={`hud-pill ${isPlaying ? 'hud-pill--active' : ''}`}
        onClick={handleToggle}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        title={
          status === 'missing'
            ? `Add your file at public${config.src}`
            : config.title
        }
      >
        {isPlaying ? (
          <Volume2 size={15} strokeWidth={1.75} />
        ) : status === 'missing' ? (
          <Music2 size={15} strokeWidth={1.75} />
        ) : (
          <VolumeX size={15} strokeWidth={1.75} />
        )}
        <span className="hud-pill__label">
          {isPlaying ? 'Music On' : status === 'missing' ? 'No Audio' : 'Music'}
        </span>
      </button>

      {notice && (
        <div className="music-notice" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
