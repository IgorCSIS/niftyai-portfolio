// The inspection lamp. The car is stored as layers (reflections, paint response, surface direction,
// distance), so the lamp, the wash swirls and the polishing are worked out live for every pixel.
const VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p*.5+.5; uv.y = 1.-uv.y; gl_Position = vec4(p,0,1); }`;

const COMMON = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv; out vec4 o;
uniform sampler2D tN, tT; uniform vec3 cam, cr, cu, cb; uniform float fx, aspect; uniform vec2 shift;
vec3 oct(vec4 c){ ivec3 b = ivec3(c.rgb*255.+.5); vec2 e = vec2(float(b.r*16+(b.b>>4)), float(b.g*16+(b.b&15)))/4095.*2.-1.;
  vec3 n = vec3(e, 1.-abs(e.x)-abs(e.y)); if(n.z<0.) n.xy = (1.-abs(n.yx))*vec2(n.x>=0.?1.:-1., n.y>=0.?1.:-1.); return normalize(n); }
float dist(vec4 c){ return 2.+8.*(c.r*255.*256.+c.g*255.)/65535.; }
vec3 normalAt(vec2 q){ vec2 s = vec2(textureSize(tN,0)); vec2 x = q*s-.5; ivec2 i = ivec2(floor(x)), m = ivec2(s)-1; vec2 f = fract(x);
  #define G(a,b) oct(texelFetch(tN, clamp(i+ivec2(a,b), ivec2(0), m), 0))
  return normalize(mix(mix(G(0,0),G(1,0),f.x), mix(G(0,1),G(1,1),f.x), f.y)); }
float distAt(vec2 q){ vec2 s = vec2(textureSize(tT,0)); vec2 x = q*s-.5; ivec2 i = ivec2(floor(x)), m = ivec2(s)-1; vec2 f = fract(x);
  #define D(a,b) dist(texelFetch(tT, clamp(i+ivec2(a,b), ivec2(0), m), 0))
  float a=D(0,0),b=D(1,0),c=D(0,1),d=D(1,1); if(max(max(a,b),max(c,d))-min(min(a,b),min(c,d))>.06) return f.y<.5?(f.x<.5?a:b):(f.x<.5?c:d);
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
vec3 ray(vec2 q){ return normalize(((q.x-.5+shift.x)*cr + (.5/aspect-q.y/aspect+shift.y)*cu)/fx - cb); }
`;

