// Draw in the illustration's native coordinates, independently of its CSS size.
(() => {
  const hero = document.querySelector('.forest');
  const canvas = hero.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const controls = document.querySelectorAll('.motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, PI} = Math;
  const eye = {x:1230.5, y:417};
  const pointer = {};
  let paused = reduced.matches, visible = false, frame, last = 0, time = 0;
  const dust = Array.from({length:50}, () => ({
    x:Math.random()*1774, y:Math.random()*887, seed:Math.random()*10
  }));

  function resize() {
    const width = Math.min(2600, Math.round(canvas.clientWidth * devicePixelRatio));
    canvas.width = width;
    canvas.height = Math.round(width / 2);
    ctx.setTransform(width / 1774, 0, 0, canvas.height / 887, 0, 0);
    render(time);
  }
  hero.addEventListener('pointermove', e => {
    const box = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - box.left) * 1774 / box.width;
    pointer.y = (e.clientY - box.top) * 887 / box.height;
    pointer.until = time + 2.5;
  });

  function circle(x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * PI);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // A chameleon's pupil can sweep across the visible eye turret.
  function look(t) {
    const tracking = pointer.until > t;
    const angle = tracking ? Math.atan2(pointer.y - eye.y, pointer.x - eye.x)
      : PI + .8 * Math.tanh(6 * sin(.87*t)) + .44 * sin(2.1*t);
    const reach = tracking ? 10 : 6.8 + 2 * sin(3*t);
    const x = reach * cos(angle), y = reach * sin(angle);
    ctx.save();
    ctx.translate(eye.x, eye.y);
    const iris = ctx.createRadialGradient(x, y, 3, 0, 0, 25);
    iris.addColorStop(0, '#f6c628');
    iris.addColorStop(.46, '#b8a517');
    iris.addColorStop(.8, '#747a10');
    iris.addColorStop(1, '#343910');
    circle(0,0,24,iris);
    for (let i=0; i<95; i++) {
      const a = i * 2*PI / 95;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(24*cos(a),24*sin(a));
      ctx.strokeStyle = i%3 ? '#1b210d78' : '#fde53980';
      ctx.lineWidth = 1 + .65 * sin(i*12);
      ctx.stroke();
    }
    circle(x,y,10,'#624613');
    circle(x,y,9,'#ffcc35');
    circle(x,y,6.8,'#090f08');
    circle(x-2.6,y-2.6,1.65,'#ffffda');
    circle(x+3,y+.2,.8,'#fff9');
    ctx.restore();
  }

  function flock(t) {
    ctx.fillStyle = '#253126';
    for (let i=0; i<6; i++) {
      const u = (t+9) % 33 / 23 - i * .037;
      if (u < 0 || u > 1) continue;
      ctx.save();
      ctx.translate(860+635*u, 247-85*u+14*sin(u*8+i*2)+i*7);
      const size = .6+.25*sin(i*13.8)+.18*sin(PI*u);
      ctx.scale(size,size);
      ctx.globalAlpha = Math.min(.88, u*9, (1-u)*9);
      const wing = 7*sin(t*6+i*2.3) - 3;
      ctx.beginPath();
      ctx.moveTo(-16,wing);
      ctx.quadraticCurveTo(-6,wing-3,0,0);
      ctx.quadraticCurveTo(7,wing-5,17,wing-2);
      ctx.quadraticCurveTo(6,wing-2,1,3);
      ctx.lineTo(-2,3);
      ctx.quadraticCurveTo(-8,wing,-16,wing);
      ctx.fill();
      ctx.restore();
    }
  }

  function frond(x,y,angle,length,seed,t) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle + .048*sin(t*1.4+seed));
    const curve = .16+.035*sin(t*1.7+seed);
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.quadraticCurveTo(length*.5,0,length,length*curve);
    ctx.strokeStyle = '#23452a';
    ctx.lineWidth = 3;
    ctx.stroke();
    for (let j=0; j<17; j++) {
      const p = j/17;
      const s = length * (.2 - .15*p) * (1-.2*cos(p*6));
      for (const sign of [-1,1]) {
        ctx.save();
        ctx.translate(p*length,p*p*length*curve);
        ctx.rotate(2*p*curve + sign*(1.05-.72*p+.09*sin(t*2.1-p*4+seed)));
        ctx.fillStyle = sign===1 ? '#09291d' : '#143822';
        ctx.beginPath();
        ctx.moveTo(0,0);
        ctx.quadraticCurveTo(s*.45,-s*.3,s,sign*s*.13);
        ctx.quadraticCurveTo(s*.52,s*.2,0,0);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }
  function render(t) {
    ctx.clearRect(0,0,1774,887);
    look(t);
    flock(t);
    frond(388,905,-.81,305,2,t);
    frond(765,905,-.59,227,4,t);
    frond(1760,919,-2.9,294,1,t);
    frond(1520,-33,2.75,222,3,t);
    frond(785,-25,.38,253,7,t);
    for (const m of dust) {
      const a = m.seed+t*.69;
      const x = m.x+sin(a*.45)*42, y = m.y+cos(a*.6)*32;
      if (y<310 && x>700 && x<1550) continue;
      ctx.globalAlpha = .12+.74*(.5+.5*cos(a*1.7))**3;
      const r = 1.1 + m.seed*.14;
      circle(x,y,r*3,'#ffd74723');
      circle(x,y,r,'#ffe58b');
    }
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    if (now-last >= 32) {
      time += Math.min(.07,(now-last)/1000);
      last = now;
      render(time);
    }
    frame = requestAnimationFrame(tick);
  }
  // The head and tail never scale or invert. Bend the outer feathers more
  // than the shoulder, and let each bird coast between bursts of wingbeats.
  const header = document.querySelector('.hero');
  const birds = [...header.querySelectorAll('.birds g')].map(group => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    group.append(path);
    return path;
  });
  let skyVisible = false, flightFrame, flightTime = 0, lastFlight;
  function drawBirds(t) {
    birds.forEach((bird, i) => {
      const phase = t * (8.3 + i * .42) + i * 2.7;
      const effort = (.5 + .5 * cos(t * 1.48 + i * 1.95)) ** 2;
      const tip = -4 + effort * (3 + 9 * sin(phase));
      const wrist = -3 + effort * (1 + 4 * sin(phase + .58));
      const span = 15 - effort * (1.3 + 1.3 * sin(phase));
      const lift = 2.1 * sin(t * .93 + i * 1.5) - .55 * sin(phase) * effort;
      bird.setAttribute('transform', 'translate(0 ' + lift + ')');
      bird.setAttribute('d', `M -2 0 Q -8 ${wrist - 2} ${-span} ${tip}
        Q -9 ${wrist + 1} -2 2 L -4 3 L 1 2.5
        Q 7 ${wrist + 1} ${span} ${tip - 1} Q 8 ${wrist - 2} 2 0
        Q 1 -2 0 -1 Z`);
    });
  }
  function fly(now) {
    flightTime += Math.min(.05, (now - (lastFlight ?? now)) / 1000);
    lastFlight = now;
    drawBirds(flightTime);
    flightFrame = requestAnimationFrame(fly);
  }
  function syncFlight() {
    cancelAnimationFrame(flightFrame);
    lastFlight = undefined;
    header.classList.toggle('paused', paused || !skyVisible);
    if (!paused && skyVisible) flightFrame = requestAnimationFrame(fly);
  }
  drawBirds(0);
  new IntersectionObserver(([entry]) => {
    skyVisible = entry.isIntersecting;
    syncFlight();
  }).observe(header);

  function sync() {
    cancelAnimationFrame(frame);
    hero.classList.toggle('paused', paused || !visible);
    const label = paused ? 'Play motion' : 'Pause motion';
    syncFlight();
    for (const section of [hero, header]) section.classList.toggle('playing', !paused);
    controls.forEach(control => {
      control.title = label;
      control.setAttribute('aria-label', label);
      control.querySelector('use').setAttribute('href', paused ? '#play' : '#pause');
    });
    if (!paused && visible) frame = requestAnimationFrame(tick);
  }
  controls.forEach(control => control.onclick = () => { paused = !paused; sync(); });
  reduced.onchange = e => { paused = e.matches; sync(); };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(hero);
  new ResizeObserver(resize).observe(canvas);
  sync();
})();

