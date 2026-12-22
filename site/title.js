(() => {
  const $ = id => document.getElementById(id);
  $('safeStart').checked = !window.WebGL2RenderingContext || new URLSearchParams(location.search).has('compat');
  const root = $('titleScreen');
  const help = $('help');
  $('bindings').onclick = () => help.showModal();
  help.querySelector('.dismiss').onclick = () => help.close();
  help.addEventListener('click', event => {
    if (event.target === help && !help.matches(':hover')) help.close();
  });
  $('full').hidden = !document.fullscreenEnabled;
  $('full').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { $('full').hidden=true; }
  };
  $('retry').onclick = () => location.reload();
  function fail(message) {
    $('choices').hidden = true;
    $('starting').hidden = false;
    $('phase').textContent = message;
    $('percent').textContent = '';
    $('progressBar').hidden = true;
    $('retry').hidden = false;
  }
  // Connections drop. Try each file again a few times before giving up on the game.
  window.steady = async get=> {
    for(let tries=0;;tries++) {
      try { return await get(); }
      catch(error) {
        if(error.final)throw error;
        if(tries>3)throw Object.assign(error instanceof Error?error:Error('A file did not arrive'),{lost:true});
        if($('starting')?.hidden===false)$('phase').textContent='The connection dropped. Trying again…';
        await new Promise(resolve=>setTimeout(resolve,400*2**tries));
      }
    }
  };
  window.assetURL = name=> './assets/'+name;
  const bytesAt = (url,name,heard=()=>{})=> window.steady(async()=> {
     const response=await fetch(url);
     if(!response.ok)throw Object.assign(Error('Missing '+name),{final:response.status<500});
     // Read it piece by piece, so the bar keeps moving through the big files.
     const pieces=[], reader=response.body.getReader();
     let size=0;
     try {
       for(let part; !(part=await reader.read()).done;) {
         pieces.push(part.value);size+=part.value.length;heard(part.value.length);
       }
     } catch(error) { heard(-size);throw error; }
     const all=new Uint8Array(size);
     let at=0;
     for(const piece of pieces) { all.set(piece,at);at+=piece.length; }
     return all;
  });
  window.gameBytes = (name,heard)=> bytesAt(window.assetURL(name),name,heard);
  // Fetch the code first, so a dropped download is retried. An error inside the game is not.
  window.startGame = async()=> {
     await bytesAt('./game.js','game.js');
     await window.steady(()=>import('./game.js').catch(error=> {
       throw Object.assign(error,{final:!/dynamically imported|importing a module/i.test(error.message)});
     }));
  };
  if (!window.embeddedGame && location.protocol === 'file:') {
    fail('Start the local server first. Open Play-Mac.command in the project folder, then visit http://localhost:3000/.');
    $('retry').hidden = true;
    return;
  }
  async function launch(load) {
    $('choices').hidden = true;
    $('starting').hidden = false;
    const phase = $('phase');
    phase.textContent = 'Loading Neeram…';
    const fragment = $('world').content;
    const images = Array.from(fragment.querySelectorAll('img[data-file]'));
    // Template children are inert until attached to this document.
    document.body.append(...images);
    // Everything up to the first frame: 12 MB of characters and game code, their pictures, the sky,
    // 24 surface pictures, then the shaders.
    const total = 48 + images.length + 1 + 24 + 20;
    let count = 0, label = 'Loading Neeram…';
    const report = (amount=1) => {
      count += amount;
      const done = Math.min(99, Math.round(count * 100 / total));
      $('progressBar').value = done;
      $('percent').textContent = done + '%';
      if (phase.textContent !== label) phase.textContent = label;
    };
    const binary = file => window.gameBytes(file, size => report(size / 250000));
    try {
      if(!window.WebAssembly) {
        fail('WebAssembly is required. Open this game in a current desktop browser.'); return;
      }
      const [core,cast] = await Promise.all([
        binary('game.wasm'),
        Promise.all(Array.from({length:7},(_,i)=>binary(i+'-Meera.bin'))),
        Promise.all(images.map(img=>window.steady(()=>new Promise((resolve,reject)=>{
          img.onload=()=>{report();resolve()};
          img.onerror=()=>reject(Error('Could not load '+img.dataset.file));
          img.src=window.assetURL(img.dataset.file.slice(7));
        }))))
      ]);
      phase.textContent=label='Preparing the waterfront…';
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      document.body.append(fragment);
      window.neeram = {core,cast,load,compat:$('safeStart').checked,arrived:()=>report()};
      await window.startGame();
      $('progressBar').value = 100;
      root.remove();
      $('world').remove();
      document.body.classList.remove('at-title');
    } catch(error) {
      console.error(error);
      fail('Could not start. '+(error.message||'Check the game files and try again.')+(error.lost?'. Check your connection, then try again.':''));
    }
  }
  // Keys pressed while it loads wait until the game is on screen.
  addEventListener('keydown',event=>{
    if (root.isConnected && !$('starting').hidden) event.stopImmediatePropagation();
  },true);
  $('begin').onclick=()=>launch(false);
  $('resumeGame').onclick=()=>launch(true);
  addEventListener('keydown',event=>{
    if (event.key==='Enter' && event.target===document.body && root.isConnected && !help.open && !$('choices').hidden)
      $('begin').click();
  });
})();
