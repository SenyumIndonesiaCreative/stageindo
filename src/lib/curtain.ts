/**
 * A velvet stage curtain, drawn by the graphics card. The cloth is a height map of folds that
 * bunch together as a panel opens; a row of springs lets the pointer brush waves through it.
 */
const VERTEX = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize; uniform float uTime, uOpen, uSplit, uPeek, uFolds;
uniform vec2 uPointer; uniform float uGlow; uniform float uWave[33];
out vec4 color;

float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
float hash2(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }
float noise(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(hash(i),hash(i+1.),f); }
float noise2(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y); }
float wave(float x){ float k=clamp(x,0.,.9999)*32.; int i=int(k); return mix(uWave[i],uWave[i+1],smoothstep(0.,1.,fract(k))); }

// Height of the cloth. s runs along the cloth, y from the rail (0) to the floor (1).
float cloth(float s, float y, float seed){
  float drift = (noise2(vec2(s*.55+seed, y*1.3+seed))-.5)*.55*y*(1.-.6*min(uOpen,1.));
  float q = s + drift + (noise(s*.42+seed)-.5)*1.7;
  float ridge = .5+.5*cos(q*6.2831853);
  float size = .55+.45*noise(floor(q+.5)*1.7+seed);
  float fine = .5+.5*cos(q*6.2831853*2.7+noise(s*.8+seed*3.)*7.);
  return pow(ridge,.82)*size + fine*.13*(.4+.6*y);
}

