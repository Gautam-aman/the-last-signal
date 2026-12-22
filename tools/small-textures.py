# Makes the lighter pictures the game starts with, from the full ones in site/assets: half-size
# surfaces for Low, a half-size sky for Low and Medium, and WebP copies of the characters' PNGs.
# Run it again after replacing any of those files: python3 tools/small-textures.py
from pathlib import Path
from PIL import Image
import numpy as np
folder=Path(__file__).resolve().parent.parent/'site'/'assets'
for name in ['concrete_pavement_02','plastered_wall_03','peeling_painted_wall','rusty_metal_02']:
    for channel in ['Diffuse','nor_gl','arm']:
        picture=Image.open(folder/f'{name}_{channel}.jpg').convert('RGB')
        half=picture.resize((picture.width//2,picture.height//2),Image.LANCZOS)
        # Full colour detail for bumps and roughness, which are data rather than colour.
        half.save(folder/f'small_{name}_{channel}.jpg',quality=84,optimize=True,subsampling=2 if channel=='Diffuse' else 0)
for source in sorted(folder.glob('[0-6]-*.png')):
    # Transparency stays exact. Only colour is compressed.
    Image.open(source).convert('RGBA').save(source.with_suffix('.webp'),quality=94,alpha_quality=100,method=6,exact=True)
def read(path):
    data=path.read_bytes();at=data.index(b'\n\n')+2;end=data.index(b'\n',at)
    size=data[at:end].split();h,w=int(size[1]),int(size[3]);at=end+1
    rows=np.zeros((h,4,w),np.uint8)
    for row in rows:
        assert data[at:at+2]==b'\2\2' and data[at+2]*256+data[at+3]==w;at+=4
        for part in row:
            x=0
            while x<w:
                n=data[at];at+=1
                if n>128:part[x:x+n-128]=data[at];at+=1;x+=n-128
                else:part[x:x+n]=np.frombuffer(data,np.uint8,n,at);at+=n;x+=n
    e=rows[:,3,:].astype(int)
    return rows[:,:3,:].transpose(0,2,1)*np.where(e,np.ldexp(1.,e-136),0)[...,None]
def write(path,light):
    h,w,_=light.shape;peak=light.max(2);m,e=np.frexp(peak)
    scale=np.where(peak>1e-32,m*256/np.maximum(peak,1e-32),0)
    rgbe=np.dstack([np.clip(light*scale[...,None],0,255),np.where(peak>1e-32,e+128,0)]).astype(np.uint8)
    out=bytearray(f'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y {h} +X {w}\n'.encode())
    for row in rgbe:
        out+=bytes([2,2,w>>8,w&255])
        for part in row.T:
            x=0;loose=0
            def flush(to):
                nonlocal loose
                while loose<to:n=min(128,to-loose);out.append(n);out.extend(part[loose:loose+n].tobytes());loose+=n
            while x<w:
                run=1
                while run<127 and x+run<w and part[x+run]==part[x]:run+=1
                if run>3:flush(x);out.append(128+run);out.append(part[x]);x+=run;loose=x
                else:x+=run
            flush(w)
    path.write_bytes(bytes(out))
sky=read(folder/'sunset.hdr');h,w,_=sky.shape
write(folder/'small_sunset.hdr',sky.reshape(h//2,2,w//2,2,3).mean((1,3)))
again=read(folder/'small_sunset.hdr')
print('sky',sky.shape,'to',again.shape,'mean',sky.mean((0,1)).round(4),again.mean((0,1)).round(4),'peak',sky.max().round(1),again.max().round(1))
