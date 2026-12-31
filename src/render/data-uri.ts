const CHUNK = 0x8000;

// Chunked so a multi-megabyte plate never overflows the argument stack.
export function dataUri(mime: string, bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += CHUNK) binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  return `data:${mime};base64,${btoa(binary)}`;
}