void main(){
  vec2 uv = vec2(gl_FragCoord.x, uSize.y-gl_FragCoord.y)/uSize;
  float aspect = uSize.x/uSize.y, y = uv.y;
  // The floor end of the cloth trails behind the rail while the curtain travels.
  float travel = sin(3.14159*clamp(uOpen,0.,1.));
  float o = clamp(uOpen*1.12 - travel*.13*pow(y,1.6), 0., 1.12);
  float peek = uPeek*exp(-pow((y-uPointer.y)/.34,2.))*(.35+.65*y);
  float hang = (.004*sin(y*7.+uTime*.5)+.003*sin(y*15.-uTime*.3))*y;
  float leftEdge = uSplit*(1.-o) - peek/aspect + hang;
  float rightEdge = 1.-(1.-uSplit)*(1.-o) + peek/aspect + hang*.7;
  if(uOpen<.001 && uPeek<.001){ leftEdge = uSplit+hang; rightEdge = leftEdge; }
  bool left = uv.x < leftEdge, right = uv.x >= rightEdge;

  if(!left && !right){
    float a = min(uv.x-leftEdge, rightEdge-uv.x)*aspect;
    color = vec4(.035,.008,.006,1.)*(.86*exp(-a*13.))*step(0.,a);
    return;
  }
  float full = left ? uSplit : 1.-uSplit;
  float edge = left ? leftEdge : 1.-rightEdge;
  float width = max(full*mix(1.,.42,min(o,1.)) - peek/aspect*.9, .02);
  float along = ((left?uv.x:1.-uv.x)-(edge-width))/width;
  float folds = full*aspect*uFolds, seed = left?3.:41.;
  float push = wave(uv.x)*(.12+.88*y)*(left?1.:-1.);
  float s = along*folds + push + sin(uTime*.42+along*5.+y*2.)*.035*y;

  float e = .0035, k = folds/width/aspect;           // k: folds per unit of height, tighter when gathered
  float h = cloth(s,y,seed);
  float dx = (cloth(s+e*k*.6,y,seed)-cloth(s-e*k*.6,y,seed))/(1.2*e)*(left?1.:-1.);
  float dy = (cloth(s,y+e,seed)-cloth(s,y-e,seed))/(2.*e);
  vec3 n = normalize(vec3(-dx*.085,-dy*.05,1.));

  vec2 at = vec2(uv.x*aspect,y), to = vec2(uPointer.x*aspect,uPointer.y)-at;
  vec3 key = normalize(vec3(-.62,-.42,.66));
  float lit = max(dot(n,key),0.);
  float spot = exp(-dot(to,to)*3.2)*uGlow;
  float spotLit = max(dot(n,normalize(vec3(to*1.1,.55))),0.);
  float rim = pow(1.-n.z,1.7);                      // velvet shines where it turns away
  float depth = smoothstep(-.05,.95,h);
  float fall = mix(.38,1.,smoothstep(0.,.42,y))*mix(1.,.72,smoothstep(.72,1.,y));
  float sweep = .62+.38*exp(-pow((uv.x-.3)/.42,2.));

  vec3 deep = vec3(.052,.007,.006), body = vec3(.40,.030,.030), sheen = vec3(.95,.30,.24);
  vec3 c = deep + body*(lit*.72+.07)*mix(.22,1.,depth)*fall*sweep;
  c += sheen*rim*lit*.42*mix(.35,1.,depth)*fall*sweep;
  c += (body*.95+sheen*rim*.5)*spot*spotLit*mix(.3,1.,depth);
  float nap = hash2(floor(gl_FragCoord.xy))-.5;
  float brushed = noise2(vec2(s*26.,y*7.+seed))-.5;
  c *= 1.+nap*.13+brushed*.13;
  // The hem rolls inward and carries a line of cord.
  float hem = (1.-along)*width*aspect;
  c *= mix(.3,1.,smoothstep(0.,.045,hem+ (1.-smoothstep(0.,.02,max(o,peek)))));
  float cord = smoothstep(.0085,.007,hem)*smoothstep(.001,.0025,hem)*smoothstep(0.,.02,max(o,peek*4.));
  float twist = .55+.45*sin((y*uSize.y+hem*uSize.y*1.4)*.75);
  c = mix(c, vec3(.86,.58,.46)*(.35+.6*twist)*mix(.6,1.,fall), cord);
  color = vec4(pow(c,vec3(.94)),1.);
}`;

const POINTS = 33;

export interface CurtainState {
  /** 0 closed, 1 fully open. */
  open: number;
  /** Where the two panels meet, 0 to 1 from the left. */
  split: number;
  /** Half width of the gap at the pointer, in screen heights. */
  peek: number;
}

export class Curtain {
  private gl: WebGL2RenderingContext;
  private at: Record<string, WebGLUniformLocation | null> = {};
  private offset = new Float32Array(POINTS);
  private speed = new Float32Array(POINTS);
  private pointer = { x: 0.6, y: 0.34, tx: 0.6, ty: 0.34, glow: 0.55 };
  private now: CurtainState = { open: 0, split: 0.68, peek: 0 };
  private last = 0;
  private clock = 0;
  private quality = 1;
  private slow = 0;

  static create(canvas: HTMLCanvasElement): Curtain | null {
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return null;
    try {
      return new Curtain(canvas, gl);
    } catch {
      return null;
    }
  }

  private constructor(private canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
    this.gl = gl;
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'curtain');
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    for (const name of ['uSize', 'uTime', 'uOpen', 'uSplit', 'uPeek', 'uFolds', 'uPointer', 'uGlow', 'uWave'])
      this.at[name] = gl.getUniformLocation(program, name);
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    // Folds are soft, so the largest screens are drawn a little below their own resolution.
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2_600_000 / Math.max(1, w * h))) * this.quality;
    const width = Math.max(1, Math.round(w * ratio));
    const height = Math.max(1, Math.round(h * ratio));
    if (this.canvas.width === width && this.canvas.height === height) return;
    this.canvas.width = width;
    this.canvas.height = height;
    this.gl.viewport(0, 0, width, height);
  }

  /** The pointer has moved to x, y (0 to 1 across the curtain): brush the cloth along with it. */
  brush(x: number, y: number) {
    const push = Math.max(-0.12, Math.min(0.12, x - this.pointer.tx));
    this.pointer.tx = x;
    this.pointer.ty = y;
    for (let i = 0; i < POINTS; i += 1) {
      const d = (i / (POINTS - 1) - x) / 0.07;
      this.speed[i] -= push * 95 * Math.exp(-d * d);
    }
  }

  /** Draws one frame on the way to the wanted state. */
  draw(time: number, want: CurtainState, stiffness = 9) {
    // On a slow graphics card the cloth is drawn smaller instead of stuttering.
    const gap = time - this.last;
    if (this.last && gap < 250) this.slow = Math.max(0, this.slow + (gap > 26 ? 1 : -2));
    if (this.slow > 45 && this.quality > 0.5) {
      this.quality *= 0.75;
      this.slow = 0;
      this.resize();
    }
    const dt = Math.min(0.04, this.last ? (time - this.last) / 1000 : 0.016);
    this.last = time;
    this.clock += dt;
    const ease = 1 - Math.exp(-stiffness * dt);
    const before = this.now.open;
    this.now.open += (want.open - this.now.open) * ease;
    this.now.split += (want.split - this.now.split) * (1 - Math.exp(-3.2 * dt));
    this.now.peek += (want.peek - this.now.peek) * (1 - Math.exp(-5 * dt));
    this.pointer.x += (this.pointer.tx - this.pointer.x) * (1 - Math.exp(-7 * dt));
    this.pointer.y += (this.pointer.ty - this.pointer.y) * (1 - Math.exp(-7 * dt));

    const drag = (this.now.open - before) * 14;
    const steps = 3;
    const h = dt / steps;
    for (let step = 0; step < steps; step += 1) {
      for (let i = 0; i < POINTS; i += 1) {
        const l = this.offset[Math.max(0, i - 1)];
        const r = this.offset[Math.min(POINTS - 1, i + 1)];
        const x = this.offset[i];
        this.speed[i] += (420 * (l + r - 2 * x) - 26 * x - 3.4 * this.speed[i]) * h;
      }
      for (let i = 0; i < POINTS; i += 1) this.offset[i] = Math.max(-1.1, Math.min(1.1, this.offset[i] + this.speed[i] * h));
    }
    for (let i = 0; i < POINTS; i += 1) this.speed[i] += drag * Math.sin(i * 1.3) * 0.5;

    const { gl, at, now } = this;
    gl.uniform2f(at.uSize, this.canvas.width, this.canvas.height);
    gl.uniform1f(at.uTime, this.clock);
    gl.uniform1f(at.uOpen, now.open);
    gl.uniform1f(at.uSplit, now.split);
    gl.uniform1f(at.uPeek, now.peek);
    gl.uniform1f(at.uFolds, 7.5);
    gl.uniform2f(at.uPointer, this.pointer.x, this.pointer.y);
    gl.uniform1f(at.uGlow, this.pointer.glow);
    gl.uniform1fv(at.uWave, this.offset);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return now;
  }
}
