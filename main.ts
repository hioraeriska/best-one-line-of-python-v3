import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

// One line of Python that renders a 256x256 rainbow-gradient PNG from
// scratch: hand-packed IHDR / IDAT / IEND chunks, CRC32 per chunk, zlib
// compression, one filter byte per scanline. Zero libraries.
const PYTHON_LINE = String.raw`import zlib,struct,binascii as B;open('rainbow.png','wb').write(b'\x89PNG\r\n\x1a\n'+b''.join((lambda d:struct.pack('>I',len(d))+t+d+struct.pack('>I',B.crc32(t+d)&0xffffffff))(x) for t,x in [(b'IHDR',struct.pack('>IIBBBBB',256,256,8,2,0,0,0)),(b'IDAT',zlib.compress(b''.join(b'\x00'+b''.join(bytes((i,j,128)) for i in range(256)) for j in range(256)))),(b'IEND',b'')]))`;

function main(): void {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), PYTHON_LINE, "utf8");
}

main();
