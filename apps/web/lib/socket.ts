export interface StubSocket {
  id?: string;
  connected: boolean;
  auth?: Record<string, unknown>;
  on: (event: string, listener: (...args: any[]) => void) => void;
  off: (event: string, listener?: (...args: any[]) => void) => void;
  emit: (event: string, ...args: any[]) => void;
  connect: () => StubSocket;
  disconnect: () => StubSocket;
}

export const setSocketAuthToken = (_token: string | null) => {};

export const setSocketToken = setSocketAuthToken;

/**
 * Frontend-only stub: WebSocket backend has been removed.
 */
export const getSocket = (): StubSocket | null => null;

export const joinMapBounds = (_bounds: {
  minLng: number;
  minLat: number;
  maxLng: number;
  maxLat: number;
}) => {};
