import * as THREE from "./assets/three.module.js";
try {
  const canvas = document.querySelector("#scene"),
    hero = document.querySelector(".hero");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 8;
  const geo = new THREE.BufferGeometry(),
    p = new Float32Array(270);
  for (let i = 0; i < p.length; i++) p[i] = (Math.random() - 0.5) * 16;
  geo.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const stars = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xdcc58a,
      size: 0.025,
      transparent: true,
      opacity: 0.7,
    }),
  );
  scene.add(stars);
  function resize() {
    renderer.setSize(hero.clientWidth, hero.clientHeight, false);
    camera.aspect = hero.clientWidth / hero.clientHeight;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  new ResizeObserver(resize).observe(hero);
  let visible = true;
  new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(
    hero,
  );
  let x = 0,
    y = 0;
  hero.addEventListener("pointermove", (e) => {
    x = (e.clientX / innerWidth - 0.5) * 0.1;
    y = (e.clientY / innerHeight - 0.5) * 0.1;
  });
  function frame() {
    requestAnimationFrame(frame);
    if (document.hidden || !visible || window.motionPaused) return;
    stars.rotation.y += 0.00045;
    stars.rotation.x += (y - stars.rotation.x) * 0.01;
    camera.position.x += (x - camera.position.x) * 0.02;
    renderer.render(scene, camera);
  }
  resize();
  frame();
} catch (e) {
  document.querySelector("#scene").style.display = "none";
}
