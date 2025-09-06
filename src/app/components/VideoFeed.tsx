import React, { useState, useCallback } from 'react';

interface VideoFeedProps {
  /** Optional direct video stream URL (HLS/DASH/mp4 for demo) */
  feedUrl?: string;
  /** Logical stream identifier (used to resolve actual URL via backend) */
  streamId?: string;
  /** Intersection id for contextual labeling */
  intersectionId?: string;
  /** When true, show debugging info about inputs */
  showMeta?: boolean;
}

/**
 * VideoFeed
 * Displays traffic camera feed when available; otherwise an accessible
 * "No signal" placeholder with guidance about required inputs.
 */
export const VideoFeed: React.FC<VideoFeedProps> = ({
  feedUrl,
  streamId,
  intersectionId,
  showMeta = true
}) => {
  const hasFeed = Boolean(feedUrl);
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const onLoadStart = useCallback(() => {
    setStatus('loading');
  }, []);
  const onLoadedData = useCallback(() => {
    setStatus('playing');
  }, []);
  const onError = useCallback(() => {
    setStatus('error');
    setErrorMsg('Failed to load media. Verify the file path and that the browser can decode the codec.');
  }, []);

  return (
    <div className="relative rounded border border-neutral-800 bg-neutral-900/40 aspect-video flex items-center justify-center overflow-hidden">
      {hasFeed ? (
        <>
          <video
            key={feedUrl}
            className="w-full h-full object-cover"
            src={feedUrl}
            muted
            autoPlay
            loop
            playsInline
            controls
            onLoadStart={onLoadStart}
            onLoadedData={onLoadedData}
            onError={onError}
            aria-label={`Live traffic feed ${intersectionId ?? ''}`.trim()}
          />
          {status === 'loading' && (
            <div className="absolute inset-0 flex items-center justify-center bg-neutral-900/40 text-xs">
              Loading video…
            </div>
          )}
          {status === 'error' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-900/70 p-4 text-center gap-2">
              <span className="text-sm font-semibold text-rose-400">Video Error</span>
              <span className="text-[11px] text-neutral-400 max-w-xs">{errorMsg}</span>
              {showMeta && (
                <code className="text-[10px] text-neutral-500 break-all">{feedUrl}</code>
              )}
            </div>
          )}
        </>
      ) : (
        <div
          className="flex flex-col items-center justify-center text-center p-6 gap-2"
          aria-label="No signal"
          role="status"
        >
          <span className="text-sm font-semibold text-neutral-300">No Signal</span>
          <span className="text-[11px] text-neutral-500 max-w-xs leading-relaxed">
            Feed not available. Provide either a feedUrl (HLS .m3u8 / MP4) or a streamId resolved by
            the backend. Until then this placeholder is shown.
          </span>
          {showMeta && (
            <div className="mt-2 text-[10px] text-neutral-500 space-y-1">
              <div>
                <code className="text-primary-300">feedUrl</code>: {feedUrl || '—'}
              </div>
              <div>
                <code className="text-primary-300">streamId</code>: {streamId || '—'}
              </div>
              <div>
                <code className="text-primary-300">intersectionId</code>: {intersectionId || '—'}
              </div>
              <div>Expected: feedUrl OR streamId -&gt; playable media source.</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
