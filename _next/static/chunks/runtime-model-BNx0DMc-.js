import{$ as e,$r as t,$t as n,Ai as r,At as i,Ci as a,Cn as o,Cr as s,Ct as c,Di as l,Dn as u,Dr as d,Dt as f,Ei as p,En as m,Et as h,F as g,Fn as _,Fr as v,Ft as y,G as b,Gn as x,Gr as S,Gt as C,Ht as w,I as T,In as E,Ir as D,It as O,Jr as k,Jt as A,Kn as j,Kr as M,Kt as ee,L as N,Ln as te,Lt as P,Mi as ne,Mn as re,Mt as ie,N as F,Ni as ae,Nn as I,Nt as oe,O as L,On as R,Or as se,Ot as ce,P as le,Pn as ue,Pt as de,Q as fe,Qr as pe,Qt as me,Rn as he,Rr as ge,Si as _e,Sn as ve,Sr as ye,St as be,Ti as xe,Tn as Se,Tr as Ce,Tt as we,Vn as Te,Vt as z,Wr as B,Wt as Ee,X as De,Xr as Oe,Xt as V,Y as ke,Yr as H,Yt as U,Z as Ae,Zr as je,Zt as Me,_i as Ne,_n as W,_t as G,an as Pe,at as Fe,bi as K,bn as Ie,bt as Le,ci as Re,cn as ze,ct as Be,di as q,dn as Ve,dt as He,en as Ue,et as We,fi as Ge,ft as Ke,gi as qe,gn as J,gt as Je,hi as Ye,hn as Y,ht as Xe,ii as Ze,in as Qe,ji as $e,jn as et,jt as tt,ki as nt,kn as rt,kr as it,kt as at,li as ot,ln as st,lt as ct,mi as lt,mn as X,ni as ut,nn as dt,nt as ft,oi as pt,on as mt,ot as ht,pi as gt,pn as _t,q as vt,rn as yt,rt as bt,si as xt,sn as St,ti as Ct,tn as wt,tt as Tt,ui as Et,un as Dt,ut as Ot,vi as kt,vn as At,vt as jt,wi as Mt,wn as Nt,wr as Pt,wt as Ft,xi as It,xn as Lt,xt as Rt,yi as zt,yn as Bt,yt as Vt,zn as Ht,zt as Ut}from"./selection-BI_rzq0M.js";function Wt(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Gt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Kt={basic:{uniforms:Mt([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:Mt([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:Mt([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:Mt([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:Mt([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new G(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:Mt([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:Mt([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:Mt([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:Mt([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:Mt([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:Mt([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:Mt([Q.common,Q.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:Mt([Q.lights,Q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};Kt.physical={uniforms:Mt([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var qt={r:0,b:0,g:0},Jt=new J,Yt=new Y;Yt.set(-1,0,0,0,1,0,0,0,1);function Xt(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new W(new Ot(1,1,1),new ge({name:`BackgroundCubeMaterial`,uniforms:Ne(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yt),l.material.toneMapped=jt.getTransfer(i.colorSpace)!==D,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new I(2,2),new ge({name:`BackgroundMaterial`,uniforms:Ne(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=jt.getTransfer(i.colorSpace)!==D,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(qt,_e(e)),n.buffers.color.setClear(qt.r,qt.g,qt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Zt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function $t(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(p(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&p(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function en(e){let t=this,n=null,r=0,i=!1,a=!1,o=new re,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tn=4,nn=[.125,.215,.35,.446,.526,.582],rn=20,an=256,on=new rt,sn=new G,cn=null,ln=0,un=0,dn=!1,fn=new q,pn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fn}=i;cn=this._renderer.getRenderTarget(),ln=this._renderer.getActiveCubeFace(),un=this._renderer.getActiveMipmapLevel(),dn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(cn,ln,un),this._renderer.xr.enabled=dn,e.scissorTest=!1,gn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cn=this._renderer.getRenderTarget(),ln=this._renderer.getActiveCubeFace(),un=this._renderer.getActiveMipmapLevel(),dn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:w,format:x,colorSpace:ze,depthBuffer:!1},r=hn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hn(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=mn(r)),this._blurMaterial=vn(r,e,t),this._ggxMaterial=_n(r,e,t)}return r}_compileMaterial(e){let t=new W(new Ke,e);this._renderer.compile(t,on)}_sceneToCubeUV(e,t,n,r,i){let a=new et(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(sn),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new W(new Ot,new At({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(sn),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;gn(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;gn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,on)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-tn?n-d+tn:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,gn(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,on),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,gn(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,on)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&K(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,m=i/f,h=isFinite(i)?1+Math.floor(3*m):rn;h>rn&&p(`sigmaRadians, ${i}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${rn}`);let g=[],_=0;for(let e=0;e<rn;++e){let t=e/m,n=Math.exp(-t*t/2);g.push(n),e===0?_+=n:e<h&&(_+=2*n)}for(let e=0;e<g.length;e++)g[e]=g[e]/_;u.envMap.value=e.texture,u.samples.value=h,u.weights.value=g,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=f,u.mipInt.value=v-n;let y=this._sizeLods[r];gn(t,3*y*(r>v-tn?r-v+tn:0),4*(this._cubeSize-y),3*y,2*y),s.setRenderTarget(t),s.render(l,on)}};function mn(e){let t=[],n=[],r=[],i=e,a=e-tn+1+nn.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-tn?s=nn[o-e+tn-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Ke;h.setAttribute(`position`,new He(f,3)),h.setAttribute(`uv`,new He(p,2)),h.setAttribute(`faceIndex`,new He(m,1)),r.push(new W(h,null)),i>tn&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function hn(e,t,n){let r=new Ye(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function gn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _n(e,t,n){return new ge({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:an,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vn(e,t,n){let r=new Float32Array(rn),i=new q(0,1,0);return new ge({name:`SphericalGaussianBlur`,defines:{n:rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yn(){return new ge({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bn(){return new ge({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Sn=class extends Ye{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ot(5,5,5),i=new ge({name:`CubemapFromEquirect`,uniforms:Ne(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Pe),new Vt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Cn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Sn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new pn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new pn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function wn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&l(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tn(e,n,r,i){let a={},o=new WeakMap;function s(e){let t=e.target;t.index!==null&&n.remove(t.index);for(let e in t.attributes)n.remove(t.attributes[e]);t.removeEventListener(`dispose`,s),delete a[t.id];let c=o.get(t);c&&(n.remove(c),o.delete(t)),i.releaseStatesOfGeometry(t),t.isInstancedBufferGeometry===!0&&delete t._maxInstanceCount,r.memory.geometries--}function c(e,t){return a[t.id]===!0?t:(t.addEventListener(`dispose`,s),a[t.id]=!0,r.memory.geometries++,t)}function l(t){let r=t.attributes;for(let t in r)n.update(r[t],e.ARRAY_BUFFER)}function u(e){let r=[],i=e.index,a=e.attributes.position,s=0;if(a===void 0)return;if(i!==null){let e=i.array;s=i.version;for(let t=0,n=e.length;t<n;t+=3){let n=e[t+0],i=e[t+1],a=e[t+2];r.push(n,i,i,a,a,n)}}else{let e=a.array;s=a.version;for(let t=0,n=e.length/3-1;t<n;t+=3){let e=t+0,n=t+1,i=t+2;r.push(e,n,n,i,i,e)}}let c=new(a.count>=65535?t:pe)(r,1);c.version=s;let l=o.get(e);l&&n.remove(l),o.set(e,c)}function d(e){let t=o.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&u(e)}else u(e);return o.get(e)}return{get:c,update:l,getWireframeAttribute:d}}function En(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Dn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function On(e,t,n){let r=new WeakMap,i=new Ge;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ft(h,p,m,u);g.type=P,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Et(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function kn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var An={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function jn(e,t,n,r,i,a){let o=new Ye(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new ce(t,n):void 0}),s=new Ye(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}),c=new Ke;c.setAttribute(`position`,new O([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new O([0,2,0,0,2,0],2));let l=new Pt({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new W(c,l),d=new rt(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],v=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},jt.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=An[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var Mn=new H,Nn=new ce(1,1),Pn=new Ft,Fn=new c,In=new Rt,Ln=[],Rn=[],zn=new Float32Array(16),Bn=new Float32Array(9),Vn=new Float32Array(4);function Hn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ln[i];if(a===void 0&&(a=new Float32Array(i),Ln[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Un(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Wn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Gn(e,t){let n=Rn[t];n===void 0&&(n=new Int32Array(t),Rn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Kn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Un(n,t))return;e.uniform2fv(this.addr,t),Wn(n,t)}}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Un(n,t))return;e.uniform3fv(this.addr,t),Wn(n,t)}}function Yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Un(n,t))return;e.uniform4fv(this.addr,t),Wn(n,t)}}function Xn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wn(n,t)}else{if(Un(n,r))return;Vn.set(r),e.uniformMatrix2fv(this.addr,!1,Vn),Wn(n,r)}}function Zn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wn(n,t)}else{if(Un(n,r))return;Bn.set(r),e.uniformMatrix3fv(this.addr,!1,Bn),Wn(n,r)}}function Qn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wn(n,t)}else{if(Un(n,r))return;zn.set(r),e.uniformMatrix4fv(this.addr,!1,zn),Wn(n,r)}}function $n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Un(n,t))return;e.uniform2iv(this.addr,t),Wn(n,t)}}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Un(n,t))return;e.uniform3iv(this.addr,t),Wn(n,t)}}function nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Un(n,t))return;e.uniform4iv(this.addr,t),Wn(n,t)}}function rr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Un(n,t))return;e.uniform2uiv(this.addr,t),Wn(n,t)}}function ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Un(n,t))return;e.uniform3uiv(this.addr,t),Wn(n,t)}}function or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Un(n,t))return;e.uniform4uiv(this.addr,t),Wn(n,t)}}function sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Nn.compareFunction=n.isReversedDepthBuffer()?518:515,a=Nn):a=Mn,n.setTexture2D(t||a,i)}function cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Fn,i)}function lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||In,i)}function ur(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Pn,i)}function dr(e){switch(e){case 5126:return Kn;case 35664:return qn;case 35665:return Jn;case 35666:return Yn;case 35674:return Xn;case 35675:return Zn;case 35676:return Qn;case 5124:case 35670:return $n;case 35667:case 35671:return er;case 35668:case 35672:return tr;case 35669:case 35673:return nr;case 5125:return rr;case 36294:return ir;case 36295:return ar;case 36296:return or;case 35678:case 36198:case 36298:case 36306:case 35682:return sr;case 35679:case 36299:case 36307:return cr;case 35680:case 36300:case 36308:case 36293:return lr;case 36289:case 36303:case 36311:case 36292:return ur}}function fr(e,t){e.uniform1fv(this.addr,t)}function pr(e,t){let n=Hn(t,this.size,2);e.uniform2fv(this.addr,n)}function mr(e,t){let n=Hn(t,this.size,3);e.uniform3fv(this.addr,n)}function hr(e,t){let n=Hn(t,this.size,4);e.uniform4fv(this.addr,n)}function gr(e,t){let n=Hn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _r(e,t){let n=Hn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vr(e,t){let n=Hn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yr(e,t){e.uniform1iv(this.addr,t)}function br(e,t){e.uniform2iv(this.addr,t)}function xr(e,t){e.uniform3iv(this.addr,t)}function Sr(e,t){e.uniform4iv(this.addr,t)}function Cr(e,t){e.uniform1uiv(this.addr,t)}function wr(e,t){e.uniform2uiv(this.addr,t)}function Tr(e,t){e.uniform3uiv(this.addr,t)}function Er(e,t){e.uniform4uiv(this.addr,t)}function Dr(e,t,n){let r=this.cache,i=t.length,a=Gn(n,i);Un(r,a)||(e.uniform1iv(this.addr,a),Wn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Nn:Mn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Or(e,t,n){let r=this.cache,i=t.length,a=Gn(n,i);Un(r,a)||(e.uniform1iv(this.addr,a),Wn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Fn,a[e])}function kr(e,t,n){let r=this.cache,i=t.length,a=Gn(n,i);Un(r,a)||(e.uniform1iv(this.addr,a),Wn(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||In,a[e])}function Ar(e,t,n){let r=this.cache,i=t.length,a=Gn(n,i);Un(r,a)||(e.uniform1iv(this.addr,a),Wn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Pn,a[e])}function jr(e){switch(e){case 5126:return fr;case 35664:return pr;case 35665:return mr;case 35666:return hr;case 35674:return gr;case 35675:return _r;case 35676:return vr;case 5124:case 35670:return yr;case 35667:case 35671:return br;case 35668:case 35672:return xr;case 35669:case 35673:return Sr;case 5125:return Cr;case 36294:return wr;case 36295:return Tr;case 36296:return Er;case 35678:case 36198:case 36298:case 36306:case 35682:return Dr;case 35679:case 36299:case 36307:return Or;case 35680:case 36300:case 36308:case 36293:return kr;case 36289:case 36303:case 36311:case 36292:return Ar}}var Mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dr(t.type)}},Nr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jr(t.type)}},Pr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fr=/(\w+)(\])?(\[|\.)?/g;function Ir(e,t){e.seq.push(t),e.map[t.id]=t}function Lr(e,t,n){let r=e.name,i=r.length;for(Fr.lastIndex=0;;){let a=Fr.exec(r),o=Fr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ir(n,l===void 0?new Mr(s,e,t):new Nr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pr(s),Ir(n,e)),n=e}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Lr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Br=37297,Vr=0;function Hr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ur=new Y;function Wr(e){jt._getMatrix(Ur,jt.workingColorSpace,e);let t=`mat3( ${Ur.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(e)){case st:return[t,`LinearTransferOETF`];case D:return[t,`sRGBTransferOETF`];default:return p(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hr(e.getShaderSource(t),r)}return i}function Kr(e,t){let n=Wr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var qr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jr(e,t){let n=qr[t];return n===void 0?(p(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yr=new q;function Xr(){return jt.getLuminanceCoefficients(Yr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yr.x.toFixed(4)}, ${Yr.y.toFixed(4)}, ${Yr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ei).join(`
`)}function Qr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $r(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ei(e){return e!==``}function ti(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ni(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ri=/^[ \t]*#include +<([\w\d./]+)>/gm;function ii(e){return e.replace(ri,oi)}var ai=new Map;function oi(e,t){let n=Z[t];if(n===void 0){let e=ai.get(t);if(e!==void 0)n=Z[e],p(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return ii(n)}var si=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ci(e){return e.replace(si,li)}function li(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ui(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var di={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function fi(e){return di[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var pi={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function mi(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:pi[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var hi={302:`ENVMAP_MODE_REFRACTION`};function gi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:hi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var _i={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:_i[e.combine]||`ENVMAP_BLENDING_NONE`}function yi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function bi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=fi(n),l=mi(n),u=gi(n),d=vi(n),f=yi(n),m=Zr(n),h=Qr(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ei).join(`
`),_.length>0&&(_+=`
`),v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ei).join(`
`),v.length>0&&(v+=`
`)):(_=[ui(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ei).join(`
`),v=[ui(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:Jr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Kr(`linearToOutputTexel`,n.outputColorSpace),Xr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ei).join(`
`)),o=ii(o),o=ti(o,n),o=ni(o,n),s=ii(s),s=ti(s,n),s=ni(s,n),o=ci(o),s=ci(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=zr(i,i.VERTEX_SHADER,b),C=zr(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=Gr(i,S,`vertex`),n=Gr(i,C,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):p(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new Rr(i,g),E=$r(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,Br)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vr++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var xi=0,Si=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ci(e),t.set(e,n)),n}},Ci=class{constructor(e){this.id=xi++,this.code=e,this.usedTimes=0}};function wi(e){return e===1030||e===37490||e===36285}function Ti(e,t,n,r,i,a){let o=new Ue,s=new Si,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return c.add(e),e===0?`uv`:`uv${e}`}function g(i,o,l,u,g,_){let v=u.fog,y=g.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=m[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&p(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,A,j;if(w){let e=Kt[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),N=g.isInstancedMesh===!0,te=g.isBatchedMesh===!0,P=!!i.map,ne=!!i.matcap,re=!!S,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,R=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.dispersion>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=ce&&!!i.anisotropyMap,he=le&&!!i.clearcoatMap,ge=le&&!!i.clearcoatNormalMap,_e=le&&!!i.clearcoatRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,xe=fe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=pe&&!!i.transmissionMap,z=pe&&!!i.thicknessMap,B=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,V=!!i.extensions,ke=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ke=e.toneMapping);let H={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:te,batchingColor:te&&g._colorsTexture!==null,instancing:N,instancingColor:N&&g.instanceColor!==null,instancingMorph:N&&g.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ne,envMap:re,envMapMode:re&&S.mapping,envMapCubeUVHeight:C,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&wi(i.normalMap.format),metalnessMap:R,roughnessMap:se,anisotropy:ce,anisotropyMap:me,clearcoat:le,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,dispersion:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:pe,transmissionMap:Te,thicknessMap:z,gradientMap:B,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:P&&h(i.map.channel),aoMapUv:ie&&h(i.aoMap.channel),lightMapUv:F&&h(i.lightMap.channel),bumpMapUv:ae&&h(i.bumpMap.channel),normalMapUv:I&&h(i.normalMap.channel),displacementMapUv:oe&&h(i.displacementMap.channel),emissiveMapUv:L&&h(i.emissiveMap.channel),metalnessMapUv:R&&h(i.metalnessMap.channel),roughnessMapUv:se&&h(i.roughnessMap.channel),anisotropyMapUv:me&&h(i.anisotropyMap.channel),clearcoatMapUv:he&&h(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&h(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&h(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&h(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&h(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&h(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&h(i.sheenRoughnessMap.channel),specularMapUv:Se&&h(i.specularMap.channel),specularColorMapUv:Ce&&h(i.specularColorMap.channel),specularIntensityMapUv:we&&h(i.specularIntensityMap.channel),transmissionMapUv:Te&&h(i.transmissionMap.channel),thicknessMapUv:z&&h(i.thicknessMap.channel),alphaMapUv:Ee&&h(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(I||ce),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!y.attributes.uv&&(P||Ee),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:_.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&jt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&jt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:V&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(V&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function b(e){let t=m[e.type],n;if(t){let e=Kt[t];n=Ct.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r=u.get(n);return r===void 0?(r=new bi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function C(e){s.remove(e)}function w(){s.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function Ei(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Di(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Oi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ki(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||Di),r.length>1&&r.sort(t||Oi),i.length>1&&i.sort(t||Oi),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ai(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ki,e.set(t,[i])):n>=r.length?(i=new ki,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ji(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new q,color:new G};break;case`SpotLight`:n={position:new q,direction:new q,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function Mi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ni=0;function Pi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Fi(e){let t=new ji,n=Mi(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new J,o=new J;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Pi);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Ni++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Ii(e){let t=new Fi(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Li(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ii(e),t.set(n,[a])):r>=i.length?(a=new Ii(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ri=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zi=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bi=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Vi=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Hi=new J,Ui=new q,Wi=new q;function Gi(e,t,n){let r=new Ut,i=new Et,a=new Et,o=new Ge,s=new Bt,c=new Ie,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Ri,fragmentShader:zi}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute(`position`,new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new W(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(p(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){p(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){p(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ye(i.x,i.y,{format:ye,type:w,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ce(i.x,i.y,P),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=h,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Nt,d.map.depthTexture.magFilter=Nt}else l.isPointLight?(d.map=new Sn(i.x),d.map.depthTexture=new Le(i.x,pt)):(d.map=new Ye(i.x,i.y),d.map.depthTexture=new ce(i.x,i.y,pt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=h,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=Pe,d.map.depthTexture.magFilter=Pe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Nt,d.map.depthTexture.magFilter=Nt);d.camera.updateProjectionMatrix()}let v=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<v;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ui.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ui),Wi.copy(e.position),Wi.add(Bi[t]),e.up.copy(Vi[t]),e.lookAt(Wi),e.updateMatrixWorld(),n.makeTranslation(-Ui.x,-Ui.y,-Ui.z),Hi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Hi,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),S(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ye(i.x,i.y,{format:ye,type:w})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ki(e,t){function n(){let t=!1,n=new Ge,r=null,i=new Ge(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=it[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ee=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),ee=N>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),F=new Ge().fromArray(re),ae=new Ge().fromArray(ie);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(R(e.BLEND),g=!1);return}if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),P!==t&&(e.activeTexture(t),P=t)}function be(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+M-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function H(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function U(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function Ae(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function je(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Me(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,F.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Oe,texImage3D:V,pixelStorei:H,getParameter:ke,updateUBOMapping:je,uniformBlockBinding:Me,texStorage2D:Ee,texStorage3D:De,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:z,compressedTexSubImage3D:B,scissor:U,viewport:Ae,reset:Ne}}function qi(e,t,n,r,i,a,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Et,d=new WeakMap,h=new Set,g,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):zt(`canvas`)}function b(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=y(n,a));let o=t?y(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),p(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&p(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];p(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||p(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?st:jt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,p(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),k(t),t.isVideoTexture&&d.delete(t),t.isHTMLTexture&&h.delete(t)}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),j(t)}function k(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&A(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function A(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],s.memory.textures--}function j(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(i[t])}r.remove(t)}let M=0;function ee(){M=0}function N(){return M}function te(e){M=e}function P(){let e=M;return e>=i.maxTextures&&p(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),M+=1,e}function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&z(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)p(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)p(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){de(a,t,i);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){de(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){fe(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let I={[se]:e.REPEAT,[Je]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},oe={[Nt]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[Se]:e.NEAREST_MIPMAP_LINEAR,[Pe]:e.LINEAR,[St]:e.LINEAR_MIPMAP_NEAREST,[mt]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&p(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,I[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=ne(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=jt.getPrimaries(jt.workingColorSpace),r=o.colorSpace===``?null:jt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=b(o.image,!1,i.maxTextureSize);t=B(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),g=w(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,C=d.__version===void 0||l===!0,D=u.dataReady,O=E(o,t);if(o.isDepthTexture)g=T(o.format===f,o.type),C&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(v.length>0){y&&C&&n.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,i=v.length;t<i;t++)_=v[t],y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,r,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,r,m,_.data);o.generateMipmaps=!1}else y?(C&&n.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height),D&&ue(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,v[0].width,v[0].height,t.depth);for(let i=0,a=v.length;i<a;i++)if(_=v[i],o.format!==1023){if(r!==null){if(y){if(D){if(o.layerUpdates.size>0){let t=It(_.width,_.height,o.format,o.type);for(let a of o.layerUpdates){let o=_.data.subarray(a*t/_.data.BYTES_PER_ELEMENT,(a+1)*t/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,_.width,_.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,_.width,_.height,t.depth,r,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,g,_.width,_.height,t.depth,0,_.data,0,0)}else p(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,_.width,_.height,t.depth,r,m,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,g,_.width,_.height,t.depth,0,r,m,_.data)}else{y&&C&&n.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,i=v.length;t<i;t++)_=v[t],o.format===1023?y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,r,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,r,m,_.data):r===null?p(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,r,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,t.width,t.height,t.depth),D){if(o.layerUpdates.size>0){let i=It(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)y?(C&&n.texStorage3D(e.TEXTURE_3D,O,g,t.width,t.height,t.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,g,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(C){if(y)n.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<O;t++)n.texImage2D(e.TEXTURE_2D,t,g,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),h.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&C){let t=Ee(v[0]);n.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height)}for(let t=0,i=v.length;t<i;t++)_=v[t],y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,_):n.texImage2D(e.TEXTURE_2D,t,g,r,m,_);o.generateMipmaps=!1}else if(y){if(C){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,O,g,r.width,r.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,g,r,m,t);x(o)&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=jt.getPrimaries(jt.workingColorSpace),r=o.colorSpace===``?null:jt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!f&&!m?h[e]=b(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=B(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=w(o.internalFormat,_,v,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,D=l.dataReady,O=E(o,g);R(e.TEXTURE_CUBE_MAP,o);let k;if(f){C&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,g.width,g.height);for(let t=0;t<6;t++){k=h[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?p(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,C&&T){k.length>0&&O++;let t=Ee(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<k.length;r++){let i=k[r];C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}x(o)&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,s,l,o.normalized,o.colorSpace);Te(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,o){let s=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),s){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,D)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),R(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else re(i.depthTexture,0);let u=l.__webglTexture,d=we(i),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)}function ve(t){let i=t.texture,o=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Te(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=w(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),me(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)&&S(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),R(c,a),pe(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)&&S(r),n.unbindTexture()}t.depthBuffer&&ge(t)}function ye(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let be=[],xe=[];function Ce(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(be.length=0,xe.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(be.push(c),xe.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,xe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function B(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(jt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&p(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=P,this.resetTextureUnits=ee,this.getTextureUnits=N,this.setTextureUnits=te,this.setTexture2D=re,this.setTexture2DArray=ie,this.setTexture3D=F,this.setTextureCube=ae,this.rebindTextures=_e,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Te,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Ji(e,t){function n(n,r=``){let i,a=jt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Yi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new de(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ge({vertexShader:Yi,fragmentShader:Xi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new I(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qi=class extends oe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,m=null,g=null,_=typeof XRWebGLBinding<`u`,v=new Zi,y={},b=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new Et,D=null,O=new et;O.viewport=new Ge;let k=new et;k.viewport=new Ge;let A=[O,k],j=new ht,M=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new qe,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new qe,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new qe,w[e]=t),t.getHandSpace()};function N(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}M=null,ee=null,v.reset();for(let e in y)delete y[e];e.setRenderTarget(S),m=null,d=null,u=null,r=null,C=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&p(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&p(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?m:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,P),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?f:h,a=b.stencil?Ze:pt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new Ye(d.textureWidth,d.textureHeight,{format:x,type:ut,depthTexture:new ce(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Ye(m.framebufferWidth,m.framebufferHeight,{format:x,type:ut,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let ne=new q,re=new q;function ie(e,t,n){ne.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=ne.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(M!==j.near||ee!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,ee=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;F(j,i);for(let e=0;e<a.length;e++)F(a[e],i);a.length===2?ie(j,O,k):j.projectionMatrix.copy(O.projectionMatrix),ae(e,j,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Te*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||m!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(j)},this.getCameraTexture=function(e){return y[e]};let I=null;function oe(t,i){if(l=i.getViewerPose(c||a),g=i,l!==null){let t=l.views;m!==null&&(e.setRenderTargetFramebuffer(C,m.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=A[n];o===void 0&&(o=new et,o.layers.enable(n),o.viewport=new Ge,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&_){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new de,y[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}let L=new Wt;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},$i=new J,ea=new Y;ea.set(-1,0,0,0,1,0,0,0,1);function ta(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_e(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4($i.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ea),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function na(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(_(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,y));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return K(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)m(t[n],e,n,a);else m(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(t,n,r,i){if(g(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=v(i);h(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else h(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function h(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function g(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function _(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=v(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function v(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?p(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):p(`WebGLRenderer: Unsupported uniform value type.`,e),t}function y(t){let n=t.target;n.removeEventListener(`dispose`,y);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function b(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:b}}var ra=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ia=null;function aa(){return ia===null&&(ia=new we(ra,16,16,ye,w),ia.name=`DFG_LUT`,ia.minFilter=Pe,ia.magFilter=Pe,ia.wrapS=Je,ia.wrapT=Je,ia.generateMipmaps=!1,ia.needsUpdate=!0),ia}var oa=class{constructor(e={}){let{canvas:t=kt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:g=ut}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=o;let y=g,b=new Set([j,s,d]),x=new Set([ut,pt,ot,Ze,xt,Re]),S=new Uint32Array(4),C=new Int32Array(4),T=new q,E=null,D=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ee=!1,N=null,te=null,P=null,ne=null;this._outputColorSpace=v;let re=0,ie=0,F=null,ae=-1,I=null,oe=new Ge,L=new Ge,R=null,se=new G(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,me=new Ge(0,0,le,ue),he=new Ge(0,0,le,ue),ge=!1,_e=new Ut,ve=!1,ye=!1,be=new J,Se=new q,Ce=new Ge,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function z(){return F===null?de:1}let B=n;function Ee(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,Xe,!1),t.addEventListener(`webglcontextrestored`,Qe,!1),t.addEventListener(`webglcontextcreationerror`,$e,!1),B===null){let t=`webgl2`;if(B=Ee(t,e),B===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw K(`WebGLRenderer: `+e.message),e}let De,Oe,V,ke,H,U,Ae,je,Me,Ne,W,Pe,Fe,Ie,Le,ze,Be,Ve,He,Ue,We,Ke,qe;function Je(){De=new wn(B),De.init(),We=new Ji(B,De),Oe=new $t(B,De,e,We),V=new Ki(B,De),Oe.reversedDepthBuffer&&h&&V.buffers.depth.setReversed(!0),te=B.createFramebuffer(),P=B.createFramebuffer(),ne=B.createFramebuffer(),ke=new Dn(B),H=new Ei,U=new qi(B,De,V,H,Oe,We,ke),Ae=new Cn(M),je=new Gt(B),Ke=new Zt(B,je),Me=new Tn(B,je,ke,Ke),Ne=new kn(B,Me,je,Ke,ke),Ve=new On(B,Oe,U),Le=new en(H),W=new Ti(M,Ae,De,Oe,Ke,Le),Pe=new ta(M,H),Fe=new Ai,Ie=new Li(De),Be=new Xt(M,Ae,V,Ne,_,l),ze=new Gi(M,Ne,Oe),qe=new na(B,ke,Oe,V),He=new Qt(B,De,ke),Ue=new En(B,De,ke),ke.programs=W.programs,M.capabilities=Oe,M.extensions=De,M.properties=H,M.renderLists=Fe,M.shadowMap=ze,M.state=V,M.info=ke}Je(),y!==1009&&(A=new jn(y,t.width,t.height,c,r,i));let Y=new Qi(M,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=De.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=De.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){if(Y.isPresenting){p(`WebGLRenderer: Can't change size while VR device is presenting.`);return}le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009){K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){p(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),V.viewport(oe.copy(me).multiplyScalar(de).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),V.scissor(L.copy(he).multiplyScalar(de).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){V.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=b.has(t)}if(e){let e=F.texture.type,t=x.has(e),n=Be.getClearColor(),r=Be.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,B.clearBufferuiv(B.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,B.clearBufferiv(B.COLOR,0,C))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Xe,!1),t.removeEventListener(`webglcontextrestored`,Qe,!1),t.removeEventListener(`webglcontextcreationerror`,$e,!1),Be.dispose(),Fe.dispose(),Ie.dispose(),H.dispose(),Ae.dispose(),Ne.dispose(),Ke.dispose(),qe.dispose(),W.dispose(),Y.dispose(),Y.removeEventListener(`sessionstart`,st),Y.removeEventListener(`sessionend`,ct),X.stop()};function Xe(e){e.preventDefault(),a(`WebGLRenderer: Context Lost.`),ee=!0}function Qe(){a(`WebGLRenderer: Context Restored.`),ee=!1;let e=ke.autoReset,t=ze.enabled,n=ze.autoUpdate,r=ze.needsUpdate,i=ze.type;Je(),ke.autoReset=e,ze.enabled=t,ze.autoUpdate=n,ze.needsUpdate=r,ze.type=i}function $e(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function et(e){let t=e.target;t.removeEventListener(`dispose`,et),tt(t)}function tt(e){nt(e),H.remove(e)}function nt(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){W.releaseProgram(e)}),e.isShaderMaterial&&W.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ct(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Me.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ke.setup(i,r,s,n,c);let h,g=He;if(c!==null&&(h=je.get(c),g=Ue,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*z()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*z()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(De.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?je.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function rt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vt(e,t,n),e.side=0,e.needsUpdate=!0,vt(e,t,n),e.side=2):vt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),D=Ie.get(n),D.init(t),k.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];rt(a,n,e),r.add(a)}else rt(t,n,e),r.add(t)}}),D=k.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){H.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}De.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let it=null;function at(e){it&&it(e)}function st(){X.stop()}function ct(){X.start()}let X=new Wt;X.setAnimationLoop(at),typeof self<`u`&&X.setContext(self),this.setAnimationLoop=function(e){it=e,Y.setAnimationLoop(e),e===null?X.stop():X.start()},Y.addEventListener(`sessionstart`,st),Y.addEventListener(`sessionend`,ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;N!==null&&N.renderStart(e,t);let n=Y.enabled===!0&&Y.isPresenting===!0,r=A!==null&&(F===null||n)&&A.begin(M,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(t),t=Y.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,F),D=Ie.get(e,k.length),D.init(t),D.state.textureUnits=U.getTextureUnits(),k.push(D),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),_e.setFromProjectionMatrix(be,lt,t.reversedDepth),ye=this.localClippingEnabled,ve=Le.init(this.clippingPlanes,ye),E=Fe.get(e,O.length),E.init(),O.push(E),Y.enabled===!0&&Y.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&dt(e,t,-1/0,M.sortObjects)}dt(e,t,0,M.sortObjects),E.finish(),M.sortObjects===!0&&E.sort(fe,pe,t.reversedDepth),Te=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Te&&Be.addToRenderList(E,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ve===!0&&Le.beginShadows();let i=D.state.shadowsArray;if(ze.render(i,e,t),ve===!0&&Le.endShadows(),(r&&A.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];ht(n,r,e,a)}Te&&Be.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ft(E,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),Te&&Be.render(e),ft(E,e,t)}F!==null&&ie===0&&(U.updateMultisampleRenderTarget(F),U.updateRenderTargetMipmap(F)),r&&A.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),Ke.resetDefaultState(),ae=-1,I=null,k.pop(),k.length>0?(D=k[k.length-1],U.setTextureUnits(D.state.textureUnits),ve===!0&&Le.setGlobalState(M.clippingPlanes,D.state.camera)):D=null,O.pop(),E=O.length>0?O[O.length-1]:null,N!==null&&N.renderEnd()};function dt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)D.pushLightProbeGrid(e);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||_e.intersectsSprite(e)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let t=Ne.update(e),i=e.material;i.visible&&E.push(e,t,i,n,Ce.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||_e.intersectsObject(e))){let t=Ne.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Ce.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&E.push(e,t,s,n,Ce.z,o)}}else i.visible&&E.push(e,t,i,n,Ce.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dt(i[e],t,n,r)}function ft(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),ve===!0&&Le.setGlobalState(M.clippingPlanes,n),r&&V.viewport(oe.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=De.has(`EXT_color_buffer_half_float`)||De.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new Ye(1,1,{generateMipmaps:!0,type:e?w:ut,minFilter:mt,samples:Math.max(4,Oe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(se),ce=M.getClearAlpha(),ce<1&&M.setClearColor(16777215,.5),M.clear(),Te&&Be.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),ve===!0&&Le.setGlobalState(M.clippingPlanes,r),gt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),De.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(se,ce),d!==void 0&&(r.viewport=d),M.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function vt(e,t,n){t.isScene!==!0&&(t=we);let r=H.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=W.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=W.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,et),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return bt(e,s),d}else s.uniforms=W.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=W.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Le.uniform),bt(e,s),r.needsLights=Tt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=D.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function yt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function St(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];T.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(T))return n}return null}function Ct(e,t,n,r,i){t.isScene!==!0&&(t=we),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:jt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=D.state.lights;if(ve===!0&&(ye===!0||e!==I)){let t=e===I&&r.id===ae;Le.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Le.numPlanes||v.numIntersection!==Le.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=D.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=vt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(V.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ae&&(ae=r.id,C=!0),v.needsLights){let e=St(D.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||I!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(B,`projectionMatrix`,e.projectionMatrix),T.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(B,Se.setFromMatrixPosition(e.matrixWorld)),Oe.logarithmicDepthBuffer&&T.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),I!==e&&(I=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,U),y.state.spotShadowMap.length>0&&T.setValue(B,`spotShadowMap`,y.state.spotShadowMap,U),y.state.pointShadowMap.length>0&&T.setValue(B,`pointShadowMap`,y.state.pointShadowMap,U)),i.isSkinnedMesh){T.setOptional(B,i,`bindMatrix`),T.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(T.setOptional(B,i,`batchingTexture`),T.setValue(B,`batchingTexture`,i._matricesTexture,U),T.setOptional(B,i,`batchingIdTexture`),T.setValue(B,`batchingIdTexture`,i._indirectTexture,U),T.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Ve.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=aa()),C){if(T.setValue(B,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&wt(E,w),a&&r.fog===!0&&Pe.refreshFogUniforms(E,a),Pe.refreshMaterialUniforms(E,r,de,ue,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Rr.upload(B,yt(v),E,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rr.upload(B,yt(v),E,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(B,`center`,i.center),T.setValue(B,`modelViewMatrix`,i.modelViewMatrix),T.setValue(B,`normalMatrix`,i.normalMatrix),T.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];qe.update(n,x),qe.bind(n,x)}}return x}function wt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Tt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,V.viewport(oe),V.scissor(L),V.setScissorTest(R),ae=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else oe.copy(me).multiplyScalar(de).floor(),L.copy(he).multiplyScalar(de).floor(),R=ge;if(n!==0&&(r=te),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(oe),V.scissor(L),V.setScissorTest(R),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!Oe.textureFormatReadable(c)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Oe.textureTypeReadable(l)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,We.convert(c),We.convert(l),a)}finally{let e=F===null?null:H.get(F).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!Oe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Oe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,We.convert(l),We.convert(u),0);let f=F===null?null:H.get(F).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,f);let p=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xe(B,p,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.deleteBuffer(d),B.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=We.convert(t.format),_=We.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,P),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,ie=0,F=null,V.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}};function sa(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ke,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ca(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ca(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ca(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new He(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function la(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var ua={c182:[95,-720,-1060,114,-152,-387,-707],a320:[193,-781,-1230,89,-335,-626,-603],a319:[43,-781,-1230,89,-335,-626,-753],a321:[59,-720,-1280,245,-265,-712,-751],a333:[74,-719,-1100,4,-387,-578,-575],a343:[-47,-612,-995,356,-414,-461,-664],b757:[146,-918,-1290,403,-153,-546,-601],md11:[15,-610,-925,222,-137,-361,-425],b787:[155,-774,-1140,429,-126,-522,-611],b38m:[196,-795,-1180,569,-126,-445,-401],a350:[4,-789,-1180,159,-358,-604,-521],b738:[308,-832,-1140,94,-175,-416,-346],b773:[92,-774,-1130,138,-106,-440,-456],an225:[145,-733,-1050,0,-164,-477,-485],a380:[148,-778,-1150,358,-309,-626,-526],b748:[248,-655,-1080,9,-159,-461,-410],b707:[-13,-684,-1e3,2494,-142,-350,-464]},da=1646637,fa=2634567,pa=14805229,ma=11517386,ha=16053748,ga=14924392,_a=10201268,va=13208681,ya=14196089,ba=9591622,xa=2694425,Sa=1251099,Ca=2500914,wa=[-1,1],Ta=new q(0,1,0),Ea=(...e)=>new q(...e),Da=e=>Number.isFinite(e)?e:0,Oa=e=>X.clamp(Da(e),-1,1);function ka(){let e=[],t=[],n=[],r=Ea(),i=new G,a=new he;function o(a,o,s=12,c=null,l=null){i.setHex(a);for(let a=0;a<o.length;a++){let[u,d,f=d,p=0,m=0,h=1]=o[a],g=e.length/3;for(let o=0;o<s;o++){let _=2*Math.PI*o/s;if(r.set(m+d*Math.sin(_),u,p+f*Math.cos(_)),l&&r.applyQuaternion(l),c&&r.add(c),e.push(r.x*.001,r.y*.001,r.z*.001),t.push(i.r*h,i.g*h,i.b*h),a){let e=g+o,t=g+(o+1)%s;n.push(e-s,t-s,e,t-s,t,e)}}}}function s(e,t,n,r,i,a,s,c=10){o(e,[[-a,0],[-.7*a,.714*i,.714*s],[0,i,s],[.7*a,.714*i,.714*s],[a,0]],c,Ea(t,n,r))}function c(e,t,n,r,i=r,s=10){let c=Ea(...t),l=Ea(...n).sub(c),u=l.length();a.setFromUnitVectors(Ta,l.normalize()),o(e,[[0,0],[0,r],[u,i],[u,0]],s,c,a)}function l(r,i){let a=new Ke;a.setIndex(n),a.setAttribute(`position`,new O(e,3)),a.setAttribute(`color`,new O(t,3)),a.computeVertexNormals(),a.computeBoundingSphere();let o=new W(a,i);return o.name=r,o.receiveShadow=!0,o}return{loft:o,oval:s,line:c,build:l}}function Aa({oval:e,line:t}){for(let n of wa)e(Sa,80*n,-9,6,18,54,44,14),e(Ca,95*n,-9,6,17,49,39,14),e(3752010,105*n,-9,6,10,40,30,12),e(Sa,113*n,-9,6,4,22,17),e(_a,116*n,-9,6,2,13,11),t(Sa,[103*n,-2,9],[90*n,67,9],5,6),t(_a,[96*n,34,9],[87*n,77,9],3),t(Sa,[88*n,72,9],[63*n,101,9],6,8),t(Sa,[63*n,101,9],[0,113,9],9);e(Sa,-109,-30,0,7,10,10),t(Sa,[-109,-30,0],[-95,-58,-64],3),t(Sa,[-95,-58,-64],[-51,-60,-108],3),t(_a,[-51,-60,-108],[-31,-59,-117],2),e(Ca,-25,-59,-118,17,10,10)}function ja(e){let t=ka();t.loft(va,[[-109,0,0,-58],[-104,25,31,-53,0,.65],[-91,44,55,-30,0,.84],[-72,55,72,-14],[-57,61,81,-8],[-41,66,86,-2],[-24,71,91,1],[-10,73,92,4],[1,72,88,5],[13,73,92,2],[26,73,91,3],[52,69,83,3],[75,53,68,5],[92,0]],24),t.loft(va,[[-39,0,0,-91],[-35,12,11,-90],[-29,13,14,-95],[-22,11,14,-95],[-8,8,12,-90],[10,8,7,-85],[16,0,0,-84]],12);for(let e of wa)t.oval(va,e*12,-34,-94,7,5,7),t.oval(ba,e*10,-37,-100,4,1.8,3),t.oval(7554869,e*32,0,-75,18,7.5,7),t.oval(15194828,e*32,0,-76,15,5.2,7),t.oval(xa,e*31,0,-82,5.5,5.4,2.5),t.oval(16774632,e*30,1,-84,1,1,1),t.line(xa,[e*15,12,-88],[e*38,16,-77],3.5,4),t.line(xa,[e*38,16,-77],[e*53,12,-62],4,1),t.oval(xa,e*64,25,-25,12,37,33);return t.oval(10441797,0,-55,-87,23,3,4),t.oval(11955291,0,-61,-87,21,4,4),t.line(6436913,[-19,-58,-88],[19,-58,-88],1.4),t.loft(xa,[[-62,0,0,64],[-45,56,37,53],[-14,73,55,44],[29,76,78,23],[54,76,97,0],[73,70,89,-4],[90,51,62,-6,-6],[99,27,35,-15,-9],[102,0,0,-16,-11]],20),t.oval(3548963,-16,69,-45,58,31,53,14),Aa(t),t.build(`first-officer-head`,e)}function Ma(e,t,n,r,i){let a=t+9,o=r-392;e.oval(fa,0,t,r,177*i,108,127,14);for(let s of wa){let c=112*s*i;e.line(fa,[c*.76,t,r],[c,a,o],93*i,70*i,14),e.oval(fa,c,a,o,71*i,72,76),e.line(fa,[c,a,o],[c,n+65,o-121],66*i,48*i),e.oval(Sa,c,n+50,o-170,49,50,124),e.oval(da,c,n+14,o-172,50,13,126)}e.loft(Sa,[[t+51,160*i,119,r],[t+86,163*i,121,r]],20),e.oval(_a,0,t+69,r-121,29,17,6)}function Na(e,t,n,r,i,a){let o=t;e.loft(pa,[[n+61,152*i,110,r,0,.58],[n+97,166*i,117,r,0,.78],[n+109,159*i,114,r],[o-133,177*i,121,r,0,.88],[o-66,192*i,126,r],[o-21,199*i,110,r],[o,168*i,90,r],[o+22,80,68,r],[o+26,0,0,r]],20),e.loft(da,[[n+95,0,0,r-119],[n+129,34,8,r-119],[o-70,23,7,r-126],[o+4,14,6,r-93]],8),e.oval(fa,0,o-6,r-99,20,21,13),a||(e.line(va,[0,o,r],[0,o+101,r-17],54,52),e.loft(ha,[[o,71,82,r-8],[o+33,63,70,r-7]],16));for(let t of wa){e.line(ha,[t*48,o+16,r-65],[t*32,o-39,r-119],24,7);let n=191*i;e.line(da,[t*78,o+18,r],[t*n,o-2,r],23,25,8),e.oval(ga,92*t,o+39,r,7,3,7);for(let i=0;i<(a?4:3);i++){let a=n-11-i*14;e.line(ga,[t*a,o-2+(n-a)*.2,r],[t*(a-8),o+(n-a)*.2,r],26,26)}let s=98*t*i;e.oval(ma,s,o-115,r-99,45,44,13),e.oval(ha,s,o-93,r-108,46,12,8),t===-1&&(e.oval(ga,s,o-68,r-113,40,6,5),e.oval(ga,s,o-69,r-117,10,10,4))}}function Pa(e,t,n,r,i,a){let o=t*202*a,s=t*124*a,c=r+166;e.oval(pa,o,n-60,i,63*a,77,84),e.line(pa,[o,n-39,i],[o,c+51,i-35],64*a,58*a),e.line(ma,[o,c+70,i-30],[o,c+48,i-35],60*a,61*a),e.line(va,[o,c+64,i-34],[o,c,i-47],47*a,43*a),e.oval(va,o,c,i-47,44*a,43,43),e.line(va,[o,c,i-47],[s,r+117,i-289],44*a,29*a),e.oval(ya,s,r+109,i-308,44*a,24,58);for(let n=-1.5;n<=1.5;n++){let o=s+n*18*a;e.line(ya,[o,r+108,i-339],[o-9*t,r+85,i-407+Math.abs(n)*10],10*a,8*a,7)}e.line(ya,[s-27*t,r+101,i-301],[s-54*t,r+85,i-357],13,9)}function Fa(e,t,{back:n,cushion:r,floor:i,eye:a,width:o}){let s=ka(),c=r+99,l=n-110,u=t?Math.min(-177,a-166):a-166;return Ma(s,c,i,l,o),Na(s,u,c,l,o,t),Pa(s,1,u,c,l,o),t||Pa(s,-1,u,c,l,o),s.build(t?`captain`:`first-officer`,e)}function Ia(e){let t=ka();t.oval(va,-24,-4,13,21,45,38,14),t.oval(va,-19,-8,48,26,31,37,12);for(let e=0;e<4;e++){let n=25-19*e,r=-28+e*2;t.line(ya,[-35,n,1],[-23,n,r],10,10,8),t.oval(ya,-23,n,r,10,10,10,8),t.line(ya,[-23,n,r],[8,n-2,r-5],10,9,8),t.line(ya,[8,n-2,r-5],[22,n-4,r+12],9,8,8)}return t.line(ya,[-19,8,36],[10,26,26],17,13),t.line(ya,[10,26,26],[23,39,-7],13,11),t.oval(15645076,22,41,-5,8,8,7),t.build(`captain-hand`,e)}function La(e){let t=ka(),n=ka();return t.loft(pa,[[-58,0],[-45,40],[-15,62],[25,70],[125,64],[140,65],[167,61],[176,63],[200,61],[200,0]],14),t.loft(ma,[[179,63],[184,64],[190,63]],14),t.line(va,[0,179,0],[0,300,0],48,43),n.loft(va,[[-42,0],[-31,31],[0,43],[55,46],[124,40],[206,31],[291,28],[315,20],[320,0]],14),n.line(da,[0,227,0],[0,254,0],33,33),n.line(_a,[0,227,0],[0,230,0],34,34),n.line(_a,[0,252,0],[0,255,0],34,34),[t.build(`captain-sleeve`,e),n.build(`captain-forearm`,e),Ia(e)]}function Ra(e,t,n,r){r.subVectors(n,t),e.position.copy(t),e.scale.y=r.length()/.3,e.quaternion.setFromUnitVectors(Ta,r.normalize())}function za(e,t,n){let[r,i,a]=n,{back:o,eye:s,width:c,control:l,grip:u,slide:d}=t,f=`cockpit-control-`+l,p=null;l&&e.traverse(e=>{(e.userData.controlId===f||e.name===f)&&(p=e)});let m=new J,h=new J;function g(){h.identity();for(let t=p;t&&t!==e;t=t.parent)t.matrixAutoUpdate&&t.updateMatrix(),h.premultiply(t.matrix);return h}p&&m.copy(g()).invert();let _=Ea(-.201*c,Math.min(-.21,(s-220)*.001),(o-115)*.001),v=Ea(),y=Ea(),b=Ea(),x=Ea(-.02,-.008,.064);return e=>{if(a.position.copy(u),p){g().multiply(m);let e=Math.max(0,h.elements[4]);a.position.y-=d*e*e,a.position.applyMatrix4(h),a.quaternion.setFromRotationMatrix(h)}else a.position.z+=Oa(e?.pitch)*.065,a.position.y+=Oa(e?.roll)*.045,a.rotation.z=-Oa(e?.roll)*.34;y.copy(x).applyQuaternion(a.quaternion).add(a.position),v.lerpVectors(_,y,.49),b.subVectors(y,_);let t=Math.sqrt(Math.max(.002,.095-b.lengthSq()*.25));v.y-=t,v.z+=Math.min(.095,t*.75),v.x-=.038*c,Ra(r,_,v,b),Ra(i,v,y,b)}}function Ba(e,t){let n=Object.hasOwn(vt,e)?vt[e]:null,[r,i,a,o,s,c,l]=(Object.hasOwn(ua,e)?ua[e]:ua[n?.family])??ua.a320,u=X.clamp(i+730,-110,65),d={md11:.095,b738:.061,b38m:.093,b748:.076,b787:.23,c182:.055}[n?.family]??0,f={back:r,cushion:i,floor:a,eye:u,width:e===`c182`?.82:1,control:o,slide:d,grip:Ea(s,c,l).multiplyScalar(.001)},p=new ve({vertexColors:!0,roughness:.78}),m=ja(p),h=Fa(p,!1,f),g=La(p);h.position.x=-2*(n?.sourceEye?.[0]??-.525),m.position.set(h.position.x,u*.001,(r-143)*.001);let _=[Fa(p,!0,f),...g,h,m],v=za(t,f,g);t.add(..._);let y=!1;function b(e,t,n){if(y||e?.paused||e?.crashed)return;v(t);let r=Da(e?.elapsed),i=Oa(e?.roll),a=Oa(e?.pitch),o=Math.max(0,Math.sin(r*.73)-.63),s=.26+.69*o-.21*i-.07*Oa(t?.roll)+.037*Math.sin(r*.42),c=-.1-.42*o-.18*a+.027*Math.sin(r*1.63),l=n===0?1:1-Math.exp(-Math.max(0,Math.min(.1,Da(n)))*6);m.rotation.set(X.lerp(m.rotation.x,c,l),X.lerp(m.rotation.y,s,l),i*.105,`YXZ`)}b(null,null,0);function x(){if(!y){y=!0;for(let e of _)e.removeFromParent(),e.geometry.dispose();p.dispose()}}return{update:b,dispose:x,getState:()=>({count:y?0:2,drawables:y?0:_.length,headYaw:m.rotation.y,headPitch:m.rotation.x})}}function Va(e,t=1){return[Fa(e,!1,{back:143,cushion:-730,floor:-1130,eye:0,width:t}).geometry,ja(e).geometry]}var Ha={c182:[0,.612,-1.62,.284,.6,-.8,.155],a320:[0,2.97,-16.19,.52,1.45,-15.65,.24],a321:[0,2.87,-19.58,.54,1.56,-19.04,.27],a319:[-.015,2.99,-14.26,.52,1.47,-13.7,.25],a333:[.01,4.71,-29.1,.61,1.86,-28.54,.32],a343:[-.23,3.72,-26.23,.54,1.49,-25.68,.27],b757:[0,2.99,-21.2,.55,1.61,-20.61,.32],md11:[0,4.14,-28.05,.61,1.78,-27.45,.34],b787:[.01,3.81,-25.56,.6,1.78,-25,.32],b38m:[0,2.67,-17.11,.48,1.25,-16.56,.28],a350:[0,4.69,-30.39,.6,1.74,-29.81,.37],b738:[-.015,2.42,-17.11,.48,1.3,-16.56,.28],a346:[0,3.99,-34.98,.55,1.53,-34.38,.21],b739:[-.015,2.53,-18.3,.49,1.34,-17.75,.29],b773:[0,4.56,-34.38,.6,1.81,-33.8,.31],an225:[0,6.93,-34.29,.47,1.41,-33.69,.32],b789:[.03,3.63,-28.39,.6,1.73,-27.81,.31],a380:[-.01,4.81,-33.08,.63,1.96,-32.46,.35],b748:[0,6.9,-32.22,.58,1.57,-31.54,.31],b707:[.005,2.51,-20.68,.48,1.27,-20.13,.24],a321xlr:[0,2.95,-19.65,.54,1.56,-19.07,.27]},Ua={an225:`Fuselage-Windows`,a321:`NJ_10`,a333:`rootNode_mesh_80`,b773:`rootNode_mesh_11`,b789:`rootNode_mesh_136`,a380:`windscreen`,b707:`fuselagemesh_3`};function Wa(e,t){if(!Object.hasOwn(Ua,t))return;let n=e?.getObjectByName(Ua[t]);if(!n?.isMesh)return;let r=n.material.clone();r.transparent=!0,r.opacity=.26,r.depthWrite=!1,r.color.setHex(8952744),n.material=r}function Ga(e,t,n,r,i,a,o,s,c=0){let l=new Ot(a,o,s);l.deleteAttribute(`uv`);let u=new G(t),d=Array.from({length:l.attributes.position.count},()=>u.toArray()).flat();l.setAttribute(`color`,new O(d,3)),e.push(l.rotateX(c).translate(n,r,i))}var Ka={a320:[171,161,132,101,179,176,155,128],a321:[171,169,138,109,180,179,159,131],a319:[174,164,135,105,182,180,158,132],a333:[204,195,169,138,234,226,207,178],a343:[172,159,134,107,199,192,168,139],b757:[162,167,153,126,169,173,164,144],md11:[194,184,161,133,221,214,197,173],b787:[196,188,170,139,220,213,199,175],b38m:[140,136,118,89,160,158,145,119],a350:[191,183,165,139,215,210,196,175],b738:[139,137,120,84,155,155,142,113],a346:[178,161,140,117,204,197,183,159],b739:[143,142,124,90,160,160,147,118],b773:[194,188,170,142,223,220,205,181],an225:[184,155,126,91,188,159,129,93],b789:[181,172,154,117,204,197,181,154],a380:[225,206,184,156,255,241,222,200],b748:[196,165,134,104,212,186,157,124],b707:[131,134,126,97,146,147,140,118],a321xlr:[169,168,138,108,179,179,158,130]};function qa(e,t,n){let r=Ka[e],i=[],a=[],o=[],s=[-1,-.5,0,.45];function c(e,t,n,r,s){let c=i.length/3,l=new G(s);i.push(...e,...t,...n,...r);for(let e=0;e<4;e++)a.push(l.r,l.g,l.b);o.push(c,c+1,c+2,c,c+2,c+3)}let l=(e,t,i=0)=>[e*r[t+4*i]/100,s[t],n+(i?.96:.05)],u=(e,t)=>[e*r[t]*.007,s[t]*.72,0];for(let e=0;e<3;e++)c(l(-1,e,1),l(-1,e+1,1),l(1,e+1,1),l(1,e,1),2174005),c(l(1,e),l(1,e,1),l(1,e+1,1),l(1,e+1),3161160),c(l(-1,e,1),l(-1,e),l(-1,e+1),l(-1,e+1,1),3161160),c(u(1,e),l(1,e),l(1,e+1),u(1,e+1),3753555),c(l(-1,e),u(-1,e),u(-1,e+1),l(-1,e+1),3753555);c(u(-1,3),u(1,3),l(1,3),l(-1,3),1646632),c(l(-1,0),l(1,0),u(1,0),u(-1,0),1382944),c(l(-1,3),l(1,3),l(1,3,1),l(-1,3,1),1646632),c(l(-1,0,1),l(1,0,1),l(1,0),l(-1,0),1382944);let d=new Ke;d.setIndex(o),d.setAttribute(`position`,new O(i,3)),d.setAttribute(`color`,new O(a,3)),d.computeVertexNormals(),t.push(d)}function Ja(e,t,n,r,i){let a=(...t)=>Ga(e,...t),o=i?.37:.72;i&&a(2174005,0,-.36,n,.98,.86,.045),a(1054752,0,-.22,n-.04,o,.44+r*1.7,.035),a(2963520,0,-.23,n-.064,o-.05,.46+r*1.52,.026),a(1383201,0,.025,n-.09,.095,.048,.025),a(7701130,0,.025,n-.11,.032,.027,.011),a(1515045,0,r-.035,.18,o,.08,.68);for(let e=-2;e<=2;e++)a(4477277,0,r-.081,.18+e*.13,o*.85,.015,.1);let s=i?.49:t*.51;a(2107698,0,-.45,-.54,s*2,.46,.23,-.12),a(1054238,0,-.2,-.57,s*2+.04,.045,.34),a(3819347,0,-.173,-.57,s*1.96,.016,.27),a(1580580,0,-.14,-.57,.45,.06,.24);for(let e of[-1,1]){a(2040873,e*s*.61,-.155,-.52,s*.57,.035,.17),a(4542554,e*o*.68,-.08,n-.05,o*.23,.46,.055);for(let t=0;t<4;t++)a(1844008,e*o*.68,.05-.03*t,n-.08,o*.17,.012,.01)}}function Ya(e,t){if(!Object.hasOwn(Ha,e))return null;let[n,r,i,a,o,s,c]=Ha[e];Wa(t,e);let l=e===`c182`,u=[],d=new ve({vertexColors:!0,roughness:.85}),[f,p]=Va(d,l?.82:1);for(let e of[-1,1]){let t=a*e,n=e<0?f.clone():f,r=e<0?p.clone():p;e<0&&r.scale(1.04,1.035,1.02),u.push(n.translate(t,0,0),r.rotateY(e<0?-.08:.22).translate(t,0,0)),Ga(u,2568767,t,-.37,.23,.48,.74,.14,.1),Ga(u,4280417,t,-.35,.16,.44,.68,.09,.1),Ga(u,2635073,t,.01,.22,.34,.25,.145),Ga(u,5662585,t,.02,.145,.315,.21,.045),Ga(u,2700609,t,-.77,-.08,.46,.12,.49)}l||qa(e,u,s-i),Ja(u,o,s-i+(l?0:.96),c,l);let m=new W(sa(u,!1),d);return m.position.set(n,r,i),m.name=`exterior-flight-deck`,m}var Xa=new Set([`air-france`,`easyjet`,`british-airways`,`lufthansa`]),Za=[`Belly`,`GearLDoor`,`GearRDoor`,`runtime-door-surface-GearLDoor`,`runtime-door-surface-GearRDoor`],Qa=new WeakMap;function $a(e){let t=e*1024,n=t<256?187:361;return t<=n?e:(n+(t-n)*.56)/1024}function eo(e,t){let n=Xa.has(t);for(let t of Za){let r=e.getObjectByName(t),i=r?.geometry?.attributes?.uv;if(!i||r.material.name!==`DefaultWhite.012`||i.count!==(t===`Belly`?402:21))continue;let a=Qa.get(i);if(n!==!!a){if(n){Qa.set(i,i.array.slice());for(let e=0;e<i.count;e++)i.setY(e,$a(i.getY(e)))}else i.array.set(a),Qa.delete(i);i.needsUpdate=!0}}}function to(e){let t=new Map,n=new Map,r=e.clone();return no(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function no(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)no(e.children[r],t.children[r],n)}var ro=class extends Dt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new lo(e)}),this.register(function(e){return new uo(e)}),this.register(function(e){return new bo(e)}),this.register(function(e){return new xo(e)}),this.register(function(e){return new So(e)}),this.register(function(e){return new po(e)}),this.register(function(e){return new mo(e)}),this.register(function(e){return new ho(e)}),this.register(function(e){return new go(e)}),this.register(function(e){return new co(e)}),this.register(function(e){return new _o(e)}),this.register(function(e){return new fo(e)}),this.register(function(e){return new yo(e)}),this.register(function(e){return new vo(e)}),this.register(function(e){return new oo(e)}),this.register(function(e){return new Co(e,$.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Co(e,$.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new wo(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Ve.extractUrlBase(e);a=Ve.resolveURL(t,this.path)}else a=Ve.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new y(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===To){try{a[$.KHR_BINARY_GLTF]=new Oo(e)}catch(e){r&&r(e);return}i=JSON.parse(a[$.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new es(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case $.KHR_MATERIALS_UNLIT:a[t]=new so;break;case $.KHR_DRACO_MESH_COMPRESSION:a[t]=new ko(i,this.dracoLoader);break;case $.KHR_TEXTURE_TRANSFORM:a[t]=new Ao;break;case $.KHR_MESH_QUANTIZATION:a[t]=new jo;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function io(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function ao(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var $={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},oo=class{constructor(e){this.parser=e,this.name=$.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ze);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new at(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ue(s),o.distance=c;break;case`spot`:o=new k(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Ko(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},so=class{constructor(){this.name=$.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ze),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,v))}return Promise.all(r)}},co=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},lo=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Et(e,e)}return Promise.all(r)}},uo=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},fo=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},po=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SHEEN}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ze)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,v)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},mo=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},ho=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_VOLUME}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],ze),Promise.all(r)}},go=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IOR}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);return n===null?Promise.resolve():(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3),Promise.resolve())}},_o=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],ze),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,v)),Promise.all(r)}},vo=class{constructor(e){this.parser=e,this.name=$.EXT_MATERIALS_BUMP}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},yo=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ao(this.parser,e,this.name)===null?null:Lt}extendMaterialParams(e,t){let n=ao(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},bo=class{constructor(e){this.parser=e,this.name=$.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},xo=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},So=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Co=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},wo=class{constructor(e){this.name=$.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Fo.TRIANGLES&&e.mode!==Fo.TRIANGLE_STRIP&&e.mode!==Fo.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new q,a=new he,s=new q(1,1,1),c=new ee(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new C(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);R.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},To=`glTF`,Eo=12,Do={JSON:1313821514,BIN:5130562},Oo=class{constructor(e){this.name=$.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==To)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Eo,i=new DataView(e,Eo),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Do.JSON){let r=new Uint8Array(e,Eo+a,t);this.content=n.decode(r)}else if(r===Do.BIN){let n=Eo+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ko=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=$.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Bo[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Bo[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Io[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ze,n)})})}},Ao=class{constructor(){this.name=$.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0?e:(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0,e)}},jo=class{constructor(){this.name=$.KHR_MESH_QUANTIZATION}},Mo=class extends V{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},No=new he,Po=class extends Mo{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return No.fromArray(i).normalize().toArray(i),i}},Fo={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lo={9728:Nt,9729:Pe,9984:m,9985:St,9986:Se,9987:mt},Ro={33071:Je,33648:o,10497:se},zo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bo={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Vo={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Ho={CUBICSPLINE:void 0,LINEAR:me,STEP:Me},Uo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Wo(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Go(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ko(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function qo(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Jo(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Yo(e){let t,n=e.extensions&&e.extensions[$.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Xo(n.attributes):e.indices+`:`+Xo(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Xo(e.targets[n]);return t}function Xo(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Zo(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Qo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var $o=new J,es=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new io,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new Oe(this.options.manager):new Ee(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new y(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Go(i,a,r),Ko(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Ve.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=zo[r.type],t=Io[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new He(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=zo[r.type],o=Io[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new A(f,u/s),t.cache.add(n,c)),p=new U(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new He(f,a,d);if(r.sparse!==void 0){let t=zo.SCALAR,n=Io[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new He(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Lo[n.magFilter]||1006,t.minFilter=Lo[n.minFilter]||1008,t.wrapS=Ro[n.wrapS]||1e3,t.wrapT=Ro[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new H(e);t.needsUpdate=!0,n(t)}),t.load(Ve.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Ko(e,a),e.userData.mimeType=a.mimeType||Qo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[$.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[$.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[$.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new E,_t.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new dt,_t.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ve}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[$.KHR_MATERIALS_UNLIT]){let e=r[$.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ze),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,v)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Uo.OPAQUE;if(l===Uo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Uo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Et(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==At){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],ze)}return i.emissiveTexture!==void 0&&a!==At&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,v)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ko(n,i),t.associations.set(n,{materials:e}),i.extensions&&Go(r,n,i),n})}createUniqueName(e){let t=te.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[$.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ns(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Yo(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[$.KHR_DRACO_MESH_COMPRESSION]?i(o):ns(new Ke,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Wo(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Fo.TRIANGLES||u.mode===Fo.TRIANGLE_STRIP||u.mode===Fo.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new S(l,f):new W(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===Fo.TRIANGLE_STRIP?d.geometry=la(d.geometry,1):u.mode===Fo.TRIANGLE_FAN&&(d.geometry=la(d.geometry,2));else if(u.mode===Fo.LINES)d=new Qe(l,f);else if(u.mode===Fo.LINE_STRIP)d=new wt(l,f);else if(u.mode===Fo.LINE_LOOP)d=new yt(l,f);else if(u.mode===Fo.POINTS)d=new _(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Jo(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Ko(d,i),u.extensions&&Go(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Go(r,c[0],i),c[0];let l=new z;i.extensions&&Go(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new et(X.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new rt(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ko(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new J;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new B(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Fe(i,void 0,l);return Ko(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,$o)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Be:t.length>1?new z:t.length===1?t[0]:new R,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ko(o,i),i.extensions&&Go(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new z;n.name&&(i.name=r.createUniqueName(n.name)),Ko(i,n),n.extensions&&Go(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(to(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof _t||e instanceof H)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Vo[i.path]===Vo.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Vo[i.path]){case Vo.weights:l=u;break;case Vo.rotation:l=Ht;break;case Vo.translation:case Vo.scale:l=gt;break;default:switch(n.itemSize){case 1:l=u;break;default:l=gt}}let d=r.interpolation===void 0?me:Ho[r.interpolation],f=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Vo[i.path],t.array,f,d);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Zo(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ht?Po:Mo)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ts(e,t,n){let r=t.attributes,i=new ct;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=Zo(Io[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Zo(Io[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new M;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function ns(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Bo[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return jt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`),Ko(e,t),ts(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:qo(e,t.targets,n)})}function rs(e,t,n,r){let i=new W(new be(e,e,1,12),t);return i.name=r,n.add(i),i}function is(e,t,n){let r=new q(...t),i=new q(...n),a=i.clone().sub(r);e.position.copy(r).add(i).multiplyScalar(.5),e.scale.y=a.length(),e.quaternion.setFromUnitVectors(new q(0,1,0),a.normalize())}function as(e,t,i){let a=new z;a.name=`runtime-gear-${e.name}`,a.position.fromArray(e.mount);let o=new z;o.name=`runtime-wheel-truck`,a.add(o);let s=[e.wheelX-e.mount[0],-t.groundClearance+e.radius-e.mount[1],e.wheelZ-e.mount[2]],c=t.fixed?.045:e.name===`nose`?.095:.15,l=(e.pairedStruts??[0]).map(e=>({offset:e,upper:rs(c,i.alloy,a,`runtime-strut`),lower:rs(c*.66,i.chrome,a,`runtime-shock-piston`)})),u=t.fixed?null:rs(c*.38,i.alloy,a,`runtime-drag-brace`),d=t.fixed?null:rs(c*.28,i.alloy,a,`runtime-torque-link`);e.axles===2&&is(rs(c*.9,i.alloy,o,`runtime-bogie-beam`),[0,0,-e.axleSpacing/2],[0,0,e.axleSpacing/2]);for(let t=0;t<e.axles;t++){let n=(t-(e.axles-1)/2)*e.axleSpacing;for(let t of e.pairedStruts?[-e.track,e.track]:[0])is(rs(c*.6,i.alloy,o,`runtime-axle`),[t-e.track/2-e.width*.25,0,n],[t+e.track/2+e.width*.25,0,n])}for(let[a,c]of r(e,t.groundClearance).entries()){let t=c.map((e,t)=>e-s[t]),r=e.roundedTyre||e.tyreProfile||e.wheelTyreProfiles?new n([new Et(0,-e.width/2),...nt(e,a).map(([e,t])=>new Et(t,e)),new Et(0,e.width/2)],24):new be(e.radius,e.radius,e.width,24),l=new W(r,i.rubber);l.name=`runtime-tyre`,l.rotation.z=e.wheelTyreProfiles?-Math.PI/2:Math.PI/2,l.position.fromArray(t),o.add(l),l.userData.wheelRoll={leg:e.name,index:a,radius:e.radius,tyre:!0};let u=new W(new be(e.radius*.53,e.radius*.53,e.width+.012,16),i.hub);u.name=`runtime-wheel-hub`,u.rotation.z=Math.PI/2,u.position.copy(l.position),o.add(u),u.userData.wheelRoll={leg:e.name,index:a,radius:e.radius,tyre:!1}}return{root:a,update(n,r,i=0,s=0){let c=Ae(t,e,n),f=Ae(t,e,n,i,s),p=f.axle;a.visible=r||f.visible,a.rotation.set(...f.rotation),a.position.fromArray(e.mount.map((e,t)=>e+(f.translation?.[t]??0))),o.position.fromArray(p),o.quaternion.copy(a.quaternion).invert().multiply(new he().setFromEuler(new ie(...f.truckRotation)));for(let{offset:e,upper:t,lower:n}of l){let r=(t,n=1)=>t.map((t,r)=>t*n+(r===0?e:0));is(t,[e,0,0],r(c.axle,.66)),is(n,r(c.axle,.4),r(p))}u&&is(u,[e.name===`left`?-.35:e.name===`right`?.35:0,0,.45],p.map(e=>e*.65)),d&&is(d,[0,p[1]*.7,-.12],[0,p[1]*.5,-.26])}}}function os(e,t){let n=[],r=e.bay;if(!r)return{doors:n,outline:null};let i=r.max.map((e,t)=>e-r.min[t]),a=r.max.map((e,t)=>(e+r.min[t])/2),o=new Qe(new tt(new Ot(...i)),new dt({color:2348778,depthTest:!1}));o.name=`runtime-bay-${e.name}`,o.position.fromArray(a),o.renderOrder=20,o.visible=!1;for(let o of[-1,1]){let s=new z;s.name=`runtime-door-${e.name}-${o}`,s.position.set(o<0?r.min[0]:r.max[0],r.openingY,a[2]);let c=new W(new Ot(i[0]/2,.035,i[2]),t.painted);c.position.x=-o*i[0]/4,s.add(c),s.userData.side=o,s.userData.legName=e.name,s.userData.legGroup=e.name===`nose`?`nose`:e.name===`center`?`center`:`main`,s.userData.role=e.doorRole??`bay`,n.push(s)}return{doors:n,outline:o}}function ss(e){let t=e.gear,n=new z;n.name=`runtime-landing-gear`;let r={rubber:new ve({color:`#1c2226`,roughness:.92}),alloy:new ve({color:`#adb5ba`,metalness:.65,roughness:.34}),chrome:new ve({color:`#dce7ec`,metalness:.8,roughness:.2}),hub:new ve({color:`#8b969d`,metalness:.5,roughness:.5}),painted:new ve({color:`#e2e7e5`,roughness:.6,side:2})},i=t.legs.map(e=>as(e,t,r)),a=i.map(e=>e.root),o=[],s=[];if(n.add(...a),!t.fixed)for(let e of t.legs){let t=os(e,r);o.push(...t.doors),t.outline&&s.push(t.outline)}(o.length||s.length)&&n.add(...o,...s),n.traverse(e=>{e instanceof W&&(e.castShadow=!0,e.receiveShadow=!0)});let c=(e,n=!1,r={},a={})=>{i.forEach((i,o)=>i.update(e,n,r?.[t.legs[o].name],a?.[t.legs[o].name])),o.forEach(t=>{t.rotation.z=t.userData.side*De(e,t.userData.role)*1.35}),s.forEach(e=>{e.visible=n})};return c(1),{root:n,assemblies:a,doors:o,bays:s,update:c}}function cs(e,t){let n=[];for(let e of[-1,1]){let t=e<0?[-1.817,-.477,-2.146]:[.291,-.477,-2.146],r=e<0?[-.308,.274,1.596]:[1.813,.274,1.596];n.push({name:`main-${e}`,sources:[`fuselagemesh_18`],min:t,max:r,wholeComponents:!0}),n.push({name:`nose-${e}`,sources:[`fuselagemesh_7`],min:[e<0?-.66:0,-.4,-20.062],max:[e<0?0:.66,.04,-17.538],componentBounds:{min:[-.66,-.4,-20.062],max:[.66,.04,-17.538]}})}let r=le(e,t,`b707`,{travel:0,regions:n}),i=r.root;i.name=`runtime-asset-gear-doors`;let a=[],o=!1,s=i.children.slice();for(let e of s){e.geometry.computeBoundingBox();let t=e.geometry.boundingBox.clone().applyMatrix4(e.matrix),n=t.getCenter(new q),r=n.x<0?-1:1;n.x=r<0?t.min.x:t.max.x,n.y=t.max.y;let o=new z;o.name=`runtime-door-b707-${e.userData.sectionName}`,o.position.copy(n),o.userData={side:r,legGroup:e.userData.sectionName.startsWith(`nose`)?`nose`:`main`},e.matrix.premultiply(new J().makeTranslation(-n.x,-n.y,-n.z)),e.matrixWorldNeedsUpdate=!0,o.add(e),i.add(o),a.push(o)}return{root:i,count:a.length,supportsLegs:a.length?[`nose`,`main`]:[],update(e){if(!o)for(let t of a)t.rotation.z=t.userData.side*De(e)*1.6},dispose(){o||(o=!0,r.dispose())}}}function ls(e,t){let n=t.min.z>-17.54&&t.max.z<-15.5&&t.min.y>-.46&&t.max.y<.32&&t.min.x>-.51&&t.max.x<.51;if(e===`Object_8`)return n;if([`Object_21`,`Object_22`].includes(e))return n&&t.min.x*t.max.x>0;if(e===`Object_19`&&n)return!0;let r=t.min.z>-.76&&t.max.z<-.02&&t.min.y>-.58&&t.max.y<.89&&(t.min.x>2.96&&t.max.x<3.83||t.min.x>-3.83&&t.max.x<-2.96);return[`Object_17`,`Object_19`].includes(e)&&r}function us(e,t,n){let r=[],i=[];for(let a of e.groups.length?e.groups:[{start:0,count:t.length,materialIndex:0}]){let e=r.length;for(let e=a.start;e<a.start+a.count;e+=3)n(t[e])&&r.push(t[e],t[e+1],t[e+2]);r.length>e&&i.push({start:e,count:r.length-e,materialIndex:a.materialIndex})}let a=g(e,r);for(let e of i)a.addGroup(e.start,e.count,e.materialIndex);return a}function ds(e,t){let n=new z;n.name=`runtime-asset-gear-doors`,t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let r=t.matrixWorld.clone().invert(),i=new Map,a=new Set,o=new Set,s=[],c=ke.b38m;function l(e,t){if(i.has(e))return i.get(e);let r=new z;r.name=`runtime-door-b38m-${e}`,r.userData.side=t,r.userData.legGroup=e.startsWith(`nose`)?`nose`:`main`;let a=c.legs.find(e=>e.name===(r.userData.legGroup===`nose`?`nose`:t<0?`left`:`right`)),o=r.userData.legGroup===`nose`?new q(t*.39,.25,-16.5):new q(a.wheelX,-c.groundClearance+a.radius,a.wheelZ);return r.position.copy(o),r.userData.anchor=o,r.userData.spec=a,i.set(e,r),n.add(r),r}try{let t=[];e.traverse(e=>{e.isMesh&&/^Object_(8|17|19|21|22)$/.test(e.name)&&t.push(e)});for(let e of t){let t=e.geometry,n=new J().multiplyMatrices(r,e.matrixWorld),{indices:i,removed:c,find:u}=T(t,n,t=>ls(e.name,t));if(!c.size)continue;let d=new Map;for(let e of i)if(c.has(u(e))){let r=new q().fromBufferAttribute(t.attributes.position,e).applyMatrix4(n);d.set(u(e),`${r.z<-15?`nose`:`main`}-${r.x<0?`left`:`right`}`)}for(let r of new Set(d.values())){let o=l(r,r.endsWith(`left`)?-1:1),s=us(t,i,e=>d.get(u(e))===r);a.add(s),s.applyMatrix4(n),s.translate(-o.position.x,-o.position.y,-o.position.z),s.computeBoundingBox(),s.computeBoundingSphere();let c=new W(s,e.material);c.name=`runtime-door-surface-b38m-${e.name}-${r}`,c.userData.sourceName=e.name,c.castShadow=!0,c.receiveShadow=!0,o.add(c)}let f=us(t,i,e=>!c.has(u(e)));a.add(f),s.push({source:e,next:f}),o.add(t)}}catch(e){throw a.forEach(e=>e.dispose()),e}for(let{source:e,next:t}of s)e.geometry=t;e.traverse(e=>{e.isMesh&&o.delete(e.geometry)}),o.forEach(e=>e.dispose());let u=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0));return{root:n,count:i.size,supportsLegs:i.size?[`nose`,`main`]:[],update(e){let t=u(e);for(let e of n.children)if(e.userData.legGroup===`nose`){let n=u(1-t/.1),r=De(t);e.rotation.z=e.userData.side*(r*.3-n*.6)}else{let n=Ae(c,e.userData.spec,t);e.rotation.set(...n.truckRotation);let r=new q(...n.axle).applyEuler(new ie(...n.rotation));e.position.copy(r).add(new q(...e.userData.spec.mount))}}}}var fs=new Set([`lhmgdouter`,`lhmgdouter_001`,`rhgdouter`]);function ps(e,t){let n=new z;n.name=`runtime-asset-gear-doors`,t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let r=t.matrixWorld.clone().invert(),i=[],a=[];e.traverse(e=>{e.isMesh&&fs.has(e.name)&&a.push(e)});try{for(let e of a){let t=e.geometry.clone(),a={source:e,geometry:t,visible:e.visible};i.push(a),t.applyMatrix4(new J().multiplyMatrices(r,e.matrixWorld)),t.computeBoundingBox();let o=t.boundingBox,s=o.getCenter(new q),c=s.x<0?-1:1;s.x=c<0?o.min.x:o.max.x,s.y=o.max.y,t.translate(-s.x,-s.y,-s.z);let l=new z;l.name=`runtime-door-b738-${e.name}`,l.position.copy(s),l.userData.side=c,l.userData.legGroup=`main`;let u=new W(t,e.material);u.name=`runtime-door-surface-b738-${e.name}`,u.castShadow=!0,u.receiveShadow=!0,u.userData.sourceName=e.name,l.add(u),n.add(l),e.visible=!1}}catch(e){throw i.forEach(({source:e,geometry:t,visible:n})=>{e.visible=n,t.dispose()}),e}let o=!1;return{root:n,count:i.length,supportsLegs:i.length?[`main`]:[],update(e){if(o)return;let t=ae(e).gear;n.children.forEach(e=>{e.rotation.z=e.userData.side*t*Math.PI/2})},dispose(){o||(o=!0,i.forEach(({source:e,geometry:t,visible:n})=>{e.visible=n,t.dispose()}),n.removeFromParent(),n.clear())}}}var ms=(e,t,n=null,r={})=>Object.freeze({role:e,degrees:t,schedule:n&&Object.freeze(n.map(e=>Object.freeze(e))),angleStatus:`retained-source-reference`,...r}),hs=ms(`bay`,90),gs=ms(`leg`,60,[[0,0],[.2,60],[1,60]]),_s=ms(`bay`,110),vs=ms(`leg`,70,[[0,0],[.25,0],[.75,65],[1,70]]),ys=1.35*180/Math.PI,bs=ms(`bay`,ys,[[0,0],[.12,ys],[.5,ys],[.6,0],[1,0]],{timingStatus:`asset-calibrated-center-interlock`,angleStatus:`asset-calibrated`}),xs=ms(`leg`,90,null,{sourceTravel:Object.freeze({up:.2,down:.5}),timingStatus:`asset-calibrated-center-interlock`}),Ss=ms(`bay`,90,[[0,0],[.6,0],[.65,90],[.9,90],[.94,0],[1,0]],{timingStatus:`asset-calibrated-center-interlock`}),Cs=ms(`leg`,90,[[0,0],[.6,0],[.65,80],[.9,80],[1,90]],{timingStatus:`asset-calibrated-center-interlock`}),ws=Object.freeze({a343:Object.freeze({GearLDoor:bs,GearRDoor:bs,GearLeftDoor:xs,GearRightDoor:xs,GearCFwdDoorL:Ss,GearCFwdDoorR:Ss,GearCAftDoorL:Cs,GearCAftDoorR:Cs}),a346:Object.freeze({trampilla:gs,trampilla_001:gs,trampilla_002:hs,trampilla_003:hs,trampilla_004:hs,trampilla_007:hs}),a380:Object.freeze({nosegrdoor_fl:_s,nosegrdoor_fr:_s,nosegrdoor_rl:vs,nosegrdoor_rr:vs})});function Ts(e,t){let n=Object.hasOwn(ws,e)?ws[e]:null;return n&&Object.hasOwn(n,t)?n[t]:null}function Es(e,t){if(!e)return null;let n=ae(t),r=n.extension;if(e.sourceTravel)return ae(t,e.sourceTravel).gear*e.degrees*Math.PI/180;if(!e.schedule)return n.bayDoor*e.degrees*Math.PI/180;let i=e.schedule,a=i.at(-1)[1];for(let e=1;e<i.length;e++){let[t,n]=[i[e-1],i[e]];if(r<=n[0]){a=t[1]+(n[1]-t[1])*(r-t[0])/(n[0]-t[0]);break}}return a*Math.PI/180}function Ds(e,t,n,r){if(e!==`a346`||![`trampilla`,`trampilla_001`].includes(t))return null;let i=n.geometry.attributes.position,a=new ct,o=new q;for(let e=0;e<i.count;e++)a.expandByPoint(o.fromBufferAttribute(i,e).applyMatrix4(r));let s=a.getCenter(new q);return s.x=s.x<0?a.min.x:a.max.x,s.y=a.max.y+.1,{center:s,axis:new q(0,0,1),status:`asset-calibrated-hinge`}}var Os={b748:/^(?:NLG_[LR]_(?:sm|lg)(?:in)?|FLG_[FMR][LR]_(?:out|in)(?:in)?)$/,a346:/^(?:Gear(?:Left|Right)Door|[lr]geardoor|trampilla(?:_\d+)?)$/i,b773:/^(?:[LR](?:main|wing)_geardoor|[LR][FR]door|[LR]ramdoor)(?:_\d+)?$/i,an225:/^[LR]-(?:NG-(?:(?:IS|OS)-Door|CDoor)|MG-\d+-(?:UDoor|LDoor|CDoor))$/,a380:/^(?:door[1-4]B(?:_\d+)?|gear_cover_[mr]_[lr]\d?|nosegrdoor_[fr][lr])$/},ks=(e,t)=>e===`b748`?t.startsWith(`NLG`):e===`a346`?t.startsWith(`trampilla`):e===`b773`?/^[LR]Fdoor/.test(t):e===`an225`?/-NG-/.test(t):t.startsWith(`nosegrdoor`),As=(e,t)=>e===`b748`?/_sm(?:in)?$/.test(t)?`leg`:`bay`:e===`a346`?/^[lr]geardoor$/.test(t)?`leg`:`bay`:e===`b773`&&/main_geardoor/.test(t)?`bay`:`leg`;function js(e,t,n){let r=new z;r.name=`runtime-asset-gear-doors`;let i=[],a=new Set,o=new Map,s=new Set,c=!1;t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let l=t.matrixWorld.clone().invert(),u=[];e.traverse(e=>{e.isMesh&&Os[n]?.test(e.name)&&u.push(e)});let d=()=>{i.forEach(({source:e,visible:t})=>{e.visible=t}),a.forEach(e=>e.dispose()),r.removeFromParent(),r.clear()};try{for(let e of u){i.push({source:e,visible:e.visible});let t=n===`an225`&&e.name.endsWith(`CDoor`);if(e.visible=!1,t)continue;let c=e.geometry.clone();a.add(c);let u=new J().multiplyMatrices(l,e.matrixWorld);c.applyMatrix4(u),c.computeBoundingBox();let d=c.boundingBox,f=d.getCenter(new q),p=f.x<0?-1:1,m=[e.name.replace(/_\d+$/,``),e.geometry.index?.count??e.geometry.attributes.position.count,...d.min.toArray().map(e=>e.toFixed(2)),...d.max.toArray().map(e=>e.toFixed(2))].join(`:`);if(o.has(m)){c.dispose(),a.delete(c);continue}o.set(m,e),f.x=p<0?d.min.x:d.max.x,f.y=d.max.y;let h=Ds(n,e.name,e,u);h&&f.copy(h.center),c.translate(-f.x,-f.y,-f.z);let g=new z;g.name=`runtime-door-${n}-${e.name}`,g.position.copy(f);let _=ne(n,e.name),v=Ts(n,e.name),y=_?.legGroup??(ks(n,e.name)?`nose`:`main`);g.userData={side:p,role:_?.role??v?.role??As(n,e.name),legGroup:y,boeingDoor:_,airbusDoor:v,airbusHinge:h},s.add(y);let b=new W(c,e.material);b.name=`runtime-door-surface-${n}-${e.name}`,b.userData.sourceName=e.name,b.castShadow=!0,b.receiveShadow=!0,g.add(b),r.add(g)}}catch(e){throw d(),e}return{root:r,count:r.children.length,supportsLegs:[...s],update(e){c||r.children.forEach(t=>{let n=t.userData.boeingDoor?$e(t.userData.boeingDoor,e):De(e,t.userData.role),r=Es(t.userData.airbusDoor,e)??n*1.6;t.userData.airbusHinge?t.quaternion.setFromAxisAngle(t.userData.airbusHinge.axis,t.userData.side*r):t.rotation.z=t.userData.side*r})},dispose(){c||(c=!0,d())}}}var Ms=new Set([`mitad`,`mitad_001`,`mitad_002`,`mitad_003`]),Ns=/^(?:center|fuselage[AB](?:_\d+)?)$/;function Ps(t,n){let r=new z;r.name=`runtime-a346-center-bay`;let i=new Set,a=[],o=[],s={sourceArea:0,retainedArea:0,transferredArea:0,transferredTriangles:0},c=!1,l=()=>{a.forEach(({source:e,visible:t})=>{e.visible=t}),i.forEach(e=>e.dispose()),r.removeFromParent(),r.clear()};n.updateWorldMatrix(!0,!0),t.updateWorldMatrix(!0,!0);let u=n.matrixWorld.clone().invert(),d=[];if(t.traverse(e=>{e.isMesh&&Ms.has(e.name)&&d.push(e)}),d.length!==4)return{root:r,count:0,supportsLegs:[],stats:s,update(){},dispose(){}};try{for(let e of d){let t=e.geometry.clone();i.add(t),t.applyMatrix4(u.clone().multiply(e.matrixWorld)),t.computeBoundingBox();let n=t.boundingBox.clone(),s=ft(t).map(e=>e.points.map(e=>e.position.clone())),c=n.getCenter(new q),l=c.x<0?-1:1;c.x=l<0?n.min.x:n.max.x,c.y=n.max.y,t.translate(-c.x,-c.y,-c.z);let d=new z;d.name=`runtime-a346-central-${e.name}`,d.position.copy(c),d.userData={centralDoor:!0,side:l,role:e.name===`mitad_002`||e.name===`mitad_003`?`leg`:`bay`,legGroup:`center`};let f=new W(t,e.material);f.name=`runtime-door-surface-a346-${e.name}`,f.userData.sourceName=e.name,d.add(f),r.add(d),o.push({pivot:d,regions:s}),a.push({source:e,visible:e.visible}),e.visible=!1}let n=[];t.traverseVisible(e=>{e.isMesh&&Ns.test(e.name)&&n.push(e)});for(let t of n){let n=t.geometry.clone();n.applyMatrix4(u.clone().multiply(t.matrixWorld));let c=[],l=o.map(()=>[]),d=0;for(let t of ft(n)){let n=[t.points];s.sourceArea+=e(t.points);for(let r=0;r<o.length;r++)for(let i of o[r].regions){let a=[];for(let o of n){let n=Tt(o,i);a.push(...n.outside),n.inside.length&&e(n.inside)>1e-8&&(l[r].push({points:n.inside,materialIndex:t.materialIndex}),d++)}n=a}n.forEach(e=>c.push({points:e,materialIndex:t.materialIndex}))}if(!d){s.retainedArea+=ft(n).reduce((t,n)=>t+e(n.points),0),n.dispose();continue}let f=We(c,n.attributes);i.add(f),s.retainedArea+=c.reduce((t,n)=>t+e(n.points),0);let p=new W(f,t.material);p.name=`runtime-a346-retained-${t.name}`,p.castShadow=!0,p.receiveShadow=!0,r.add(p);for(let r=0;r<o.length;r++)if(l[r].length){let a=We(l[r],n.attributes);i.add(a);let c=o[r].pivot;a.translate(-c.position.x,-c.position.y,-c.position.z);let u=new W(a,t.material);u.name=`runtime-door-skin-a346-${t.name}-${r}`,u.userData.sourceName=t.name,u.castShadow=!0,u.receiveShadow=!0,c.add(u),s.transferredArea+=l[r].reduce((t,n)=>t+e(n.points),0),s.transferredTriangles+=l[r].reduce((e,t)=>e+t.points.length-2,0)}n.dispose(),a.push({source:t,visible:t.visible}),t.visible=!1}}catch(e){throw l(),e}return{root:r,count:4,supportsLegs:[`center`],stats:s,update(e){if(c)return;let t=ae(e),n=t.extension,r=n<.2?n/.2*80:n>.8?80+(n-.8)*50:80;for(let{pivot:e}of o){let n=e.userData.role===`bay`?t.bayDoor*Math.PI/2:r*Math.PI/180;e.rotation.z=e.userData.side*n}},dispose(){c||(c=!0,l())}}}function Fs(e){let t=new z;t.name=`runtime-asset-gear-doors`,t.add(...e.map(e=>e.root));let n=!1;return{root:t,count:e.reduce((e,t)=>e+t.count,0),supportsLegs:[...new Set(e.flatMap(e=>e.supportsLegs))],update(t){n||e.forEach(e=>e.update(t))},dispose(){n||(n=!0,e.toReversed().forEach(e=>e.dispose?.()),t.removeFromParent(),t.clear())}}}var Is=/^(?:GearC(?:Fwd|Aft)Door[LR]|Gear[LR]Door)$/;function Ls(t,n,r){if(r.a343CenterBay)return r;let i=new z;i.name=`runtime-a343-center-closure-skins`;let a=new Set,o=[],s=[],c=[],l={sourceArea:0,retainedArea:0,transferredArea:0},u=!1;n.updateWorldMatrix(!0,!0),t.updateWorldMatrix(!0,!0);let d=n.matrixWorld.clone().invert();if(r.root.traverse(e=>{let n=e.children[0]?.userData.sourceName;if(!Is.test(n??``))return;let r=t.getObjectByName(n),i=r.geometry.clone().applyMatrix4(d.clone().multiply(r.matrixWorld));c.push({pivot:e,regions:bt(ft(i).map(e=>e.points.map(e=>e.position.clone())))}),i.dispose()}),c.length!==6)return r;let f=()=>{o.forEach(({source:e,visible:t})=>{e.visible=t}),s.forEach(e=>e.removeFromParent()),a.forEach(e=>e.dispose()),i.removeFromParent(),i.clear()},p=[];t.traverseVisible(e=>{e.isMesh&&/^(?:mitad\d*|_LightGr005)$/.test(e.name)&&p.push(e)});try{for(let t of p){let n=t.geometry.clone().applyMatrix4(d.clone().multiply(t.matrixWorld)),r=[],u=c.map(()=>[]);for(let t of ft(n)){l.sourceArea+=e(t.points);let n=[t.points];for(let r=0;r<c.length;r++)for(let i of c[r].regions){let a=[];for(let o of n){let n=Tt(o,i);a.push(...n.outside),n.inside.length&&e(n.inside)>0&&u[r].push({points:n.inside,materialIndex:t.materialIndex})}n=a}n.forEach(e=>r.push({points:e,materialIndex:t.materialIndex}))}let f=We(r,n.attributes);a.add(f);let p=new W(f,t.material);p.name=`runtime-a343-retained-${t.name}`,i.add(p),l.retainedArea+=r.reduce((t,n)=>t+e(n.points),0);for(let r=0;r<c.length;r++)if(u[r].length){let i=We(u[r],n.attributes);a.add(i);let o=c[r].pivot;i.translate(-o.position.x,-o.position.y,-o.position.z);let d=new W(i,t.material);d.name=`runtime-door-skin-a343-${t.name}-${r}`,d.userData={sourceName:t.name,closureSkin:!0},o.add(d),s.push(d),l.transferredArea+=u[r].reduce((t,n)=>t+e(n.points),0)}n.dispose(),o.push({source:t,visible:t.visible}),t.visible=!1}}catch(e){throw f(),e}let m=Fs([r,{root:i,count:0,supportsLegs:[],update(){},dispose(){u||(u=!0,f())}}]);return{...m,a343CenterBay:!0,stats:l,update(e){m.update(e),!u&&r.root.traverse(t=>{let n=t.children[0]?.userData.sourceName,r=Ts(`a343`,n);if(!r)return;let i=Es(r,e);t.userData.sourceAxis?t.quaternion.setFromAxisAngle(t.userData.sourceAxis,Math.sign(t.userData.openAngle)*i):t.rotation.z=t.userData.openingSign*i})}}}var Rs=/^(?:gear.*door.*|(?:nose|main|left|right)gear.*(?:door.*|dr\d+)|(?:lh|rh)(?:gearib|f?nose|ob|ib|f)door|(?:left|right)maindoor[23]|lgdoor(?:left|right)front2?)$/i,zs=/^gear[NC]doorC$/i,Bs=/^Gear[NC]AftDoor[LR]$|^NoseGearDoor(?:lr|rr)$/i,Vs=/^Gear[LR]Door$|^(?:Left|Right)GearDoor$|^[lr]hgearibdoor$|^(?:left|right)maindoor[23]$/i,Hs=/^lgdoor(?:left|right)front2?$/i,Us=(e,t,n,r)=>Object.freeze({center:Object.freeze(e),axis:Object.freeze(t),angle:n,role:r}),Ws=Object.freeze({GearLeftDoor:Us([0,-6.2339,-1.262],[-1,0,0],90,`leg`),GearRightDoor:Us([0,6.2339,-1.262],[1,0,0],90,`leg`),GearLDoor:Us([0,-1.3713,-3.1752],[-1,0,0],-80,`bay`),GearRDoor:Us([0,1.3713,-3.1752],[1,0,0],-80,`bay`)}),Gs=([e,t,n])=>new q(e,n,-t);function Ks(e,t){let n=e.filter(e=>Hs.test(e.name)).map(e=>{let n=new ct().setFromBufferAttribute(e.geometry.attributes.position);return n.applyMatrix4(new J().multiplyMatrices(t,e.matrixWorld)),{source:e,z:n.getCenter(new q).z}}),r=(Math.min(...n.map(e=>e.z))+Math.max(...n.map(e=>e.z)))/2;return new Set(n.filter(e=>e.z>r).map(e=>e.source))}function qs(e,t){if(e.userData.aircraftId===`b38m`)return ds(e,t);if(e.userData.aircraftId===`b738`)return ps(e,t);if(e.userData.aircraftId===`b707`)return cs(e,t);if(e.userData.aircraftId===`an225`)return fe(e,t);if(e.userData.aircraftId===`a346`){let n=js(e,t,`a346`);try{return Fs([n,Ps(e,t)])}catch(e){throw n.dispose(),e}}if([`b773`,`an225`,`a380`,`b748`].includes(e.userData.aircraftId))return js(e,t,e.userData.aircraftId);let n=new z;n.name=`runtime-asset-gear-doors`,t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let r=t.matrixWorld.clone().invert(),i=[];e.traverse(e=>{e.isMesh&&Rs.test(e.name)&&!zs.test(e.name)&&i.push(e)});let a=new Map(i.map(e=>[e,e.visible])),o=e.userData.aircraftId===`a350`?Ks(i,r):new Set,s=new Set,c=new Set;try{for(let t of i){let i=t.geometry.clone();c.add(i);let a=new J().multiplyMatrices(r,t.matrixWorld);i.applyMatrix4(a),i.computeBoundingBox();let l=i.boundingBox,u=l.getCenter(new q),d=u.x<0?-1:1,f=Vs.test(t.name);u.x=d<0===f?l.max.x:l.min.x;let p=e.userData.aircraftId===`b757`&&/^MainGearDr[23]$/.test(t.name);p&&(u.y=l.max.y);let m=e.userData.aircraftId===`a343`?Ws[t.name]:null;m?.role===`leg`&&u.copy(Gs(m.center).applyMatrix4(a)),i.translate(-u.x,-u.y,-u.z);let h=new z;h.name=`runtime-door-${t.name}`,h.position.copy(u),h.userData.side=d,h.userData.openingSign=f?-d:d;let g=e.userData.aircraftId===`a350`&&/^(?:left|right)maindoor3$/i.test(t.name),_=e.userData.aircraftId===`a350`&&Hs.test(t.name),v=e.userData.aircraftId===`a343`&&/^GearCAftDoor[LR]$/.test(t.name);h.userData.openAngle=v?Math.PI/2:_?(o.has(t)?70:68)*Math.PI/180:g?2:p||f&&[`a319`,`a320`].includes(e.userData.aircraftId)?1.8:1.35,h.userData.role=Bs.test(t.name)||o.has(t)?`leg`:`bay`,h.userData.mechanicalNose=o.has(t);let y=ne(e.userData.aircraftId,t.name);y&&(h.userData.role=y.role,h.userData.boeingDoor=y),h.userData.centerAft=v,m&&(h.userData.role=m.role,h.userData.openAngle=m.role===`bay`?-1.35:m.angle*Math.PI/180,h.userData.sourceAngleReference=m.angle*Math.PI/180,h.userData.sourceAxis=Gs(m.axis).transformDirection(a),h.userData.sourceLeg=m.role===`leg`,h.userData.sourceHingeReference=Gs(m.center).applyMatrix4(a),h.userData.hingeSource=m.role===`leg`?`source`:`asset-calibrated`);let b=new W(i,t.material);b.name=`runtime-door-surface-${t.name}`,b.userData.sourceName=t.name,b.castShadow=!0,b.receiveShadow=!0,h.add(b),n.add(h),t.visible=!1;let x=/nose|^gearN|^lgdoor/i.test(t.name)?`nose`:/^gearC/i.test(t.name)?`center`:`main`;h.userData.legGroup=x,s.add(x)}}catch(e){throw c.forEach(e=>e.dispose()),a.forEach((e,t)=>{t.visible=e}),e}let l=!1,u={root:n,count:i.length,supportsLegs:[...s],update(e){if(l)return;let t=ae(e),r=t.extension;n.children.forEach(e=>{let n=r<.2?r/.2*80/90:r>.8?(80+(r-.8)*50)/90:80/90,i=(e.userData.boeingDoor?$e(e.userData.boeingDoor,r):e.userData.centerAft?n:e.userData.sourceLeg?t.gear:e.userData.mechanicalNose?Math.max(0,Math.min(1,(r-.1)/.2)):De(r,e.userData.role))*e.userData.openAngle;i===0?e.rotation.set(0,0,0):e.userData.sourceAxis?e.quaternion.setFromAxisAngle(e.userData.sourceAxis,i):e.rotation.z=e.userData.openingSign*i})},dispose(){l||(l=!0,a.forEach((e,t)=>{t.visible=e}),c.forEach(e=>e.dispose()),n.removeFromParent(),n.clear())}};if(e.userData.aircraftId===`a343`&&ke.a343.legs.some(e=>e.airbusMotion===`a343-center-forward`))try{return Ls(e,t,u)}catch(e){throw u.dispose(),e}return u}var Js=new WeakMap;function Ys(e){if(Js.has(e))return Js.get(e);e.updateMatrixWorld(!0);let t=e.getObjectByName(`Object_16`);if(!t?.isMesh)return null;let n=new ct().setFromObject(e),r=n.max.x-n.min.x;if(!Number.isFinite(r)||r<=0)return null;let i=39.52/r,a=n.getCenter(new q),o=t.geometry.clone(),s=o.attributes.position,c=t.matrixWorld.clone().invert(),l=new q,u=0;for(let e=0;e<s.count;e++){l.fromBufferAttribute(s,e).applyMatrix4(t.matrixWorld);let r=(l.z-a.z)*i,o=(l.y-n.min.y)*i-1,d=-(l.x-a.x)*i,f=Math.sign(r)*.908,p=r-f,m=d+.172,h=Math.hypot(p,m);o<=-.35||o>=.25||Math.abs(r)>=1.7||h<=.43||h>=.61||(l.set(a.x-(-.172+m/h*.61)/i,l.y,a.z+(f+p/h*.61)/i).applyMatrix4(c),s.setXYZ(e,l.x,l.y,l.z),u++)}if(!u)return o.dispose(),null;o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere();let d=t.geometry;t.geometry=o;let f=!1;e.traverse(e=>{e.isMesh&&e.geometry===d&&(f=!0)}),f||d.dispose();let p=Object.freeze({clearRadius:.61,vertices:u,reason:`measured-tyre-crown-clearance`});return Js.set(e,p),p}var Xs=/^\/liveries\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.png$/,Zs=e=>new Set(e).forEach(e=>e.dispose());function Qs(e,{loadTexture:t=e=>new Oe().loadAsync(e)}={}){let n=new Map,r=new Map,i=new Map,a=new Map;e.forEach(e=>e.traverse(e=>{if(e.userData.liveryWindowOverlay&&r.set(e,e.visible),Array.isArray(e.userData.liveryOnlyChannels)&&i.set(e,e.visible),(Array.isArray(e.userData.liveryOnlyIds)||Array.isArray(e.userData.hiddenForLiveryIds))&&a.set(e,{visible:e.visible,only:e.userData.liveryOnlyIds,hidden:e.userData.hiddenForLiveryIds}),e instanceof W)for(let t of Array.isArray(e.material)?e.material:[e.material]){if(n.has(t))continue;let e=t;n.set(e,{map:e.map??null,color:e.color?.clone()??null,transparent:e.transparent,opacity:e.opacity,side:e.side,depthWrite:e.depthWrite})}}));let o=!1,s=0,c=[],l={selected:`default`,applied:`default`,status:`ready`};function u(){r.forEach((e,t)=>{t.visible=e}),i.forEach((e,t)=>{t.visible=e}),a.forEach(({visible:e},t)=>{t.visible=e}),n.forEach((e,t)=>{t.map=e.map,e.color&&t.color.copy(e.color);for(let n of[`transparent`,`opacity`,`side`,`depthWrite`])t[n]=e[n];t.needsUpdate=!0}),Zs(c),c=[]}function d(e){if(!e||typeof e.id!=`string`||!e.id||!Array.isArray(e.textures)||e.textures.length>16)throw Error(`Invalid livery`);if(e.id==="default"){if(e.textures.length)throw Error(`Invalid default`);return[]}if(!e.textures.length)throw Error(`Missing livery textures`);let t=new Set;return e.textures.map(e=>{if(!e||typeof e.path!=`string`||!Xs.test(e.path)||e.path.includes(`..`)||!Array.isArray(e.materials)||!e.materials.length)throw Error(`Invalid texture`);if(e.channel!==void 0&&(!Number.isInteger(e.channel)||e.channel<0||e.channel>3))throw Error(`Invalid UV channel`);let r=[];for(let i of e.materials){if(typeof i!=`string`||t.has(i))throw Error(`Duplicate material`);t.add(i);let e=[...n.keys()].filter(e=>e.name===i);if(!e.length)throw Error(`Livery material missing`);r.push(...e)}return{path:e.path,channel:e.channel,targets:r}})}function f(e,t,n,r){let i=e.clone();if(t){for(let e of[`mapping`,`channel`,`wrapS`,`wrapT`,`magFilter`,`minFilter`,`anisotropy`,`flipY`,`rotation`,`matrixAutoUpdate`])i[e]=t[e];for(let e of[`offset`,`repeat`,`center`,`matrix`])i[e].copy(t[e])}else i.flipY=!1;return r!==void 0&&(i.channel=r),i.name=n,i.colorSpace=v,i.needsUpdate=!0,i}async function p(e){if(o)return!1;let p=++s,m;try{m=d(e)}catch{return l={...l,selected:typeof e?.id==`string`?e.id:l.selected,status:`error`},!1}if(l={...l,selected:e.id,status:`loading`},!m.length)return u(),l={selected:`default`,applied:`default`,status:`ready`},!0;let h=await Promise.allSettled(m.map(e=>t(e.path))),g=h.flatMap(e=>e.status===`fulfilled`?[e.value]:[]);if(o||p!==s)return Zs(g),!1;if(h.some(e=>e.status===`rejected`))return Zs(g),l={...l,status:`error`},!1;let _=[],v=[];try{m.forEach((e,t)=>{let r=new Map;e.targets.forEach(i=>{let a=n.get(i).map;if(!r.has(a)){let n=f(g[t],a,e.path,e.channel);r.set(a,n),_.push(n)}v.push({material:i,texture:r.get(a),channel:e.channel})})})}catch{return Zs([...g,..._]),l={...l,status:`error`},!1}return u(),v.forEach(({material:e,texture:t,channel:n})=>{e.map=t,e.color?.setHex(16777215),e.userData.opaqueLiveryChannels?.includes(n)&&(e.transparent=!1,e.opacity=1,e.side=0,e.depthWrite=!0),e.needsUpdate=!0}),r.forEach((e,t)=>{let n=t.userData.paintedWindowChannels??[];t.visible=e&&!m.some(e=>n.includes(e.channel))}),i.forEach((e,t)=>{t.visible=e||m.some(e=>t.userData.liveryOnlyChannels.includes(e.channel))}),a.forEach(({visible:t,only:n,hidden:r},i)=>{i.visible=Array.isArray(n)?n.includes(e.id):t,r?.includes(e.id)&&(i.visible=!1)}),c=_,Zs(g),l={selected:e.id,applied:e.id,status:`ready`},!0}function m(){o||(o=!0,s++,u())}return{setLivery:p,getState:()=>({...l}),dispose:m}}var $s=new WeakMap,ec=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),tc=new Set([111,112,113,114,115,116,118,120,121,122,125,126,127,128,129,133,134,135,136,137,138,139,141,142,144,150,362,363,365,366,370,372]),nc=new Set([73,74,75,76,77,78,79,80]),rc=new Set([294,298,299,301,303,306,314,315,316,324,328,329,338,341,349,350,351,352]),ic=new Set([204,205,206,207,208,209,210,262,263,264,265,266,267,269]),ac=e=>e.userData.sourceMeshIndex;function oc(e){let t=ac(e);return tc.has(t)?`body`:t===119?`body-windows`:nc.has(t)?`tail`:rc.has(t)?`engine`:ic.has(t)?`winglet`:null}function sc(e,t=e.x<0?-1:1){let n=ec((e.z+22.255)/44.51),r=ec((4.377-e.y)/4.287);return[.004+n*.991,(t<0?.171:.442)+r*.105]}function cc(e,t){let n=ec((e.y-4.125)/6.105),r=14.34+5.56*n,i=20.15+1.49*n,a=ec((e.z-r)/Math.max(.2,i-r));return[(.8+.143*n)*(1-a)+(.952+.033*n)*a,(t<0?.181:.455)-n*.146]}function lc(e,t){let n=ec((e.z+7.05)/3.72),r=ec((e.y+1.02)/2.62);return[.452+(t<0?n:1-n)*.244,.874-r*.157]}function uc(e,t){let n=ec((e.z-2.25)/3.1),r=ec((e.y-2.34)/2.71);return[(t<0?.811:.909)+n*.078,.697-r*.129]}function dc(e,t){let n=e.reduce((e,t)=>e+t.x,0)<0?-1:1;if(t.startsWith(`body`)&&Math.min(...e.map(e=>e.x))<0&&Math.max(...e.map(e=>e.x))>0){let t=e.reduce((e,t)=>e+t.y,0)/3>2;return e.map(()=>t?[.1,.173]:[.2,.7])}return e.map(e=>t.startsWith(`body`)?sc(e,n):t===`tail`?cc(e,n):t===`engine`?lc(e,n):uc(e,n))}function fc(e){if($s.has(e))return{...$s.get(e)};let t={channel:2,meshes:0,triangles:0},n=new Set;return e.updateMatrixWorld(!0),e.traverse(e=>{if(!e.isMesh||Array.isArray(e.material)||e.material.name.startsWith(`a321xlr-livery-`))return;let r=oc(e);if(!r)return;let i=e.geometry;if(!i.attributes.position)return;let a=i.index?i.toNonIndexed():i.clone(),o=a.attributes.position,s=new Float32Array(o.count*2);for(let t=0;t<o.count;t+=3)dc([0,1,2].map(n=>new q().fromBufferAttribute(o,t+n).applyMatrix4(e.matrixWorld)),r).forEach((e,n)=>s.set(e,(t+n)*2));a.setAttribute(`uv2`,new He(s,2));let c=e.material.clone();c.name=`a321xlr-livery-`+r,c.userData={...c.userData,liveryOriginalMaterial:e.material.name,...r===`body-windows`?{opaqueLiveryChannels:[2]}:{}},e.geometry=a,e.material=c,n.add(i),t.meshes++,t.triangles+=o.count/3}),e.traverse(e=>{e.isMesh&&n.delete(e.geometry)}),n.forEach(e=>e.dispose()),$s.set(e,t),{...t}}var pc=new WeakMap,mc=-139.8185,hc=/^(?:BodyPart6|FrontBodyPart1|LeftTail1|RightTail1|RightWing1|RightProtectionFrontGear1|TrimPart1|Gear1)Mtl$|^b38m-livery-projection$/;function gc(e,t,n){let r=[];for(let[i,a,o]of[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]])for(let s=0;s<4;s++){let c=(o+s*30)*Math.PI/180;r.push([i*(e/2-n)+Math.cos(c)*n,a*(t/2-n)+Math.sin(c)*n])}return r}function _c(e){let t=new Map,n=new q,r=new q,i=new q;for(let a of e){let e=a.geometry,o=e.attributes.position,s=e.index;for(let e=0;e<(s?.count??o.count);e+=3){if(n.fromBufferAttribute(o,s?s.getX(e):e).applyMatrix4(a.matrixWorld),r.fromBufferAttribute(o,s?s.getX(e+1):e+1).applyMatrix4(a.matrixWorld),i.fromBufferAttribute(o,s?s.getX(e+2):e+2).applyMatrix4(a.matrixWorld),Math.max(n.y,r.y,i.y)<51||Math.min(n.y,r.y,i.y)>53)continue;let c=new q().crossVectors(r.clone().sub(n),i.clone().sub(n)).normalize(),l=(r.y-i.y)*(n.x-i.x)+(i.x-r.x)*(n.y-i.y);if(Math.abs(c.z)<.7||Math.abs(l)<1e-10)continue;let u={a:n.clone(),b:r.clone(),c:i.clone(),normal:c,denominator:l};for(let e=Math.floor(Math.min(n.x,r.x,i.x)/4);e<=Math.floor(Math.max(n.x,r.x,i.x)/4);e++)t.has(e)||t.set(e,[]),t.get(e).push(u)}}return(e,n,r)=>{let i=null;for(let{a,b:o,c:s,normal:c,denominator:l}of t.get(Math.floor(e/4))??[]){if(c.z*r<.7)continue;let t=((o.y-s.y)*(e-s.x)+(s.x-o.x)*(n-s.y))/l,u=((s.y-a.y)*(e-s.x)+(a.x-s.x)*(n-s.y))/l;if(t<-1e-7||u<-1e-7||t+u>1.0000001)continue;let d=t*a.z+u*o.z+(1-t-u)*s.z;(d-mc)*r<4||(d-mc)*r>9||i&&(d-i.point.z)*r<0||(i={point:new q(e,n,d).addScaledVector(c,.026),normal:c.clone()})}return i}}function vc(e){if(pc.has(e))return pc.get(e);e.updateMatrixWorld(!0);let t=[];e.traverse(e=>{e.isMesh&&(Array.isArray(e.material)?e.material:[e.material]).some(e=>hc.test(e.name))&&t.push(e)});let n=gc(1.18,1.76,.34),r=gc(.97,1.53,.28),i=[],a=[],o=[],s=[],c=0,l=_c(t),u=new J().copy(e.matrixWorld).invert(),d=new Y().getNormalMatrix(u);for(let e of[-1,1])for(let t=0;t<47;t++){if(t===19||t===20)continue;let f=351-t*2.15,p=[...n,...r,[0,0]].map(([t,n])=>l(f+t,52+n,e));if(p.some(e=>!e))continue;let m=i.length/3;for(let e of p)e.point.applyMatrix4(u),e.normal.applyMatrix3(d).normalize(),i.push(...e.point.toArray()),a.push(...e.normal.toArray());let h=(t,n,r,i)=>t.push(m+n,m+(e>0?r:i),m+(e>0?i:r));for(let e=0;e<16;e++){let t=(e+1)%16;h(o,e,t,16+e),h(o,t,16+t,16+e),h(s,32,16+e,16+t)}c++}if(!c){let t={windows:0,root:null};return pc.set(e,t),t}let f=new Ke;f.setAttribute(`position`,new O(i,3)),f.setAttribute(`normal`,new O(a,3)),f.setIndex([...o,...s]),f.addGroup(0,o.length,0),f.addGroup(o.length,s.length,1),f.computeBoundingBox(),f.computeBoundingSphere();let p=new ve({name:`b38m-cabin-window-frames`,color:5267819,roughness:.4,metalness:.35}),m=new ve({name:`b38m-cabin-glass`,color:1322042,roughness:.23,metalness:.25}),h=new W(f,[p,m]);h.name=`b38m-cabin-windows`,h.userData.windowCount=c,h.userData.liveryWindowOverlay=!0,h.userData.paintedWindowChannels=[1],h.castShadow=!1,h.receiveShadow=!0,e.add(h);let g={windows:c,root:h};return pc.set(e,g),g}var yc=e=>Math.max(0,Math.min(1,e)),bc=/^(?:BodyPart6|LeftTail1|RightTail1|RightWing1|RightProtectionFrontGear1|TrimPart1|Gear1)Mtl$/,xc=e=>({forward:e.x,side:e.z+139.8185,height:e.y});function Sc(e,t){if(t.name===`Engine1Mtl`)return`engine`;if(t.name===`Winglets1Mtl`)return`winglet`;if(!bc.test(t.name))return null;if(e.every(e=>Math.abs(e.side)<4.6&&e.forward<275)&&e.some(e=>e.height>57.6))return`fin`;if(!e.every(e=>Math.abs(e.side)<8.3&&e.height>39.7&&e.height<58.5))return null;let n=e.reduce((e,t)=>({height:e.height+t.height,side:e.side+t.side}),{height:0,side:0});return n.height/3>56.6||e.some(e=>e.side<0)&&e.some(e=>e.side>0)?n.height/3>49?`roof`:`belly`:n.height/3<42?`belly`:`body`}function Cc(e,t,n,r){if(t===`roof`)return[.43,.018];if(t===`belly`)return[.5,.104];if(t===`engine`)return[.5+yc((e.forward-305.553)/13.324)*.21,.345+yc((47.278-e.height)/9.498)*.115];if(t===`winglet`){let t=yc((59.509-e.height)/11.146),r=yc((e.forward-272.513)/10.701),i=.147+t*.013+r*(.024+t*.039);return[n?i:1-i,.79+t*(.096-r*.005)]}if(t===`fin`){let t=yc((84.521-e.height)/30.121),r=219.223+t*5.274,i=225.98+t*28.85,a=yc((e.forward-r)/(i-r)),o=.015+t*.047,s=o+(.064+t*.13-o)*a;return[n?s:1-s,.788+t*(.201-a*.049)]}let i=yc((e.forward-219.223)/149.977),a=yc((e.height-40.36)/17.209),o=r?e.height>=52?.176-yc((e.height-52)/6.296)*.062:.218-yc((e.height-40.36)/11.64)*.042:.218-a*.104;return[n?.975-i*.944:.031+i*.944,o-(n?0:.109)]}function wc(e){e.updateMatrixWorld(!0);let t=new Set,n={channel:2,meshes:0,triangles:0};return e.traverse(e=>{if(!e.isMesh)return;let r=Array.isArray(e.material)?e.material:[e.material];if(!r.some(e=>bc.test(e.name)||[`Engine1Mtl`,`Winglets1Mtl`].includes(e.name)))return;let i=e.geometry,a=i.attributes.position;if(!a)return;let o=i.index?.array??Array.from({length:a.count},(e,t)=>t),s=i.groups.length?i.groups:[{start:0,count:o.length,materialIndex:0}],c=Object.fromEntries(Object.entries(i.attributes).map(([e,t])=>[e,Array.from(t.array)])),l=Array(a.count*2).fill(0),u=[...l],d=[],f=new q;for(let t=0;t<a.count;t++)f.fromBufferAttribute(a,t).applyMatrix4(e.matrixWorld),d.push(xc(f));let p=[...r],m=new Map,h=new Map,g=new Map,_=new Set,v=0;function y(e,t,n){let r=`${e}:${t}:${n}`;if(g.has(r))return g.get(r);let a=e;if(_.has(e)){a=c.position.length/3;for(let[t,n]of Object.entries(i.attributes))for(let r=0;r<n.itemSize;r++)c[t].push(n.getComponent(e,r))}else _.add(e);let o=d[e];return l.splice(a*2,2,...Cc(o,t,n,!1)),u.splice(a*2,2,...Cc(o,t,n,!0)),g.set(r,a),a}for(let e of s){let t=e.materialIndex??0,n=r[t];for(let r=e.start;r<e.start+e.count;r+=3){let e=[o[r],o[r+1],o[r+2]],i=e.map(e=>d[e]),a=Sc(i,n),s=t,c=e;if(a){if(!m.has(s)){let e=n.clone();e.name=a===`engine`?`b38m-ng-engine`:a===`winglet`?`b38m-ng-winglet`:`b38m-livery-projection`,m.set(s,p.length),p.push(e)}s=m.get(s);let t=i.reduce((e,t)=>e+t.side,0)<0;c=e.map(e=>y(e,a,t)),v++}else for(let t of e)_.add(t);h.has(s)||h.set(s,[]),h.get(s).push(...c)}}if(!v)return;let b=i.clone();for(let[e,t]of Object.entries(i.attributes))b.setAttribute(e,new He(new t.array.constructor(c[e]),t.itemSize,t.normalized));b.setAttribute(`uv2`,new O(l,2)),b.setAttribute(`uv3`,new O(u,2)),b.clearGroups();let x=[];for(let[e,t]of h)b.addGroup(x.length,t.length,e),x.push(...t);b.setIndex(x),b.computeBoundingBox(),b.computeBoundingSphere(),e.geometry=b,e.material=p,t.add(i),n.meshes++,n.triangles+=v}),e.traverse(e=>{e.isMesh&&t.delete(e.geometry)}),t.forEach(e=>e.dispose()),vc(e),n}var Tc=new Set([`nosecone`,`fuselage_1003`,`tail_section`,`fuselage_1002`,`fuselage_1001`,`fuselage_1`,`cargodoor1`,`Mesh15_VerticleStab_2`,`Mesh15_VerticleStab_2_1`,`rudder_1`]),Ec=new WeakMap;function Dc(e){if(Ec.has(e))return{...Ec.get(e)};let t={channel:0,meshes:0,triangles:0};return e.traverse(e=>{if(!e.isMesh||!Tc.has(e.name)||Array.isArray(e.material)||!e.geometry.attributes.uv)return;let n=e.material.clone();n.name=`b748-livery-fuselage`,e.material=n,t.meshes++,t.triangles+=(e.geometry.index?.count??e.geometry.attributes.position.count)/3}),Ec.set(e,t),{...t}}var Oc=new WeakMap,kc=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function Ac(e,t){let n=-30.83513+(29.92257-e.z)*(64.2212/62.88321),r=5.36+.95315*e.y;return[kc((t?.48185:.520667)+(t?1:-1)*.0152155*n),kc((t?.276884:.512917)-.0152155*r)]}function jc(e,t){let n=kc((e.y-2.79687)/8.34849),r=-19.63936-8.08495*n,i=-33.84574+3.05*n,a=kc((r-e.z)/(r-i)),o=(16.3482+14.2449*n)*(1-a)+(32.79137+.5947*n)*a,s=8.01755+9.68418*n;return[kc((t?.48185:.520667)+(t?1:-1)*.0152155*o),kc((t?.276884:.512917)-.0152155*s)]}function Mc(e){if(Oc.has(e))return{...Oc.get(e)};let t={channel:1,meshes:0,triangles:0};e.updateMatrixWorld(!0);let n=new Set,r=new q;return e.traverse(e=>{if(!e.isMesh||Array.isArray(e.material)||e.material.name!==`DefaultWhite.003`)return;let i=e.geometry,{position:a,uv:o}=i.attributes;if(!a||!o)return;let s=e.name===`Vstab001`||e.name===`Rudder`,c=e.name===`Fuselage001`||e.name===`Belly`||/^(?:Door[LR][1-4]|Cargo[1-3])$/.test(e.name),l=new Float32Array(a.count*2);for(let t=0;t<a.count;t++){r.fromBufferAttribute(a,t).applyMatrix4(e.matrixWorld);let n=s?o.getX(t)>.5:o.getY(t)<.16;l.set(s?jc(r,n):c?Ac(r,n):[.59,.35],t*2)}let u=i.clone();u.setAttribute(`uv1`,new He(l,2)),e.geometry=u,n.add(i),t.meshes++,t.triangles+=(i.index?.count??a.count)/3}),e.traverse(e=>{e.isMesh&&n.delete(e.geometry)}),n.forEach(e=>e.dispose()),Oc.set(e,t),{...t}}var Nc=new WeakMap,Pc=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Fc=.07391;function Ic(e){let t=e.name;return/^Circle002(?:_\d+)?$/.test(t)||/^Eexit[LR][FR]$/.test(t)||/^(?:doorLF|Circle0(?:13|21|25)(?:_1)?|cargodoor[FR])$/.test(t)?`body`:t===`vstab`||t===`rudder`?`tail`:t===`vstable`?`tail-edge`:[`lreverserib_1`,`No2reverser_1`,`engnose_001`,`No2engfancase`].includes(t)?`engine`:t===`WingletL`?`winglet`:null}function Lc(e,t){if(t>.225&&t<.278)return[.52,.64];if(t>=.278)return[.1,.28];let n=t<.112,r=Pc((e-.0347134)/.9356206);return[.0244+.885*(n?1-r:r),(n?.468:.177)+Pc((t-(n?.01137:.12051))/.09314)*.11]}function Rc(e,t){return Lc(t?.522454311+.0245698783*e.z:.482530676-.0245663966*e.z,t?.180193892-.0245699216*e.y:.0710448939-.0245664291*e.y)}function zc(e,t){let n=Pc((e.y-2.14683)/7.77128),r=7.26927+10.34964*n,i=Pc((e.z-r)/Math.max(.2,19.56951-r)),a=.929+.044*n+.02*Math.sin(Math.PI*n);return[(.819+.111*n)*(1-i)+a*i,(t?.181:.475)-n*.15]}function Bc(e,t){let n=Pc((e.z+6.03637)/3.53121),r=Pc((e.y+2.1968)/2.03637);return[.648+n*.144,(t?.788:.994)-r*(t?.075:.074)]}function Vc(e){let t=Pc((e.y-1.01026)/2.03941);return[.377+Pc((e.z-3.52059)/1.81046)*.128,.833-t*.122]}function Hc(e){if(Nc.has(e))return{...Nc.get(e)};let t={channel:2,meshes:0,triangles:0};e.updateMatrixWorld(!0);let n=new Set,r=new q;return e.traverse(e=>{if(!e.isMesh||Array.isArray(e.material))return;if(e.name===`windowslh`||e.name===`windowsrh`){e.userData={...e.userData,liveryWindowOverlay:!0,paintedWindowChannels:[2]};return}let i=Ic(e);if(!i)return;let a=e.geometry,{position:o,uv:s}=a.attributes;if(!o||!s)return;let c=/^Circle002(?:_\d+)?$/.test(e.name),l=new Float32Array(o.count*2);for(let t=0;t<o.count;t++){r.fromBufferAttribute(o,t).applyMatrix4(e.matrixWorld);let n=i===`tail`?s.getX(t)>.5:r.x<Fc;l.set(c?Lc(s.getX(t),s.getY(t)):i===`body`?Rc(r,n):i===`tail`?zc(r,n):i===`tail-edge`?[.84,.17]:i===`engine`?Bc(r,n):Vc(r),t*2)}let u=a.clone();u.setAttribute(`uv2`,new He(l,2));let d=e.material.clone();d.name=`b738-pikachu-`+i,d.userData={...d.userData,liveryOriginalMaterial:e.material.name},e.geometry=u,e.material=d,n.add(a),t.meshes++,t.triangles+=(u.index?.count??o.count)/3}),e.traverse(e=>{e.isMesh&&n.delete(e.geometry)}),n.forEach(e=>e.dispose()),Nc.set(e,t),{...t}}var Uc=new WeakMap,Wc=e=>Array.isArray(e.material)?e.material:[e.material],Gc=1,Kc=e=>e.toArray().map(e=>Math.floor(e/Gc)),qc=(e,t,n)=>`${e}:${t}:${n}`;function Jc(e,t){let n=new Map,r=[];for(let i of e){let e=i.geometry,a=e.attributes.position,o=e.attributes.uv,s=e.index;if(!a||!o)continue;let c=t.clone().multiply(i.matrixWorld),l=e.groups.length?e.groups:[{start:0,count:s?.count??a.count,materialIndex:0}],u=Wc(i);for(let e of l)if(u[e.materialIndex??0]?.name===`Material.003`)for(let t=e.start;t<e.start+e.count;t+=3){let e=[0,1,2].map(e=>s?s.getX(t+e):t+e),i=e.map(e=>new q().fromBufferAttribute(a,e).applyMatrix4(c)),l=new je(...i);if(l.getArea()<1e-12)continue;let u={triangle:l,uv:e.map(e=>new Et(o.getX(e),o.getY(e)))},d=new ct().setFromPoints(i),f=Kc(d.min),p=Kc(d.max);r.push(u);for(let e=f[0];e<=p[0];e++)for(let t=f[1];t<=p[1];t++)for(let r=f[2];r<=p[2];r++){let i=qc(e,t,r);n.has(i)||n.set(i,[]),n.get(i).push(u)}}}let i=new q,a=new q;return e=>{let t=Kc(e),o=new Set;for(let e=t[0]-1;e<=t[0]+1;e++)for(let r=t[1]-1;r<=t[1]+1;r++)for(let i=t[2]-1;i<=t[2]+1;i++)for(let t of n.get(qc(e,r,i))??[])o.add(t);let s=null,c=1/0;for(let t of o.size?o:r){t.triangle.closestPointToPoint(e,i);let n=i.distanceToSquared(e);n<c&&(c=n,s=t)}if(!s||!s.triangle.getBarycoord(e,a))throw Error(`MD11 cargo window has no adjacent skin atlas`);return new Et().addScaledVector(s.uv[0],a.x).addScaledVector(s.uv[1],a.y).addScaledVector(s.uv[2],a.z)}}function Yc(e){if(Uc.has(e))return Uc.get(e);let t=[],n=[],r=[];e.traverse(e=>{if(!e.isMesh)return;let i=Wc(e).map(e=>e.name);i.includes(`Material.009`)&&t.push(e),i.includes(`Material.010`)&&n.push(e),i.includes(`Material.003`)&&r.push(e)});let i={channel:0,meshes:0,triangles:0,cargoWindows:0};if(!t.length||!n.length||!r.length)return Uc.set(e,i),i;e.updateWorldMatrix(!0,!0);let a=e.matrixWorld.clone().invert(),o=Jc(r,a),s=r.flatMap(Wc).find(e=>e.name===`Material.003`),c=[];try{for(let e of n){let t=e.geometry.clone(),n=t.attributes.position,r=a.clone().multiply(e.matrixWorld),i=new Float32Array(n.count*2);c.push({geometry:t});for(let e=0;e<n.count;e++){let t=o(new q().fromBufferAttribute(n,e).applyMatrix4(r));if(!Number.isFinite(t.x)||!Number.isFinite(t.y))throw Error(`Invalid MD11 cargo UV`);i.set(t.toArray(),e*2)}t.setAttribute(`uv`,new He(i,2));let l=s.clone();Object.assign(c.at(-1),{material:l}),l.transparent=!1,l.opacity=1,l.depthWrite=!0,l.side=2,l.polygonOffset=!0,l.polygonOffsetFactor=-1,l.polygonOffsetUnits=-1;let u=new W(t,l);u.name=`md11-cargo-window-skin`,u.userData.md11CargoWindowSkin=!0,u.userData.liveryOnlyIds=[`fedex`],u.visible=!1,u.matrixAutoUpdate=!1,u.matrix.copy(r),u.matrixWorldNeedsUpdate=!0,u.castShadow=e.castShadow,u.receiveShadow=e.receiveShadow,c.at(-1).mesh=u}}catch(e){for(let e of c)e.geometry.dispose(),e.material?.dispose();throw e}for(let t of c)e.add(t.mesh),i.meshes++,i.triangles+=(t.geometry.index?.count??t.geometry.attributes.position.count)/3;for(let e of[...t,...n])e.userData.hiddenForLiveryIds=[...e.userData.hiddenForLiveryIds??[],`fedex`];return i.cargoWindows=n.length,Uc.set(e,i),i}var Xc=new WeakMap,Zc=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Qc=()=>({channel:1,meshes:0,triangles:0}),$c={a321:{candidates:/^(?:Color[136]|Meshpart(?:11|16))Mtl$/,center:-2.978,point:e=>({forward:-e.z,side:e.x+2.978,height:e.y}),body:e=>Math.abs(e.side)<7.4&&e.height>-20.3&&e.height<-5.35,tail:e=>Math.abs(e.side)<1.25&&e.height>=-5.8&&e.forward<8,uv(e){let t=e.side<0,n=Zc((108.182-e.forward)/146.321);if(e.height>-5.76&&e.forward<8){let n=Zc((-e.forward-0)/38.14),r=Zc((e.height+5.76)/19.509);return[t?.79+n*.18:.2-n*.18,(t?.155:.378)-r*.151]}return[t?.02+n*.95:.97-n*.95,(t?.237:.461)-Zc((e.height+19.533)/13.773)*.083]}}};function el(e,t){if(Xc.has(e))return{...Xc.get(e)};if(t===`md11`){let t=Yc(e);return Xc.set(e,t),{...t}}if(t===`a321xlr`){let t=fc(e);return Xc.set(e,t),{...t}}if(t===`b738`){let t=Hc(e);return Xc.set(e,t),{...t}}if(t===`a343`){let t=Mc(e);return Xc.set(e,t),{...t}}if(t===`b748`){let t=Dc(e);return Xc.set(e,t),{...t}}if(t===`b38m`){let t=wc(e);return Xc.set(e,t),{...t}}let n=$c[t];if(!n)return Qc();e.updateMatrixWorld(!0);let r=Qc(),i=new Set;return e.traverse(e=>{if(!e.isMesh)return;let a=Array.isArray(e.material)?e.material:[e.material];if(!a.some(e=>n.candidates.test(e.name)))return;let o=e.geometry,s=o.attributes.position;if(!s)return;let c=[],l=new Float32Array(s.count*2),u=new q;for(let t=0;t<s.count;t++){u.fromBufferAttribute(s,t).applyMatrix4(e.matrixWorld);let r=n.point(u);c.push(r),l.set(n.uv(r),t*2)}let d=o.index?.array??Array.from({length:s.count},(e,t)=>t),f=o.groups.length?o.groups:[{start:0,count:d.length,materialIndex:0}],p=new Map,m=[...a],h=new Map,g=0;for(let e of f){let r=a[e.materialIndex??0];for(let i=e.start;i<e.start+e.count;i+=3){let a=[c[d[i]],c[d[i+1]],c[d[i+2]]],o=n.candidates.test(r.name)&&a.every(e=>n.body(e)||n.tail(e)),s=e.materialIndex??0;if(o){if(!h.has(s)){let e=r.clone();e.name=`${t}-livery-projection`,h.set(s,m.length),m.push(e)}s=h.get(s),g++}p.has(s)||p.set(s,[]),p.get(s).push(d[i],d[i+1],d[i+2])}}if(!g){m.slice(a.length).forEach(e=>e.dispose());return}let _=o.clone();_.setAttribute(`uv1`,new He(l,2)),_.clearGroups();let v=[];for(let[e,t]of p){let n=v.length;v.push(...t),_.addGroup(n,t.length,e)}_.setIndex(v),e.geometry=_,e.material=m,i.add(o),r.meshes++,r.triangles+=g}),e.traverse(e=>{e.isMesh&&i.delete(e.geometry)}),i.forEach(e=>e.dispose()),Xc.set(e,r),{...r}}var tl=Math.PI*2,nl=(e,t=0)=>Number.isFinite(e)?e:t,rl=new Set([`parked`,`taxi`,`takeoff`,`rollout`,`stopped`,`gate`]),il=new WeakMap,al=e=>il.get(e)??e,ol=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!0};function sl(e,t){let n=[],r=null,i=!1,a=new WeakMap,o=Object.fromEntries(t.gear.legs.map(e=>[e.name,0])),s={...o};function c(){i||(n=[],e.traverse(e=>{let t=e.userData.wheelRoll;if(!t)return;let r=a.get(e);r||(r={node:e,data:t,rest:e.quaternion.clone(),axis:new q(...t.axis??[1,0,0]).normalize()},a.set(e,r)),n.push(r)}))}c();function l(e={}){if(i)return;let a=nl(e.elapsed,r??0),c=r===null?0:a-r;if(c<0||c>.5)for(let e of t.gear.legs)o[e.name]=0,s[e.name]=0;let l=c>0&&c<=.5?c:0;r=a;for(let n of t.gear.legs){let t=e.wheelContact?.[n.name]??(e.suspension?.legs?.[n.name]?!!(e.suspension.legs[n.name].contact&&e.suspension.legs[n.name].loadN>0):rl.has(e.phase));if(l){if(t)s[n.name]=-Math.max(-500,Math.min(500,nl(e.speed)))*(e.groundDirection===-1?-1:1)/n.radius,o[n.name]+=s[n.name]*l;else{let e=Math.exp(-l/2.5);o[n.name]+=s[n.name]*2.5*(1-e),s[n.name]*=e}o[n.name]%=tl}}for(let e of n){let t=new he().setFromAxisAngle(e.axis,o[e.data.leg]??0);e.node.quaternion.copy(t).multiply(e.rest),e.node.updateMatrix()}}return{refresh:c,update:l,getState:()=>({wheels:new Set(n.filter(e=>e.data.tyre&&ol(e.node)).map(e=>`${e.data.leg}:${e.data.index}`)).size,angles:{...o},angularSpeed:{...s},disposed:i}),dispose(){if(!i){i=!0;for(let e of n)e.node.quaternion.copy(e.rest),e.node.updateMatrix();n=[]}}}}var cl={FrontWheel:`nose`,MainWheelL:`left`,MainWheelR:`right`};function ll(e,t,n){let r=[],i=!1;if(n.id===`c182`){t.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone(),a=[];e.traverse(e=>{e.isMesh&&cl[e.name.replace(/[._\s]/g,``)]&&a.push(e)});for(let e of a){let t=cl[e.name.replace(/[._\s]/g,``)],a=n.gear.legs.find(e=>e.name===t),o=e.parent;e.geometry.computeBoundingBox();let s=e.geometry.boundingBox.getCenter(new q).applyMatrix4(e.matrix),c={position:e.position.clone(),quaternion:e.quaternion.clone(),scale:e.scale.clone()},l=new z;l.name=`runtime-wheel-roll-${t}-0`,l.position.copy(s);let u=o.matrixWorld.clone().invert().multiply(i),d=new q(1,0,0).transformDirection(u);l.userData.wheelRoll={leg:t,index:0,radius:a.radius,tyre:!0,axis:d.toArray()},o.add(l),l.add(e),e.position.sub(s),il.set(e,l),r.push({source:e,parent:o,pivot:l,...c})}}return{getState:()=>({wheels:r.length}),dispose(){if(!i){i=!0;for(let e of r)e.parent.add(e.source),e.source.position.copy(e.position),e.source.quaternion.copy(e.quaternion),e.source.scale.copy(e.scale),il.delete(e.source),e.pivot.removeFromParent()}}}}var ul={FrontWheel:`nose`,MainWheelL:`left`,MainWheelR:`right`,WheelFairingNose:`nose`,WheelFairingL:`left`,WheelFairingR:`right`},dl={NoseWheelFork:`nose`,MainStrutL:`left`,MainStrutR:`right`},fl=e=>Number.isFinite(e)?e:0,pl=e=>{let t=X.clamp(e,0,1);return t*t*(3-2*t)};function ml(e,t,n=`c182`){let r=new z;r.name=`runtime-fixed-suspension`;let a=[],o=[],s=!1,c={},l=()=>{for(let e of a)e.source.position.copy(e.position);for(let e of o)e.source.geometry=e.original,e.clone.dispose();r.removeFromParent()};try{if(n===`c182`){t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let n=t.matrixWorld.clone().invert();e.traverse(e=>{if(!e.isMesh)return;let t=e.name.replace(/[._\s]/g,``);if(ul[t]){let r=al(e),i=n.clone().multiply(r.parent.matrixWorld),o=new q(0,1,0).applyMatrix3(new Y().setFromMatrix4(i).invert());a.push({source:r,leg:ul[t],position:r.position.clone(),up:o})}if(!dl[t]||!e.geometry.attributes.position)return;let r=e.geometry,s=r.clone(),c=s.attributes.position,l=n.clone().multiply(e.matrixWorld),u=new q(0,1,0).applyMatrix3(new Y().setFromMatrix4(l).invert()),d=Array.from({length:c.count},(e,t)=>new q().fromBufferAttribute(c,t).applyMatrix4(l)).map(e=>t===`NoseWheelFork`?e.y:Math.abs(e.x)),f=Math.min(...d),p=Math.max(...d),m=Math.max(1e-4,p-f),h=d.map(e=>pl(t===`NoseWheelFork`?(p-e)/m*4:(e-f)/m)),g=Array.from({length:c.count},(e,t)=>[c.getX(t),c.getY(t),c.getZ(t)]);c.setUsage(i),e.geometry=s,o.push({source:e,leg:dl[t],original:r,clone:s,up:u,weights:h,rest:g,last:0})})}}catch(e){throw s=!0,l(),e}function u(e={}){if(!s){c=Object.fromEntries([`nose`,`left`,`right`].map(t=>[t,fl(e?.[t])]));for(let e of a)e.source.position.copy(e.position).addScaledVector(e.up,c[e.leg]);for(let e of o){let t=c[e.leg];if(t===e.last)continue;let n=e.clone.attributes.position;e.rest.forEach(([r,i,a],o)=>{let s=t*e.weights[o];n.setXYZ(o,r+e.up.x*s,i+e.up.y*s,a+e.up.z*s)}),n.needsUpdate=!0,e.clone.computeVertexNormals(),e.clone.computeBoundingBox(),e.clone.computeBoundingSphere(),e.last=t}}}return{root:r,update:u,getState:()=>({deflections:{...c},rigidParts:a.length,flexibleParts:o.length,disposed:s}),dispose(){s||(s=!0,l())}}}var hl=Object.freeze({b707:{travel:.55,regions:[{name:`inner-right`,sources:[`fuselagemesh_20`],componentBounds:{min:[9.55,-.53,-5.85],max:[11.03,.96,-1.88]},componentMinSize:[1.4,1.4,3.8],min:[9.55,-.53,-3.24],max:[11.03,.96,-1.88]},{name:`outer-right`,sources:[`fuselagemesh_20`],componentBounds:{min:[14.42,.23,-1.86],max:[15.89,1.71,2.1]},componentMinSize:[1.4,1.4,3.8],min:[14.42,.23,.74],max:[15.89,1.71,2.1]},{name:`inner-left`,sources:[`fuselagemesh_20`],componentBounds:{min:[-11.03,-.53,-5.85],max:[-9.55,.96,-1.88]},componentMinSize:[1.4,1.4,3.8],min:[-11.03,-.53,-3.24],max:[-9.55,.96,-1.88]},{name:`outer-left`,sources:[`fuselagemesh_20`],componentBounds:{min:[-15.89,.23,-1.86],max:[-14.42,1.71,2.1]},componentMinSize:[1.4,1.4,3.8],min:[-15.89,.23,.74],max:[-14.42,1.71,2.1]}]},a319:{travel:.55,regions:[{name:`left`,sources:[`EngineL`],wholeComponents:!0,min:[-7.4,-1.05,-4.6],max:[-5.1,1.4,-2.7]},{name:`right`,sources:[`EngineR`],wholeComponents:!0,min:[5.1,-1.05,-4.75],max:[7.4,1.4,-2.85]}]},a320:{travel:.55,regions:[{name:`left`,sources:[`EngineL`],wholeComponents:!0,min:[-7.3,-1.05,-5.45],max:[-5,1.4,-3.6]},{name:`right`,sources:[`EngineR`],wholeComponents:!0,min:[5,-1.05,-5.6],max:[7.3,1.4,-3.75]}]},a321:{travel:.55,regions:[{name:`left`,sources:[`NJ_3`,`NJ3`],wholeComponents:!0,componentMinSize:[1.5,1.5,2],min:[-6.9,-1.05,-5.1],max:[-4.7,1.15,-2.7]},{name:`right`,sources:[`NJ_3`,`NJ3`],wholeComponents:!0,componentMinSize:[1.5,1.5,2],min:[4.7,-1.05,-5.1],max:[6.9,1.15,-2.7]}]},md11:{travel:.6,regions:[{name:`left`,sources:[`fuselagemesh_6`],componentBounds:{min:[-9.7,-1.05,-7.7],max:[-6.7,2,-3]},min:[-9.7,-1.05,-5],max:[-6.7,2,-3]},{name:`right`,sources:[`fuselagemesh_6`],componentBounds:{min:[6.7,-1.05,-7.7],max:[9.7,2,-3]},min:[6.7,-1.05,-5],max:[9.7,2,-3]},{name:`tail-left`,sources:[`fuselagemesh_6`],componentBounds:{min:[-1.5,5.1,17],max:[1.5,15.7,30.5]},min:[-1.5,6,24.5],max:[-.35,9.4,27.25]},{name:`tail-right`,sources:[`fuselagemesh_6`],componentBounds:{min:[-1.5,5.1,17],max:[1.5,15.7,30.5]},min:[.35,6,24.5],max:[1.5,9.4,27.25]}]}}),gl=Object.freeze({UpL:[[1.122,2.96,.239],[.548,2.96,1.008]],DownL:[[.641,2.96,-.98],[1.126,2.96,-.225]],UpR:[[-.548,2.96,1.008],[-1.122,2.96,.239]],DownR:[[-1.126,2.96,-.225],[-.641,2.96,-.98]]}),_l=/^Reverser(Up|Down)(L|R)(Int)?\d*$/,vl=65*Math.PI/180,yl=e=>new q(e[0],e[2],-e[1]);function bl(e,t,n){let r=new z;r.name=`runtime-reverser-doors`;let i=[],a=new Set,o=0,s=!1,c=0;if(n===`a343`){t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let n=t.matrixWorld.clone().invert();e.traverse(e=>{if(!e.isMesh||!e.parent||!e.geometry?.attributes.position)return;let t=e.name.match(_l);if(!t)return;let r=gl[t[1]+t[2]],o=e.matrix.clone(),s=yl(r[0]).applyMatrix4(o),l=yl(r[1]).applyMatrix4(o).sub(s).normalize(),u=n.clone().multiply(e.parent.matrixWorld),d=s.clone().applyMatrix4(u),f=l.clone().transformDirection(u),p=n.clone().multiply(e.matrixWorld),m=e.geometry.attributes.position;for(let e=0;e<m.count;e++){let t=new q().fromBufferAttribute(m,e).applyMatrix4(p).sub(d),n=t.addScaledVector(f,-t.dot(f)).length();c=Math.max(c,2*n*Math.sin(vl/2))}let h=new J().makeTranslation(s.x,s.y,s.z),g=new J().makeTranslation(-s.x,-s.y,-s.z).multiply(o);i.push({source:e,matrix:o,position:e.position.clone(),quaternion:e.quaternion.clone(),scale:e.scale.clone(),auto:e.matrixAutoUpdate,before:h,after:g,direction:l}),a.add(`${e.parent.uuid}:${t[1]}${t[2]}`)})}let l=e=>{e.source.position.copy(e.position),e.source.quaternion.copy(e.quaternion),e.source.scale.copy(e.scale),e.source.matrix.copy(e.matrix),e.source.matrixAutoUpdate=e.auto,e.source.matrixWorldNeedsUpdate=!0},u=new J;return{root:r,update(e){if(!s){o=X.clamp(Number.isFinite(e)?e:0,0,1);for(let e of i){if(o===0){l(e);continue}u.makeRotationAxis(e.direction,vl*o),e.source.matrix.copy(e.before).multiply(u).multiply(e.after),e.source.matrix.decompose(e.source.position,e.source.quaternion,e.source.scale),e.source.matrixWorldNeedsUpdate=!0}}},getState:()=>({aircraft:n,supported:i.length>0,kind:i.length?`native-door`:`none`,pieces:i.length,doors:a.size,travel:c,angle:i.length?vl:0,extension:o,disposed:s}),dispose(){if(!s){s=!0,o=0;for(let e of i)l(e);r.removeFromParent()}}}}var xl=Object.freeze({a321xlr:Object.freeze({pattern:/^Reverser[LR]Source\d+/i,travel:.45}),b748:Object.freeze({pattern:/^turbofancaparev[LR][1-4]$/i,travel:.7}),b738:Object.freeze({pattern:/^(?:lreverserib1|No2reverser1)$/i,travel:.3}),a333:Object.freeze({pattern:/^(?:gereverser[01]|rootNodemesh(?:101|121))$/i,travel:.65}),a346:Object.freeze({pattern:/^engine[lr][12]reverser$/i,travel:.65}),b739:Object.freeze({pattern:/^rootNodemesh(?:42|93)$/i,travel:.3}),b773:Object.freeze({pattern:/^Reversers(?:001)?$/i,travel:.8}),b789:Object.freeze({pattern:/^rootNodemesh(?:24|56)$/i,travel:.8}),a380:Object.freeze({pattern:/^reverse(?:00[1-7])?$/i,travel:.8}),b757:Object.freeze({pattern:/^[lr]ReverserTurbofan$/i,travel:.55}),b787:Object.freeze({pattern:/^[lr]hreverser$/i,travel:.8}),a350:Object.freeze({pattern:/^engreverser$/i,travel:.8})});Object.freeze([...Object.keys(xl),...Object.keys(hl),`b38m`,`a343`,`an225`]);function Sl(e,t,n){if(n===`an225`){t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let r=t.matrixWorld.clone().invert(),i=[];return e.traverseVisible(e=>{if(!e.isMesh||!/^Engine-[LR][IMO]-Casing$/.test(e.name))return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox.clone().applyMatrix4(r.clone().multiply(e.matrixWorld)),n=t.getSize(new q);i.push({name:e.name,sources:[e.name],min:[t.min.x-.01,t.min.y-.01,t.max.z-n.z*.38],max:[t.max.x+.01,t.max.y+.01,t.max.z+.01]})}),le(e,t,n,{travel:.65,regions:i})}if(n===`a343`)return bl(e,t,n);if(n===`b38m`||Object.hasOwn(hl,n))return le(e,t,n,hl[n]);let r=new z;r.name=`runtime-thrust-reversers`;let i=Object.hasOwn(xl,n)?xl[n]:null,a=[],o=new Map,s=!1,c=0;if(n===`a380`&&e.traverse(e=>{/^engine_(?:000|00[5-9]|01[0-5])$/.test(e.name)&&(o.set(e,e.visible),e.visible=!1)}),i){t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let n=t.matrixWorld.clone().invert();e.traverseVisible(e=>{if(!e.isMesh||!i.pattern.test(e.name.replace(/[._\s]/g,``)))return;let t=n.clone().multiply(e.parent.matrixWorld),r=new q(0,0,1).applyMatrix3(new Y().setFromMatrix4(t).invert());a.push({source:e,position:e.position.clone(),aft:r})})}return{root:r,update(e){if(!s){c=X.clamp(Number.isFinite(e)?e:0,0,1);for(let e of a)e.source.position.copy(e.position).addScaledVector(e.aft,c*i.travel)}},getState:()=>({aircraft:n,supported:a.length>0,kind:a.length?`native-sleeve`:`none`,pieces:a.length,travel:i?.travel??0,extension:c,disposed:s}),dispose(){if(!s){s=!0;for(let e of a)e.source.position.copy(e.position);o.forEach((e,t)=>{t.visible=e}),r.removeFromParent()}}}}var Cl=(e,t,n,r)=>({name:e,sources:t,min:n,max:r,wholeComponents:!0}),wl=Object.freeze({c182:{native:/^(?:Blade[1-3]|Spinner)$/},a321xlr:{native:/^XlrFan[LR]_Source_/},a319:{native:/^(?:blades|fanWheel)(?:001)?$/},a320:{native:/^(?:blades|fanWheel)(?:001)?$/},a343:{native:/^Blades(?:00[1-3])?$/},b757:{native:/^turbofan_[12]$/},b787:{native:/^eng[12]fanb?$/},a350:{native:/^fan2?_eng[12]$/},b738:{native:/^fan2?$/},b773:{native:/^[LR]fan(?:_001)?$/},an225:{native:/^Engine-[LR][IMO]-Fan$/},a380:{native:/^(?:fan_[1-4]|FanBack(?:_001)?|FanRootH(?:_00[1-3])?)$/},b748:{native:/^blades_[1-4]$/},a333:{native:/^rootNode_mesh_(?:104|117)$/},a346:{native:/^blah(?:_00[1-7])?$/},b739:{native:/^rootNode_mesh_(?:57|104)$/},b789:{native:/^rootNode_mesh_(?:7|8|9|10)$/},a321:{regions:[Cl(`left`,[`NJ_3`,`NJ_11`],[-6.8,-1.1,-5.82],[-4.7,1.2,-5.4]),Cl(`right`,[`NJ_3`,`NJ_11`],[4.7,-1.1,-5.82],[6.8,1.2,-5.4])]},b38m:{regions:[Cl(`left`,[`Object_14`],[-6.5,-.8,-6.2],[-4,1.3,-5.6]),Cl(`right`,[`Object_14`],[4,-.8,-6.2],[6.5,1.3,-5.6])]},md11:{regions:[Cl(`left`,[`fuselagemesh_3`,`fuselagemesh_12`],[-9.4,-.8,-7.05],[-7,1.55,-6.25]),Cl(`right`,[`fuselagemesh_3`,`fuselagemesh_12`],[7,-.8,-7.05],[9.4,1.55,-6.25]),Cl(`tail`,[`fuselagemesh_3`,`fuselagemesh_12`],[-1.2,6.3,23.3],[1.2,8.8,24.05])]},b707:{regions:[Cl(`left-outer`,[`fuselagemesh_17`],[-15.8,.4,-1.42],[-14.5,1.8,-1.37]),Cl(`left-inner`,[`fuselagemesh_17`],[-11,-.4,-5.4],[-9.6,1.1,-5.35]),Cl(`right-inner`,[`fuselagemesh_17`],[9.6,-.4,-5.4],[11,1.1,-5.35]),Cl(`right-outer`,[`fuselagemesh_17`],[14.5,.4,-1.42],[15.8,1.8,-1.37])]}}),Tl=e=>X.clamp(Number.isFinite(e)?e:0,0,1),El=e=>{for(let t=e.parent;t;t=t.parent)if(/^engine_(?:000|00[5-9]|01[0-5])$/.test(t.name))return!0;return!1};function Dl(e){let t=new q;e.forEach(e=>t.add(e)),t.multiplyScalar(1/e.length);let n=Array.from({length:3},()=>[0,0,0]),r=[[1,0,0],[0,1,0],[0,0,1]];for(let r of e){let e=r.clone().sub(t).toArray();for(let t=0;t<3;t++)for(let r=0;r<3;r++)n[t][r]+=e[t]*e[r]}for(let e=0;e<20;e++){let e=0,t=1;for(let[r,i]of[[0,2],[1,2]])Math.abs(n[r][i])>Math.abs(n[e][t])&&(e=r,t=i);if(Math.abs(n[e][t])<1e-10)break;let i=.5*Math.atan2(2*n[e][t],n[t][t]-n[e][e]),a=Math.cos(i),o=Math.sin(i),s=n[e][e],c=n[t][t],l=n[e][t];for(let r=0;r<3;r++)if(r!==e&&r!==t){let i=n[r][e],s=n[r][t];n[r][e]=n[e][r]=a*i-o*s,n[r][t]=n[t][r]=o*i+a*s}n[e][e]=a*a*s-2*o*a*l+o*o*c,n[t][t]=o*o*s+2*o*a*l+a*a*c,n[e][t]=n[t][e]=0;for(let n=0;n<3;n++){let i=r[n][e],s=r[n][t];r[n][e]=a*i-o*s,r[n][t]=o*i+a*s}}let i=[0,1,2].sort((e,t)=>n[e][e]-n[t][t])[0],a=new q(r[0][i],r[1][i],r[2][i]).normalize();return a.z<0&&a.negate(),a}function Ol(e){let t=e.mesh.geometry.attributes.position;return Array.from({length:t.count},(n,r)=>new q().fromBufferAttribute(t,r).applyMatrix4(e.rest))}var kl=e=>150+e*e*(3-2*e)*930;function Al(e,t){return!Number.isFinite(e)||e<=0?0:t?1080*Tl(e/2400):e<=60?150*e/60:kl(Tl((e-60)/40))}function jl(e,t,n){let r=new z;r.name=`runtime-engine-fans`;let i=[],a=[],o=new Map,s,c=!1,l=0,u=0;function d(){o.forEach((e,t)=>{t.visible=e}),s?.dispose(),r.removeFromParent(),r.clear()}try{let c=Object.hasOwn(wl,n)?wl[n]:null;t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let l=t.matrixWorld.clone().invert();if(c?.native&&e.traverseVisible(e=>{if(!e.isMesh||!c.native.test(e.name)||El(e))return;let t=new W(e.geometry,e.material),n=l.clone().multiply(e.matrixWorld);t.name=`runtime-fan-${e.name}`,t.matrixAutoUpdate=!1,t.matrix.copy(n),t.castShadow=e.castShadow,t.receiveShadow=e.receiveShadow,t.renderOrder=e.renderOrder,t.userData.sourceName=e.name,r.add(t),i.push({mesh:t,rest:n,sourceName:e.name}),o.set(e,e.visible),e.visible=!1}),c?.regions){s=le(e,t,n,{travel:0,regions:c.regions}),r.add(s.root);for(let e of s.root.children)i.push({mesh:e,rest:e.matrix.clone(),sourceName:e.userData.sourceName})}for(let e of i){let t=Ol(e),n=new ct().setFromPoints(t).getCenter(new q),r=a.find(e=>e.center.distanceTo(n)<1.4);r||(r={center:n,parts:[],points:[],axis:new q(0,0,1),angle:0},a.push(r)),r.parts.push(e),r.points.push(...t)}for(let e of a){let t=n===`c182`&&e.parts.find(e=>e.sourceName===`Spinner`);e.center=new ct().setFromPoints(t?Ol(t):e.points).getCenter(new q),e.axis=t?new q(1,0,0).transformDirection(t.rest):Dl(e.points),e.rpm=0,delete e.points}a.sort((e,t)=>e.center.x-t.center.x)}catch(e){throw d(),e}function f(e={}){if(c)return;let t=l;l=Number.isFinite(e.elapsed)?Math.max(0,e.elapsed):0,u=Tl(e.enginePower);let r=e.aircraftSystems?.readouts?.engineRpm,i=n===`c182`,o=r===void 0,s=l-t,d=Math.PI*2;for(let[e,t]of a.entries()){t.rpm=o?i?0:kl(u):Al(i?r:r?.[e],i);let n=o||s<0;t.angle=((n?0:t.angle)+(n?l:s)*t.rpm/60*d)%d;let a=t.center,c=new J().makeTranslation(a.x,a.y,a.z).multiply(new J().makeRotationAxis(t.axis,t.angle)).multiply(new J().makeTranslation(-a.x,-a.y,-a.z));for(let e of t.parts)e.mesh.matrix.multiplyMatrices(c,e.rest),e.mesh.matrixWorldNeedsUpdate=!0}}return{root:r,parts:i,engines:a,update:f,getState:()=>({aircraft:n,supported:a.length>0,kind:n===`c182`?`existing-propeller`:a.length?s?`native-islands`:`native`:`none`,engines:a.length,pieces:i.length,time:l,power:u,rpm:Math.max(0,...a.map(e=>e.rpm)),angles:a.map(e=>e.angle),disposed:c}),dispose(){c||(c=!0,d())}}}var Ml=e=>e.map(e=>`rootNode_mesh_${e}`),Nl=Object.freeze({a321xlr:[`L`,`R`].flatMap(e=>Array.from({length:5},(t,n)=>`Spoiler${e}${n+1}`)),b748:Array.from({length:6},(e,t)=>[`L`,`R`].map(e=>`speedbrake_${t+1}_${e}`)).flat(),a333:Ml([30,31,29,26,28,14,58,59,57,54,56,72]),a346:[`Lbrake`,`Lbrake1`,`Rbrake`,`Rbrake1`],b739:Ml([85,86,87,88,89,90,132,133,134,135,136,137]),b773:[`Lbrake`,`Lbrake_001`,`Rbrake`,`Rbrake_001`,`Rbrake1`,`Rbrake1_001`,`rootNode_mesh_13`,`rootNode_mesh_16`],an225:[`LW-Spoilers-Inner`,`LW-Spoilers-Outer`,`RW-Spoilers-Inner`,`RW-Spoilers-Outer`],b789:Ml([126,125,110,109,108,92,91,78,77,76]),a380:Array.from({length:16},(e,t)=>`spoiler${String(t+1).padStart(2,`0`)}`)}),Pl=Object.freeze({a321:[],md11:[],b38m:[],a321xlr:[`FlapL1`,`FlapL2`,`FlapR1`,`FlapR2`],b748:[`doubleflaps_1_L`,`doubleflaps_1_R`,`doubleflaps_2_L`,`doubleflaps_2_R`,`external_flap_L`,`external_flap_R`],b707:[],a333:Ml([37,21,35,22,74,49,63,50]),a346:[`flapl1_001`,`flapl2`,`flapr1`,`flapr2_001`],b739:Ml([44,45,60,61,116,117,119,120]),b773:[`Lflap1`,`Lflap1_001`,`Lflap2`,`Lflap2_001`,`Lflap4`,`Lflap4_001`,`Rflap1`,`Rflap1_001`,`Rflap2`,`Rflap2_001`,`rootNode_mesh_7`,`rootNode_mesh_17`],an225:[`L-Flap-1`,`L-Flap-2`,`L-Flap-3`,`L-Flap-4`,`R-Flap-1`,`R-Flap-2`,`R-Flap-3`,`R-Flap-4`],b789:Ml([130,129,118,117,96,95,86,85]),a380:[`flap01`,`flap02`,`flap03`,`flap04`,`flap05`,`flap06`]}),Fl=Object.freeze([{names:[`spoiler1`],start:[1.26,-7.63,.19],end:[.935,-6.63,.09],angle:-70},{names:[`spoiler2`,`spoiler3`],start:[1.26,-7.63,.19],end:[.935,-6.63,.09],angle:-60},{names:[`spoiler4`,`spoiler5`],start:[.61,-5.62,.03],end:[.285,-4.62,-.07],angle:-60},{names:[`spoiler6`],start:[.75,-2.43,-.53],end:[.75,-1.4300000000000002,-.67],angle:-70},{names:[`spoiler12`],start:[1.26,7.63,.19],end:[1.585,8.629999999999999,.29000000000000004],angle:-70},{names:[`spoiler10`,`spoiler11`],start:[1.26,7.63,.19],end:[1.585,8.629999999999999,.29000000000000004],angle:-60},{names:[`spoiler8`,`spoiler9`],start:[.61,5.62,.03],end:[.935,6.62,.13],angle:-60},{names:[`spoiler7`],start:[.75,2.43,-.53],end:[.75,3.43,-.39],angle:-70}]),Il=[{names:[`flapIB`,`aftflapIB`],type:`rotate`,axis:[0,1,-.13],center:[.68,-5.62,-.19],curve:[[0,0],[1,25]]},{names:[`flapIB`,`aftflapIB`],type:`translate`,axis:[1,0,0],center:[.68,-5.62,-.19],curve:[[0,0],[.25,.3],[.75,.3],[1,.3]]},{names:[`aftflapIB`],type:`rotate`,axis:[0,1,-.13],center:[1.15,-2.13,-.68],curve:[[0,0],[1,10]]},{names:[`aftflapIB`],type:`translate`,axis:[1,0,0],center:[1.15,-2.13,-.68],curve:[[0,0],[.25,.05],[.75,.05],[1,.05]]},{names:[`flapOB`,`aftflapOB`],type:`rotate`,axis:[-.33,1,-.12],center:[.68,-5.62,-.19],curve:[[0,0],[1,25]]},{names:[`flapOB`,`aftflapOB`],type:`translate`,axis:[1,0,0],center:[.68,-5.62,-.19],curve:[[0,0],[.25,.3],[.75,.3],[1,.3]]},{names:[`aftflapOB`],type:`rotate`,axis:[-.33,1,-.12],center:[1.2,-5.88,-.17],curve:[[0,0],[1,10]]},{names:[`aftflapOB`],type:`translate`,axis:[1,0,0],center:[1.2,-5.88,-.17],curve:[[0,0],[.25,.05],[.75,.05],[1,.05]]},{names:[`slat4`,`slat3`,`slat2`,`slat1`],type:`rotate`,axis:[-.52,1,-.102],center:[-1.97,-5.58,-.6],curve:[[0,0],[.125,-12.5],[.375,-12.5],[.5,-25],[1,-25]]},{names:[`flap1`,`flap2`],type:`rotate`,axis:[-.55,.7,-.12],center:[-4.88,-1.85,-.76],curve:[[0,0],[.125,110],[1,110]]},{names:[`rhflapIB`,`rhaftflapIB`],type:`rotate`,axis:[0,1,.13],center:[.68,5.62,-.19],curve:[[0,0],[1,25]]},{names:[`rhflapIB`,`rhaftflapIB`],type:`translate`,axis:[1,0,0],center:[.68,5.62,-.19],curve:[[0,0],[.25,.3],[.75,.3],[1,.3]]},{names:[`rhaftflapIB`],type:`rotate`,axis:[0,1,.13],center:[1.15,2.13,-.68],curve:[[0,0],[1,10]]},{names:[`rhaftflapIB`],type:`translate`,axis:[1,0,0],center:[1.15,2.13,-.68],curve:[[0,0],[.25,.05],[.75,.05],[1,.05]]},{names:[`rhflapOB`,`rhaftflapOB`],type:`rotate`,axis:[.33,1,.12],center:[.68,5.62,-.19],curve:[[0,0],[1,25]]},{names:[`rhflapOB`,`rhaftflapOB`],type:`translate`,axis:[1,0,0],center:[.68,5.62,-.19],curve:[[0,0],[.25,.3],[.75,.3],[1,.3]]},{names:[`rhaftflapOB`],type:`rotate`,axis:[.33,1,.12],center:[1.2,5.88,-.17],curve:[[0,0],[1,10]]},{names:[`rhaftflapOB`],type:`translate`,axis:[1,0,0],center:[1.2,5.88,-.17],curve:[[0,0],[.25,.05],[.75,.05],[1,.05]]},{names:[`slat5`,`slat6`,`slat7`,`slat8`],type:`rotate`,axis:[.52,1,.102],center:[-1.97,5.58,-.6],curve:[[0,0],[.125,-12.5],[.375,-12.5],[.5,-25],[1,-25]]},{names:[`flap3`,`flap4`],type:`rotate`,axis:[.55,.7,.12],center:[-4.88,1.85,-.76],curve:[[0,0],[.125,110],[1,110]]}],Ll=e=>e.replace(/[./_\s]/g,``),Rl=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return X.lerp(e[n-1][1],e[n][1],(t-e[n-1][0])/(e[n][0]-e[n-1][0]));return e.at(-1)[1]};function zl(e,t){let n=Rl(e.curve,t),r=new q(...e.axis).normalize();if(e.type===`translate`)return new J().makeTranslation(...r.multiplyScalar(n).toArray());let i=new q(...e.center);return new J().makeTranslation(...i.toArray()).multiply(new J().makeRotationAxis(r,n*Math.PI/180)).multiply(new J().makeTranslation(-i.x,-i.y,-i.z))}function Bl(e){e.source.position.copy(e.position),e.source.quaternion.copy(e.quaternion),e.source.scale.copy(e.scale),e.source.matrix.copy(e.matrix),e.source.matrixAutoUpdate=e.auto,e.source.matrixWorldNeedsUpdate=!0}function Vl(e,t){let n=new z;n.name=`runtime-b738-flaps`;let r=[],i=0,a=!1;t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0),e.traverse(e=>{if(!e.isMesh)return;let t=Ll(e.name),n=t.replace(/001$/,``),i=Il.filter(e=>e.names.includes(t)||e.names.includes(n));i.length&&r.push({source:e,motions:i,position:e.position.clone(),quaternion:e.quaternion.clone(),scale:e.scale.clone(),matrix:e.matrix.clone(),auto:e.matrixAutoUpdate})});let o=new J;return{root:n,update(e){if(a)return;i=X.clamp(Number.isFinite(e)?e:0,0,3);let t=i/3;for(let e of r){if(t===0){Bl(e);continue}o.identity();for(let n of e.motions)o.premultiply(zl(n,t));e.source.matrix.copy(e.matrix).multiply(o),e.source.matrix.decompose(e.source.position,e.source.quaternion,e.source.scale),e.source.matrixAutoUpdate=!1,e.source.matrixWorldNeedsUpdate=!0}},getState:()=>({supported:r.length>0,kind:r.length?`native`:`none`,pieces:r.length,extension:i/3,detent:i,disposed:a}),dispose(){a||(a=!0,r.forEach(Bl),n.removeFromParent())}}}Object.freeze({FlapL1:{kind:`flap`,actions:[{start:[-6.2374599,.336533,6.0809],end:[-2.0798014,-.3127748,6.0809],angle:-72.621},{start:[-6.3027944,-.0804219,6.057456],end:[-2.1402087,-.6982853,6.0513651],angle:107.621}]},FlapL2:{kind:`flap`,actions:[{start:[-13.2691827,.9898454,8.1928],end:[-6.335,.351766,6.0809],angle:-79.101},{start:[-13.301169,.6432786,8.2624571],end:[-6.3704952,-.032819,6.0909663],angle:114.101}]},FlapR1:{kind:`flap`,actions:[{start:[2.0798014,-.3127748,6.0809],end:[6.2374599,.336533,6.0809],angle:-72.621},{start:[2.1402087,-.6982853,6.0513651],end:[6.3027944,-.0804219,6.057456],angle:107.621}]},FlapR2:{kind:`flap`,actions:[{start:[6.335,.351766,6.0809],end:[13.2691827,.9898454,8.1928],angle:-74.101},{start:[6.3704952,-.032819,6.0909663],end:[13.301169,.6432786,8.2624571],angle:114.101}]},SlatL1:{kind:`slat`,actions:[{start:[-2.31,-1.55,1.02],end:[-16.33,0,8.27],angle:10}]},SlatL2:{kind:`slat`,actions:[{start:[-2.31,-1.55,1.02],end:[-16.33,0,8.27],angle:10}]},SlatL3:{kind:`slat`,actions:[{start:[-2.31,-1.55,1.02],end:[-16.33,0,8.27],angle:10}]},SlatL4:{kind:`slat`,actions:[{start:[-2.31,-1.55,1.02],end:[-16.33,0,8.27],angle:10}]},SlatL5:{kind:`slat`,actions:[{start:[-2.31,-1.55,1.02],end:[-16.33,0,8.27],angle:10}]},SlatR1:{kind:`slat`,actions:[{start:[2.31,-1.55,1.02],end:[16.33,0,8.27],angle:-10}]},SlatR2:{kind:`slat`,actions:[{start:[2.31,-1.55,1.02],end:[16.33,0,8.27],angle:-10}]},SlatR3:{kind:`slat`,actions:[{start:[2.31,-1.55,1.02],end:[16.33,0,8.27],angle:-10}]},SlatR4:{kind:`slat`,actions:[{start:[2.31,-1.55,1.02],end:[16.33,0,8.27],angle:-10}]},SlatR5:{kind:`slat`,actions:[{start:[2.31,-1.55,1.02],end:[16.33,0,8.27],angle:-10}]}});var Hl=Object.freeze([{names:[`SpoilerL1`],start:[-4.455,.241,4.879],end:[-6.201,.507,4.879],angle:65},{names:[`SpoilerL2`],start:[-6.905,.574,5.084],end:[-8.563,.706,5.678],angle:60},{names:[`SpoilerL3`],start:[-8.581,.707,5.685],end:[-10.145,.832,6.246],angle:60},{names:[`SpoilerL4`],start:[-10.164,.833,6.253],end:[-11.603,.947,6.769],angle:60},{names:[`SpoilerL5`],start:[-11.622,.949,6.776],end:[-13.06,1.063,7.292],angle:60},{names:[`SpoilerR1`],start:[6.201,.507,4.879],end:[4.455,.241,4.879],angle:65},{names:[`SpoilerR2`],start:[8.563,.706,5.678],end:[6.905,.574,5.084],angle:60},{names:[`SpoilerR3`],start:[10.145,.832,6.246],end:[8.581,.707,5.685],angle:60},{names:[`SpoilerR4`],start:[11.603,.947,6.769],end:[10.164,.833,6.253],angle:60},{names:[`SpoilerR5`],start:[13.06,1.063,7.292],end:[11.622,.949,6.776],angle:60}]),Ul=Object.freeze({b738:Fl,...Object.fromEntries(Object.entries(Nl).filter(([e])=>e!==`a333`).map(([e,t])=>[e,t.map(e=>({names:[e.replace(/[._\s]/g,``)],angle:55,measured:!0}))])),a321xlr:Hl,a320:[{names:[`SpoilerL1`],start:[4.879,.241,4.455],end:[4.879,.507,6.201],angle:30},{names:[`SpoilerL2`],start:[5.084,.574,6.905],end:[5.678,.706,8.563],angle:30},{names:[`SpoilerL3`],start:[5.685,.707,8.581],end:[6.246,.832,10.145],angle:30},{names:[`SpoilerL4`],start:[6.253,.833,10.164],end:[6.769,.947,11.603],angle:30},{names:[`SpoilerL5`],start:[6.776,.949,11.622],end:[7.292,1.063,13.06],angle:30},{names:[`SpoilerR1`],start:[4.879,.507,-6.201],end:[4.879,.241,-4.455],angle:30},{names:[`SpoilerR2`],start:[5.678,.706,-8.563],end:[5.084,.574,-6.905],angle:30},{names:[`SpoilerR3`],start:[6.246,.832,-10.145],end:[5.685,.707,-8.581],angle:30},{names:[`SpoilerR4`],start:[6.769,.947,-11.603],end:[6.253,.833,-10.164],angle:30},{names:[`SpoilerR5`],start:[7.292,1.063,-13.06],end:[6.776,.949,-11.622],angle:30}],a333:[...Nl.a333.map(e=>({names:[e.replace(/[._\s]/g,``)],angle:55,measured:!0})),{names:[`spoiler01`],start:[10.0655,.4531,19.2015],end:[6.7138,-.2094,9.6885],angle:-45,measured:!0},{names:[`spoiler02`],start:[10.0655,.4531,19.2015],end:[6.7138,-.2094,9.6885],angle:-50,measured:!0},{names:[`spoiler03`],start:[10.0655,.4531,19.2015],end:[6.7138,-.2094,9.6885],angle:-52,measured:!0},{names:[`spoiler04`],start:[10.0655,.4531,19.2015],end:[6.7138,-.2094,9.6885],angle:-54,measured:!0},{names:[`spoiler05`],start:[10.0655,.4531,19.2015],end:[6.7138,-.2094,9.6885],angle:-58,measured:!0},{names:[`spoiler06`],start:[6.322,-.3694,7.9896],end:[6.0116,-.5813,5.6208],angle:-60,measured:!0},{names:[`spoiler11`],start:[10.0655,.4531,-19.2015],end:[6.7138,-.2094,-9.6885],angle:45,measured:!0},{names:[`spoiler12`],start:[10.0655,.4531,-19.2015],end:[6.7138,-.2094,-9.6885],angle:50,measured:!0},{names:[`spoiler13`],start:[10.0655,.4531,-19.2015],end:[6.7138,-.2094,-9.6885],angle:52,measured:!0},{names:[`spoiler14`],start:[10.0655,.4531,-19.2015],end:[6.7138,-.2094,-9.6885],angle:54,measured:!0},{names:[`spoiler15`],start:[10.0655,.4531,-19.2015],end:[6.7138,-.2094,-9.6885],angle:44,measured:!0},{names:[`spoiler16`],start:[6.322,-.3694,-7.9896],end:[6.0116,-.5813,-5.6208],angle:60,measured:!0}],a343:[{names:[`SpoilerR1`],start:[.66,-.51,-8.15],end:[.44,-1.15,-5.57],angle:30},{names:[`SpoilerR2`],start:[4.1082,-.3078,-19.1794],end:[.5598,-.4754,-10.1782],angle:30},{names:[`SpoilerR3`],start:[4.1082,-.3078,-19.1794],end:[.5598,-.4754,-10.1782],angle:30},{names:[`SpoilerR4`],start:[4.1082,-.3078,-19.1794],end:[.5598,-.4754,-10.1782],angle:30},{names:[`SpoilerR5`],start:[4.1082,-.3078,-19.1794],end:[.5598,-.4754,-10.1782],angle:30},{names:[`SpoilerR6`],start:[4.1082,-.3078,-19.1794],end:[.5598,-.4754,-10.1782],angle:30},{names:[`SpoilerL1`],start:[.72,-.55,7.87],end:[.43,-1.12,5.36],angle:-30},{names:[`SpoilerL2`],start:[4.1082,-.3078,19.1794],end:[.5598,-.4754,10.1782],angle:-30},{names:[`SpoilerL3`],start:[4.1082,-.3078,19.1794],end:[.5598,-.4754,10.1782],angle:-30},{names:[`SpoilerL4`],start:[4.1082,-.3078,19.1794],end:[.5598,-.4754,10.1782],angle:-30},{names:[`SpoilerL5`],start:[4.1082,-.3078,19.1794],end:[.5598,-.4754,10.1782],angle:-30},{names:[`SpoilerL6`],start:[4.1082,-.3078,19.1794],end:[.5598,-.4754,10.1782],angle:-30}],b757:[{names:[`SpoilOutL4`,`SpoilOutL3`,`SpoilOutL2`],start:[23.9891,.725,7.2664],end:[25.868,1.2833,13.7135],angle:45},{names:[`SpoilOutL1`],start:[23.9891,.725,7.2664],end:[24.5316,.8867,9.1279],angle:60},{names:[`SpoilInL1`,`SpoilInL2`],start:[23.9669,.3343,3.5567],end:[23.9891,.725,7.2664],angle:45},{names:[`SpoilOutR4`,`SpoilOutR3`,`SpoilOutR2`],start:[23.9891,.725,-7.2664],end:[25.868,1.2833,-13.7135],angle:-45},{names:[`SpoilOutR1`],start:[23.9891,.725,-7.2664],end:[24.5316,.8867,-9.1279],angle:-60},{names:[`SpoilInR1`,`SpoilInR2`],start:[23.9669,.3343,-3.5567],end:[23.9891,.725,-7.2664],angle:-45}],b787:[{names:[`lhspoilera`],start:[3.285,1.52,11.3],end:[10.885,4.720000000000001,31.3],angle:55},{names:[`rhspoilera`],start:[3.285,1.52,-11.3],end:[10.885,4.720000000000001,-31.3],angle:-55},{names:[`lhobspoilerb`],start:[5.86,2.16,16.78],end:[4.8500000000000005,1.929,14.745000000000001],angle:-60},{names:[`rhobspoilerb`],start:[5.86,2.16,-16.78],end:[6.87,2.391,-18.815],angle:-60},{names:[`lhobspoilera`],start:[5.86,2.16,16.78],end:[4.8500000000000005,1.929,14.745000000000001],angle:-60},{names:[`rhobspoilera`],start:[5.86,2.16,-16.78],end:[6.87,2.391,-18.815],angle:-60},{names:[`lhibspoilera`],start:[2.71,.7,6.75],end:[2.38,-.32000000000000006,.75],angle:-50},{names:[`rhibspoilera`],start:[2.71,.7,-6.75],end:[3.04,1.72,-12.75],angle:-50},{names:[`lhibspoiler`],start:[2.71,.7,6.75],end:[2.38,-.32000000000000006,.75],angle:-50},{names:[`rhibspoiler`],start:[2.71,.7,-6.75],end:[3.04,1.72,-12.75],angle:-50}],a350:[{names:[`sb1`,`sb2`,`sb3`,`sb4`,`sb5`],start:[34.5174,.9125,10.804],end:[38.591,2.1087,20.0619],angle:59},{names:[`sb6`,`sb7`],start:[34.4441,.2498,5.8874],end:[34.4343,.8835,10.3992],angle:59},{names:[`sb10`,`sb11`,`sb12`,`sb13`,`sb14`],start:[34.5174,.9125,-10.804],end:[38.591,2.1087,-20.0619],angle:-59},{names:[`sb8`,`sb9`],start:[34.4441,.2498,-5.8874],end:[34.4343,.8835,-10.3992],angle:-59}],a319:[{names:[`SpoilerL1`],start:[4.879,.241,4.455],end:[4.879,.507,6.201],angle:30},{names:[`SpoilerL2`],start:[5.084,.574,6.905],end:[5.678,.706,8.563],angle:30},{names:[`SpoilerL3`],start:[5.685,.707,8.581],end:[6.246,.832,10.145],angle:30},{names:[`SpoilerL4`],start:[6.253,.833,10.164],end:[6.769,.947,11.603],angle:30},{names:[`SpoilerL5`],start:[6.776,.949,11.622],end:[7.292,1.063,13.06],angle:30},{names:[`SpoilerR1`],start:[4.879,.507,-6.201],end:[4.879,.241,-4.455],angle:30},{names:[`SpoilerR2`],start:[5.678,.706,-8.563],end:[5.084,.574,-6.905],angle:30},{names:[`SpoilerR3`],start:[6.246,.832,-10.145],end:[5.685,.707,-8.581],angle:30},{names:[`SpoilerR4`],start:[6.769,.947,-11.603],end:[6.253,.833,-10.164],angle:30},{names:[`SpoilerR5`],start:[7.292,1.063,-13.06],end:[6.776,.949,-11.622],angle:30}]}),Wl={b38m:/^Object_19$/,a321:/^NJ_2$/,md11:/^fuselagemesh_(2|11)$/,b707:/^fuselagemesh_(2|4|14)$/};function Gl(e,t){let n=e.object.geometry,r=n.attributes[t];if(!r)return null;let i=e.point.clone().applyMatrix4(e.object.matrixWorld.clone().invert()),a=n.attributes.position,o=new q().fromBufferAttribute(a,e.face.a),s=new q().fromBufferAttribute(a,e.face.b),c=new q().fromBufferAttribute(a,e.face.c),l=new q;return je.getBarycoord(i,o,s,c,l),[0,1].map(t=>r.getComponent(e.face.a,t)*l.x+r.getComponent(e.face.b,t)*l.y+r.getComponent(e.face.c,t)*l.z)}function Kl(e,t,n,r,i,a){let o=Wl[n];if(!o)return[];let s=b(n),c=t.matrixWorld.clone().invert(),l=[],u=[];e.traverseVisible(e=>{e.isMesh&&o.test(e.name)&&l.push(e)});for(let e of l){let t=c.clone().multiply(e.matrixWorld),n=e.geometry.attributes.position,r=e.geometry.index,i=Array.from({length:n.count},(e,r)=>new q().fromBufferAttribute(n,r).applyMatrix4(t));for(let e=0;e<(r?.count??n.count);e+=3)u.push([0,1,2].map(t=>i[r?r.getX(e+t):e+t]))}let d=new Ce,f=new q(0,-1,0).transformDirection(t.matrixWorld),p=new Map;function m(e){let t=e.toFixed(5);if(p.has(t))return p.get(t);let n=[];for(let t of u)for(let r=0;r<3;r++){let i=t[r],a=t[(r+1)%3],o=a.x-i.x;if(Math.abs(o)<1e-8||(e-i.x)*(e-a.x)>0)continue;let c=(e-i.x)/o,l=i.z+(a.z-i.z)*c;l>-s.length*.22&&l<s.length*.22&&n.push(l)}let r=n.length?[Math.min(...n),Math.max(...n)]:null;return p.set(t,r),r}function h(e,n){let r=new q(e,30,n).applyMatrix4(t.matrixWorld);return d.set(r,f),d.far=100,d.intersectObjects(l,!1)[0]??null}let g=[];for(let e of[-1,1])for(let t=0;t<3;t++){let n=e*s.span*[.17,.235,.3][t],o=s.span*.045,l=[],u=[],d=[],f=[],p=[],_=!0,v=[n-o/2,n+o/2].map(e=>m(e));if(v.some(e=>!e||e[1]-e[0]<1))continue;let y=v.map(e=>e[0]+(e[1]-e[0])*.54),b=v.map(e=>X.clamp((e[1]-e[0])*.17,.4,.95));for(let e=0;e<5;e++){let t=e/4,r=n-o/2+o*t,i=X.lerp(y[0],y[1],t),a=X.lerp(b[0],b[1],t);for(let e=0;e<3;e++){let t=h(r,i+a*e/2);if(!t){_=!1;break}let n=t.point.clone().applyMatrix4(c);p.push(n),f.push(t),u.push(...Gl(t,`uv`)??[0,0]),d.push(...Gl(t,`uv1`)??Gl(t,`uv`)??[0,0])}if(!_)break}if(!_||p.length!==15)continue;let x=p[0].clone(),S=p[12].clone().sub(x).normalize();for(let e of p)l.push(...e.clone().sub(x).toArray());let C=new Ke;C.setAttribute(`position`,new O(l,3)),C.setAttribute(`uv`,new O(u,2)),C.setAttribute(`uv1`,new O(d,2));let w=[];for(let e=0;e<4;e++)for(let t=0;t<2;t++){let n=e*3+t,r=(e+1)*3+t;w.push(n,n+1,r,r,n+1,r+1)}C.setIndex(w),C.computeVertexNormals(),C.computeBoundingBox(),C.computeBoundingSphere(),i.add(C);let T=f[7],E=(Array.isArray(T.object.material)?T.object.material[T.face.materialIndex]:T.object.material).clone();E.side=2,a.add(E);let D=new z;D.name=`runtime-spoiler-pivot-${e<0?`left`:`right`}-${t+1}`,D.position.copy(x),r.add(D);let k=new W(C,E);k.name=`runtime-spoiler-${e<0?`left`:`right`}-${t+1}`,k.userData.sourceName=T.object.name,k.castShadow=!0,k.receiveShadow=!0,k.visible=!1,D.add(k),g.push({node:k,pivot:D,kind:`approximate`,hinge:x,axis:S,angle:-55*Math.PI/180})}return g}var ql=e=>e.replace(/[._\s]/g,``),Jl=e=>X.clamp(Number.isFinite(e)?e:0,0,1),Yl=(e,t,n)=>new J().makeTranslation(...e.toArray()).multiply(new J().makeRotationAxis(t,n)).multiply(new J().makeTranslation(-e.x,-e.y,-e.z));function Xl(e){let t=new Map;for(let n of e){let e=`${n.x.toFixed(5)},${n.z.toFixed(5)}`;(!t.has(e)||t.get(e).y<n.y)&&t.set(e,n)}let n=[...t.values()].sort((e,t)=>e.x-t.x||e.z-t.z),r=(e,t,n)=>(t.x-e.x)*(n.z-e.z)-(t.z-e.z)*(n.x-e.x),i=e=>{let t=[];for(let n of e){for(;t.length>1&&r(t.at(-2),t.at(-1),n)<=0;)t.pop();t.push(n)}return t},a=i(n).slice(0,-1).concat(i(n.toReversed()).slice(0,-1)),o=n.at(-1).x-n[0].x;return(a.map((e,t)=>[e,a[(t+1)%a.length]].toSorted((e,t)=>e.x-t.x)).filter(([e,t])=>t.x-e.x>o*.1&&n.every(n=>n.z-e.z-(n.x-e.x)*(t.z-e.z)/(t.x-e.x)>-1e-5)).sort((e,t)=>t[1].x-t[0].x-(e[1].x-e[0].x))[0]??[n[0],n.at(-1)]).toSorted((e,t)=>e.x-t.x).map(e=>e.clone())}function Zl(e){e.node.position.copy(e.position),e.node.quaternion.copy(e.quaternion),e.node.scale.copy(e.scale),e.node.matrix.copy(e.matrix),e.node.matrixAutoUpdate=e.auto,e.node.matrixWorldNeedsUpdate=!0}function Ql(e,t,n){let r=new z;r.name=`runtime-wing-spoilers`;let i=[],a=[],o=new Set,s=new Set,c=new Map,l=!1,u=0,d=()=>{a.forEach(e=>{Zl(e),e.node.material=e.originalMaterial}),r.removeFromParent(),o.forEach(e=>e.dispose()),s.forEach(e=>e.dispose())};try{t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let l=t.matrixWorld.clone().invert(),u=Object.hasOwn(Ul,n)?Ul[n]:[];e.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes.position)return;let t=ql(e.name),r=t.replace(/001$/,``),o=n===`a321xlr`&&e.userData.xlrRole===`spoiler`?{measured:!0,angle:55}:u.find(e=>e.names.includes(t)||e.names.includes(r));if(!o)return;let d=l.clone().multiply(e.matrixWorld),f=l.clone().multiply(e.parent.matrixWorld),p,m,h=o.angle*Math.PI/180;if(o.measured){let t=e;if(n===`a321xlr`){for(let n=e.parent;n;n=n.parent)if(/^Spoiler[LR][1-9]$/.test(n.name)){t=n;break}}if(!c.has(t)){let e=[];t.traverseVisible(t=>{if(!t.isMesh)return;let n=t.geometry.attributes.position,r=l.clone().multiply(t.matrixWorld);for(let t=0;t<n.count;t++)e.push(new q().fromBufferAttribute(n,t).applyMatrix4(r))}),c.set(t,Xl(e))}[p,m]=c.get(t).map(e=>e.clone()),h=-Math.abs(h)}else p=new q(...o.start).applyMatrix4(d),m=new q(...o.end).applyMatrix4(d);let g={node:e,kind:`native`,hinge:p,axis:m.sub(p).normalize(),angle:h,transform:d,inverseParent:f.invert(),position:e.position.clone(),quaternion:e.quaternion.clone(),scale:e.scale.clone(),matrix:e.matrix.clone(),auto:e.matrixAutoUpdate,originalMaterial:e.material};a.push(g),i.push(g);let _=e=>{let t=e.clone();return t.side=2,s.add(t),t};e.material=Array.isArray(g.originalMaterial)?g.originalMaterial.map(_):_(g.originalMaterial)}),i.push(...Kl(e,t,n,r,o,s))}catch(e){throw l=!0,d(),e}return{root:r,panels:i,update(e){if(!l){u=Jl(e);for(let e of a){if(u===0){Zl(e);continue}e.node.matrix.copy(e.inverseParent).multiply(Yl(e.hinge,e.axis,e.angle*u)).multiply(e.transform),e.node.matrix.decompose(e.node.position,e.node.quaternion,e.node.scale),e.node.matrixAutoUpdate=!1,e.node.matrixWorldNeedsUpdate=!0}for(let e of i)e.kind===`approximate`&&(e.pivot.quaternion.setFromAxisAngle(e.axis,e.angle*u),e.node.visible=u>1e-5)}},getState:()=>({aircraft:n,supported:i.length>0,pieces:i.length,nativePieces:a.length,approximatePieces:i.length-a.length,kind:a.length?`native`:i.length?`approximate`:`none`,extension:u,disposed:l}),dispose(){l||(l=!0,d())}}}function $l(e){let t=e.node.geometry,n=T(t,e.transform,()=>!1),r=new Map,i=t.attributes.position;for(let t=0;t<n.indices.length;t+=3){let a=n.find(n.indices[t]);r.has(a)||r.set(a,{part:e,key:a,bounds:new ct});let o=r.get(a).bounds;for(let r=0;r<3;r++)o.expandByPoint(new q().fromBufferAttribute(i,n.indices[t+r]).applyMatrix4(e.transform))}return{part:e,selection:n,components:[...r.values()]}}function eu(e,t,n){let r=e.filter(e=>e.tyre||e.wheel||Number.isInteger(e.wheelIndex)).map($l),i=[],a=r.flatMap(e=>e.part.tyre?e.components:[]).sort((e,t)=>t.bounds.max.y-t.bounds.min.y-(e.bounds.max.y-e.bounds.min.y));if(!a.length)throw Error(`Imported gear has no tyre islands`);let o=(a[0].bounds.max.y-a[0].bounds.min.y)/2;if(!Number.isFinite(o)||o<=0)throw Error(`Imported tyre has no radial extent`);for(let e of a){let t=e.bounds.getSize(new q),n=e.bounds.getCenter(new q),r=t.y/2;if(r<o*.6)continue;let a=e.part.wheelIndex;i.find(e=>Number.isInteger(a)?e.explicit===a:Math.abs(e.center.x-n.x)<o*.65&&Math.hypot(e.center.y-n.y,e.center.z-n.z)<o*.35)||i.push({center:n,radius:r,width:t.x,explicit:a})}if(i.length!==t)throw Error(`Imported tyre island count ${i.length} differs from ${t} physical wheels`);let s=i.every(e=>Number.isInteger(e.explicit))?i.sort((e,t)=>e.explicit-t.explicit):i.sort((e,t)=>Math.abs(e.center.z-t.center.z)>o*.5?e.center.z-t.center.z:e.center.x-t.center.x),c=[];for(let{part:e,selection:t,components:i}of r){let r=new Map(i.map(t=>{let n=t.bounds.getCenter(new q),r=e.wheelIndex;return Number.isInteger(r)||(r=s.reduce((e,t,r)=>n.distanceToSquared(t.center)<n.distanceToSquared(s[e].center)?r:e,0)),[t.key,r]})),a=new Map(i.map(t=>{let n=s[r.get(t.key)],i=(t.bounds.max.y-t.bounds.min.y)/2;return[t.key,e.tyreSurface===!0||e.tyre&&i>=n.radius*.995]}));for(let i=0;i<s.length;i++)for(let o of[!0,!1]){let l=[],u=[];for(let n of e.node.geometry.groups.length?e.node.geometry.groups:[{start:0,count:t.indices.length,materialIndex:0}]){let e=l.length;for(let e=n.start;e<Math.min(n.start+n.count,t.indices.length);e+=3){let n=t.find(t.indices[e]);r.get(n)===i&&a.get(n)===o&&l.push(...t.indices.slice(e,e+3))}l.length>e&&u.push({start:e,count:l.length-e,materialIndex:n.materialIndex})}if(!l.length)continue;let d=g(e.node.geometry,l);n.add(d),u.forEach(e=>d.addGroup(e.start,e.count,e.materialIndex)),c.push({part:e,geometry:d,wheelIndex:i,asTread:o,...s[i]})}}return{wheels:s,copies:c}}function tu(e,t,n){let r=T(e.geometry,t,()=>!1),i=new Map;for(let e=0;e<r.indices.length;e+=3){let t=r.find(r.indices[e]);i.has(t)||i.set(t,[]),i.get(t).push(...r.indices.slice(e,e+3))}return i.size<2?[{node:e,transform:t}]:[...i.keys()].map(i=>{let a=[],o=[],s=e.geometry.groups.length?e.geometry.groups:[{start:0,count:r.indices.length,materialIndex:0}];for(let e of s){let t=a.length;for(let t=e.start;t<Math.min(e.start+e.count,r.indices.length);t+=3)r.find(r.indices[t])===i&&a.push(...r.indices.slice(t,t+3));a.length>t&&o.push({start:t,count:a.length-t,materialIndex:e.materialIndex})}let c=g(e.geometry,a);n.add(c);for(let e of o)c.addGroup(e.start,e.count,e.materialIndex);let l=e.clone(!1);return l.geometry=c,{node:l,transform:t}})}var nu=e=>e.replace(/[.\s_-]/g,``).toLowerCase(),ru=e=>{for(let t=e;t;t=t.parent)if(t.userData.sourceName)return t.userData.sourceName;return e.name};function iu(e,t){for(let n=e;n;n=n.parent){let e=nu(n.userData.sourceName??n.name);if(t.includes(e))return e}return``}var au=(e,t,n=!1,r=!1,i=!1)=>({leg:e,tyre:t,upper:n,wheel:r,axle:i});function ou(e){let t=ru(e),n=iu(e,[`nosegear`,`maingearsleft`,`maingearsright`]),r=n===`nosegear`?`nose`:n===`maingearsleft`?`left`:n===`maingearsright`?`right`:null;return r?au(r,t===`Tires`,t===`FITTING`||t===`LINKS.01`,t===`Bearing`,t===`AXLE`):null}function su(e,t){let n=ru(e),r=/Front/.test(n)?`nose`:/Left/.test(n)?`left`:/Right/.test(n)?`right`:null;if(!r)return null;let i=n.startsWith(`Wheel`);return au(r,i,!i&&t.max.y-t.min.y>.8,!1,!i&&t.max.y-t.min.y<=.8)}function cu(e){let t=ru(e),n=iu(e,[`nosegear`,`leftgear`,`rightgear`]),r=n===`nosegear`?`nose`:n===`leftgear`?`left`:n===`rightgear`?`right`:null;return r?au(r,t.includes(`Wheel`),[`NGear`,`RGear`,`LGear`].includes(t)||t.includes(`hyd`),!1,t.endsWith(`BaseRod`)||t===`NGearStrut`):null}function lu(e){let t=ru(e),n=iu(e,[`nosegear`,`leftgear`,`rightgear`,`midgear`]),r=n===`nosegear`?`nose`:n===`leftgear`?`left`:n===`rightgear`?`right`:n===`midgear`?`center`:null;if(!r)return null;let i=t.startsWith(`_Black`),a=t.startsWith(`_Gainsbo`)||t.startsWith(`_LightGr`);return au(r,i,[`Mesh13`,`Mesh15.001`,`Mesh34`,`Mesh54`,`Mesh54.001`,`Group20`,`Group26`].includes(t),a,[`Mesh08`,`Mesh36`,`Mesh56`,`Mesh56.001`].includes(t))}function uu(e){let t=ru(e),n=t.startsWith(`front.`)||t===`tyres`?`nose`:t.includes(`left`)?`left`:t.includes(`right`)?`right`:null;return n?au(n,t.startsWith(`tyres`),t.includes(`.high`)||t.endsWith(`.up`),!1,t.endsWith(`strut.low`)):null}function du(e){let t=ru(e),n;return n=t.startsWith(`rb`)?`body-right`:t.startsWith(`b`)?`body-left`:t.startsWith(`rw`)||t.startsWith(`tyrerw`)?`right`:t.startsWith(`w`)||t.startsWith(`tyrew`)?`left`:`nose`,au(n,t.includes(`tyre`),t.includes(`outerstrut`)||t===`collar`||t===`linkupper`||t.includes(`steercyl`),!1,t.includes(`axle`)||t.endsWith(`truck`))}function fu(e){let t=ru(e),n=t.includes(`Front`)||t.includes(`Nose`)?`nose`:t.endsWith(`.L`)?`left`:t.endsWith(`.R`)?`right`:null;return n?au(n,t===`FrontWheel`||t.startsWith(`MainWheel`),t.includes(`Strut`)||t===`NoseWheelFork`,t.startsWith(`WheelFairing`)):null}var pu=(e,t,n={})=>Object.freeze({path:`/models/gears/${e}.glb`,scale:1,offset:[0,0,0],fitRadius:!0,fitWidth:!0,fitStrutLength:!0,classify:t,...n}),mu=pu(`a321xlr`,e=>{let t=e.userData;if(t.xlrRole!==`gear`)return null;let n=[18,23,35,45,91,101].includes(t.sourceAuditId),r=[16,18,21,23,33,34,35,43,44,45,89,90,91,99,100,101].includes(t.sourceAuditId);return{...au(t.xlrLeg,n,!!t.xlrUpper,!!(t.xlrWheel||t.xlrTyre),!!t.xlrAxle),tyreSurface:r,...Number.isInteger(t.xlrWheelIndex)?{wheelIndex:t.xlrWheelIndex}:{}}},{path:`/models/A321XLR.glb`,fitWidth:!1}),hu=Object.freeze({a319:pu(`a319`,ou),a320:pu(`a320`,ou),a321:pu(`a321`,su),a333:pu(`a333`,cu),a343:pu(`a343`,lu),a346:pu(`a346`,lu),a350:pu(`a350`,uu),a380:pu(`a380`,du),c182:pu(`c182`,fu,{nativeExisting:!0,fitRadius:!1,fitWidth:!1,fitStrutLength:!1})}),gu=(e,t)=>({path:`/models/gears/${e}.glb`,scale:1,offset:[0,0,0],fitRadius:!0,fitWidth:!0,fitStrutLength:!0,classify:t}),_u=Object.freeze({...Object.fromEntries([`b738`,`b739`,`b757`,`b773`,`b787`,`b789`,`b38m`,`md11`,`an225`].map(e=>[e,gu(e,(t,n)=>yu(e,t,n))])),b748:{path:`/models/gears/b748.glb`,scale:.9966975801773421,offset:[3768650691782227e-20,3.2036854281528924,-4.353579608462823],fitRadius:!1,partitionComponents:Object.freeze([`wlg_right_main`,`blg_left_main`,`blg_right_main`]),classify:(e,t)=>vu(`b748`,e,t)},b707:{path:`/models/gears/b707.glb`,scale:1.023281450297995,offset:[.014205627292518144,1.282187788699908,-2.5],fitRadius:!1,classify:(e,t)=>vu(`b707`,e,t)}});function vu(e,t,n){let r=t.name,i={x:(n.min.x+n.max.x)/2,z:(n.min.z+n.max.z)/2};if(e===`b748`){let e=/^(?:GearNoseWheels_0$|[bw]lg[lr][fr]$)/.test(r),t=i.z<-10?`nose`:r.startsWith(`blg`)||/^Mesh[68]$/.test(r)?i.x<0?`body-left`:`body-right`:i.x<0?`left`:`right`,a=/^(?:wlg|blg)_(?:left|right)_main(?:_0)?$/.test(r)&&n.max.z-n.min.z>1.8&&n.max.y-n.min.y<.4;return{leg:t,tyre:e,upper:!e&&!a&&(/MainStrut(?:Coll|Cyli)|TorqueLinkUp|(?:main(?:_1)?|upper(?:001)?|support|strut[12])$/.test(r)||/^(?:Mesh20|Mesh22|Mesh25|Plane)$/.test(r)),wheel:/^GearNoseWheels_1$/.test(r),axle:a}}let a=/^(?:NoseWheel|Wheel(?:Front|Back)(?:_1)?)$/.test(r);return{leg:r.startsWith(`N`)?`nose`:i.x<0?`left`:`right`,tyre:a,upper:!a&&/^(?:[LR].*Gear(?:001|Compressor1)?|NGear)$/.test(r),axle:r.startsWith(`GearBaseRod`)}}function yu(e,t,n){let r=t;for(;r&&!r.userData.sourceName;)r=r.parent;let i=r?.userData.sourceName??t.name,a=i.replace(/[.\s_/-]/g,``).toLowerCase(),o=n.min.x+n.max.x<0?`left`:`right`,s=o,c=!1,l=!1,u=!1,d=!1;if(e===`b738`||e===`b739`)s=/^(?:ng|nlink|nlower|nouter|nose|collar|[lr]hsteercyl)/.test(a)?`nose`:o,c=a.includes(`tyre`),l=a.includes(`rim`),u=/outerstrut|linkupper|sidestrutu|steercyl|collar/.test(a),d=a.includes(`axle`);else if(e===`b757`)s=a.startsWith(`nose`)||a===`frontlandinggear`?`nose`:o,c=a.includes(`tires`),u=/^(?:maingear[12]strut|nosegearstrut|nosegearscissoru|frontlandinggear)$/.test(a),d=a.includes(`truck`);else if(e===`b773`)s=/^(?:frt|f[lu]damper)/.test(a)?`nose`:o,c=/^(?:frtwheel|[lr]hwheel)/.test(a),u=/^(?:frtgear(?:lines)?|fudamper|[lr]gear(?:tubing)?|[lr]u(?:damper|support))$/.test(a),d=a.endsWith(`axle`);else if(e===`b787`||e===`b789`)s=/^(?:nosewheel|ngear)/.test(a)?`nose`:o,c=a.includes(`wheel`),u=a===`ngear`||a===`rgear`||a.includes(`hyd`)||a.endsWith(`compressor1`),d=a.endsWith(`baserod`);else if(e===`b38m`)s=a.startsWith(`nlg`)?`nose`:o,c=a.includes(`tire`),u=a.includes(`upper`)||/scissoru|arml|armr|nlgarm/.test(a),d=a.includes(`axle`);else if(e===`md11`)s=a.includes(`central`)?`center`:a.startsWith(`front`)||a.startsWith(`nose`)||a===`tyres`?`nose`:o,c=a.startsWith(`tyres`),u=/strut(?:up|high)$|scissorup/.test(a),d=a.includes(`low2`);else if(e===`an225`){let e=i.match(/^([LR])-(NG|MG-(\d+))-/);if(!e)return null;s=e[2]===`NG`?`nose`:`${e[1]===`L`?`left`:`right`}${e[3]}`,c=i.endsWith(`Tyre`),l=i.endsWith(`Hub`),u=i.endsWith(`Strut`)}return{leg:s,tyre:c,wheel:l,upper:u,axle:d}}var bu=Object.freeze({...hu,..._u,a321xlr:mu});function xu(e,t,n,r,i){let a=e.filter(e=>e.upper).toSorted((e,t)=>t.bounds.max.y-t.bounds.min.y-(e.bounds.max.y-e.bounds.min.y))[0];if(!a)throw Error(`Native hinge retarget has no upper barrel`);let o=a.node.geometry.attributes.position,s=new q,c=new q,l=0;for(let e=0;e<o.count;e++)c.fromBufferAttribute(o,e).applyMatrix4(a.transform),Math.abs(c.y-a.bounds.max.y)<1e-6&&(s.add(c),l++);if(!l)throw Error(`Native hinge retarget has no attachment ring`);s.multiplyScalar(1/l).sub(t);let u=new q(...r).sub(n),d=s.length();if(d<1e-6||u.length()<1e-6)throw Error(`Native hinge retarget has a degenerate axis`);let f=s.clone().normalize(),p=u.length()/d/i-1,m=new J().set(1+p*f.x*f.x,p*f.x*f.y,p*f.x*f.z,0,p*f.y*f.x,1+p*f.y*f.y,p*f.y*f.z,0,p*f.z*f.x,p*f.z*f.y,1+p*f.z*f.z,0,0,0,0,1),h=new he().setFromUnitVectors(f,u.normalize());return new J().makeRotationFromQuaternion(h).multiply(m).multiply(new J().makeScale(i,i,i))}function Su(e,t){let n=new z;n.name=`runtime-imported-landing-gear`;let i=bu[t.id],a=new Set,o=[],s=!1,c=()=>{n.removeFromParent(),a.forEach(e=>e.dispose()),n.clear()};try{if(i){e.updateWorldMatrix(!0,!0);let s=new J().makeTranslation(...i.offset).multiply(new J().makeScale(i.scale,i.scale,i.scale)),c=[];e.traverseVisible(e=>{if(!e.isMesh)return;let n=s.clone().multiply(e.matrixWorld),r=i.partitionComponents?.includes(e.name)?tu(e,n,a):[{node:e,transform:n}];for(let e of r){let r=e.node.geometry.attributes.position,a=new ct;for(let e=0;e<r.count;e++)a.expandByPoint(new q().fromBufferAttribute(r,e).applyMatrix4(n));let o=i.classify(e.node,a,t);o&&c.push({...e,bounds:a,...o})}});for(let e of t.gear.legs){let s=c.filter(t=>t.leg===e.name),l=s.filter(e=>e.tyre);if(!s.length||!l.length)throw Error(`Imported gear is missing ${e.name}`);let{wheels:u,copies:d}=eu(s,e.axles*e.wheelsPerAxle,a),f=u.reduce((e,t)=>e.add(t.center),new q).multiplyScalar(1/u.length),p=u.map(e=>e.radius).sort((e,t)=>e-t)[Math.floor(u.length/2)],m=i.fitRadius===!1?1:e.radius/p,h=new q(e.wheelX,-t.gear.groundClearance+e.radius,e.wheelZ),g=Math.max(...s.filter(e=>e.upper).map(e=>e.bounds.max.y)),_=Number.isFinite(e.structuralFit)&&e.structuralFit>0?e.structuralFit:m,v=e.nativeHingeRetarget?xu(s,f,h,e.mount,_):null,y=!e.preserveStrutGeometry&&i.fitStrutLength&&g>f.y?(e.mount[1]-h.y)/((g-f.y)*_):1,b=new z,x=new z,S=new z;if(b.name=`runtime-native-gear-${e.name}`,b.position.fromArray(e.mount),S.name=`runtime-native-strut-${e.name}`,x.name=`runtime-native-bogie-${e.name}`,b.add(S,x),n.add(b),v){let e=new q(0,1,0).transformDirection(v);b.userData.retargetPistonAxis=e.multiplyScalar(1/e.y).toArray()}let C=new Map,w=(n,i,a,o=i.tyre)=>{let s=new W(n,i.node.material);s.name=`runtime-native-gear-surface-${i.node.name}${Number.isInteger(a)?`-wheel-${a}`:``}`,s.castShadow=!0,s.receiveShadow=!0;let c=!!(o||i.tyre||i.wheel||i.axle||Number.isInteger(a));if(s.userData={bogie:c,sourceName:i.node.name,leg:e.name,tyre:o,upper:i.upper,wheelIndex:a},Number.isInteger(a)){let n=C.get(a);n||(n=new z,n.name=`runtime-wheel-roll-${e.name}-${a}`,n.position.fromArray(r(e,t.gear.groundClearance)[a]),n.userData.wheelRoll={leg:e.name,index:a,radius:e.radius,tyre:!0},C.set(a,n),x.add(n)),s.position.copy(n.position).negate(),n.add(s)}else(i.upper?b:c?x:S).add(s)},T=r(e,t.gear.groundClearance),E=(e,t)=>Math.max(...e.map(e=>e[t]))-Math.min(...e.map(e=>e[t])),D=u.map(e=>e.center.toArray()),O=E(D,0)*_,k=E(D,2)*_,A=O>1e-5?E(T,0)/O:1,j=k>1e-5?E(T,2)/k:1;for(let t of s.filter(e=>!e.tyre&&!e.wheel&&!Number.isInteger(e.wheelIndex))){let n=t.node.geometry.clone();a.add(n),n.applyMatrix4(t.transform),n.translate(-f.x,-f.y,-f.z),v&&!t.axle?n.applyMatrix4(v):n.scale(_*(t.axle?A:1),_*(v&&t.axle?1:y),_*(t.axle?j:1));let r=t.upper&&e.sourceBase?e.sourceBase:h.toArray();n.translate(...r.map((t,n)=>t-e.mount[n])),w(n,t)}for(let{part:t,geometry:n,wheelIndex:r,center:a,radius:o,width:s,asTread:c}of d){n.applyMatrix4(t.transform),n.translate(-a.x,-a.y,-a.z);let l=i.fitRadius===!1?1:e.radius/o,u=i.fitRadius===!1||i.fitWidth===!1?l:e.width/s;n.scale(u,l,l),n.translate(...T[r]),w(n,t,r,c)}let M=[`a333`,`a350`].includes(t.id)&&[`left`,`right`].includes(e.name)?S.children.find(e=>/GearCompressor$|strutlow2$/i.test(e.userData.sourceName)):null,ee=null;if(M){let t=M.geometry.attributes.position,n=-1/0;for(let e=0;e<t.count;e++)n=Math.max(n,t.getY(e));Number.isFinite(n)&&n-(h.y-e.mount[1])>.1&&(ee=n)}o.push({spec:e,pivot:b,truck:x,lower:S,pistonCapY:ee,base:h.sub(new q(...e.mount))})}}}catch(e){throw s=!0,c(),e}return{root:n,update(e,n=!1,r={},i={}){if(!s)for(let a of o){let o=Ae(t.gear,a.spec,e,r[a.spec.name],i[a.spec.name]);a.pivot.position.fromArray(a.spec.mount.map((e,t)=>e+(o.translation?.[t]??0))),a.pivot.rotation.set(...o.rotation),a.pivot.visible=o.visible||!!n;let s=new J().makeRotationFromEuler(new ie(...o.rotation)).invert().multiply(new J().makeRotationFromEuler(new ie(...o.truckRotation))),c=a.pistonCapY===null?1:(a.pistonCapY-o.axle[1])/(a.pistonCapY-a.base.y);a.lower.matrix.makeTranslation(...o.axle).multiply(new J().makeScale(1,c,1)).multiply(new J().makeTranslation(-a.base.x,-a.base.y,-a.base.z)),a.lower.matrixAutoUpdate=!1,a.lower.matrixWorldNeedsUpdate=!0,a.truck.matrix.makeTranslation(...o.axle).multiply(s).multiply(new J().makeTranslation(-a.base.x,-a.base.y,-a.base.z)),a.truck.matrixAutoUpdate=!1,a.truck.matrixWorldNeedsUpdate=!0}},getState:()=>({supported:o.length>0,kind:o.length?`native`:`none`,status:`ready`,source:i?.path??null,pieces:a.size,legs:o.length,tyres:o.reduce((e,t)=>e+t.spec.axles*t.spec.wheelsPerAxle,0),disposed:s}),dispose(){s||(s=!0,c())}}}var Cu=[[[1.812,.197,.778],[3.822,.917,2.21]],[[3.829,.484,.507],[9.062,1.557,3.246]],[[10.565,1.543,3.361],[14.943,2.188,6.116]],[[-3.822,.193,.78],[-1.812,.913,2.21]],[[-9.062,.48,.508],[-3.829,1.553,3.248]],[[-14.943,1.539,3.363],[-10.565,2.184,6.117]]];function wu(e,t){let n=le(e,t,`b707`,{travel:0,regions:Cu.map(([e,t],n)=>({name:`native-flap-${n+1}`,sources:[`fuselagemesh_1`],min:e,max:t,wholeComponents:!0}))}),r=n.root,i=[];r.name=`runtime-native-fleet-flaps`;let a=!1,o=0;for(let e of r.children){let t=e.matrix.clone(),n=e.geometry.attributes.position,[r,a]=Xl(Array.from({length:n.count},(e,r)=>new q().fromBufferAttribute(n,r).applyMatrix4(t)));i.push({name:e.name,nodes:[e],hinge:r,axis:a.sub(r).normalize(),transform:t,mesh:e})}return{root:r,parts:i,update(e){if(!a){o=X.clamp(Number.isFinite(e)?e/3:0,0,1);for(let e of i){let t=e.hinge,n=new J().makeTranslation(t.x,t.y-.1*o,t.z+.4*o).multiply(new J().makeRotationAxis(e.axis,.61*o)).multiply(new J().makeTranslation(-t.x,-t.y,-t.z));e.mesh.matrix.copy(n).multiply(e.transform),e.mesh.matrixWorldNeedsUpdate=!0}}},getState:()=>({supported:i.length>0,pieces:i.length,kind:`native-section-measured`,extension:o,disposed:a}),dispose(){a||(a=!0,n.dispose())}}}var Tu=e=>{e.source.matrix.copy(e.matrix),e.source.position.copy(e.position),e.source.quaternion.copy(e.quaternion),e.source.scale.copy(e.scale),e.source.matrixAutoUpdate=e.auto,e.source.matrixWorldNeedsUpdate=!0},Eu=(e,t,n)=>new J().makeTranslation(...e.toArray()).multiply(new J().makeRotationAxis(t,n)).multiply(new J().makeTranslation(...e.clone().negate().toArray()));function Du(e,t){let n=new z;n.name=`runtime-native-a321xlr-high-lift`;let r=[],i=0,a=!1;t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let o=t.matrixWorld.clone().invert();return e.traverse(e=>{let t=/^(Flap|Slat)[LR][1-9]$/.exec(e.name);if(!t)return;let n=[],i=[];if(e.traverseVisible(e=>{if(!e.isMesh)return;n.push(e);let t=o.clone().multiply(e.matrixWorld),r=e.geometry.attributes.position;for(let e=0;e<r.count;e++)i.push(new q().fromBufferAttribute(r,e).applyMatrix4(t))}),i.length<3)return;let a=t[1]===`Slat`,[s,c]=Xl(a?i.map(e=>new q(e.x,e.y,-e.z)):i);a&&(s.z=-s.z,c.z=-c.z);let l=c.sub(s);l.length()<.001||r.push({name:e.name,kind:t[1]===`Flap`?`flap`:`slat`,source:e,nodes:n,hinge:s,axis:l.normalize(),transform:o.clone().multiply(e.matrixWorld),inverseParent:o.clone().multiply(e.parent.matrixWorld).invert(),matrix:e.matrix.clone(),position:e.position.clone(),quaternion:e.quaternion.clone(),scale:e.scale.clone(),auto:e.matrixAutoUpdate})}),{root:n,parts:r,update(e){if(!a){i=X.clamp(Number.isFinite(e)?e/3:0,0,1);for(let e of r){if(i===0){Tu(e);continue}let t=e.kind===`slat`,n=(t?-10:35)*Math.PI/180*i,r=new J().makeTranslation(0,-(t?.1:.02)*i,(t?-.35:.16)*i).multiply(Eu(e.hinge,e.axis,n));e.source.matrix.copy(e.inverseParent).multiply(r).multiply(e.transform),e.source.matrix.decompose(e.source.position,e.source.quaternion,e.source.scale),e.source.matrixAutoUpdate=!1,e.source.matrixWorldNeedsUpdate=!0}}},getState:()=>({supported:r.some(e=>e.kind===`flap`),pieces:r.length,flaps:r.filter(e=>e.kind===`flap`).length,slats:r.filter(e=>e.kind===`slat`).length,kind:`native-measured-groups`,extension:i,disposed:a}),dispose(){a||(a=!0,r.forEach(Tu),n.removeFromParent())}}}var Ou={sourcePath:`work/imports/cockpits/md11/Models/MD-11.ac`,sourceSha256:`7e36826be6947c96ec2b0b9f40f4b73a43d5f866b5a305071b7994694cbab5d4`,asset:`/models/md11.glb`,assetSha256:`102d97048bdf7661caa95b54433302633a18da3343a6d2b5919ea412e7547686`,sourceMesh:`fuselagemesh_11`,positionCount:7301,indexCount:24795,sourceToExterior:{scale:.9934044502486081,offset:[-20871371013697626e-22,-3.070156350770893,-1.6666410550652175]},maximumSourceVertexErrorM:1522379059230895e-20,objects:{"flap.1":100,"flap.2":28,"flap.3":233,"flap.4":20,"flap.5":233,"flap.6":20,"flap.7":100,"flap.8":28},groups:{"left-inner":[4031,4032,4033,4034,4035,4036,4037,4038,4039,4040,4041,4042,4043,4044,4045,4046,4047,4048,4049,4050,4051,4052,4053,4054,4055,4056,4057,4058,4059,4060,4061,4062,4063,4064,4065,4066,4067,4068,4069,4070,4071,4072,4073,4074,4075,4076,4077,4078,4079,4080,4081,4082,4083,4084,4085,4086,4087,4088,4089,4090,4091,4092,4093,4094,4095,4096,4097,4098,4099,4100,4101,4102,4103,4104,4105,4106,4107,4108,4109,4110,4111,4112,4113,4114,4115,4116,4117,4118,4119,4120,4121,4122,4123,4124,4125,4126,4127,4128,4129,4130,4131,4132,4133,4134,4135,4136,4137,4138,4139,4140,4141,4142,4143,4144,4145,4146,4147,4148,4149,4150,4151,4152,4153,4154,4155,4156,4157,4158,4159,4160,4161,4162,4163,4164,4165,4166,4167,4168,4169,4170,4171,4172,4173,4174,4175,4176,4177,4178,4179,4180,4181,4182,4183,4184,4185,4186,4187,4188,4189,4190,4191,4192,4193,4194,4195,4196,4197,4198,4199,4200,4201,4202,4203,4204,4205,4206,4207,4208,4209,4210,4211,4212,4213,4214,4215,4216,4217,4218,4219,4220,4221,4222,4223,4224,4225,4226,4227,4228,4229,4230,4231,4232,4233,4234,4235,4236,4237,4238,4239,4240,4241,4242,4243,4244,4245,4246,4247,4248,4249,4250,4251,4252,4253,4254,4255,4256,4257,4258,4259,4260,4261,4262,4263,4264,4265,4266,4267,4268,4269,4270,4271,4272,4273,4274,4275,4276,4277,4278,4279,4280,8238,8239,8240],"left-outer":[4281,4282,4283,4284,4285,4286,4287,4288,4289,4290,4291,4292,4293,4294,4295,4296,4297,4298,4299,4300,4301,4302,4303,4304,4305,4306,4307,4308,5613,5614,5615,5616,5617,5618,5619,5620,5621,5622,5623,5624,5625,5626,5627,5628,5629,5630,5631,5632,5633,5634,5635,5636,5637,5638,5639,5640,5641,5642,5643,5644,5645,5646,5647,5648,5649,5650,5651,5652,5653,5654,5655,5656,5657,5658,5659,5660,5661,5662,5663,5664,5665,5666,5667,5668,5669,5670,5671,5672,5673,5674,5675,5676,5677,5678,5679,5680,5681,5682,5683,5684,5685,5686,5687,5688,5689,5690,5691,5692,5693,5694,5695,5696,5697,5698,5699,5700,5701,5702,5703,5704,5705,5706,5707,5708,5709,5710,5711,5712],"right-inner":[3781,3782,3783,3784,3785,3786,3787,3788,3789,3790,3791,3792,3793,3794,3795,3796,3797,3798,3799,3800,3801,3802,3803,3804,3805,3806,3807,3808,3809,3810,3811,3812,3813,3814,3815,3816,3817,3818,3819,3820,3821,3822,3823,3824,3825,3826,3827,3828,3829,3830,3831,3832,3833,3834,3835,3836,3837,3838,3839,3840,3841,3842,3843,3844,3845,3846,3847,3848,3849,3850,3851,3852,3853,3854,3855,3856,3857,3858,3859,3860,3861,3862,3863,3864,3865,3866,3867,3868,3869,3870,3871,3872,3873,3874,3875,3876,3877,3878,3879,3880,3881,3882,3883,3884,3885,3886,3887,3888,3889,3890,3891,3892,3893,3894,3895,3896,3897,3898,3899,3900,3901,3902,3903,3904,3905,3906,3907,3908,3909,3910,3911,3912,3913,3914,3915,3916,3917,3918,3919,3920,3921,3922,3923,3924,3925,3926,3927,3928,3929,3930,3931,3932,3933,3934,3935,3936,3937,3938,3939,3940,3941,3942,3943,3944,3945,3946,3947,3948,3949,3950,3951,3952,3953,3954,3955,3956,3957,3958,3959,3960,3961,3962,3963,3964,3965,3966,3967,3968,3969,3970,3971,3972,3973,3974,3975,3976,3977,3978,3979,3980,3981,3982,3983,3984,3985,3986,3987,3988,3989,3990,3991,3992,3993,3994,3995,3996,3997,3998,3999,4e3,4001,4002,4003,4004,4005,4006,4007,4008,4009,4010,4011,4012,4013,4014,4015,4016,4017,4018,4019,4020,4021,4022,4023,4024,4025,4026,4027,4028,4029,4030,8136,8137,8138],"right-outer":[3653,3654,3655,3656,3657,3658,3659,3660,3661,3662,3663,3664,3665,3666,3667,3668,3669,3670,3671,3672,3673,3674,3675,3676,3677,3678,3679,3680,3681,3682,3683,3684,3685,3686,3687,3688,3689,3690,3691,3692,3693,3694,3695,3696,3697,3698,3699,3700,3701,3702,3703,3704,3705,3706,3707,3708,3709,3710,3711,3712,3713,3714,3715,3716,3717,3718,3719,3720,3721,3722,3723,3724,3725,3726,3727,3728,3729,3730,3731,3732,3733,3734,3735,3736,3737,3738,3739,3740,3741,3742,3743,3744,3745,3746,3747,3748,3749,3750,3751,3752,3753,3754,3755,3756,3757,3758,3759,3760,3761,3762,3763,3764,3765,3766,3767,3768,3769,3770,3771,3772,3773,3774,3775,3776,3777,3778,3779,3780]}},ku=Object.freeze({md11:Object.freeze({...Ou,groups:Object.freeze(Object.fromEntries(Object.entries(Ou.groups).map(([e,t])=>[e,Object.freeze(t)])))})});function Au(e,t,n){let r=ku[n],i=new z,a=new Set,o,s,c=!1;function l(){o&&s&&(o.geometry=s),i.removeFromParent();for(let e of a)e.dispose()}try{if(!r)throw Error(`Missing native flap membership`);if(o=e.getObjectByName(r.sourceMesh),s=o?.geometry,!s||s.attributes.position.count!==r.positionCount||s.index?.count!==r.indexCount)throw Error(`Native flap source geometry changed`);t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let n=t.matrixWorld.clone().invert().multiply(o.matrixWorld),c=Object.keys(r.groups),l=new Map;c.forEach((e,t)=>r.groups[e].forEach(e=>{if(!Number.isSafeInteger(e)||e<0||e*3+2>=s.index.count||l.has(e))throw Error(`Invalid native flap triangle membership`);l.set(e,t)}));let u=Array.from({length:c.length+1},()=>({indices:[],groups:[]})),d=s.groups.length?s.groups:[{start:0,count:s.index.count,materialIndex:0}];for(let e of d){let t=u.map(e=>e.indices.length);for(let t=e.start;t<Math.min(e.start+e.count,s.index.count);t+=3){let e=l.get(t/3);u[e===void 0?c.length:e].indices.push(s.index.getX(t),s.index.getX(t+1),s.index.getX(t+2))}u.forEach((n,r)=>{let i=n.indices.length-t[r];i&&n.groups.push({start:t[r],count:i,materialIndex:e.materialIndex??0})})}let f=e=>{let t=g(s,e.indices);for(let n of e.groups)t.addGroup(n.start,n.count,n.materialIndex);return a.add(t),t},p=f(u.at(-1));u.slice(0,-1).map(f).forEach((e,t)=>{let r=new W(e,o.material);r.name=`runtime-section-${o.name}-${c[t]}`,r.userData.sourceName=o.name,r.userData.sectionName=c[t],r.matrixAutoUpdate=!1,r.matrix.copy(n),r.matrixWorldNeedsUpdate=!0,r.visible=o.visible,r.castShadow=o.castShadow,r.receiveShadow=o.receiveShadow,i.add(r)}),o.geometry=p}catch(e){throw c=!0,l(),e}return{root:i,dispose(){c||(c=!0,l())}}}var ju=(e,t,n,r)=>[-1,1].map(i=>({name:`${i<0?`left`:`right`}-${e}`,min:[i<0?-n[0]:t[0],t[1],t[2]],max:[i<0?-t[0]:n[0],n[1],n[2]],wholeComponents:!0,componentMinSize:r})),Mu=Object.freeze({a321:{source:`NJ_2`,regions:[...ju(`inner`,[1.901,.804,-.241],[6.374,1.736,1.02],[3,.1,.4]),...ju(`outer`,[6.372,1.487,-.241],[13.415,2.141,3.044],[5.5,.1,2])]},b38m:{source:`Object_19`,regions:[...ju(`inner`,[2.04,.065,-.052],[5.376,1.285,.94],[1.9,.2,.4]),...ju(`outer`,[5.303,.719,-.047],[11.006,1.839,2.577],[5,.2,2])]},md11:{source:`fuselagemesh_11`,membership:`named-source-faces`}});function Nu(e,t,n){let r=Mu[n],i=n===`md11`?Au(e,t,n):le(e,t,n,{travel:0,regions:(r?.regions??[]).map(e=>({...e,sources:[r.source]}))});try{let e=i.root;e.name=`runtime-native-fleet-flaps`;let t=e.children.map(e=>{let t=e.matrix.clone(),n=e.geometry.attributes.position;if(!n||n.count<3)throw Error(`Native flap section has no usable faces`);let[r,i]=Xl(Array.from({length:n.count},(e,r)=>new q().fromBufferAttribute(n,r).applyMatrix4(t)));return{name:e.userData.sectionName,mesh:e,nodes:[e],hinge:r,axis:i.sub(r).normalize(),transform:t}}),n=0,r=!1;return{root:e,parts:t,update(e){if(!r){n=X.clamp(Number.isFinite(e)?e/3:0,0,1);for(let e of t){let t=e.hinge,r=new J().makeTranslation(t.x,t.y-.1*n,t.z+.4*n).multiply(new J().makeRotationAxis(e.axis,.61*n)).multiply(new J().makeTranslation(-t.x,-t.y,-t.z));e.mesh.matrix.multiplyMatrices(r,e.transform),e.mesh.matrixWorldNeedsUpdate=!0}}},getState:()=>({supported:t.length>0,pieces:t.length,kind:t.length?`native-component-flaps`:`none`,extension:n,disposed:r}),dispose(){r||(r=!0,i.dispose())}}}catch(e){throw i.dispose(),e}}var Pu=Object.freeze(Object.keys(Pl)),Fu=e=>{e.source.matrix.copy(e.matrix),e.source.position.copy(e.position),e.source.quaternion.copy(e.quaternion),e.source.scale.copy(e.scale),e.source.matrixAutoUpdate=e.auto,e.source.matrixWorldNeedsUpdate=!0};function Iu(e,t,n){if(n===`a321xlr`)return Du(e,t);if(n===`b707`)return wu(e,t);if(Object.hasOwn(Mu,n))return Nu(e,t,n);let r=new z;r.name=`runtime-native-fleet-flaps`;let i=[],a=0,o=!1,s=Pl[n]??[];t.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!0);let c=t.matrixWorld.clone().invert();return e.traverse(e=>{if(!s.includes(e.name))return;let t=[];if(e.traverseVisible(e=>{e.isMesh&&e.geometry.attributes.position&&t.push(e)}),!t.length)return;let[n,r]=Xl(t.flatMap(e=>{let t=c.clone().multiply(e.matrixWorld),n=e.geometry.attributes.position;return Array.from({length:n.count},(e,r)=>new q().fromBufferAttribute(n,r).applyMatrix4(t))})),a=r.sub(n).normalize(),o=c.clone().multiply(e.matrixWorld),l=c.clone().multiply(e.parent.matrixWorld).invert();i.push({name:e.name,source:e,nodes:t,hinge:n,axis:a,transform:o,inverseParent:l,matrix:e.matrix.clone(),position:e.position.clone(),quaternion:e.quaternion.clone(),scale:e.scale.clone(),auto:e.matrixAutoUpdate})}),{root:r,parts:i,update(e){if(!o){a=X.clamp(Number.isFinite(e)?e/3:0,0,1);for(let e of i){if(a===0){Fu(e);continue}let{hinge:t,axis:n}=e,r=new J().makeTranslation(t.x,t.y-.1*a,t.z+.4*a).multiply(new J().makeRotationAxis(n,.61*a)).multiply(new J().makeTranslation(-t.x,-t.y,-t.z));e.source.matrix.copy(e.inverseParent).multiply(r).multiply(e.transform),e.source.matrix.decompose(e.source.position,e.source.quaternion,e.source.scale),e.source.matrixAutoUpdate=!1,e.source.matrixWorldNeedsUpdate=!0}}},getState:()=>({supported:i.length>0,pieces:i.length,kind:i.length?`native-measured`:`none`,extension:a,disposed:o}),dispose(){o||(o=!0,i.forEach(Fu),r.removeFromParent())}}}function Lu({aircraftId:e,source:t,phase:n,onWork:r,now:i=()=>performance.now()},a){if(!r)return a();let o=i();try{return a()}finally{let a=i();if(Number.isFinite(o)&&Number.isFinite(a)&&a>=o)try{r({aircraftId:e,source:t,phase:n,started:o,finished:a})}catch(e){console.warn(`Asset work observer failed`,e)}}}function Ru(e,t){if(!t.onWork)return e;let n=e.parse;return e.parse=function(...e){return Lu(t,()=>n.apply(this,e))},e}var zu=e=>[...e.position.toArray(),...e.quaternion.toArray(),...e.scale.toArray(),...e.matrix.elements];function Bu(e,{sample:t,restore:n}={}){if(t&&!n)throw TypeError(`Animated source sampling requires a restore callback`);e.updateWorldMatrix(!0,!0);let r=[];e.traverse(e=>r.push(e));let i=r.map(zu),a=new Set,o=[];if(t)try{for(let e of[0,.25,.5,.75,1])t(e),r.forEach((e,t)=>{zu(e).some((e,n)=>e!==i[t][n])&&a.add(e)})}finally{n?.()}for(let e of r)!a.has(e)&&e.matrixAutoUpdate&&(e.updateMatrix(),e.matrixAutoUpdate=!1,o.push(e));let s=!1;return{nodes:r.length,frozen:o.length,dynamic:a.size,restore(){if(!s){s=!0;for(let e of o)e.matrixAutoUpdate=!0}}}}var Vu=e=>X.clamp(Number.isFinite(e)?e:0,0,1),Hu=new WeakSet;function Uu(e,t){Array.isArray(e)?e.forEach(e=>Uu(e,t)):typeof ImageBitmap<`u`&&e instanceof ImageBitmap&&t.add(e)}function Wu(e){let t=new Set,n=new Set,r=new Set;e.forEach(e=>e.traverse(e=>{if(e instanceof W||e instanceof wt){t.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material]){n.add(t);for(let e of Object.values(t))e instanceof H&&r.add(e)}}}));let i=new Set;return r.forEach(e=>{Uu(e.source.data,i),Uu(e.image,i)}),{geometries:t,materials:n,textures:r,bitmaps:i}}function Gu(e,t){let{geometries:n,materials:r,textures:i,bitmaps:a}=Wu(e),o=Wu(t?[t]:[]);i.forEach(e=>{o.textures.has(e)||e.dispose()}),a.forEach(e=>{o.bitmaps.has(e)||Hu.has(e)||(Hu.add(e),e.close())}),r.forEach(e=>{o.materials.has(e)||e.dispose()}),n.forEach(e=>{o.geometries.has(e)||e.dispose()})}function Ku(e){Gu([e])}function qu(e){e.traverse(e=>{/^(?:gear.*(?:leg|strut)|nose_gear|left_gear|right_gear)$/i.test(e.name)&&(e.visible=!1)})}function Ju(e,t){let n=b(t);el(e,t),N(e,t);let r=t===`b38m`?Ys(e):null;n.modelCapabilities.gear!==`asset-fixed`&&qu(e),t===`c182`&&e.traverse(e=>{[`FastProp`,`SlowProp`,`chrome_spinner`].includes(e.name)&&(e.visible=!1)});let i=new z;i.name=`runtime-model-axis`,i.rotation.set(n.modelPitch,n.modelYaw,0),i.userData.aircraftId=t,r&&(i.userData.wheelWellAdaptation=r),i.add(e),i.updateMatrixWorld(!0);let a=n.modelCapabilities.gear===`asset-fixed`,o=a||t===`a321xlr`,s=Yu(i,o),c=s.max.z-s.min.z;if(!Number.isFinite(c)||c<=0)throw Error(`Aircraft model has no usable bounds`);i.scale.setScalar(n.length/c),i.updateMatrixWorld(!0);let l=Yu(i,o),u=l.getCenter(new q);return i.position.set(-u.x,-l.min.y-(a?n.groundClearance:n.bellyClearance),-u.z),i.traverse(e=>{e instanceof W&&(e.castShadow=!0,e.receiveShadow=!0)}),i.updateMatrixWorld(!0),i}function Yu(e,t=!1){let n=new ct,r=new q;return e.traverseVisible(e=>{if(e instanceof W){if(t){let t=e.geometry.attributes.position;for(let i=0;i<t.count;i++)n.expandByPoint(r.fromBufferAttribute(t,i).applyMatrix4(e.matrixWorld));return}e.geometry.computeBoundingBox(),e.geometry.boundingBox&&n.union(e.geometry.boundingBox.clone().applyMatrix4(e.matrixWorld))}}),n}function Xu(e,t,n){let r=new W(e,t);return r.position.fromArray(n),r.castShadow=!0,r.receiveShadow=!0,r}function Zu(e){let t=new z;t.name=`runtime-placeholder`;let n=new ve({color:`#ecf0ed`,metalness:.24,roughness:.44}),r=new ve({color:`#9daeb4`,roughness:.58}),i=e.id===`c182`?.65:Math.min(2.9,e.length*.049),a=Xu(new Xe(i,Math.max(.1,e.length-i*2),6,16),n,[0,i-e.bellyClearance,0]);return a.rotation.x=Math.PI/2,t.add(a),t.add(Xu(new Ot(e.span,.17,e.length*.12),r,[0,.12,e.length*.035])),t.add(Xu(new Ot(e.span*.3,.13,e.length*.055),r,[0,.8,e.length*.4])),t.add(Xu(new Ot(.16,e.length*.16,e.length*.11),r,[0,e.length*.08,e.length*.38])),t}function Qu(e){let t=new z;t.name=`runtime-fallback-flaps`;let n=new ve({color:`#87989e`,metalness:.18,roughness:.58}),r=[];for(let i of[-1,1]){let a=new z;a.name=`runtime-flap-${i<0?`left`:`right`}`,a.position.set(i*e.span*.21,-.05,e.length*.07),a.add(Xu(new Ot(e.span*.23,.12,e.length*.038),n,[0,0,e.length*.019])),t.add(a),r.push(a)}return{root:t,flaps:r}}function $u(e,t){let n=[],r=[];e.traverseVisible(e=>{e instanceof W&&/^(?:flap(?:inner|outer)\d|Flap[LR]\d|Flap(?:[1-9]|10)$|Flap\.?[LR]$|(?:lh|rh)(?:ib|ob)flap)/i.test(e.name)&&r.push(e)}),e.updateWorldMatrix(!0,!0);let i=e.parent?e.parent.matrixWorld.clone().invert():new J;for(let e of r){let r=e.geometry.clone();r.applyMatrix4(new J().multiplyMatrices(i,e.matrixWorld)),r.computeBoundingBox();let a=r.boundingBox.getSize(new q);if(a.x<.08||a.x*a.z<.01){r.dispose();continue}let o=r.attributes.position,[s,c]=Xl(Array.from({length:o.count},(e,t)=>new q().fromBufferAttribute(o,t))),l=c.clone().sub(s).normalize(),u=new W(r,[]),d=new z;d.name=`runtime-flap-${e.name}`,d.add(u),t.add(d),r.translate(-s.x,-s.y,-s.z),d.position.copy(s),d.userData.flapAxis=l;let f=[];u.material=f;for(let t of Array.isArray(e.material)?e.material:[e.material])f.push(t.clone());Array.isArray(e.material)||(u.material=f[0]),u.castShadow=!0,e.visible=!1,n.push(d)}return n}function ed(e,t){let n=t/3*.64;e.forEach(e=>{let t=e.userData.flapAxis;t?e.quaternion.setFromAxisAngle(t,n):e.rotation.x=n})}function td(e,t,n,{onAssetWork:r}={}){let i=b(e),a=new z;a.name=`aircraft-${e}`;let o=!1,s=e=>{o||r?.(e)},c=(t,n)=>({aircraftId:e,source:n,phase:t,onWork:r?s:void 0}),l=null,u=null,d=null,f=null,p=null,m=null,h=null,g=null,_=[],v=null,y=null,x=`idle`,S=`default`,C=0,w=!1,T={gearExtension:1,flapExtension:0,enginePower:0},E=Zu(i);a.add(E);let D=ss(i);a.add(D.root);let O=sl(a,i),k=!0,A=E,j=null,M=new Map;function ee(e){j&&(j.visible=!e),[A,te.root,...N?[N.root]:[],...u?[u.root]:[],...m?[m.root]:[],...p?[p.root]:[]].forEach(t=>t.traverse(t=>{if(t instanceof W){t.castShadow=!e;for(let n of Array.isArray(t.material)?t.material:[t.material]){M.has(n)||M.set(n,{opacity:n.opacity,transparent:n.transparent,depthWrite:n.depthWrite});let t=M.get(n),r=e||t.transparent;n.transparent!==r&&(n.needsUpdate=!0),n.opacity=e?.14:t.opacity,n.transparent=r,n.depthWrite=!e&&t.depthWrite}}}))}let N=null,te=Qu(i);a.add(te.root);let P=new q(...i.cockpitAnchor),ne=e=>{let t=T.gearInspection,n=Object.fromEntries(i.gear.legs.map(t=>[t.name,Number.isFinite(e.suspensionDeflections?.[t.name])?e.suspensionDeflections[t.name]:0])),r=Object.fromEntries(i.gear.legs.map(t=>[t.name,Number.isFinite(e.bogieTilts?.[t.name])?e.bogieTilts[t.name]:0])),a=e.wheelContact??(e.suspension?Object.fromEntries(i.gear.legs.map(t=>[t.name,!!(e.suspension?.legs[t.name]?.contact&&(e.suspension?.legs[t.name]?.loadN??0)>0)])):void 0);T={aircraftSystems:e.aircraftSystems,speed:Number.isFinite(e.speed)?e.speed:0,groundDirection:e.groundDirection===-1?-1:1,phase:e.phase,wheelContact:a,bogieTilts:r,gearExtension:Vu(e.gearExtension),flapExtension:Vu(e.flapExtension/3)*3,enginePower:Vu(e.enginePower),elapsed:Number.isFinite(e.elapsed)?Math.max(0,e.elapsed):0,paused:!!e.paused,gearInspection:!!e.gearInspection,passengerDoor:Vu(e.passengerDoor??0),suspensionDeflections:n,reverseExtension:Vu(e.reverseExtension??0),spoilerExtension:Vu(e.spoilerExtension??0)},k&&D.update(T.gearExtension,T.gearInspection,T.suspensionDeflections,T.bogieTilts),v&&D.assemblies.forEach(e=>{e.visible=!1}),d?.update(T.suspensionDeflections),v?.update(T.gearExtension,T.gearInspection,T.suspensionDeflections,T.bogieTilts),f?.update(T.reverseExtension??0),p?.update(T),m?.update(T.spoilerExtension??0),t!==T.gearInspection&&ee(!!T.gearInspection),N?.update(T.gearExtension),u?.update(T.passengerDoor??0),ed(te.flaps,T.flapExtension),h?.update(T.flapExtension),g?.update(T.flapExtension),O.update(T)};ne(T);function re(){let t=Object.hasOwn(bu,e)?bu[e]:null;if(t&&x===`idle`&&!o){if(t.nativeExisting){x=`ready`;return}x=`loading`,Ru(new ro,c(`native-gear-parse`,t.path)).load(t.path,e=>Lu(c(`native-gear-prepare`,t.path),()=>{if(o){Ku(e.scene);return}let t;try{if(t=Su(e.scene,i),t.update(T.gearExtension,T.gearInspection,T.suspensionDeflections,T.bogieTilts),!t.getState().supported)throw Error(`Imported landing gear has no usable legs`);a.add(t.root),v=t,y=e.scene,x=`ready`,D.assemblies.forEach(e=>{e.visible=!1}),O.refresh(),O.update(T)}catch(n){t?.dispose(),Ku(e.scene),x=`error`,console.warn(`Imported landing gear unavailable; retaining procedural fallback`,n)}}),void 0,()=>{o||(x=`error`)})}}let ie,ae=new Promise(e=>{ie=()=>{w=!0,e()}});i.modelPath?(t(`${i.name} 模型载入中`),Ru(new ro,c(`body-parse`,i.modelPath)).load(i.modelPath,r=>Lu(c(`body-prepare`,i.modelPath??``),()=>{if(o){Ku(r.scene),ie();return}a.updateWorldMatrix(!0,!0);let s=new z;s.matrixAutoUpdate=!1,s.matrix.copy(a.matrixWorld);let c=new z;c.name=`runtime-asset-flaps`,s.add(c);let v,y,b,x,S,C,w,P,ae=[],I=e=>(ae.push(()=>e.dispose()),e),oe;try{let t=Ju(r.scene,e);if(s.add(t),j=Ya(e,t),j&&s.add(j),y=I(F(t,s,e)),s.add(y.root),v=qs(t,s),s.add(v.root),`dispose`in v&&typeof v.dispose==`function`){let e=v.dispose.bind(v);ae.push(e)}if(oe=e!==`b738`&&!Pu.includes(e)&&i.modelCapabilities.flaps===`asset`?$u(t,c):[],e===`b738`&&(w=I(Vl(t,s)),s.add(w.root),w.update(T.flapExtension)),i.modelCapabilities.gear===`asset-fixed`&&(I(ll(t,s,i)),b=I(ml(t,s,e)),s.add(b.root),b.update(T.suspensionDeflections)),x=I(Sl(t,s,e)),s.add(x.root),x.update(T.reverseExtension??0),S=I(jl(t,s,e)),s.add(S.root),S.update(T),C=I(Ql(t,s,e)),s.add(C.root),C.update(T.spoilerExtension??0),Pu.includes(e)&&(P=I(Iu(t,s,e)),s.add(P.root),P.update(T.flapExtension)),v.update(T.gearExtension),ed(oe,T.flapExtension),e!==`c182`){let e=(e,t,n)=>{w?.update(e),P?.update(e),C?.update(t),x?.update(n)},n=Bu(t,{sample:t=>e(t*3,t,t),restore:()=>e(T.flapExtension,T.spoilerExtension??0,T.reverseExtension??0)});ae.push(()=>n.restore())}}catch(e){ae.toReversed().forEach(e=>e()),Gu([s,r.scene],a);try{t(`${i.name} 模型无效，当前显示简化机体：${e instanceof Error?e.message:`bounds`}`)}finally{ie()}return}let L=s.getObjectByName(`runtime-model-axis`);a.remove(E),a.add(L,v.root,y.root),A=L,u=y,j&&a.add(j),b&&(a.add(b.root),d=b),x&&(a.add(x.root),f=x),S&&(a.add(S.root),p=S),C&&(a.add(C.root),m=C),w&&(a.add(w.root),h=w),P&&(a.add(P.root),g=P),_=ae,N=v,M.clear(),D.doors.forEach(e=>{v.supportsLegs.includes(e.userData.legGroup)&&(e.visible=!1)});let R=[E];i.modelCapabilities.gear===`asset-fixed`&&(a.remove(D.root),R.push(D.root),k=!1),te.root.visible=!1,oe.length&&(a.remove(te.root),R.push(te.root),a.add(c),te={root:c,flaps:oe}),Gu(R,a),l=Qs([a]),re(),O.refresh(),ee(!!T.gearInspection),ne(T);try{t(`${i.name} 模型已载入 · ${[`a320`,`a319`].includes(e)?`基础系统`:`简化系统`}`),n?.()}finally{ie()}}),void 0,()=>{o||t(`${i.name} 模型载入失败，当前显示简化机体。`),ie()})):(t(`${i.name}：${i.detail}`),queueMicrotask(()=>{o||n?.(),ie()}));async function I(t){let n=L(e,t);S=n.id;let r=++C;if(await ae,o||r!==C)return!1;if(!l)return n.id==="default";let i=await l.setLivery(n);return i&&!o&&(e===`a320`&&eo(a,n.id),M.clear(),ee(!!T.gearInspection)),i}function oe(){let e=l?.getState();return{selected:S,applied:e?.applied??`default`,status:e?.selected===S?e.status:S==="default"?`ready`:!w||l?`loading`:`error`}}return{root:a,cockpitAnchor:P,ready:ae,update:ne,setLivery:I,getLiveryState:oe,getWheelRollState:()=>O.getState(),getGearVisualState:()=>v?.getState()??{supported:i.modelCapabilities.gear===`asset-fixed`&&A!==E,kind:i.modelCapabilities.gear===`asset-fixed`&&A!==E?`asset-fixed`:`procedural-fallback`,status:i.modelCapabilities.gear===`asset-fixed`&&A!==E?`ready`:x===`idle`?w?`error`:`loading`:x,source:i.modelCapabilities.gear===`asset-fixed`&&A!==E?i.modelPath:bu[e]?.path??null,pieces:0,legs:i.gear.legs.length,tyres:i.gear.legs.reduce((e,t)=>e+t.axles*t.wheelsPerAxle,0)},getEngineFanVisualState:()=>p?.getState()??{aircraft:e,supported:!1,kind:e===`c182`?`existing-propeller`:`none`,engines:0,pieces:0,time:T.elapsed??0,power:T.enginePower,rpm:0,angles:[],disposed:o},getPassengerDoorAnchor:()=>u?.anchor??null,getFlapVisualState:()=>g?.getState()??h?.getState()??{supported:te.flaps.length>0,pieces:te.flaps.length,extension:T.flapExtension/3},getReverserVisualState:()=>f?.getState()??{aircraft:e,supported:!1,kind:`none`,pieces:0,travel:0,extension:0,disposed:o},getSpoilerVisualState:()=>m?.getState()??{aircraft:e,supported:!1,kind:`none`,pieces:0,nativePieces:0,approximatePieces:0,extension:0,disposed:o},dispose:()=>{o||(o=!0,O.dispose(),l?.dispose(),v?.dispose(),y&&Ku(y),y=null,_.toReversed().forEach(e=>e()),_=[],Ku(a),a.clear(),M.clear())}}}export{sa as a,Ba as i,Lu as n,pn as o,ro as r,oa as s,td as t};