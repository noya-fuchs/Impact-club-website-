// כדור הארץ: משולש אחד ושיידר, בלי ספרייה חיצונית.
{
const box = document.getElementById('globe'), cv = document.createElement('canvas');
const gl = cv.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
if (gl) {
  const vs = `#version 300 es
  in vec2 a;out vec2 p;void main(){p=a*1.08;gl_Position=vec4(a,0,1);}`;
  const fs = `#version 300 es
  precision highp float;in vec2 p;out vec4 o;uniform sampler2D map;uniform vec2 rot;uniform float px,t;
  float h(vec3 q){q=fract(q*.3183+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
  float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fbm(vec3 q){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(q);q=q*2.03+7.1;a*=.52;}return s;}
  void main(){
    float r=length(p),A=1.-smoothstep(1.-px,1.+px,r);
    float halo=(1.-smoothstep(.98,1.075,r))*.42;
    vec3 N=vec3(p,sqrt(max(0.,1.-r*r)));
    float c=cos(rot.x),s=sin(rot.x);vec3 q=vec3(N.x,N.y*c+N.z*s,-N.y*s+N.z*c);
    c=cos(rot.y);s=sin(rot.y);q=vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c);
    vec2 uv=vec2(atan(q.x,q.z)/6.28318+.5,asin(clamp(q.y,-1.,1.))/3.14159+.5);
    float u2=fract(uv.x+.5);vec2 dx=dFdx(uv),dy=dFdy(uv);
    if(abs(dFdx(u2))<abs(dx.x))dx.x=dFdx(u2);if(abs(dFdy(u2))<abs(dy.x))dy.x=dFdy(u2);
    vec3 e=textureGrad(map,uv,dx,dy).rgb;
    e=pow(e,vec3(.74))*1.12;
    vec3 w=q*vec3(2.3,3.6,2.3)+vec3(t*.012,0,0);w+=.9*vec3(fbm(w+3.),fbm(w+9.),fbm(w+17.));
    float k=smoothstep(.53,.78,fbm(w*1.15));
    vec3 L=normalize(vec3(.45,.55,.8));float d=dot(N,L);
    vec3 col=mix(e,vec3(.97,.985,1.),k*.82);
    col*=mix(vec3(.24,.32,.55),vec3(1.09,1.07,1.03),smoothstep(-.35,.8,d));
    float sea=smoothstep(.02,.16,e.b-e.r);
    col+=sea*(1.-k)*.28*pow(max(0.,dot(reflect(-L,N),vec3(0,0,1))),22.);
    col+=vec3(.36,.6,.95)*pow(1.-N.z,3.2)*.75;
    vec4 g=vec4(vec3(.86,.94,1.)*halo,halo);
    o=mix(g,vec4(min(col,1.),1.),A);}`;
  const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(pr));
  else {
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), uR = U('rot'), uP = U('px'), uT = U('t');
    const HOME = [.5, .55];              // ישראל במרכז
    let yaw = HOME[1], tilt = HOME[0], my = 0, mx = 0, spin = 0, drag = null, seen = true, raf = 0, last = 0, still = 0;
    const im = new Image();
    im.onload = () => {
      const max = gl.getParameter(gl.MAX_TEXTURE_SIZE); let src = im;
      if (im.width > max) { src = document.createElement('canvas'); src.width = max; src.height = max / 2; src.getContext('2d').drawImage(im, 0, 0, max, max / 2); }
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      box.append(cv); box.classList.add('gl'); go();
    };
    // דרך blob, כדי ש-WebGL יורשה להשתמש בתמונה גם בתוך מסגרת מבודדת
    fetch('media/earth.jpg').then(r => r.ok ? r.blob() : Promise.reject()).then(b => { im.src = URL.createObjectURL(b); }).catch(() => { im.src = 'media/earth.jpg'; });
    const go = () => { if (!raf && seen && box.classList.contains('gl')) { last = performance.now(); raf = requestAnimationFrame(draw); } };
    function draw(now) {
      raf = 0; const dt = Math.min(.05, (now - last) / 1000); last = now;
      const S = Math.round(Math.min(1300, cv.clientWidth * Math.min(devicePixelRatio, 2)));
      if (cv.width !== S) { cv.width = cv.height = S; gl.viewport(0, 0, S, S); }
      if (!calm && !drag) spin -= dt * .05;                      // סיבוב איטי תמידי
      const k = 1 - Math.exp(-dt * 6), ty = HOME[1] + spin + mx, tx = Math.max(-1.2, Math.min(1.2, HOME[0] + my));
      yaw += (ty - yaw) * k; tilt += (tx - tilt) * k;
      gl.uniform2f(uR, tilt, yaw); gl.uniform1f(uP, 2.16 / S); gl.uniform1f(uT, calm ? 0 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    }
    // העכבר מסובב את הכדור בכל אזור הפתיחה, וגרירה מסובבת חופשי
    document.getElementById('hero').addEventListener('pointermove', e => {
      if (drag) { spin -= (e.clientX - drag[0]) / box.clientWidth * 3; my = Math.max(-1.5, Math.min(.7, my + (e.clientY - drag[1]) / box.clientWidth * 2)); drag = [e.clientX, e.clientY]; return; }
      if (e.pointerType === 'touch') return;
      mx = -(e.clientX / innerWidth - .5) * 4.4; my = (e.clientY / innerHeight - .5) * .9;
    });
    box.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); });
    const end = () => { drag = null; };
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
    const seeGlobe = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) go(); else { cancelAnimationFrame(raf); raf = 0; } });
    seeGlobe.observe(box);
  }
}
}
