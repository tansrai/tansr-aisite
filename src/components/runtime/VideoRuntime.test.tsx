import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import VideoRuntime from './VideoRuntime';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('VideoRuntime', () => {
  it('activates a generated inline video without an onclick attribute', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const { container } = render(
      <>
        <div data-geo-video-shell="true" data-geo-video-state="paused">
          <video data-geo-video-mode="inline_player" />
          <button type="button" data-geo-video-play="true">
            播放视频
          </button>
        </div>
        <VideoRuntime />
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: '播放视频' }));

    expect(play).toHaveBeenCalledTimes(1);
    expect(container.querySelector('[data-geo-video-shell]')).toHaveAttribute(
      'data-geo-video-state',
      'playing',
    );
    expect(container.querySelector('[data-geo-video-play]')).not.toHaveAttribute('onclick');
  });

  it('loads a generated iframe source only after the visitor activates it', () => {
    const { container } = render(
      <>
        <div data-geo-video-shell="true" data-geo-video-state="paused">
          <iframe title="外部视频" data-geo-video-src="https://video.example.com/embed/demo" />
          <button type="button" data-geo-video-play="true">
            播放外部视频
          </button>
        </div>
        <VideoRuntime />
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: '播放外部视频' }));

    expect(container.querySelector('iframe')).toHaveAttribute(
      'src',
      'https://video.example.com/embed/demo',
    );
    expect(container.querySelector('[data-geo-video-shell]')).toHaveAttribute(
      'data-geo-video-state',
      'playing',
    );
  });
});
