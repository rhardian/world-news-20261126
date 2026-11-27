import { copyFileSync, chmodSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1_048_576;

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(slice: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < slice.length; i++) {
    crc = CRC_TABLE[(crc ^ slice[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function resolveBotDir(): string {
  if (process.env.MAKEFUN_BOT_DIR) {
    return resolve(process.env.MAKEFUN_BOT_DIR);
  }
  return dirname(fileURLToPath(import.meta.url));
}

function verifyPngImage(buf: Buffer): { width: number; height: number } {
  if (buf.length < 33 || buf.length > MAX_BYTES) {
    throw new Error(`Invalid image byte length: ${buf.length}`);
  }
  if (!buf.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error('Missing PNG header signature');
  }
  const ihdrType = buf.subarray(12, 16).toString('ascii');
  if (ihdrType !== 'IHDR') {
    throw new Error(`Expected IHDR first chunk, got ${ihdrType}`);
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width !== 1024 || height !== 1024) {
    throw new Error(`Expected 1024x1024 image, got ${width}x${height}`);
  }

  let offset = 8;
  let sawIend = false;
  while (offset < buf.length) {
    if (offset + 12 > buf.length) {
      throw new Error('Truncated PNG chunk header');
    }
    const len = buf.readUInt32BE(offset);
    const chunkEnd = offset + 8 + len;
    if (chunkEnd + 4 > buf.length) {
      throw new Error('Truncated PNG chunk payload');
    }
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    const expectedCrc = buf.readUInt32BE(chunkEnd);
    const actualCrc = crc32(buf.subarray(offset + 4, chunkEnd));
    if (expectedCrc !== actualCrc) {
      throw new Error(`CRC32 mismatch in PNG chunk ${type}`);
    }
    offset = chunkEnd + 4;
    if (type === 'IEND') {
      sawIend = true;
      break;
    }
  }
  if (!sawIend || offset !== buf.length) {
    throw new Error('Incomplete or trailing bytes after PNG IEND');
  }
  return { width, height };
}

function main(): void {
  const botDir = resolveBotDir();
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  const srcPath = join(botDir, 'entry.png');
  const dstPath = join(outDir, 'entry.png');

  const data = readFileSync(srcPath);
  verifyPngImage(data);

  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  copyFileSync(srcPath, dstPath);
  chmodSync(dstPath, 0o644);

  const written = statSync(dstPath);
  if (written.size !== data.length) {
    throw new Error(`Size mismatch writing ${dstPath}`);
  }
}

main();
