import { useEffect, useRef } from 'react';
import { RealtimeEvent } from '../types/models';
import { useRealtimeConnectionStore } from '../state/realtime';

interface Options {
  url: string;
  onEvent: (e: RealtimeEvent) => void;
  heartbeatMs?: number;
}

export function useRealtimeChannel({ url, onEvent, heartbeatMs = 10000 }: Options) {
  const wsRef = useRef<WebSocket | null>(null);
  const heartbeat = useRef<number>();
  const { setStatus } = useRealtimeConnectionStore();

  useEffect(() => {
    let retry = 0;
    let stopped = false;

    function connect() {
      setStatus('connecting');
  const ws = new WebSocket(url);
  wsRef.current = ws;

      ws.onopen = () => {
        retry = 0;
        setStatus('open');
        scheduleHeartbeat();
      };
      ws.onclose = () => {
        setStatus('closed');
        clearTimeout(heartbeat.current);
        if (!stopped) reconnect();
      };
      ws.onerror = () => {
        ws.close();
      };
      ws.onmessage = (msg) => {
        try {
          const evt = JSON.parse(msg.data as string) as RealtimeEvent;
          onEvent(evt);
        } catch {
          // ignore
        }
      };
    }

    function reconnect() {
      retry++;
      const timeout = Math.min(10000, 500 * 2 ** retry);
      setTimeout(connect, timeout);
    }

    function scheduleHeartbeat() {
      heartbeat.current = window.setTimeout(() => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify({ type: 'ping' }));
          scheduleHeartbeat();
        }
      }, heartbeatMs);
    }

    connect();
    return () => {
      stopped = true;
      clearTimeout(heartbeat.current);
      wsRef.current?.close();
    };
  }, [url, onEvent, heartbeatMs, setStatus]);
}
