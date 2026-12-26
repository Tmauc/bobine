const encoder = new TextEncoder();
const BLOCK = 512;

function header(path: string, size: number) {
  if (encoder.encode(path).length > 100) throw Error("Path too long for a tar header: " + path);
  const block = new Uint8Array(BLOCK);
  const put = (text: string, offset: number) => {
    block.set(encoder.encode(text), offset);
  };
  const octal = (value: number, width: number) => value.toString(8).padStart(width - 1, "0");
  put(path, 0);
  put(octal(0o644, 8), 100);
  put(octal(0, 8), 108);
  put(octal(0, 8), 116);
  put(octal(size, 12), 124);
  // A fixed date keeps the archive, hence its published digest, identical between builds.
  put(octal(0, 12), 136);
  put("        ", 148);
  put("0", 156);
  put("ustar\u000000", 257);
  const checksum = block.reduce((sum, byte) => sum + byte, 0);
  put(octal(checksum, 7) + "\u0000 ", 148);
  return block;
}

/** A minimal ustar archive, gzipped. Enough for a few small text files. */
export async function tarGz(files: [string, string][]): Promise<Uint8Array<ArrayBuffer>> {
  const parts = files.flatMap(([path, text]) => {
    const data = encoder.encode(text);
    const padding = new Uint8Array((BLOCK - (data.length % BLOCK)) % BLOCK);
    return [header(path, data.length), data, padding];
  });
  const tar = new Blob([...parts, new Uint8Array(BLOCK * 2)]);
  const gzipped = tar.stream().pipeThrough(new CompressionStream("gzip"));
  return new Uint8Array(await new Response(gzipped).arrayBuffer());
}

export async function sha256(bytes: Uint8Array<ArrayBuffer>) {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return "sha256:" + Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const gzipResponse = (bytes: Uint8Array<ArrayBuffer>) =>
  new Response(bytes, { headers: { "Content-Type": "application/gzip" } });