// Optional synthesised wind and birdsong. No audio loads or starts on page load.
(() => {
  const button = document.querySelector('#sound');
  let audio, timer, enabled = false;
  function forest() {
    const ac = new AudioContext();
    const noise = ac.createBuffer(1, ac.sampleRate*4, ac.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i=0; i<samples.length; i++) samples[i] = Math.random()*2-1;
    const breeze = ac.createBufferSource();
    breeze.buffer = noise;
    breeze.loop = true;
    const filter = ac.createBiquadFilter();
    filter.frequency.value = 760;
    const gain = ac.createGain();
    gain.gain.value = .075;
    const swell = ac.createOscillator();
    swell.frequency.value = .13;
    const depth = ac.createGain();
    depth.gain.value = 240;
    swell.connect(depth).connect(filter.frequency);
    breeze.connect(filter).connect(gain).connect(ac.destination);
    swell.start();
    breeze.start();
    return ac;
  }
  function birdsong() {
    const pitch = 1450 + Math.random()*1250;
    for (let i=0; i<3; i++) {
      const bird = audio.createOscillator();
      const gain = audio.createGain();
      const start = audio.currentTime + .1 + i*.19;
      bird.frequency.setValueAtTime(pitch + i*160, start);
      bird.frequency.exponentialRampToValueAtTime(pitch*1.36, start+.055);
      bird.frequency.exponentialRampToValueAtTime(pitch*.9, start+.15);
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(.018,start+.04);
      gain.gain.exponentialRampToValueAtTime(.0001,start+.15);
      bird.connect(gain).connect(audio.destination);
      bird.start(start);
      bird.stop(start+.16);
    }
    timer = setTimeout(birdsong, 3200+Math.random()*5100);
  }
  if (!window.AudioContext) button.hidden = true;
  function toggle(on) {
    enabled = on;
    if (on) {
      audio ||= forest();
      audio.resume();
      birdsong();
    } else {
      clearTimeout(timer);
      audio.suspend();
    }
    button.setAttribute('aria-pressed', String(on));
    button.lastElementChild.textContent = on ? 'Sound on' : 'Sound off';
  }
  button.onclick = () => toggle(!enabled);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && enabled) toggle(false);
  });
})();
