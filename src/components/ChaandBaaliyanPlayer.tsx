'use client';

import { useEffect, useRef } from 'react';

const VIDEO_ID = '0OITIahgHT0';

export function ChaandBaaliyanPlayer({
  started,
  muted,
}: {
  started: boolean;
  muted: boolean;
}) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const sendCommand = (func: string) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
  };

  useEffect(() => {
    if (!started) return;
    if (muted) {
      sendCommand('mute');
      sendCommand('pauseVideo');
    } else {
      sendCommand('unMute');
      sendCommand('playVideo');
    }
  }, [muted, started]);

  // Fallback for mobile browsers that block unmuted autoplay before the first tap
  useEffect(() => {
    if (!started || muted) return;
    const kick = () => {
      if (!muted) {
        sendCommand('unMute');
        sendCommand('playVideo');
      }
    };
    window.addEventListener('pointerdown', kick, { once: true, passive: true });
    window.addEventListener('keydown', kick, { once: true });
    return () => {
      window.removeEventListener('pointerdown', kick);
      window.removeEventListener('keydown', kick);
    };
  }, [muted, started]);

  if (!started) return null;

  const src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&loop=1&playlist=${VIDEO_ID}&enablejsapi=1&playsinline=1&controls=0&rel=0`;

  return (
    <iframe
      ref={iframeRef}
      title="Chaand Baaliyan background audio"
      src={src}
      allow="autoplay; encrypted-media"
      onLoad={() => {
        if (!muted) {
          sendCommand('unMute');
          sendCommand('playVideo');
        }
      }}
      tabIndex={-1}
      aria-hidden="true"
      className="fixed bottom-0 right-0 w-px h-px opacity-0 pointer-events-none border-0"
    />
  );
}