const FS = COMMON + `
uniform sampler2D tCoat, tBase, tPaint, tGloss, tAo, tSwirl, tMask;
uniform vec3 paint, lamp, pad, glow; uniform float on, padOn, time, flake, wear, room;
uniform vec4 rect; // part of the picture that is showing
float lin(float c){ return c<=.04045 ? c/12.92 : pow((c+.055)/1.055, 2.4); }
vec3 lin(vec3 c){ return vec3(lin(c.r),lin(c.g),lin(c.b)); }
vec3 film(vec3 x){ x *= .92; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float groove(vec2 q, vec3 a, vec3 b, vec3 H, float w, float env, out float cover){
  vec3 s = texture(tSwirl, q).rgb; vec2 d = s.rg*2.-1.004; float k = length(d); cover = s.b;
  float th = .5*atan(d.y, d.x); vec3 T = cos(th)*a + sin(th)*b; float x = dot(H,T)/w; return k*exp(-x*x)*env; }
void main(){
  vec2 q = rect.xy + uv*rect.zw;
  vec3 V = ray(q); float t = distAt(q); vec3 P = cam + V*t; vec3 N = normalAt(q);
  vec3 coat = lin(texture(tCoat,q).rgb)*4.; float base = lin(texture(tBase,q).r)*4.;
  float isP = texture(tPaint,q).r, isG = texture(tGloss,q).r, ao = texture(tAo,q).r; vec2 out2 = max(-q, q-1.); float outside = max(out2.x, out2.y); bool sky = t>9.5 || outside>0.; bool ground = P.z < -.13;
  float done = texture(tMask, vec2(q.x, 1.-q.y)).r; done = smoothstep(.15,.85,done); float w = wear*(1.-done);
  // wash haze lifts the blacks and softens what the paint reflects
  coat = max(coat-.0025,0.)*room; base = max(base-.002,0.)*room;
  vec3 col = coat*mix(1., mix(1.25,.62,w), isP) + paint*base*mix(1., mix(1.1,.72,w), isP);
  col += isP*w*vec3(.016,.018,.019)*(base*2.+.15);
  float edge = smoothstep(0.,.10,min(rect.x<0. ? q.x : 1., rect.y<0. ? q.y : 1.)); col *= edge; if(outside>0.) col = vec3(0.);
  // the lamp
  vec3 L = lamp-P; float d2 = dot(L,L), d = sqrt(d2); L /= d; vec3 H = normalize(L-V); float nl = max(dot(N,L),0.);
  float fall = on*.30/(d2+.10); float shade = mix(ao, 1., .25);
  if(!sky){
    if(ground) col += vec3(.95,.98,1.)*fall*nl*ao*.012;
    else {
      float nh = clamp(dot(N,H),0.,1.); float ang = acos(nh);
      vec3 R = reflect(V,N); float along = dot(lamp-P,R); float miss = length(P+R*max(along,0.)-lamp);
      float soft = mix(.006,.016,w*isP);
      float disc = (1.-smoothstep(.085-soft,.085+soft,miss))*step(0.,along);
      float fres = .05+.95*pow(1.-clamp(dot(N,-V),0.,1.),5.);
      float shiny = max(isP, isG*.8);
      vec3 lampC = vec3(1.,.985,.95);
      col += lampC*on*shiny*disc*(fres*16.+.9);
      col += lampC*on*shiny*exp(-miss*mix(13.,6.,w*isP))*mix(.10,.26,w*isP)*(fres*3.+.5);
      // colour coat and flake
      col += isP*paint*fall*(nl*.8+ 1.6*pow(nh,24.))*shade;
      float fk = hash(floor(q*vec2(textureSize(tN,0))*1.7)); col += isP*flake*paint*fall*step(.965,fk)*pow(nh,10.)*2.2;
      col += (1.-isP)*vec3(.9,.95,1.)*fall*(nl*.05*(1.-isG) + isG*pow(nh,60.)*.5)*shade;
      // swirls light up only where the groove runs across the lamp
      if(isP*w > .003){
        vec3 up = abs(N.z)>.6 ? vec3(0,1,0) : vec3(0,0,1); vec3 a = normalize(cross(up,N)), b = cross(N,a);
        vec2 m = vec2(dot(P,a),dot(P,b)); vec3 an = abs(N);
        m = an.z>max(an.x,an.y)*.8 ? P.xy : (an.x>an.y ? P.yz : P.xz);
        vec3 ax = an.z>max(an.x,an.y)*.8 ? vec3(1,0,0) : (an.x>an.y ? vec3(0,1,0) : vec3(1,0,0)); vec3 ay = an.z>max(an.x,an.y)*.8 ? vec3(0,1,0) : vec3(0,0,1);
        a = normalize(ax-N*dot(ax,N)); b = normalize(ay-N*dot(ay,N)-a*dot(ay,a));
        float c1,c2; float env = exp(-pow(ang/.34,2.)) + .18*exp(-pow(ang/.75,2.));
        float g = groove(m*.95, a,b,H,.06,env,c1) + .8*groove(m*1.5+.37, a,b,H,.07,env,c2);
        col += isP*w*lampC*fall*g*6.;
        col += isP*w*lampC*fall*(c1+c2)*exp(-pow(ang/.22,2.))*.16;
      }
      // the foam pad
      float r = length(P-pad); float ring = smoothstep(.006,.0,abs(r-.085)) ; float inside = 1.-smoothstep(.080,.088,r);
      float spokes = .5+.5*sin(atan(dot(P-pad,cu),dot(P-pad,cr))*6.+time*22.);
      col = mix(col, col*.45+vec3(.9,.95,.93)*(.05+.10*spokes*smoothstep(.02,.08,r)), padOn*inside*.85) + padOn*ring*vec3(.8,.9,.87)*.8;
    }
  }
  float halo = exp(-pow(length((q-vec2(.60,.40))*vec2(1.,1./aspect*1.9)),2.)*9.);
  if(sky) col += glow*halo*.10;
  if(rect.x<0.) col *= smoothstep(0.,.16,q.x); // the floor fades out before the picture ends
  col = film(col); col = pow(col, vec3(1./2.2));
  col += (hash(gl_FragCoord.xy+fract(time))-.5)/255.*1.6;
  o = vec4(col,1.);
}`;

