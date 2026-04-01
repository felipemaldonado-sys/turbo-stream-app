import { NextResponse } from "next/server";
import { getCameraById } from "@/lib/cameras-store";
import { relayHlsPlaybackUrl } from "@/lib/media-config";
import type { PlaybackPayload } from "@/lib/types/camera";

type Params = { params: Promise<{ id: string }> };

/**
 * Devuelve la URL de reproducción y el tipo de stream para el reproductor.
 * No incluye credenciales en la lista pública, pero esta URL sigue siendo sensible:
 * en producción usar URLs firmadas de corta duración o proxy en tu red.
 *
 * RTSP: el navegador no reproduce RTSP; devolvemos la URL igualmente y el cliente muestra aviso.
 */
export async function GET(_request: Request, context: Params) {
  const { id } = await context.params;
  const c = await getCameraById(id);
  if (!c || !c.isActive) {
    return NextResponse.json({ error: "Cámara no disponible" }, { status: 404 });
  }
  const useRelay = Boolean(c.ingestKey?.trim());
  const body: PlaybackPayload = {
    playbackUrl: useRelay ? relayHlsPlaybackUrl(c.ingestKey!) : c.sourceUrl,
    streamType: useRelay ? "hls" : c.streamType,
  };
  return NextResponse.json(body);
}
