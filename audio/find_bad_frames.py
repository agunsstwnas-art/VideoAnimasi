import cv2, numpy as np, sys, glob
fs = sorted(glob.glob(sys.argv[1] + '/*.png'))
im = [cv2.resize(cv2.imread(f, cv2.IMREAD_GRAYSCALE), (108, 192)).astype(np.float32) for f in fs]
cuts = {70, 105, 118, 136, 172, 222}  # batas adegan: lompatan wajar
bad = []
for i in range(1, len(im) - 1):
    if i in cuts or i + 1 in cuts: continue
    dp, dn, ds = [np.abs(a - b).mean() for a, b in ((im[i], im[i-1]), (im[i], im[i+1]), (im[i-1], im[i+1]))]
    if min(dp, dn) > 3 * ds + 4: bad.append(i)
print(' '.join(map(str, bad)))
