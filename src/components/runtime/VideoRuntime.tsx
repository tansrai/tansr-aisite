import { useEffect } from 'react';

function setVideoState(shell: HTMLElement, state: 'paused' | 'playing') {
  shell.dataset.geoVideoState = state;
}

function activateVideo(trigger: HTMLElement) {
  const shell = trigger.closest<HTMLElement>('[data-geo-video-shell="true"]');
  if (!shell) return;

  const video = shell.querySelector<HTMLVideoElement>('video[data-geo-video-mode="inline_player"]');
  if (video) {
    setVideoState(shell, 'playing');
    void video.play().catch(() => setVideoState(shell, 'paused'));
    return;
  }

  const frame = shell.querySelector<HTMLIFrameElement>('iframe[data-geo-video-src]');
  const source = frame?.dataset.geoVideoSrc;
  if (!frame || !source) return;
  if (!frame.src) frame.src = source;
  setVideoState(shell, 'playing');
}

export default function VideoRuntime() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest<HTMLElement>('[data-geo-video-play="true"]');
      if (!trigger) return;
      event.preventDefault();
      activateVideo(trigger);
    };
    const handleStopped = (event: Event) => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      const shell = event.target.closest<HTMLElement>('[data-geo-video-shell="true"]');
      if (shell) setVideoState(shell, 'paused');
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('pause', handleStopped, true);
    document.addEventListener('ended', handleStopped, true);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('pause', handleStopped, true);
      document.removeEventListener('ended', handleStopped, true);
    };
  }, []);

  return null;
}
