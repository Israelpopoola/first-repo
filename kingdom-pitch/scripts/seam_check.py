import numpy as np, subprocess, sys
from PIL import Image
a=np.asarray(Image.open('out/seam_0.png').convert('RGB')).astype(int)
b=np.asarray(Image.open('out/seam_150.png').convert('RGB')).astype(int)
print('render: frame0 vs frame150  max|diff| =', np.abs(a-b).max(), ' mean =', np.abs(a-b).mean())
raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1] if len(sys.argv)>1 else 'out/pitcher-card.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
fr=np.frombuffer(raw,np.uint8).reshape(-1,1080,1920,3).astype(np.int16)
n=len(fr); d=[np.abs(fr[(i+1)%n]-fr[i]).mean() for i in range(n)]
steps=np.array(d[:-1]); wrap=d[-1]
print(f'mp4 frames={n}; consecutive mean diff: min {steps.min():.3f} median {np.median(steps):.3f} max {steps.max():.3f}')
print(f'wrap 149->0 mean diff: {wrap:.3f}  (percentile among normal steps: {(steps<wrap).mean()*100:.0f}%)')
