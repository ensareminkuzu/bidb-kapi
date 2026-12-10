# logo.png (beyaz arka planlı RGB) -> logo-saydam.png (RGBA). Yalnızca dış beyaz arka plan saydam olur;
# logonun içindeki beyaz yazılar ve "m" işareti korunur. Kenar pikselleri yumuşak alfa alır. PIL gerekmez.
import zlib, struct, sys
from collections import deque
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read(); pos = 8; idat = b''
while pos < len(d):
    ln, = struct.unpack('>I', d[pos:pos+4]); t = d[pos+4:pos+8]; c = d[pos+8:pos+8+ln]
    if t == b'IHDR': w, h = struct.unpack('>II', c[:8]); ct = c[9]
    if t == b'IDAT': idat += c
    pos += 12 + ln
bpp = 3 if ct == 2 else 4
raw = zlib.decompress(idat); st = w*bpp; rows = []; prev = bytearray(st); i = 0
for y in range(h):
    f = raw[i]; i += 1; L = bytearray(raw[i:i+st]); i += st
    for x in range(st):
        a = L[x-bpp] if x >= bpp else 0; b = prev[x]; cc = prev[x-bpp] if x >= bpp else 0
        if f == 1: L[x] = (L[x]+a) & 255
        elif f == 2: L[x] = (L[x]+b) & 255
        elif f == 3: L[x] = (L[x]+(a+b)//2) & 255
        elif f == 4:
            p = a+b-cc; pa, pb, pc = abs(p-a), abs(p-b), abs(p-cc)
            L[x] = (L[x]+(a if pa <= pb and pa <= pc else (b if pb <= pc else cc))) & 255
    rows.append(L); prev = L
px = lambda x, y: rows[y][x*bpp:x*bpp+3]
NAVY = (9, 59, 110)
light = lambda p: min(p) > 60          # arka plan ya da kenar yumuşatması
seen = [[False]*w for _ in range(h)]; q = deque()
for x in range(w):
    for y in (0, h-1): q.append((x, y))
for y in range(h):
    for x in (0, w-1): q.append((x, y))
while q:
    x, y = q.popleft()
    if seen[y][x] or not light(px(x, y)): continue
    seen[y][x] = True
    for nx, ny in ((x+1, y), (x-1, y), (x, y+1), (x, y-1)):
        if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx]: q.append((nx, ny))
out = bytearray()
for y in range(h):
    out.append(0)
    for x in range(w):
        r, g, b = px(x, y)
        if seen[y][x]:
            a = max(0, min(255, round((255-min(r, g, b))*255/246)))
            out += bytes(NAVY) + bytes([a])
        else:
            out += bytes([r, g, b, 255])
def chunk(t, c): return struct.pack('>I', len(c)) + t + c + struct.pack('>I', zlib.crc32(t+c) & 0xffffffff)
png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(bytes(out), 9)) + chunk(b'IEND', b'')
open(dst, 'wb').write(png)
print(w, h, sum(map(sum, seen)), 'saydam piksel')
