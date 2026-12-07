// Best One Line of Python — v3: a one-line PNG encoder, stdlib only.
// Paste the printed line into a terminal and it writes rainbow.png: a real,
// viewable 256x256 rainbow-gradient PNG, built from scratch — hand-packed
// IHDR/IDAT/IEND chunks, CRC32 checksums, zlib compression, scanline filter
// bytes. No image library exists in the room: three stdlib modules become a
// working PNG writer in a single line. Open the file afterwards and look.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function saveEntry(line: string, folder: string): string {
  mkdirSync(folder, { recursive: true });
  const dest = join(folder, "entry.txt");
  writeFileSync(dest, line, "utf8");
  return dest;
}

const PART_1 = String.raw`import zlib,struct,binascii as B;open('rainbow.png','wb').write(b'\x89PNG\r\n\x1a\n'+b''.join((lambda d:struct.pack('>I',len(d))+t+d+struct.pack('>I',B.crc32(t+d)&0xffffffff))(x) for t,x in [(b'IHDR',struct.pack('>IIBBBBB',256,256,8,2,0,0,0)),`;
const PART_2 = String.raw`(b'IDAT',zlib.compress(b''.join(b'\x00'+b''.join(bytes((i,j,128)) for i in range(256)) for j in range(256)))),(b'IEND',b'')]))`;

const ENTRY = PART_1 + PART_2;
const savedAt = saveEntry(ENTRY, OUT_DIR);
console.log(ENTRY);
console.log(`saved entry.txt -> ${savedAt}`);
