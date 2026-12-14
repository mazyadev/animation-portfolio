document.getElementById('year').textContent = new Date().getFullYear();

const demoReelVideo = document.getElementById('demo-reel-video');
const demoReelSource = demoReelVideo.querySelector('source');
const demoReelClips = [
  'assets/videos/idle.mp4',
  'assets/videos/zombie_bundle/bite.mp4',
  'assets/videos/r6_combat/m%20chain.mp4'
];
let demoReelClipIndex = 0;
let demoReelIsAdvancing = false;

const advanceDemoReel = () => {
  if (demoReelIsAdvancing) return;
  demoReelIsAdvancing = true;
  demoReelClipIndex = (demoReelClipIndex + 1) % demoReelClips.length;
  demoReelSource.src = demoReelClips[demoReelClipIndex];
  demoReelVideo.load();
  demoReelVideo.play().catch(() => {}).finally(() => {
    demoReelIsAdvancing = false;
  });
};

demoReelVideo.addEventListener('timeupdate', () => {
  if (demoReelVideo.currentTime >= 5) advanceDemoReel();
});
demoReelVideo.addEventListener('ended', advanceDemoReel);

const tabs = document.querySelectorAll('.bundle-tab');
const panels = document.querySelectorAll('.bundle-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const targetId = tab.dataset.panel;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
    });
    panels.forEach((panel) => {
      const selected = panel.id === targetId;
      panel.classList.toggle('active', selected);
      panel.hidden = !selected;
      if (!selected) panel.querySelectorAll('video').forEach((video) => video.pause());
    });
  });
});

document.querySelectorAll('video').forEach((video) => {
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach((other) => {
      if (other !== video) other.pause();
    });
  });
});

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'COPIED';
    } catch {
      button.textContent = 'COPY FAILED';
    }
    window.setTimeout(() => { button.textContent = 'COPY'; }, 1600);
  });
});
