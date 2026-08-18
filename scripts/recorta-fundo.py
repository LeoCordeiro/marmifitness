"""Recorta o fundo da foto do freezer.

O fundo é um azul-cinza claro desfocado e contínuo; o produto é preto de alto
contraste. Flood fill a partir das bordas resolve com PIL + numpy, sem precisar de
biblioteca de segmentação (que traria um modelo de ~170MB junto). O ganho fino está
no acabamento: erodir 1px mata o halo azul que sobra na silhueta, e um feather leve
evita a borda serrilhada.

Uso: python scripts/recorta-fundo.py
Entra em scripts/freezer-original.jpg, sai em src/assets/freezer-marmifitness.png.
Depois converta para .webp (o PNG com alpha pesa ~7x mais) e troque o import em
FotoFreezer.vue — lembrando que a imagem aparece em dois lugares lá: no <img> e
na mask-image do brilho.
"""
import pathlib
from PIL import Image, ImageFilter
import numpy as np
from collections import deque

AQUI = pathlib.Path(__file__).resolve().parent
ORIG = str(AQUI / "freezer-original.jpg")
SAIDA = str(AQUI.parent / "src" / "assets" / "freezer-marmifitness.png")

im = Image.open(ORIG).convert("RGB")
W, H = im.size
a = np.asarray(im).astype(np.int16)
print("origem:", W, "x", H)

# ---- semente: todas as bordas ----
visitado = np.zeros((H, W), dtype=bool)
fundo = np.zeros((H, W), dtype=bool)
fila = deque()

def semear(x, y):
    if not visitado[y, x]:
        visitado[y, x] = True
        fundo[y, x] = True
        fila.append((x, y))

# cor de referência = mediana da moldura externa
moldura = np.concatenate([a[0:4].reshape(-1, 3), a[-4:].reshape(-1, 3),
                          a[:, 0:4].reshape(-1, 3), a[:, -4:].reshape(-1, 3)])
ref = np.median(moldura, axis=0)
print("cor de fundo de referência:", ref)

# O fundo é um gradiente desfocado: comparar com uma cor única não acompanha a
# variação (pegava só 15% da imagem). Crescimento por diferença com o VIZINHO já
# aceito segue o gradiente; a guarda de luminância impede vazar para o produto,
# que é preto.
TOL_LOCAL = 20     # diferença máxima entre pixels vizinhos do fundo
LUM_MIN = 38       # abaixo disso é produto, não fundo
lum = a.mean(axis=2)

for x in range(W):
    semear(x, 0); semear(x, H - 1)
for y in range(H):
    semear(0, y); semear(W - 1, y)

while fila:
    x, y = fila.popleft()
    atual = a[y, x]
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nx, ny = x + dx, y + dy
        if nx < 0 or ny < 0 or nx >= W or ny >= H or visitado[ny, nx]:
            continue
        visitado[ny, nx] = True
        if lum[ny, nx] < LUM_MIN:
            continue
        if np.sqrt(((a[ny, nx] - atual) ** 2).sum()) < TOL_LOCAL:
            fundo[ny, nx] = True
            fila.append((nx, ny))

print("fundo detectado: %.1f%% da imagem" % (100 * fundo.mean()))

# ---- limpeza: sobra sempre alguma ilha de fundo que o flood não alcançou
# (respingo desfocado atrás do produto). Mantém só os componentes grandes. ----
objeto = ~fundo
rotulado = np.zeros((H, W), dtype=np.int32)
rotulo = 0
mantidos = np.zeros((H, W), dtype=bool)
MIN_AREA = 0.02 * W * H
for y0 in range(H):
    for x0 in range(W):
        if not objeto[y0, x0] or rotulado[y0, x0]:
            continue
        rotulo += 1
        pilha = [(x0, y0)]
        rotulado[y0, x0] = rotulo
        pts = []
        while pilha:
            x, y = pilha.pop()
            pts.append((x, y))
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < W and 0 <= ny < H and objeto[ny, nx] and not rotulado[ny, nx]:
                    rotulado[ny, nx] = rotulo
                    pilha.append((nx, ny))
        if len(pts) >= MIN_AREA:
            for x, y in pts:
                mantidos[y, x] = True
        else:
            fundo[[p[1] for p in pts], [p[0] for p in pts]] = True
print("componentes: %d | mantidos: %.1f%% da imagem" % (rotulo, 100 * mantidos.mean()))

# ---- máscara alpha ----
alpha = np.where(fundo, 0, 255).astype(np.uint8)
m = Image.fromarray(alpha, mode="L")

# erodir 1px: remove o halo azul que fica na silhueta
m = m.filter(ImageFilter.MinFilter(3))
# feather: borda suave em vez de serrilhado
m = m.filter(ImageFilter.GaussianBlur(0.8))

rgba = im.convert("RGBA")
rgba.putalpha(m)

# ---- recorta a caixa útil, para o objeto ocupar o quadro todo ----
bbox = rgba.getbbox()
rgba = rgba.crop(bbox)
print("recortado para:", rgba.size)

# largura final generosa para telas retina, mantendo peso baixo
alvo_w = 1100
if rgba.width > alvo_w:
    nova_h = round(rgba.height * alvo_w / rgba.width)
    rgba = rgba.resize((alvo_w, nova_h), Image.LANCZOS)

rgba.save(SAIDA, optimize=True)
import os
print("salvo:", SAIDA, "| %.0f KB" % (os.path.getsize(SAIDA) / 1024), "|", rgba.size)
