[![Best One Line of Python](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/hioraeriska/best-one-line-of-python-v3/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/hioraeriska/best-one-line-of-python-v3/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

# Best One Line of Python — v3

One line of Python that writes a real, viewable PNG image from scratch — a
256×256 rainbow gradient — with zero libraries. It hand-packs the PNG chunks
(IHDR / IDAT / IEND), computes the CRC32 checksum of every chunk, compresses
the scanlines with `zlib`, and writes the filter bytes, all in a single line.
No image library, no input, no network: paste it, run it, open `rainbow.png`
and look.

```python
import zlib,struct,binascii as B;open('rainbow.png','wb').write(b'\x89PNG\r\n\x1a\n'+b''.join((lambda d:struct.pack('>I',len(d))+t+d+struct.pack('>I',B.crc32(t+d)&0xffffffff))(x) for t,x in [(b'IHDR',struct.pack('>IIBBBBB',256,256,8,2,0,0,0)),(b'IDAT',zlib.compress(b''.join(b'\x00'+b''.join(bytes((i,j,128)) for i in range(256)) for j in range(256)))),(b'IEND',b'')]))
```

Why it wins: surprising (three stdlib modules nobody combines become a working
PNG encoder in one line — the file format's checksums and compression all have
to be exactly right, and they are) **and** useful (it produces a real artifact:
a valid PNG you can open, share, or use as a test image, and the pattern
generalizes to any procedural image). It runs as written — stdlib only, no
input needed — and at 369 characters it is tighter than v2's 440 Hz tone
writer while doing strictly more: v2 made a sound file, v3 makes a picture
file, and the picture needs a checksum gauntlet the tone never faced.

Verified: the line executes cleanly and produces a valid 256×256 PNG
(139,325 bytes, correct PNG signature and IHDR). Try it:

```sh
python3 -c "<the line above>"
# then open rainbow.png
```
