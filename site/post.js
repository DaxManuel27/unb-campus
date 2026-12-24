// Final picture: ambient occlusion from the depth buffer, then exposure, tone curve and sRGB in one pass.
import * as THREE from 'three';

// photographic curve: filmic shoulder and toe, colours kept a little richer than neutral
export const TONE = `
vec3 photoTone(vec3 c){c=max(c,0.);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,.93),0.);
  vec3 a=c*(c*2.51+.03)/(c*(c*2.43+.59)+.14);return clamp(a,0.,1.);}`;

const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post {
  constructor(ren) {
    this.r = ren; this.ok = ren.capabilities.isWebGL2 && !!ren.extensions.get('EXT_color_buffer_float') | !!ren.extensions.get('EXT_color_buffer_half_float');
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc.add(this.q);
    const M = (f, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
    const LIN = 'uniform vec4 nf;float lz(float d){return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}';
    this.u = { tD: { value: null }, tC: { value: null }, tA: { value: null }, nf: { value: new THREE.Vector4() }, pr: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() }, fs: { value: new THREE.Vector2() }, ex: { value: 1 }, st: { value: 1 } };
    this.ao = M(`varying vec2 v;uniform sampler2D tD;uniform vec2 pr,px;${LIN}
      uniform vec2 fs;vec3 P(vec2 u){u=(floor(u*fs)+.5)/fs;float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)*pr*z,z);}
      void main(){vec3 p=P(v);if(p.z>85.){gl_FragColor=vec4(1.,0.,0.,1.);return;}
        vec3 r=P(v+vec2(px.x,0.)),l=P(v-vec2(px.x,0.)),t=P(v+vec2(0.,px.y)),b=P(v-vec2(0.,px.y));
        vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(t.z-p.z)<abs(p.z-b.z)?t-p:p-b;vec3 n=cross(dy,dx);n/=max(length(n),1e-9);
        float R=mix(.55,1.6,smoothstep(3.,30.,p.z)),sr=clamp(R/(p.z*pr.y*2.),px.y*3.,.16),o=0.;vec2 g4=mod(floor(gl_FragCoord.xy),4.);float a=(g4.x*4.+g4.y+.5)/16.*6.2832;
        for(int i=0;i<10;i++){float k=(float(i)+.6)/10.,g=a+float(i)*2.39996;vec2 q=v+vec2(cos(g)*pr.y/pr.x,sin(g))*sr*k;vec3 d=P(q)-p;float e=max(length(d),1e-5);o+=max(0.,dot(d/e,n)-.12-.004*p.z)*smoothstep(1.,.3,e/(R*1.4));}
        o=clamp(1.-o*.26,0.,1.);gl_FragColor=vec4(mix(o,1.,smoothstep(40.,85.,p.z)),0.,0.,1.);}`, this.u);
    this.fin = M(`varying vec2 v;uniform sampler2D tC,tD,tA;uniform vec2 px;uniform float ex,st;${LIN}${TONE}
      void main(){vec3 c=texture2D(tC,v).rgb;if(st>0.){float z=lz(texture2D(tD,v).r),s=0.,w=0.;
        for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 u=v+(vec2(float(i),float(j))-1.5)*px;float d=lz(texture2D(tD,u).r),k=1./(.02*z+abs(d-z)*3.+.001);s+=texture2D(tA,u).r*k;w+=k;}
        float a=s/w,l=dot(c,vec3(.33));a=mix(a,1.,.45*smoothstep(.25,.9,l*ex));c*=mix(vec3(1.),mix(vec3(a),vec3(1.),vec3(.06,.03,.0)*(1.-a)),st);}
        c=photoTone(c*ex);gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,.0031308),vec3(1./2.4))-.055,step(.0031308,c)),1.);
        gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}`, this.u);
  }
  size() {
    const s = this.r.getDrawingBufferSize(new THREE.Vector2()), w = s.x, h = s.y; if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.rt?.dispose(); this.rt?.depthTexture.dispose(); this.ra?.dispose();
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.rt.depthTexture = new THREE.DepthTexture(w, h); this.rt.depthTexture.minFilter = this.rt.depthTexture.magFilter = THREE.NearestFilter;
    this.ra = new THREE.WebGLRenderTarget(w >> 1, h >> 1, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.u.px.value.set(2 / w, 2 / h); this.u.fs.value.set(w, h);
  }
  render(scene, cam) {
    const r = this.r, u = this.u, inf = r.info; this.size(); inf.autoReset = false; inf.reset();
    r.setRenderTarget(this.rt); r.render(scene, cam);
    const t = Math.tan(cam.fov * Math.PI / 360); u.pr.value.set(t * cam.aspect, t); u.nf.value.set(cam.near, cam.far, 0, 0); u.tC.value = this.rt.texture; u.tD.value = this.rt.depthTexture; u.ex.value = r.toneMappingExposure;
    this.q.material = this.ao; u.tA.value = null; r.setRenderTarget(this.ra); r.render(this.sc, this.cam);
    u.tA.value = this.ra.texture; this.q.material = this.fin; r.setRenderTarget(null); r.render(this.sc, this.cam); inf.autoReset = true;
  }
}

/* Two shadow maps for the one sun: directional light 0 is sharp and close, light 1 (black) covers the wide area. */
export function sunShadows() {
  const C = THREE.ShaderChunk, a = C.lights_fragment_begin, i = a.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'), j = a.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');
  if (i < 0 || j < 0) return console.warn('light chunk changed');
  C.lights_fragment_begin = a.slice(0, i) + `
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  getDirectionalLightInfo( directionalLights[ 0 ], directLight );
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
  if ( receiveShadow ) {
    vec3 sc = abs( vDirectionalShadowCoord[ 0 ].xyz - .5 ), sw = abs( vDirectionalShadowCoord[ 1 ].xyz - .5 );
    float nr = smoothstep( .5, .44, max( sc.x, max( sc.y, sc.z ) ) ), wd = smoothstep( .5, .46, max( sw.x, max( sw.y, sw.z ) ) ), sn = 1., sf = 1.;
    DirectionalLightShadow q0 = directionalLightShadows[ 0 ], q1 = directionalLightShadows[ 1 ];
    if ( nr > 0. ) sn = getShadow( directionalShadowMap[ 0 ], q0.shadowMapSize, q0.shadowIntensity, q0.shadowBias, q0.shadowRadius, vDirectionalShadowCoord[ 0 ] );
    if ( nr < 1. ) sf = mix( 1., getShadow( directionalShadowMap[ 1 ], q1.shadowMapSize, q1.shadowIntensity, q1.shadowBias, q1.shadowRadius, vDirectionalShadowCoord[ 1 ] ), wd );
    directLight.color *= mix( sf, sn, nr );
  }
  #endif
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
` + a.slice(j);
}
