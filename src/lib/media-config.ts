/**
 * URLs públicas del servidor RTMP/HLS (debe coincidir con `npm run media-server` y DNS/IP).
 * Usado solo en servidor (rutas API / playback).
 */

const DEFAULT_RTMP_ROOT = "rtmp://127.0.0.1:1935";
const DEFAULT_HLS_BASE = "http://127.0.0.1:8000";

export type MediaEndpoints = {
  /** rtmp://host:1935 (sin app / stream) */
  rtmpRoot: string;
  /** rtmp://host:1935/live — publicar aquí + /{ingestKey} */
  rtmpPublishBase: string;
  /** Origen HTTP donde NMS sirve /live/.../index.m3u8 */
  hlsBase: string;
};

export function getMediaEndpoints(): MediaEndpoints {
  const rtmpRoot = (process.env.MEDIA_RTMP_PUBLIC_URL ?? DEFAULT_RTMP_ROOT).trim().replace(/\/$/, "");
  const hlsBase = (process.env.MEDIA_HLS_PUBLIC_BASE_URL ?? DEFAULT_HLS_BASE).trim().replace(/\/$/, "");
  const rtmpPublishBase = `${rtmpRoot}/live`;
  return { rtmpRoot, rtmpPublishBase, hlsBase };
}

/** URL HLS que reproducirá el visor cuando la cámara usa relay RTMP→HLS. */
export function relayHlsPlaybackUrl(ingestKey: string): string {
  const { hlsBase } = getMediaEndpoints();
  return `${hlsBase}/live/${ingestKey}/index.m3u8`;
}

export function rtmpPublishUrl(ingestKey: string): string {
  const { rtmpPublishBase } = getMediaEndpoints();
  return `${rtmpPublishBase}/${ingestKey}`;
}
