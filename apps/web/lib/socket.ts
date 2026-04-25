"use client";

import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;

/**
 * Returns the singleton Socket.IO client.
 *
 * Pass the JWT (host) when calling this from authenticated host pages so the
 * server-side `host:*` guard accepts the connection. Players/displays can
 * connect anonymously.
 */
export function getSocket(options?: { token?: string | null }) {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:4000", {
      autoConnect: false,
      transports: ["websocket"],
      auth: options?.token ? { token: options.token } : undefined
    });
  } else if (options?.token) {
    // Refresh auth payload for subsequent (re)connections.
    socket.auth = { token: options.token };
  }

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
}
