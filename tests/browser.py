import os,sys
from playwright.sync_api import sync_playwright
from pathlib import Path
out=Path(os.environ.get('SHOTS','../proof'));out.mkdir(exist_ok=True)
name=sys.argv[1];url=os.environ.get('URL','http://localhost:3215/')
with sync_playwright() as pw:
 gpu=name.startswith('gpu')
 b=pw.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=(['--enable-unsafe-swiftshader','--use-angle=swiftshader'] if gpu else ['--disable-gpu','--disable-webgl'])+['--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1200,'height':700})
 p.set_default_timeout(45000)
 errors=[]
 def err(e):errors.append(str(e));print('ERROR',str(e)[:700],flush=True)
 p.on('pageerror',err);p.on('console',lambda m:err(m.text) if m.type=='error' else None)
 p.on('response',lambda r:err(r.url) if r.status>=400 else None)
 def snap(tag):p.screenshot(path=str(out/(name+'-'+tag+'.jpg')),quality=93)
 def visible(css):p.wait_for_selector(css,state='visible')
 def hidden(css):p.wait_for_selector(css,state='hidden')
 def press(k):p.keyboard.press(k);p.wait_for_timeout(250)
 p.goto(url);p.click('#begin');hidden('#titleScreen')
 assert p.locator('#objective').text_content()=='Repair the radio'
 visible('#callout');print('spawn',p.locator('#localName').inner_text(),flush=True)
 snap('lane')
 if not gpu:
  press('t');visible('#encounter');snap('chat')
  press('3');visible('#again');press('1');press('f')
  p.fill('#chatField','where are you going?');press('Enter');visible('#again');press('q');hidden('#encounter')
  press('p');press('m');visible('#map');press('m');hidden('#map')
  if Path('tests/'+name+'.py').is_file():exec(Path('tests/'+name+'.py').read_text())
 print('PASS',name,'errors',len(errors),flush=True);assert not errors
 b.close()
