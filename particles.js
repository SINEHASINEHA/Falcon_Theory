/**
 * Falcon Theory — 3D Morphing Particle Icons Behind Hero Text (Three.js)
 * Renders ONLY the 1,800-particle 3D sculpture (3.55 diameter) in the Falcon Theory logo color (#D2B98F),
 * morphing cleanly one item at a time (~1.25s):
 * Laptop -> Meta -> Mobile Phone -> Facebook -> ChatGPT -> Instagram -> LinkedIn -> YouTube -> X -> Google
 */

(function () {
  if (typeof THREE === 'undefined') return;

  function createGlowTexture() {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(245,232,208,1)');
    grad.addColorStop(0.35, 'rgba(210,185,143,0.92)');
    grad.addColorStop(0.7, 'rgba(210,185,143,0.4)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawShapeToCanvas(type) {
    const size = 160;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;

    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.save();
    ctx.translate(cx, cy);

    if (type === 'laptop') {
      ctx.lineWidth = 8.5;
      roundRectPath(ctx, -48, -36, 96, 60, 7);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-62, 32);
      ctx.lineTo(62, 32);
      ctx.lineTo(52, 42);
      ctx.lineTo(-52, 42);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(-28, -18);
      ctx.lineTo(14, -18);
      ctx.moveTo(-28, -4);
      ctx.lineTo(28, -4);
      ctx.moveTo(-28, 10);
      ctx.lineTo(6, 10);
      ctx.stroke();
    } else if (type === 'meta') {
      ctx.lineWidth = 11.5;
      ctx.beginPath();
      ctx.moveTo(-50, 8);
      ctx.bezierCurveTo(-50, -30, -16, -32, 0, 0);
      ctx.bezierCurveTo(16, 32, 50, 30, 50, -6);
      ctx.bezierCurveTo(50, -34, 16, -32, 0, 0);
      ctx.bezierCurveTo(-16, 32, -50, 32, -50, 8);
      ctx.stroke();
    } else if (type === 'mobile') {
      ctx.lineWidth = 8.5;
      roundRectPath(ctx, -30, -50, 60, 100, 13);
      ctx.stroke();
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(-10, -38);
      ctx.lineTo(10, -38);
      ctx.moveTo(-12, 38);
      ctx.lineTo(12, 38);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'facebook') {
      ctx.font = '800 114px Poppins, Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('f', 2, 6);
    } else if (type === 'chatgpt') {
      ctx.lineWidth = 8;
      const rOuter = 40;
      const rInner = 16;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x1 = Math.cos(a) * rInner;
        const y1 = Math.sin(a) * rInner;
        const x2 = Math.cos(a + 0.55) * rOuter;
        const y2 = Math.sin(a + 0.55) * rOuter;
        const x3 = Math.cos(a + 1.05) * rOuter;
        const y3 = Math.sin(a + 1.05) * rOuter;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(x2, y2, x3, y3);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (type === 'instagram') {
      ctx.lineWidth = 9;
      roundRectPath(ctx, -42, -42, 84, 84, 24);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(24, -24, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'linkedin') {
      ctx.font = '800 88px Poppins, Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('in', 0, 4);
    } else if (type === 'youtube') {
      ctx.lineWidth = 9;
      roundRectPath(ctx, -48, -34, 96, 68, 19);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-12, -16);
      ctx.lineTo(20, 0);
      ctx.lineTo(-12, 16);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'x') {
      ctx.lineWidth = 11.5;
      ctx.beginPath();
      ctx.moveTo(-36, -36);
      ctx.lineTo(36, 36);
      ctx.moveTo(36, -36);
      ctx.lineTo(-36, 36);
      ctx.stroke();
    } else if (type === 'google') {
      ctx.lineWidth = 11.5;
      ctx.beginPath();
      ctx.arc(0, 0, 38, -0.45, Math.PI * 1.82);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(3, 0);
      ctx.lineTo(38, 0);
      ctx.stroke();
    }

    ctx.restore();
    return ctx.getImageData(0, 0, size, size);
  }

  function sample3DPoints(type, count) {
    const img = drawShapeToCanvas(type);
    const { width, height, data } = img;
    const valid = [];

    for (let y = 0; y < height; y += 2) {
      for (let x = 0; x < width; x += 2) {
        const idx = (y * width + x) * 4;
        if (data[idx + 3] > 90) {
          valid.push([x, y]);
        }
      }
    }

    const out = new Float32Array(count * 3);
    const scale = 3.55 / width;

    for (let i = 0; i < count; i++) {
      const pt = valid.length > 0
        ? valid[Math.floor((i / count) * valid.length + Math.random() * 3) % valid.length]
        : [width / 2, height / 2];

      const px = (pt[0] - width / 2) * scale + (Math.random() - 0.5) * 0.04;
      const py = -(pt[1] - height / 2) * scale + (Math.random() - 0.5) * 0.04;
      const radial = Math.sqrt(px * px + py * py);
      const pz = (Math.random() - 0.5) * 0.45 + Math.cos(radial * 0.7) * 0.35;

      out[i * 3] = px;
      out[i * 3 + 1] = py;
      out[i * 3 + 2] = pz;
    }

    return out;
  }

  const particleTex = createGlowTexture();

  function initHeroSphere() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    // Falcon Theory #D2B98F Logo Color palette
    const cLogoPrimary = new THREE.Color('#D2B98F');
    const cLogoHighlight = new THREE.Color('#E8D7B8');
    const cLogoDeep = new THREE.Color('#B89B6A');

    const SHAPE_ORDER = [
      'laptop',
      'meta',
      'mobile',
      'facebook',
      'chatgpt',
      'instagram',
      'linkedin',
      'youtube',
      'x',
      'google',
    ];

    const CORE_COUNT = 1800;
    const shapeTargets = SHAPE_ORDER.map((type) => sample3DPoints(type, CORE_COUNT));

    const corePos = new Float32Array(shapeTargets[0]);
    const coreCol = new Float32Array(CORE_COUNT * 3);

    for (let i = 0; i < CORE_COUNT; i++) {
      const mix = Math.random();
      const col = mix < 0.55 ? cLogoPrimary : mix < 0.85 ? cLogoHighlight : cLogoDeep;
      coreCol[i * 3] = col.r;
      coreCol[i * 3 + 1] = col.g;
      coreCol[i * 3 + 2] = col.b;
    }

    const coreGeo = new THREE.BufferGeometry();
    coreGeo.setAttribute('position', new THREE.BufferAttribute(corePos, 3));
    coreGeo.setAttribute('color', new THREE.BufferAttribute(coreCol, 3));

    const coreMat = new THREE.PointsMaterial({
      size: 0.09,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const coreSculpture = new THREE.Points(coreGeo, coreMat);
    coreSculpture.position.z = 0.25;
    scene.add(coreSculpture);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    });

    function onResize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const SLOT_DURATION = 1.25;

    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const pulse = 1 + Math.sin(t * 1.1) * 0.035;
      coreSculpture.rotation.y = Math.sin(t * 1.1) * 0.34 + mouseX * 0.7;
      coreSculpture.rotation.x = Math.sin(t * 0.8) * 0.14 + mouseY * 0.5;
      coreSculpture.scale.set(pulse, pulse, pulse);

      const activeIdx = Math.floor(t / SLOT_DURATION) % shapeTargets.length;
      const target = shapeTargets[activeIdx];
      const posAttr = coreGeo.getAttribute('position');
      const arr = posAttr.array;

      const lerpSpeed = 0.14;
      for (let i = 0; i < CORE_COUNT * 3; i++) {
        arr[i] += (target[i] - arr[i]) * lerpSpeed;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    }
    animate();
  }

  window.addEventListener('DOMContentLoaded', initHeroSphere);
})();
