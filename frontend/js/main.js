// Main frontend script: Three.js hero + API loads
(function(){
  // Utility to mount cards
  function mkCard(title, desc, meta, link) {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = '<h3>' + title + '</h3><p>' + (desc || '') + '</p>' + (meta ? `<small>${meta}</small>` : '');
    if (link) {
      el.addEventListener('click', ()=> window.open(link, '_blank'));
      el.style.cursor = 'pointer';
    }
    return el;
  }

  // API fetches
  const API = window.API_BASE || '/api';
  async function loadProjects(){
    try{
      const res = await fetch(API + '/projects');
      if(!res.ok) throw new Error('no projects');
      const data = await res.json();
      const wrap = document.getElementById('projects-list');
      wrap.innerHTML = '';
      data.forEach(p => wrap.appendChild(mkCard(p.title, p.description, p.tech, p.live_url || p.repo_url)));
    }catch(e){
      // fallback placeholder
      const wrap = document.getElementById('projects-list');
      wrap.innerHTML = '';
      wrap.appendChild(mkCard('ARCTYPE Demo Project', 'NEFER AI, tugendane .', ''));
    }
  }
  async function loadBlog(){
    try{
      const res = await fetch(API + '/blog');
      if(!res.ok) throw new Error('no blog');
      const data = await res.json();
      const wrap = document.getElementById('blog-list');
      wrap.innerHTML = '';
      data.forEach(b => wrap.appendChild(mkCard(b.title, b.excerpt, new Date(b.published_at).toLocaleDateString(), null)));
    }catch(e){
      const wrap = document.getElementById('blog-list');
      wrap.innerHTML = '';
      wrap.appendChild(mkCard('Welcome to ARCTYPE', 'Starter blog post - edit or replace', '', null));
    }
  }
  async function loadResume(){
    try{
      const res = await fetch(API + '/resume');
      if(!res.ok) throw new Error('no resume');
      const data = await res.json();
      document.getElementById('resume-json').textContent = JSON.stringify(data, null, 2);
    }catch(e){
      document.getElementById('resume-json').textContent = 'No resume loaded. Place JSON in DB.';
    }
  }

  // Contact form
  document.getElementById('contact-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const form = ev.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    };
    const result = document.getElementById('contact-result');
    try{
      const res = await fetch(API + '/contact', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });
      const body = await res.json();
      if(res.ok) { result.textContent = 'Message sent — thank you.'; form.reset(); }
      else result.textContent = body.error || 'Send failed';
    }catch(e){ result.textContent = 'Unable to send — check backend.' }
  });

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Load data
  loadProjects();
  loadBlog();
  loadResume();

  // Three.js hero: black + silver rotating torus + particles aura
  const canvas = document.getElementById('hero-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 2, 0.1, 1000);
  camera.position.z = 6;

  // Lights
  const hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 0.5);
  scene.add(hemi);
  const dir = new THREE.DirectionalLight(0xffffff, 0.9);
  dir.position.set(5,5,5);
  scene.add(dir);

  // Torus with metallic (silver) material
  const geometry = new THREE.TorusKnotGeometry(1.4, 0.4, 200, 32);
  const material = new THREE.MeshStandardMaterial({
    color: 0xbfc5cb,
    metalness: 0.95,
    roughness: 0.1,
    emissive: 0x0a0a0a
  });
  const torus = new THREE.Mesh(geometry, material);
  scene.add(torus);

  // Particles aura
  const particlesGeom = new THREE.BufferGeometry();
  const count = 600;
  const pos = new Float32Array(count * 3);
  for (let i=0;i<count;i++){
    const r = 2.4 + Math.random()*1.6;
    const theta = Math.random() * Math.PI * 2;
    const phi = (Math.random() - 0.5) * Math.PI;
    pos[i*3] = Math.cos(theta) * Math.cos(phi) * r;
    pos[i*3+1] = Math.sin(phi) * r * 0.5;
    pos[i*3+2] = Math.sin(theta) * Math.cos(phi) * r;
  }
  particlesGeom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particlesMat = new THREE.PointsMaterial({ color: 0xdfe6eb, size: 0.02, opacity: 0.85, transparent: true });
  const particles = new THREE.Points(particlesGeom, particlesMat);
  scene.add(particles);

  function resizeRendererToDisplaySize(renderer) {
    const canvas = renderer.domElement;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const needResize = canvas.width !== width || canvas.height !== height;
    if (needResize) renderer.setSize(width, height, false);
    return needResize;
  }

  function render(time) {
    time *= 0.001;
    resizeRendererToDisplaySize(renderer);
    const canvas = renderer.domElement;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();

    torus.rotation.x = time * 0.13;
    torus.rotation.y = time * 0.25;
    torus.rotation.z = Math.sin(time * 0.7) * 0.2;
    particles.rotation.y = time * 0.05;
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }

  // Set initial canvas size to parent element
  function fitCanvas() {
    const hero = document.querySelector('.hero');
    canvas.width = hero.clientWidth;
    canvas.height = hero.clientHeight;
    renderer.setSize(hero.clientWidth, hero.clientHeight, false);
  }
  window.addEventListener('resize', fitCanvas);
  fitCanvas();
  requestAnimationFrame(render);

})();