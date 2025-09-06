import { useEffect, useState } from 'react';
import { intersections } from '../mocks/seed';
import { VideoFeed } from '../components/VideoFeed';
import { sampleVideos } from '../mocks/videoSamples';
import { RealtimeEvent } from '../types/models';
import { useRealtimeConnectionStore } from '../state/realtime';

export function LivePage() {
  const [log, setLog] = useState<string[]>([]);
  const [intersectionId, setIntersectionId] = useState(intersections[0].id);
  const [videoId, setVideoId] = useState<string>('v1');
  const { stats } = useRealtimeConnectionStore();

  useEffect(() => {
    function handler(e: Event) {
      const ce = e as CustomEvent<RealtimeEvent>;
      if (ce.detail.type === 'traffic.update') {
        const evt = ce.detail; // now TrafficUpdateEvent
        setLog((l) => [
          `${new Date().toLocaleTimeString()} lanes:${evt.lanes.length}`,
          ...l.slice(0, 19)
        ]);
      }
    }
    window.addEventListener('realtime-event', handler);
    return () => window.removeEventListener('realtime-event', handler);
  }, []);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="space-y-4 md:col-span-2">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-start">
          <div className="flex flex-col gap-2 md:w-60 text-xs">
            <select
              value={intersectionId}
              onChange={(e) => setIntersectionId(e.target.value)}
              className="flex-1 bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm"
            >
              {intersections.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
            <select
              value={videoId}
              onChange={(e) => setVideoId(e.target.value)}
              className="flex-1 bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm"
            >
              <option value="">No Video (Show No Signal)</option>
              {sampleVideos.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
            <p className="text-[10px] leading-snug text-neutral-500">
              Choose a local demo file to simulate a feed. If none selected, component shows
              accessible No Signal state.
            </p>
          </div>
          <div className="flex-1">
            <VideoFeed
              intersectionId={intersectionId}
              feedUrl={sampleVideos.find((v) => v.id === videoId)?.src}
            />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {intersections
            .find((i) => i.id === intersectionId)!
            .lanes.map((l) => (
              <div
                key={l.id}
                className="p-3 rounded border border-neutral-800 bg-neutral-900/40 flex flex-col"
              >
                <div className="text-xs font-semibold">Lane {l.direction}</div>
                <div className="text-[10px] text-neutral-400">Queue {l.currentQueue}</div>
                <div className="text-[10px] text-neutral-400">Delay {l.avgDelay}s</div>
                <div className="text-[10px] text-neutral-400">Occ {l.occupancyPct}%</div>
              </div>
            ))}
        </div>
      </div>
      <div className="space-y-4">
        <h2 className="text-xs font-semibold tracking-wide text-neutral-300">Realtime Events</h2>
        <div className="h-64 overflow-auto bg-neutral-900/40 rounded border border-neutral-800 p-2 text-[10px] space-y-1">
          {log.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
        <div className="space-y-2 p-3 rounded border border-neutral-800 bg-neutral-900/40">
          <h3 className="text-[11px] font-semibold text-neutral-300">Detection Stats</h3>
          <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-400">
            <div>Total Seen: {stats.totalSeen}</div>
            <div>Cars: {stats.perKind.car}</div>
            <div>Bikes: {stats.perKind.bike}</div>
            <div>Buses: {stats.perKind.bus}</div>
            <div>Trucks: {stats.perKind.truck}</div>
            <div>Unique Plates: {Object.keys(stats.plates).length}</div>
          </div>
          {Object.keys(stats.plates).length > 0 && (
            <div className="mt-1 max-h-24 overflow-auto text-[10px] space-y-0.5">
              {Object.entries(stats.plates)
                .slice(0, 20)
                .map(([p, c]) => (
                  <div key={p} className="flex justify-between">
                    <span className="text-neutral-500">{p}</span>
                    <span className="text-neutral-300 font-medium">{c}</span>
                  </div>
                ))}
            </div>
          )}
          <div className="text-[9px] text-neutral-500 pt-1">(Simulated detections every ~2.5s)</div>
        </div>
      </div>
    </div>
  );
}