const BRUSH = COMMON + `uniform vec3 pad; uniform float size, amount, sweep;
void main(){ vec2 q = vec2(uv.x, uv.y); float t = distAt(q); vec3 P = cam+ray(q)*t; float k = (1.-smoothstep(size*.55,size,length(P-pad)))*amount;
  if(sweep>-9.) k = smoothstep(.0,.25, sweep-P.y); o = vec4(k,0,0,1); }`;
const COUNT = COMMON + `uniform sampler2D tMask, tPaint; void main(){ float p = texture(tPaint,uv).r; o = vec4(smoothstep(.15,.85,texture(tMask,vec2(uv.x,1.-uv.y)).r)*p, p, 0, 1); }`;

export async function createLamp(canvas, views, opts = {}) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('no webgl2');
  const program = fs => {
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(pr, sh);
    }
    gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    const u = {}; const n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(pr, i); u[a.name] = gl.getUniformLocation(pr, a.name); }
    return { pr, u };
  };
  const main = program(FS), brush = program(BRUSH), count = program(COUNT);
  const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const load = async src => { const im = new Image(); im.src = src; await im.decode(); return im; };
  const tex = (im, o = {}) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    const f = o.exact ? gl.NEAREST : gl.LINEAR, w = o.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, o.repeat ? gl.LINEAR_MIPMAP_LINEAR : f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
    if (o.repeat) { gl.generateMipmap(gl.TEXTURE_2D); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
    return t;
  };
  const target = (w, h) => {
    const t = tex(new ImageData(w, h)), f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f, w, h };
  };
  const swirl = tex(await load(opts.swirl), { repeat: true });
  const cache = {};
  async function view(name) {
    if (cache[name]) return cache[name];
    const c = views[name], L = ['coat', 'base', 'n', 't', 'paint', 'gloss', 'ao'];
    const im = await Promise.all(L.map(k => load(`${opts.path}${name}-${k}.webp`)));
    const v = { cam: c, im: Object.fromEntries(L.map((k, i) => [k, im[i]])) };
    v.tex = Object.fromEntries(L.map((k, i) => [k, tex(im[i], { exact: k === 'n' || k === 't' })]));
    v.mask = target(Math.round(c.aspect >= 1 ? 800 : 800 * c.aspect), Math.round(c.aspect >= 1 ? 800 / c.aspect : 800));
    // a copy the pointer can read
    const px = k => { const cv = document.createElement('canvas'); cv.width = im[L.indexOf(k)].width; cv.height = im[L.indexOf(k)].height; const x = cv.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); x.drawImage(im[L.indexOf(k)], 0, 0); return x.getImageData(0, 0, cv.width, cv.height); };
    v.N = px('n'); v.T = px('t'); return cache[name] = v;
  }
  const small = target(64, 64);
  let V, rect = [0, 0, 1, 1], scale = 1;
  const S = { paint: [0, .06, .05], glow: [0, .06, .05], flake: 1, lamp: [0, 0, 2], pad: [0, 0, 9], on: 0, padOn: 0, wear: 1, room: .55, time: 0 };
  const common = (p, v) => {
    gl.useProgram(p.pr); const c = v.cam, u = p.u;
    gl.uniform3fv(u.cam, c.cam); gl.uniform3fv(u.cr, c.r); gl.uniform3fv(u.cu, c.u); gl.uniform3fv(u.cb, c.b);
    gl.uniform1f(u.fx, c.fx); gl.uniform1f(u.aspect, c.aspect); gl.uniform2f(u.shift, c.shx, c.shy);
    let i = 0; const bind = (n, t) => { if (u[n] === undefined) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[n], i++); };
    bind('tN', v.tex.n); bind('tT', v.tex.t); return bind;
  };
  const add = (a, b, k = 1) => a.map((x, i) => x + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const norm = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); };

  const api = {
    state: S, gl,
    async use(name) { V = await view(name); api.view = name; },
    // cover the canvas with the picture, keeping the focus point in sight
    fit(fx = .5, fy = .5, zoom = 1, drop = 0) {
      const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, opts.maxDpr || 1.5) * scale;
      const W = Math.round(w * dpr), H = Math.round(h * dpr); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      const a = w / h, b = V.cam.aspect; const rw = (a > b ? 1 : a / b) * zoom, rh = (a > b ? b / a : 1) * zoom;
      rect = [(1 - rw) * fx, (1 - rh) * fy - drop, rw, rh];
    },
    setScale(s) { scale = s; },
    toScreen([x, y]) { return [(x - rect[0]) / rect[2], (y - rect[1]) / rect[3]]; },
    // what is under a point of the canvas (0..1)
    at(x, y) {
      const qx = rect[0] + x * rect[2], qy = rect[1] + y * rect[3], c = V.cam; if (qx < 0 || qy < 0 || qx > 1 || qy > 1) return null;
      const g = (I, f) => { const i = Math.min(I.width - 1, qx * I.width | 0), j = Math.min(I.height - 1, qy * I.height | 0), k = (j * I.width + i) * 4; return f(I.data[k], I.data[k + 1], I.data[k + 2]); };
      const t = g(V.T, (a, b) => 2 + 8 * (a * 256 + b) / 65535); if (t > 9.5) return null;
      let n = g(V.N, (r, gg, b) => { const e = [(r * 16 + (b >> 4)) / 4095 * 2 - 1, (gg * 16 + (b & 15)) / 4095 * 2 - 1]; let z = 1 - Math.abs(e[0]) - Math.abs(e[1]), [a, d] = e; if (z < 0) { a = (1 - Math.abs(e[1])) * (e[0] >= 0 ? 1 : -1); d = (1 - Math.abs(e[0])) * (e[1] >= 0 ? 1 : -1); } return norm([a, d, z]); });
      const dx = (qx - .5 + c.shx) / c.fx, dy = (.5 / c.aspect - qy / c.aspect + c.shy) / c.fx;
      const d = norm([0, 1, 2].map(i => dx * c.r[i] + dy * c.u[i] - c.b[i])), P = add(c.cam, d, t); if (P[2] < -.13) return null;
      return { P, N: n, R: add(d, n, -2 * dot(d, n)) };
    },
    polish(P, size = .15, amount = .5) { stamp(P, size, amount, -99); },
    sweepTo(y) { stamp([0, 0, 9], .1, 0, y); },
    reset() { for (const v of Object.values(cache)) { gl.bindFramebuffer(gl.FRAMEBUFFER, v.mask.f); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); } },
    corrected() {
      gl.bindFramebuffer(gl.FRAMEBUFFER, small.f); gl.viewport(0, 0, 64, 64); const b = common(count, V); b('tMask', V.mask.t); b('tPaint', V.tex.paint); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const d = new Uint8Array(64 * 64 * 4); gl.readPixels(0, 0, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, d); let a = 0, n = 0; for (let i = 0; i < d.length; i += 4) { a += d[i]; n += d[i + 1]; } return n ? a / n : 0;
    },
    draw() {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); const b = common(main, V), u = main.u, t = V.tex;
      b('tCoat', t.coat); b('tBase', t.base); b('tPaint', t.paint); b('tGloss', t.gloss); b('tAo', t.ao); b('tSwirl', swirl); b('tMask', V.mask.t);
      gl.uniform4fv(u.rect, rect); for (const k of ['paint', 'lamp', 'pad', 'glow']) gl.uniform3fv(u[k], S[k]); for (const k of ['on', 'padOn', 'time', 'flake', 'wear', 'room']) gl.uniform1f(u[k], S[k]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
  function stamp(P, size, amount, sweep) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, V.mask.f); gl.viewport(0, 0, V.mask.w, V.mask.h); common(brush, V); const u = brush.u;
    gl.uniform3fv(u.pad, P); gl.uniform1f(u.size, size); gl.uniform1f(u.amount, amount); gl.uniform1f(u.sweep, sweep);
    gl.enable(gl.BLEND); if (sweep > -9) { gl.blendEquation(gl.MAX); } else { gl.blendEquation(gl.FUNC_ADD); } gl.blendFunc(gl.ONE, gl.ONE);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD);
  }
  return api;
}
