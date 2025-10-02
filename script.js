// script.js (แก้แล้ว)
window.addEventListener('load', () => {
  const runBtn = document.getElementById('runBtn');
  const normalBtn = document.getElementById('normalBtn');
  const header = document.querySelector('h1') || { getBoundingClientRect: () => ({ bottom: 0 }) };

  const MARGIN = 12;
  const THRESHOLD = 120;
  const COOLDOWN = 150;
  let lastMove = 0;

  // ให้ปุ่ม run สามารถย้ายด้วย left/top ได้ (อิงกับ viewport)
  runBtn.style.position = 'fixed';
  runBtn.style.zIndex = 2000;

  // วางตำแหน่งเริ่มต้นให้มันอยู่ข้างๆ ปุ่มปกติ
  function placeInitial() {
    const nRect = normalBtn.getBoundingClientRect();
    const gap = 16;
    const leftCandidate = nRect.right + gap;
    const topCandidate = nRect.top;

    if (leftCandidate + runBtn.offsetWidth > window.innerWidth - MARGIN) {
      runBtn.style.left = Math.max(MARGIN, (window.innerWidth - runBtn.offsetWidth) / 2) + 'px';
    } else {
      runBtn.style.left = leftCandidate + 'px';
    }
    runBtn.style.top = topCandidate + 'px';
  }

  placeInitial();
  window.addEventListener('resize', placeInitial);


function getRandomPosition() {
    const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
    const bw = runBtn.offsetWidth;
    const bh = runBtn.offsetHeight;
    const headerRect = header.getBoundingClientRect();

    const minX = MARGIN;
    const maxX = Math.max(minX, Math.floor(vw - bw - MARGIN));
    const minY = Math.max(MARGIN, Math.ceil(headerRect.bottom + 8));
    const maxY = Math.max(minY, Math.floor(vh - bh - MARGIN));

    const x = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
    const y = Math.floor(Math.random() * (maxY - minY + 1)) + minY;
    return { x, y };
  }

  function moveRunButton() {
    const now = Date.now();
    if (now - lastMove < COOLDOWN) return;
    lastMove = now;

    const { x, y } = getRandomPosition();
    runBtn.style.left = x + 'px';
    runBtn.style.top = y + 'px';

    runBtn.style.transform = 'scale(1.06)';
    setTimeout(() => runBtn.style.transform = 'scale(1)', 120);
  }

  function distanceToButton(cx, cy) {
    const rect = runBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = cx - centerX;
    const dy = cy - centerY;
    return Math.hypot(dx, dy);
  }

  function tryFleeFrom(x, y) {
    if (distanceToButton(x, y) < THRESHOLD) moveRunButton();
  }

 
  document.addEventListener('pointermove', (e) => tryFleeFrom(e.clientX, e.clientY), { passive: true });


  document.addEventListener('touchstart', (ev) => {
    for (let t of ev.touches) tryFleeFrom(t.clientX, t.clientY);
  }, { passive: true });
  document.addEventListener('touchmove', (ev) => {
    for (let t of ev.touches) tryFleeFrom(t.clientX, t.clientY);
  }, { passive: true });


  runBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveRunButton();
  });
});