from pathlib import Path
from base64 import b64encode
import re
site=Path('site')
def data(path):return b64encode(path.read_bytes()).decode()
def text(name):return (site/name).read_text()
html=text('index.html')
html=re.sub(r'<link rel="preload".*?>','',html)
html=html.replace('./mark.svg','data:image/svg+xml;base64,'+data(site/'mark.svg'))
html=html.replace('href="credits.txt" target="_blank"','href="#" id="credits"')
for css in ['game.css','title.css','town.css']:
 code=re.sub('url\\("assets/([^"]+)"\\)',lambda m:'url("data:image/jpeg;base64,'+data(site/'assets'/m[1])+'")',text(css))
 html=html.replace(f'<link rel="stylesheet" href="./{css}">','<style>'+code+'</style>')
html=html.replace('<script defer src="./title.js"></script>','')
title=text('title.js')
a=title.index('  window.assetURL')
b=title.index('  async function launch')
title=title[:a]+"""  const urls = new Map();
  function bytes(name){
    const node=document.getElementById('asset-'+name);
    if(!node)throw Error('Missing '+name);
    const encoded=node.textContent;
    const value=Uint8Array.fromBase64?Uint8Array.fromBase64(encoded):null;
    if(value)return value;
    const str=atob(encoded),arr=new Uint8Array(str.length);
    for(let i=0;i<str.length;i++)arr[i]=str.charCodeAt(i);
    return arr;
  }
  window.gameBytes=async name=>bytes(name);
  window.assetURL=name=>{
    if(!urls.has(name)){
     const type=name.endsWith('.jpg')?'image/jpeg':name.endsWith('.png')?'image/png':name.endsWith('.webp')?'image/webp':name.endsWith('.txt')?'text/plain;charset=utf-8':'application/octet-stream';
     urls.set(name,URL.createObjectURL(new Blob([bytes(name)],{type})));
    }
    return urls.get(name);
  };
  $('credits').href=window.assetURL('Credits.txt');
  $('credits').target='_blank';
""" + title[b:]
assert 'await window.startGame();' in title
title=title.replace('await window.startGame();','await startLocalGame();')
js=text('game.js')
assert '</script' not in js.lower()
target=Path('../Play The Last Signal.html')
with target.open('w') as out:
 out.write(html.split('</body>')[0])
 def pack(name,value):out.write('<script type="application/octet-stream" id="asset-'+name+'">'+value+'</script>\n')
 pack('Credits.txt',b64encode((text('credits.txt')+'\n\n'+text('THREE-LICENSE.txt')).encode()).decode())
 for f in sorted((site/'assets').iterdir()):
  if f.name not in ('wood_table_worn.jpg','cover.jpg','brown_leather.jpg'):pack(f.name,data(f))
 out.write('<script>async function startLocalGame(){\n"use strict";\n'+js+'\n}\n'+title+'</script></body></html>')
print(target,target.stat().st_size)
