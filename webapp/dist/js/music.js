// One audio element keeps the two recordings mutually exclusive and the
// playback position independent of the camera, renderer and interface language.
export function createPlayer(clearInput) {
  const menu = document.querySelector('#music');
  const panel = document.querySelector('#player');
  const audio = panel.querySelector('audio');
  const tracks = [...panel.querySelectorAll('[data-audio]')];
  const timeline = panel.querySelector('.timeline');
  const position = panel.querySelector('#position');
  const volume = panel.querySelector('#volume');
  const mute = panel.querySelector('#mute');
  const output = panel.querySelector('output');
  const error = panel.querySelector('#music-error');
  let text, percent, selected = -1, request = 0;

  // Some mobile browsers reserve volume adjustment for the device buttons.
  try { audio.volume = Number(volume.value) / 100; } catch {}
  if (audio.volume === 1) {
    volume.hidden = output.hidden = true;
    panel.querySelector('#device-volume').hidden = false;
  }
  function buttonLabel(button, label) {
    button.title = label;
    button.setAttribute('aria-label', label);
  }
  function render() {
    const playing = !audio.paused && !audio.ended;
    menu.classList.toggle('playing', playing);
    tracks.forEach((button, index) => {
      const active = selected === index && playing;
      const title = button.querySelector('span').textContent;
      buttonLabel(button, title + ' · ' + (active ? text.pause : text.play));
      button.classList.toggle('selected', selected === index);
      button.querySelector('use').setAttribute('href', active ? '#i-pause' : '#i-play');
    });
    const quiet = audio.muted || audio.volume === 0;
    mute.querySelector('use').setAttribute('href', quiet ? '#i-muted' : '#i-speaker');
    buttonLabel(mute, quiet ? text.unmute : text.mute);
    const level = quiet ? 0 : audio.volume;
    volume.value = level * 100;
    volume.style.setProperty('--fill', volume.value + '%');
    output.textContent = percent.format(level);
    volume.setAttribute('aria-valuetext', output.textContent);
  }
  function clock(t) {
    return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  }
  function progress() {
    timeline.hidden = !(Number.isFinite(audio.duration) && audio.duration > 0);
    if (timeline.hidden) return;
    position.max = audio.duration;
    position.value = audio.currentTime;
    position.style.setProperty('--fill', audio.currentTime / audio.duration * 100 + '%');
    position.setAttribute('aria-valuetext', clock(audio.currentTime) + ' / ' + clock(audio.duration));
    panel.querySelector('#elapsed').textContent = clock(audio.currentTime);
    panel.querySelector('#duration').textContent = clock(audio.duration);
  }
  function open(visible) {
    panel.hidden = !visible;
    menu.setAttribute('aria-expanded', String(visible));
    if (visible) {
      clearInput();
      progress();
      tracks[Math.max(0,selected)].focus({preventScroll:true});
    } else if (panel.contains(document.activeElement)) {
      menu.focus({preventScroll:true});
    }
  }
  async function toggle(index = Math.max(0,selected)) {
    const currentRequest = ++request;
    error.hidden = true;
    if (index === selected && !audio.paused) {
      audio.pause();
      return;
    }
    if (selected !== index || audio.error) {
      selected = index;
      timeline.hidden = true;
      audio.src = tracks[index].dataset.audio;
    }
    try {
      await audio.play();
    } catch (reason) {
      if (currentRequest !== request || reason.name === 'AbortError') return;
      error.hidden = false;
      if (panel.hidden) open(true);
      render();
    }
  }
  tracks.forEach((button, i) => button.onclick = () => toggle(i));
  audio.onended = () => toggle((selected + 1) % tracks.length);
  audio.onplay = audio.onpause = audio.onvolumechange = render;
  audio.ondurationchange = audio.ontimeupdate = () => { if (!panel.hidden) progress(); };
  position.oninput = () => {
    audio.currentTime = Number(position.value);
    progress();
  };
  volume.oninput = () => {
    audio.volume = Number(volume.value) / 100;
    audio.muted = false;
    render();
  };
  mute.onclick = () => {
    if (!audio.volume) {
      audio.volume = .35;
      audio.muted = false;
    } else audio.muted = !audio.muted;
    render();
  };
  menu.onclick = () => open(panel.hidden);
  panel.querySelector('#close-player').onclick = () => open(false);
  function outside(event) {
    if (!panel.hidden && !panel.contains(event.target) && !menu.contains(event.target)) open(false);
  }
  document.addEventListener('pointerdown', outside);
  document.addEventListener('focusin', outside);
  return {
    translate(messages, language) {
      text = messages;
      percent = new Intl.NumberFormat(language, {style:'percent'});
      render();
    },
    handleKey(event) {
      if (event.code === 'KeyM') {
        if (!event.repeat) toggle();
        return true;
      }
      if (panel.hidden) return false;
      if (event.code === 'Escape') {
        event.preventDefault();
        open(false);
        return true;
      }
      if (event.code === 'KeyH') { open(false); return false; }
      return panel.contains(event.target);
    }
  };
}
