(() => {
  const $ = id => document.getElementById(id);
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
    $('progressBar').hidden = true;
    $('retry').hidden = false;
  }
  if (location.protocol === 'file:') {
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
    const total = images.length + 8;
    let count = 0;
    const report = () => {
      $('progressBar').value = ++count * 92 / total;
    };
    async function binary(file) {
      const response = await fetch('./assets/' + file);
      if (!response.ok) throw Error('Missing '+file);
      const data = new Uint8Array(await response.arrayBuffer());
      report();
      return data;
    }
    try {
      if(!window.WebAssembly || !window.WebGL2RenderingContext) {
        fail('This game needs WebGL 2 and WebAssembly. Enable graphics acceleration in a current desktop browser.'); return;
      }
      const [core,cast] = await Promise.all([
        binary('game.wasm'),
        Promise.all(Array.from({length:7},(_,i)=>binary(i+'-Meera.bin'))),
        Promise.all(images.map(img=>new Promise((resolve,reject)=>{
          img.onload=()=>{report();resolve()};
          img.onerror=()=>reject(Error('Could not load '+img.dataset.file));
          img.src=img.dataset.file;
        })))
      ]);
      phase.textContent='Preparing the waterfront…';
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      document.body.append(fragment);
      window.neeram = {core,cast,load};
      await import('./game.js');
      $('progressBar').value = 100;
      root.remove();
      $('world').remove();
      document.body.classList.remove('at-title');
    } catch(error) {
      console.error(error);
      fail(/WebGL/i.test(error.message) ? 'WebGL 2 is unavailable. Enable graphics acceleration and restart your browser.' :
        'Could not open the game. Check that the entire site folder is available, then try again.');
    }
  }
  $('begin').onclick=()=>launch(false);
  $('resumeGame').onclick=()=>launch(true);
  addEventListener('keydown',event=>{
    if (event.key==='Enter' && event.target===document.body && root.isConnected && !help.open && !$('choices').hidden)
      $('begin').click();
  });
})();
