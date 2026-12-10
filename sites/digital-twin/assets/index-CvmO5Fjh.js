(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ua="170",ji={ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kh=0,uc=1,jh=2,Gl=1,Hl=2,Nn=3,ei=0,ke=1,Oe=2,$n=0,Ji=1,fc=2,pc=3,mc=4,Jh=5,ui=100,Qh=101,td=102,ed=103,nd=104,id=200,sd=201,od=202,rd=203,Ur=204,Nr=205,ad=206,cd=207,ld=208,hd=209,dd=210,ud=211,fd=212,pd=213,md=214,Fr=0,zr=1,Br=2,es=3,Or=4,kr=5,Gr=6,Hr=7,Vl=0,gd=1,_d=2,Kn=0,xd=1,vd=2,yd=3,Wl=4,Md=5,wd=6,Sd=7,Xl=300,ns=301,is=302,Vr=303,Wr=304,zo=306,he=1e3,Mn=1001,Xr=1002,en=1003,bd=1004,Ys=1005,wn=1006,Zo=1007,pi=1008,Bn=1009,Yl=1010,ql=1011,Ds=1012,Na=1013,_i=1014,Sn=1015,Vs=1016,Fa=1017,za=1018,ss=1020,Zl=35902,$l=1021,Kl=1022,xn=1023,jl=1024,Jl=1025,Qi=1026,os=1027,Ba=1028,Oa=1029,Ql=1030,ka=1031,Ga=1033,bo=33776,Eo=33777,To=33778,Ao=33779,Yr=35840,qr=35841,Zr=35842,$r=35843,Kr=36196,jr=37492,Jr=37496,Qr=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,oa=37814,ra=37815,aa=37816,ca=37817,la=37818,ha=37819,da=37820,ua=37821,Ro=36492,fa=36494,pa=36495,th=36283,ma=36284,ga=36285,_a=36286,Ed=3200,Td=3201,eh=0,Ad=1,Zn="",se="srgb",hs="srgb-linear",Bo="linear",me="srgb",Ai=7680,gc=519,Rd=512,Cd=513,Pd=514,nh=515,Ld=516,Id=517,Dd=518,Ud=519,xa=35044,_c="300 es",Fn=2e3,Io=2001;class wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xc=1234567;const Rs=Math.PI/180,Us=180/Math.PI;function bn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Ha(i,t){return(i%t+t)%t}function Nd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function Cs(i,t,e){return(1-e)*i+e*t}function zd(i,t,e,n){return Cs(i,t,1-Math.exp(-e*n))}function Bd(i,t=1){return t-Math.abs(Ha(i,t*2)-t)}function Od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hd(i,t){return i+Math.random()*(t-i)}function Vd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(xc=i);let t=xc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(i){return i*Rs}function Yd(i){return i*Us}function qd(i){return(i&i-1)===0&&i!==0}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kd(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),f=o((t-n)/2),u=r((t-n)/2),m=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*m,a*l);break;case"YXY":i.set(c*m,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*m,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ke={DEG2RAD:Rs,RAD2DEG:Us,generateUUID:bn,clamp:Pe,euclideanModulo:Ha,mapLinear:Nd,inverseLerp:Fd,lerp:Cs,damp:zd,pingpong:Bd,smoothstep:Od,smootherstep:kd,randInt:Gd,randFloat:Hd,randFloatSpread:Vd,seededRandom:Wd,degToRad:Xd,radToDeg:Yd,isPowerOfTwo:qd,ceilPowerOfTwo:Zd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Kd,normalize:ue,denormalize:_n};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,o,r,a,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],f=n[7],u=n[2],m=n[5],x=n[8],y=s[0],_=s[3],h=s[6],p=s[1],v=s[4],g=s[7],S=s[2],b=s[5],A=s[8];return o[0]=r*y+a*p+c*S,o[3]=r*_+a*v+c*b,o[6]=r*h+a*g+c*A,o[1]=l*y+d*p+f*S,o[4]=l*_+d*v+f*b,o[7]=l*h+d*g+f*A,o[2]=u*y+m*p+x*S,o[5]=u*_+m*v+x*b,o[8]=u*h+m*g+x*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=d*r-a*l,u=a*c-d*o,m=l*o-r*c,x=e*f+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return t[0]=f*y,t[1]=(s*l-d*n)*y,t[2]=(a*n-s*r)*y,t[3]=u*y,t[4]=(d*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new jt;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jd(){const i=Do("canvas");return i.style.display="block",i}const vc={};function Ts(i){i in vc||(vc[i]=!0,console.warn(i))}function Jd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Qd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Bo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const yc=[.64,.33,.3,.6,.15,.06],Mc=[.2126,.7152,.0722],wc=[.3127,.329],Sc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[hs]:{primaries:yc,whitePoint:wc,transfer:Bo,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:Mc,workingColorSpaceConfig:{unpackColorSpace:se},outputColorSpaceConfig:{drawingBufferColorSpace:se}},[se]:{primaries:yc,whitePoint:wc,transfer:me,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:Mc,outputColorSpaceConfig:{drawingBufferColorSpace:se}}});let Ri;class eu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ri===void 0&&(Ri=Do("canvas")),Ri.width=t.width,Ri.height=t.height;const n=Ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Do("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=zn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nu=0;class sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ko(s[r].image)):o.push(Ko(s[r]))}else o=Ko(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let iu=0;class Ge extends wi{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Mn,s=Mn,o=wn,r=pi,a=xn,c=Bn,l=Ge.DEFAULT_ANISOTROPY,d=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=bn(),this.name="",this.source=new sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case he:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case he:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Xl;Ge.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],f=c[8],u=c[1],m=c[5],x=c[9],y=c[2],_=c[6],h=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-y)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+y)<.1&&Math.abs(x+_)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,g=(m+1)/2,S=(h+1)/2,b=(d+u)/4,A=(f+y)/4,L=(x+_)/4;return v>g&&v>S?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=b/n,o=A/n):g>S?g<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(g),n=b/s,o=L/s):S<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(S),n=A/o,s=L/o),this.set(n,s,o,e),this}let p=Math.sqrt((_-x)*(_-x)+(f-y)*(f-y)+(u-d)*(u-d));return Math.abs(p)<.001&&(p=1),this.x=(_-x)/p,this.y=(f-y)/p,this.z=(u-d)/p,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class su extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends su{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class oh extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ou extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],f=n[s+3];const u=o[r+0],m=o[r+1],x=o[r+2],y=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=y;return}if(f!==y||c!==u||l!==m||d!==x){let _=1-a;const h=c*u+l*m+d*x+f*y,p=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){const S=Math.sqrt(v),b=Math.atan2(S,h*p);_=Math.sin(_*b)/S,a=Math.sin(a*b)/S}const g=a*p;if(c=c*_+u*g,l=l*_+m*g,d=d*_+x*g,f=f*_+y*g,_===1-a){const S=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=S,l*=S,d*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],f=o[r],u=o[r+1],m=o[r+2],x=o[r+3];return t[e]=a*x+d*f+c*m-l*u,t[e+1]=c*x+d*u+l*f-a*m,t[e+2]=l*x+d*m+a*u-c*f,t[e+3]=d*x-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),f=a(o/2),u=c(n/2),m=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*f+l*m*x,this._y=l*m*f-u*d*x,this._z=l*d*x+u*m*f,this._w=l*d*f-u*m*x;break;case"YXZ":this._x=u*d*f+l*m*x,this._y=l*m*f-u*d*x,this._z=l*d*x-u*m*f,this._w=l*d*f+u*m*x;break;case"ZXY":this._x=u*d*f-l*m*x,this._y=l*m*f+u*d*x,this._z=l*d*x+u*m*f,this._w=l*d*f-u*m*x;break;case"ZYX":this._x=u*d*f-l*m*x,this._y=l*m*f+u*d*x,this._z=l*d*x-u*m*f,this._w=l*d*f+u*m*x;break;case"YZX":this._x=u*d*f+l*m*x,this._y=l*m*f+u*d*x,this._z=l*d*x-u*m*f,this._w=l*d*f-u*m*x;break;case"XZY":this._x=u*d*f-l*m*x,this._y=l*m*f-u*d*x,this._z=l*d*x+u*m*f,this._w=l*d*f+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],f=e[10],u=n+a+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(d-c)*m,this._y=(o-l)*m,this._z=(r-s)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(d-c)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(o-l)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(r-s)/m,this._x=(o+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),f=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),f=2*(o*n-r*e);return this.x=e+c*l+r*f-a*d,this.y=n+c*d+a*l-o*f,this.z=s+c*f+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jo=new k,Ec=new vi;class Si{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,pn):pn.fromBufferAttribute(o,r),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),Zs.subVectors(this.max,gs),Ci.subVectors(t.a,gs),Pi.subVectors(t.b,gs),Li.subVectors(t.c,gs),Gn.subVectors(Pi,Ci),Hn.subVectors(Li,Pi),si.subVectors(Ci,Li);let e=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-si.z,si.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,si.z,0,-si.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-si.y,si.x,0];return!Jo(e,Ci,Pi,Li,Zs)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,Ci,Pi,Li,Zs))?!1:($s.crossVectors(Gn,Hn),e=[$s.x,$s.y,$s.z],Jo(e,Ci,Pi,Li,Zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new k,new k,new k,new k,new k,new k,new k,new k],pn=new k,qs=new Si,Ci=new k,Pi=new k,Li=new k,Gn=new k,Hn=new k,si=new k,gs=new k,Zs=new k,$s=new k,oi=new k;function Jo(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){oi.fromArray(i,o);const a=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),c=t.dot(oi),l=e.dot(oi),d=n.dot(oi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const ru=new Si,_s=new k,Qo=new k;class ds{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ru.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Qo)),this.expandByPoint(_s.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new k,tr=new k,Ks=new k,Vn=new k,er=new k,js=new k,nr=new k;class Oo{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tr.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(tr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ks),a=Vn.dot(this.direction),c=-Vn.dot(Ks),l=Vn.lengthSq(),d=Math.abs(1-r*r);let f,u,m,x;if(d>0)if(f=r*c-a,u=r*a-c,x=o*d,f>=0)if(u>=-x)if(u<=x){const y=1/d;f*=y,u*=y,m=f*(f+r*u+2*a)+u*(r*f+u+2*c)+l}else u=o,f=Math.max(0,-(r*u+a)),m=-f*f+u*(u+2*c)+l;else u=-o,f=Math.max(0,-(r*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-c),o),m=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-o,-c),o),m=u*(u+2*c)+l):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-c),o),m=-f*f+u*(u+2*c)+l);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tr).addScaledVector(Ks,u),m}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,o){er.subVectors(e,t),js.subVectors(n,t),nr.crossVectors(er,js);let r=this.direction.dot(nr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Vn.subVectors(this.origin,t);const c=a*this.direction.dot(js.crossVectors(Vn,js));if(c<0)return null;const l=a*this.direction.dot(er.cross(Vn));if(l<0||c+l>r)return null;const d=-a*Vn.dot(nr);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,o,r,a,c,l,d,f,u,m,x,y,_){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,f,u,m,x,y,_)}set(t,e,n,s,o,r,a,c,l,d,f,u,m,x,y,_){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=c,h[2]=l,h[6]=d,h[10]=f,h[14]=u,h[3]=m,h[7]=x,h[11]=y,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),o=1/Ii.setFromMatrixColumn(t,1).length(),r=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const u=r*d,m=r*f,x=a*d,y=a*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+m*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,m=c*f,x=l*d,y=l*f;e[0]=u+y*a,e[4]=x*a-m,e[8]=r*l,e[1]=r*f,e[5]=r*d,e[9]=-a,e[2]=m*a-x,e[6]=y+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,m=c*f,x=l*d,y=l*f;e[0]=u-y*a,e[4]=-r*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=r*d,e[9]=y-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,m=r*f,x=a*d,y=a*f;e[0]=c*d,e[4]=x*l-m,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=m*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,m=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=y-u*f,e[8]=x*f+m,e[1]=f,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=m*f+x,e[10]=u-y*f}else if(t.order==="XZY"){const u=r*c,m=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=u*f+y,e[5]=r*d,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*d,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(au,t,cu)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Wn.crossVectors(n,Qe),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Wn.crossVectors(n,Qe)),Wn.normalize(),Js.crossVectors(Qe,Wn),s[0]=Wn.x,s[4]=Js.x,s[8]=Qe.x,s[1]=Wn.y,s[5]=Js.y,s[9]=Qe.y,s[2]=Wn.z,s[6]=Js.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],f=n[5],u=n[9],m=n[13],x=n[2],y=n[6],_=n[10],h=n[14],p=n[3],v=n[7],g=n[11],S=n[15],b=s[0],A=s[4],L=s[8],w=s[12],M=s[1],C=s[5],z=s[9],T=s[13],N=s[2],F=s[6],P=s[10],O=s[14],B=s[3],G=s[7],j=s[11],$=s[15];return o[0]=r*b+a*M+c*N+l*B,o[4]=r*A+a*C+c*F+l*G,o[8]=r*L+a*z+c*P+l*j,o[12]=r*w+a*T+c*O+l*$,o[1]=d*b+f*M+u*N+m*B,o[5]=d*A+f*C+u*F+m*G,o[9]=d*L+f*z+u*P+m*j,o[13]=d*w+f*T+u*O+m*$,o[2]=x*b+y*M+_*N+h*B,o[6]=x*A+y*C+_*F+h*G,o[10]=x*L+y*z+_*P+h*j,o[14]=x*w+y*T+_*O+h*$,o[3]=p*b+v*M+g*N+S*B,o[7]=p*A+v*C+g*F+S*G,o[11]=p*L+v*z+g*P+S*j,o[15]=p*w+v*T+g*O+S*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],f=t[6],u=t[10],m=t[14],x=t[3],y=t[7],_=t[11],h=t[15];return x*(+o*c*f-s*l*f-o*a*u+n*l*u+s*a*m-n*c*m)+y*(+e*c*m-e*l*u+o*r*u-s*r*m+s*l*d-o*c*d)+_*(+e*l*f-e*a*m-o*r*f+n*r*m+o*a*d-n*l*d)+h*(-s*a*d-e*c*f+e*a*u+s*r*f-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=t[9],u=t[10],m=t[11],x=t[12],y=t[13],_=t[14],h=t[15],p=f*_*l-y*u*l+y*c*m-a*_*m-f*c*h+a*u*h,v=x*u*l-d*_*l-x*c*m+r*_*m+d*c*h-r*u*h,g=d*y*l-x*f*l+x*a*m-r*y*m-d*a*h+r*f*h,S=x*f*c-d*y*c-x*a*u+r*y*u+d*a*_-r*f*_,b=e*p+n*v+s*g+o*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=p*A,t[1]=(y*u*o-f*_*o-y*s*m+n*_*m+f*s*h-n*u*h)*A,t[2]=(a*_*o-y*c*o+y*s*l-n*_*l-a*s*h+n*c*h)*A,t[3]=(f*c*o-a*u*o-f*s*l+n*u*l+a*s*m-n*c*m)*A,t[4]=v*A,t[5]=(d*_*o-x*u*o+x*s*m-e*_*m-d*s*h+e*u*h)*A,t[6]=(x*c*o-r*_*o-x*s*l+e*_*l+r*s*h-e*c*h)*A,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*m+e*c*m)*A,t[8]=g*A,t[9]=(x*f*o-d*y*o-x*n*m+e*y*m+d*n*h-e*f*h)*A,t[10]=(r*y*o-x*a*o+x*n*l-e*y*l-r*n*h+e*a*h)*A,t[11]=(d*a*o-r*f*o-d*n*l+e*f*l+r*n*m-e*a*m)*A,t[12]=S*A,t[13]=(d*y*s-x*f*s+x*n*u-e*y*u-d*n*_+e*f*_)*A,t[14]=(x*a*s-r*y*s-x*n*c+e*y*c+r*n*_-e*a*_)*A,t[15]=(r*f*s-d*a*s+d*n*c-e*f*c-r*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,f=a+a,u=o*l,m=o*d,x=o*f,y=r*d,_=r*f,h=a*f,p=c*l,v=c*d,g=c*f,S=n.x,b=n.y,A=n.z;return s[0]=(1-(y+h))*S,s[1]=(m+g)*S,s[2]=(x-v)*S,s[3]=0,s[4]=(m-g)*b,s[5]=(1-(u+h))*b,s[6]=(_+p)*b,s[7]=0,s[8]=(x+v)*A,s[9]=(_-p)*A,s[10]=(1-(u+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ii.set(s[0],s[1],s[2]).length();const r=Ii.set(s[4],s[5],s[6]).length(),a=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const l=1/o,d=1/r,f=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=d,mn.elements[5]*=d,mn.elements[6]*=d,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,e.setFromRotationMatrix(mn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Fn){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let m,x;if(a===Fn)m=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Io)m=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Fn){const c=this.elements,l=1/(e-t),d=1/(n-s),f=1/(r-o),u=(e+t)*l,m=(n+s)*d;let x,y;if(a===Fn)x=(r+o)*f,y=-2*f;else if(a===Io)x=o*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new k,mn=new fe,au=new k(0,0,0),cu=new k(1,1,1),Wn=new k,Js=new k,Qe=new k,Tc=new fe,Ac=new vi;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Va{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lu=0;const Rc=new k,Di=new vi,In=new fe,Qs=new k,xs=new k,hu=new k,du=new vi,Cc=new k(1,0,0),Pc=new k(0,1,0),Lc=new k(0,0,1),Ic={type:"added"},uu={type:"removed"},Ui={type:"childadded",child:null},ir={type:"childremoved",child:null};class Se extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new k,e=new En,n=new vi,s=new k(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(xs,Qs,this.up):In.lookAt(Qs,xs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(In),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uu),ir.child=t,this.dispatchEvent(ir),ir.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),f=r(t.shapes),u=r(t.skeletons),m=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new k(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new k,Dn=new k,sr=new k,Un=new k,Ni=new k,Fi=new k,Dc=new k,or=new k,rr=new k,ar=new k,cr=new Te,lr=new Te,hr=new Te;class hn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){gn.subVectors(s,e),Dn.subVectors(n,e),sr.subVectors(t,e);const r=gn.dot(gn),a=gn.dot(Dn),c=gn.dot(sr),l=Dn.dot(Dn),d=Dn.dot(sr),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,m=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Un.x),c.addScaledVector(r,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return cr.setScalar(0),lr.setScalar(0),hr.setScalar(0),cr.fromBufferAttribute(t,e),lr.fromBufferAttribute(t,n),hr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(cr,o.x),r.addScaledVector(lr,o.y),r.addScaledVector(hr,o.z),r}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Dn.subVectors(t,e),gn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),gn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ni.subVectors(s,n),Fi.subVectors(o,n),or.subVectors(t,n);const c=Ni.dot(or),l=Fi.dot(or);if(c<=0&&l<=0)return e.copy(n);rr.subVectors(t,s);const d=Ni.dot(rr),f=Fi.dot(rr);if(d>=0&&f<=d)return e.copy(s);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(Ni,r);ar.subVectors(t,o);const m=Ni.dot(ar),x=Fi.dot(ar);if(x>=0&&m<=x)return e.copy(o);const y=m*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Fi,a);const _=d*x-m*f;if(_<=0&&f-d>=0&&m-x>=0)return Dc.subVectors(o,s),a=(f-d)/(f-d+(m-x)),e.copy(s).addScaledVector(Dc,a);const h=1/(_+y+u);return r=y*h,a=u*h,e.copy(n).addScaledVector(Ni,r).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},to={h:0,s:0,l:0};function dr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class St{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Ha(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=dr(r,o,t+1/3),this.g=dr(r,o,t),this.b=dr(r,o,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=se){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=se){const n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=se){return oe.fromWorkingColorSpace(Be.copy(this),t),Math.round(Pe(Be.r*255,0,255))*65536+Math.round(Pe(Be.g*255,0,255))*256+Math.round(Pe(Be.b*255,0,255))}getHexString(t=se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,o=Be.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=d<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=se){oe.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(to);const n=Cs(Xn.h,to.h,e),s=Cs(Xn.s,to.s,e),o=Cs(Xn.l,to.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new St;St.NAMES=rh;let fu=0;class bi extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=bn(),this.name="",this.blending=Ji,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ur,this.blendDst=Nr,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ur&&(n.blendSrc=this.blendSrc),this.blendDst!==Nr&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ve extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new k,eo=new gt;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),o=ue(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}}class ah extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ch extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pu=0;const an=new fe,ur=new Se,zi=new k,tn=new Si,vs=new Si,De=new k;class Re extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?ch:ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new jt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return ur.lookAt(t),ur.updateMatrix(),this.applyMatrix4(ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];tn.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(tn.min,vs.min),tn.expandByPoint(De),De.addVectors(tn.max,vs.max),tn.expandByPoint(De)):(tn.expandByPoint(vs.min),tn.expandByPoint(vs.max))}tn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)De.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(De));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)De.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),De.add(zi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new k,c[L]=new k;const l=new k,d=new k,f=new k,u=new gt,m=new gt,x=new gt,y=new k,_=new k;function h(L,w,M){l.fromBufferAttribute(n,L),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),u.fromBufferAttribute(o,L),m.fromBufferAttribute(o,w),x.fromBufferAttribute(o,M),d.sub(l),f.sub(l),m.sub(u),x.sub(u);const C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(y.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(C),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(C),a[L].add(y),a[w].add(y),a[M].add(y),c[L].add(_),c[w].add(_),c[M].add(_))}let p=this.groups;p.length===0&&(p=[{start:0,count:t.count}]);for(let L=0,w=p.length;L<w;++L){const M=p[L],C=M.start,z=M.count;for(let T=C,N=C+z;T<N;T+=3)h(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const v=new k,g=new k,S=new k,b=new k;function A(L){S.fromBufferAttribute(s,L),b.copy(S);const w=a[L];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),g.crossVectors(b,w);const C=g.dot(c[L])<0?-1:1;r.setXYZW(L,v.x,v.y,v.z,C)}for(let L=0,w=p.length;L<w;++L){const M=p[L],C=M.start,z=M.count;for(let T=C,N=C+z;T<N;T+=3)A(t.getX(T+0)),A(t.getX(T+1)),A(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,d=new k,f=new k;if(t)for(let u=0,m=t.count;u<m;u+=3){const x=t.getX(u+0),y=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),d.subVectors(r,o),f.subVectors(s,o),d.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),f.subVectors(s,o),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,f=a.normalized,u=new l.constructor(c.length*d);let m=0,x=0;for(let y=0,_=c.length;y<_;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*d;for(let h=0;h<d;h++)u[x++]=l[m++]}return new qe(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,f=l.length;d<f;d++){const u=l[d],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const m=l[f];d.push(m.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],f=o[l];for(let u=0,m=f.length;u<m;u++)d.push(f[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uc=new fe,ri=new Oo,no=new ds,Nc=new k,io=new k,so=new k,oo=new k,fr=new k,ro=new k,Fc=new k,ao=new k;class R extends Se{constructor(t=new Re,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ro.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],f=o[c];d!==0&&(fr.fromBufferAttribute(f,t),r?ro.addScaledVector(fr,d):ro.addScaledVector(fr.sub(e),d))}e.add(ro)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(o),ri.copy(t.ray).recast(t.near),!(no.containsPoint(ri.origin)===!1&&(ri.intersectSphere(no,Nc)===null||ri.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Uc.copy(o).invert(),ri.copy(t.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,f=o.attributes.normal,u=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const _=u[x],h=r[_.materialIndex],p=Math.max(_.start,m.start),v=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let g=p,S=v;g<S;g+=3){const b=a.getX(g),A=a.getX(g+1),L=a.getX(g+2);s=co(this,h,t,n,l,d,f,b,A,L),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let _=x,h=y;_<h;_+=3){const p=a.getX(_),v=a.getX(_+1),g=a.getX(_+2);s=co(this,r,t,n,l,d,f,p,v,g),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const _=u[x],h=r[_.materialIndex],p=Math.max(_.start,m.start),v=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));for(let g=p,S=v;g<S;g+=3){const b=g,A=g+1,L=g+2;s=co(this,h,t,n,l,d,f,b,A,L),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let _=x,h=y;_<h;_+=3){const p=_,v=_+1,g=_+2;s=co(this,r,t,n,l,d,f,p,v,g),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function mu(i,t,e,n,s,o,r,a){let c;if(t.side===ke?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===ei,a),c===null)return null;ao.copy(a),ao.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ao);return l<e.near||l>e.far?null:{distance:l,point:ao.clone(),object:i}}function co(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,io),i.getVertexPosition(c,so),i.getVertexPosition(l,oo);const d=mu(i,t,e,n,io,so,oo,Fc);if(d){const f=new k;hn.getBarycoord(Fc,io,so,oo,f),s&&(d.uv=hn.getInterpolatedAttribute(s,a,c,l,f,new gt)),o&&(d.uv1=hn.getInterpolatedAttribute(o,a,c,l,f,new gt)),r&&(d.normal=hn.getInterpolatedAttribute(r,a,c,l,f,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new k,materialIndex:0};hn.getNormal(io,so,oo,u.normal),d.face=u,d.barycoord=f}return d}class V extends Re{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],f=[];let u=0,m=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function x(y,_,h,p,v,g,S,b,A,L,w){const M=g/A,C=S/L,z=g/2,T=S/2,N=b/2,F=A+1,P=L+1;let O=0,B=0;const G=new k;for(let j=0;j<P;j++){const $=j*C-T;for(let rt=0;rt<F;rt++){const _t=rt*M-z;G[y]=_t*p,G[_]=$*v,G[h]=N,l.push(G.x,G.y,G.z),G[y]=0,G[_]=0,G[h]=b>0?1:-1,d.push(G.x,G.y,G.z),f.push(rt/A),f.push(1-j/L),O+=1}}for(let j=0;j<L;j++)for(let $=0;$<A;$++){const rt=u+$+F*j,_t=u+$+F*(j+1),X=u+($+1)+F*(j+1),K=u+($+1)+F*j;c.push(rt,_t,K),c.push(_t,X,K),B+=6}a.addGroup(m,B,w),m+=B,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new V(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=rs(i[e]);for(const s in n)t[s]=n[s]}return t}function gu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const _u={clone:rs,merge:Xe};var xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=gu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hh extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new k,zc=new gt,Bc=new gt;class ln extends hh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Bc),e.subVectors(Bc,zc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,Oi=1;class yu extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Bi,Oi,t,e);s.layers=this.layers,this.add(s);const o=new ln(Bi,Oi,t,e);o.layers=this.layers,this.add(o);const r=new ln(Bi,Oi,t,e);r.layers=this.layers,this.add(r);const a=new ln(Bi,Oi,t,e);a.layers=this.layers,this.add(a);const c=new ln(Bi,Oi,t,e);c.layers=this.layers,this.add(c);const l=new ln(Bi,Oi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class dh extends Ge{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mu extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new V(5,5,5),o=new Tn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:$n});o.uniforms.tEquirect.value=e;const r=new R(s,o),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=wn),new yu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const pr=new k,wu=new k,Su=new jt;class qn{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=pr.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(pr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Su.getNormalMatrix(t),s=this.coplanarPoint(pr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new ds,lo=new k;class Wa{constructor(t=new qn,e=new qn,n=new qn,s=new qn,o=new qn,r=new qn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],f=s[6],u=s[7],m=s[8],x=s[9],y=s[10],_=s[11],h=s[12],p=s[13],v=s[14],g=s[15];if(n[0].setComponents(c-o,u-l,_-m,g-h).normalize(),n[1].setComponents(c+o,u+l,_+m,g+h).normalize(),n[2].setComponents(c+r,u+d,_+x,g+p).normalize(),n[3].setComponents(c-r,u-d,_-x,g-p).normalize(),n[4].setComponents(c-a,u-f,_-y,g-v).normalize(),e===Fn)n[5].setComponents(c+a,u+f,_+y,g+v).normalize();else if(e===Io)n[5].setComponents(a,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function bu(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const d=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,d);else{f.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<f.length;m++){const x=f[u],y=f[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,f[u]=y)}f.length=u+1;for(let m=0,x=f.length;m<x;m++){const y=f[m];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class ie extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,f=t/a,u=e/c,m=[],x=[],y=[],_=[];for(let h=0;h<d;h++){const p=h*u-r;for(let v=0;v<l;v++){const g=v*f-o;x.push(g,-p,0),y.push(0,0,1),_.push(v/a),_.push(1-h/c)}}for(let h=0;h<c;h++)for(let p=0;p<a;p++){const v=p+l*h,g=p+l*(h+1),S=p+1+l*(h+1),b=p+1+l*h;m.push(v,g,b),m.push(g,S,b)}this.setIndex(m),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.widthSegments,t.heightSegments)}}var Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,Au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zu=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ku=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,xf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ef=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,hp=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dp=`#define DISTANCE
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
}`,Up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qp=`#define PHONG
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
}`,Zp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,$p=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,jp=`#define TOON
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
}`,Jp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qp=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,i0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:Au,alphamap_pars_fragment:Ru,alphatest_fragment:Cu,alphatest_pars_fragment:Pu,aomap_fragment:Lu,aomap_pars_fragment:Iu,batching_pars_vertex:Du,batching_vertex:Uu,begin_vertex:Nu,beginnormal_vertex:Fu,bsdfs:zu,iridescence_fragment:Bu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:ku,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Vu,color_fragment:Wu,color_pars_fragment:Xu,color_pars_vertex:Yu,color_vertex:qu,common:Zu,cube_uv_reflection_fragment:$u,defaultnormal_vertex:Ku,displacementmap_pars_vertex:ju,displacementmap_vertex:Ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:of,envmap_pars_fragment:rf,envmap_pars_vertex:af,envmap_physical_pars_fragment:xf,envmap_vertex:cf,fog_vertex:lf,fog_pars_vertex:hf,fog_fragment:df,fog_pars_fragment:uf,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:_f,lights_toon_fragment:vf,lights_toon_pars_fragment:yf,lights_phong_fragment:Mf,lights_phong_pars_fragment:wf,lights_physical_fragment:Sf,lights_physical_pars_fragment:bf,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:Af,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Lf,map_fragment:If,map_pars_fragment:Df,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:zf,morphinstance_vertex:Bf,morphcolor_vertex:Of,morphnormal_vertex:kf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Hf,normal_fragment_begin:Vf,normal_fragment_maps:Wf,normal_pars_fragment:Xf,normal_pars_vertex:Yf,normal_vertex:qf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Jf,opaque_fragment:Qf,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:op,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:cp,shadowmap_vertex:lp,shadowmask_pars_fragment:hp,skinbase_vertex:dp,skinning_pars_vertex:up,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:_p,tonemapping_pars_fragment:xp,transmission_fragment:vp,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:wp,uv_vertex:Sp,worldpos_vertex:bp,background_vert:Ep,background_frag:Tp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Lp,depth_frag:Ip,distanceRGBA_vert:Dp,distanceRGBA_frag:Up,equirect_vert:Np,equirect_frag:Fp,linedashed_vert:zp,linedashed_frag:Bp,meshbasic_vert:Op,meshbasic_frag:kp,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:Yp,meshphong_vert:qp,meshphong_frag:Zp,meshphysical_vert:$p,meshphysical_frag:Kp,meshtoon_vert:jp,meshtoon_frag:Jp,points_vert:Qp,points_frag:t0,shadow_vert:e0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},Pt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},yn={basic:{uniforms:Xe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xe([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xe([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xe([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xe([Pt.points,Pt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xe([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xe([Pt.common,Pt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xe([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xe([Pt.sprite,Pt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Xe([Pt.common,Pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Xe([Pt.lights,Pt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};yn.physical={uniforms:Xe([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const ho={r:0,b:0,g:0},ci=new En,o0=new fe;function r0(i,t,e,n,s,o,r){const a=new St(0);let c=o===!0?0:1,l,d,f=null,u=0,m=null;function x(p){let v=p.isScene===!0?p.background:null;return v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v}function y(p){let v=!1;const g=x(p);g===null?h(a,c):g&&g.isColor&&(h(g,1),v=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(p,v){const g=x(v);g&&(g.isCubeTexture||g.mapping===zo)?(d===void 0&&(d=new R(new V(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:rs(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ci.copy(v.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),d.material.uniforms.envMap.value=g,d.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(ci)),d.material.toneMapped=oe.getTransfer(g.colorSpace)!==me,(f!==g||u!==g.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,f=g,u=g.version,m=i.toneMapping),d.layers.enableAll(),p.unshift(d,d.geometry,d.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new R(new ie(2,2),new Tn({name:"BackgroundMaterial",uniforms:rs(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=oe.getTransfer(g.colorSpace)!==me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=g,u=g.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function h(p,v){p.getRGB(ho,lh(i)),n.buffers.color.setClear(ho.r,ho.g,ho.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),c=v,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,h(a,c)},render:y,addToRenderList:_}}function a0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(M,C,z,T,N){let F=!1;const P=f(T,z,C);o!==P&&(o=P,l(o.object)),F=m(M,T,z,N),F&&x(M,T,z,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,g(M,C,z,T),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function f(M,C,z){const T=z.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let F=N[C.id];F===void 0&&(F={},N[C.id]=F);let P=F[T];return P===void 0&&(P=u(c()),F[T]=P),P}function u(M){const C=[],z=[],T=[];for(let N=0;N<e;N++)C[N]=0,z[N]=0,T[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:T,object:M,attributes:{},index:null}}function m(M,C,z,T){const N=o.attributes,F=C.attributes;let P=0;const O=z.getAttributes();for(const B in O)if(O[B].location>=0){const j=N[B];let $=F[B];if($===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),j===void 0||j.attribute!==$||$&&j.data!==$.data)return!0;P++}return o.attributesNum!==P||o.index!==T}function x(M,C,z,T){const N={},F=C.attributes;let P=0;const O=z.getAttributes();for(const B in O)if(O[B].location>=0){let j=F[B];j===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));const $={};$.attribute=j,j&&j.data&&($.data=j.data),N[B]=$,P++}o.attributes=N,o.attributesNum=P,o.index=T}function y(){const M=o.newAttributes;for(let C=0,z=M.length;C<z;C++)M[C]=0}function _(M){h(M,0)}function h(M,C){const z=o.newAttributes,T=o.enabledAttributes,N=o.attributeDivisors;z[M]=1,T[M]===0&&(i.enableVertexAttribArray(M),T[M]=1),N[M]!==C&&(i.vertexAttribDivisor(M,C),N[M]=C)}function p(){const M=o.newAttributes,C=o.enabledAttributes;for(let z=0,T=C.length;z<T;z++)C[z]!==M[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function v(M,C,z,T,N,F,P){P===!0?i.vertexAttribIPointer(M,C,z,N,F):i.vertexAttribPointer(M,C,z,T,N,F)}function g(M,C,z,T){y();const N=T.attributes,F=z.getAttributes(),P=C.defaultAttributeValues;for(const O in F){const B=F[O];if(B.location>=0){let G=N[O];if(G===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){const j=G.normalized,$=G.itemSize,rt=t.get(G);if(rt===void 0)continue;const _t=rt.buffer,X=rt.type,K=rt.bytesPerElement,Q=X===i.INT||X===i.UNSIGNED_INT||G.gpuType===Na;if(G.isInterleavedBufferAttribute){const ct=G.data,pt=ct.stride,Rt=G.offset;if(ct.isInstancedInterleavedBuffer){for(let tt=0;tt<B.locationSize;tt++)h(B.location+tt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let tt=0;tt<B.locationSize;tt++)_(B.location+tt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let tt=0;tt<B.locationSize;tt++)v(B.location+tt,$/B.locationSize,X,j,pt*K,(Rt+$/B.locationSize*tt)*K,Q)}else{if(G.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)h(B.location+ct,G.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ct=0;ct<B.locationSize;ct++)_(B.location+ct);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let ct=0;ct<B.locationSize;ct++)v(B.location+ct,$/B.locationSize,X,j,$*K,$/B.locationSize*ct*K,Q)}}else if(P!==void 0){const j=P[O];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(B.location,j);break;case 3:i.vertexAttrib3fv(B.location,j);break;case 4:i.vertexAttrib4fv(B.location,j);break;default:i.vertexAttrib1fv(B.location,j)}}}}p()}function S(){L();for(const M in n){const C=n[M];for(const z in C){const T=C[z];for(const N in T)d(T[N].object),delete T[N];delete C[z]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const z in C){const T=C[z];for(const N in T)d(T[N].object),delete T[N];delete C[z]}delete n[M.id]}function A(M){for(const C in n){const z=n[C];if(z[M.id]===void 0)continue;const T=z[M.id];for(const N in T)d(T[N].object),delete T[N];delete z[M.id]}}function L(){w(),r=!0,o!==s&&(o=s,l(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:_,disableUnusedAttributes:p}}function c0(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,f){f!==0&&(i.drawArraysInstanced(n,l,d,f),e.update(d,n,f))}function a(l,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=d[x];e.update(m,n,1)}function c(l,d,f,u){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,f);let x=0;for(let y=0;y<f;y++)x+=d[y]*u[y];e.update(x,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function l0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!L)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:p,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:S,maxSamples:b}}function h0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new qn,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,m){const x=f.clippingPlanes,y=f.clipIntersection,_=f.clipShadows,h=i.get(f);if(!s||x===null||x.length===0||o&&!_)o?d(null):l();else{const p=o?0:n,v=p*4;let g=h.clippingState||null;c.value=g,g=d(x,u,v,m);for(let S=0;S!==v;++S)g[S]=e[S];h.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=p}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,m,x){const y=f!==null?f.length:0;let _=null;if(y!==0){if(_=c.value,x!==!0||_===null){const h=m+y*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(_===null||_.length<h)&&(_=new Float32Array(h));for(let v=0,g=m;v!==y;++v,g+=4)r.copy(f[v]).applyMatrix4(p,a),r.normal.toArray(_,g),_[g+3]=r.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}function d0(i){let t=new WeakMap;function e(r,a){return a===Vr?r.mapping=ns:a===Wr&&(r.mapping=is),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Vr||a===Wr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Mu(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class fh extends hh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zi=4,Oc=[.125,.215,.35,.446,.526,.582],fi=20,mr=new fh,kc=new St;let gr=null,_r=0,xr=0,vr=!1;const hi=(1+Math.sqrt(5))/2,ki=1/hi,Gc=[new k(-hi,ki,0),new k(hi,ki,0),new k(-ki,0,hi),new k(ki,0,hi),new k(0,hi,-ki),new k(0,hi,ki),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class va{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gr=this._renderer.getRenderTarget(),_r=this._renderer.getActiveCubeFace(),xr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gr,_r,xr),this._renderer.xr.enabled=vr,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gr=this._renderer.getRenderTarget(),_r=this._renderer.getActiveCubeFace(),xr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Vs,format:xn,colorSpace:hs,depthBuffer:!1},s=Hc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(o)),this._blurMaterial=f0(o,t,e)}return s}_compileMaterial(t){const e=new R(this._lodPlanes[0],t);this._renderer.compile(e,mr)}_sceneToCubeUV(t,e,n,s){const a=new ln(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(kc),d.toneMapping=Kn,d.autoClear=!1;const m=new ve({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),x=new R(new V,m);let y=!1;const _=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,y=!0):(m.color.copy(kc),y=!0);for(let h=0;h<6;h++){const p=h%3;p===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):p===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));const v=this._cubeSize;uo(s,p*v,h>2?v:0,v,v),d.setRenderTarget(s),y&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ns||t.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new R(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;uo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,mr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Gc[(s-o-1)%Gc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new R(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*fi-1),y=o/x,_=isFinite(o)?1+Math.floor(d*y):fi;_>fi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${fi}`);const h=[];let p=0;for(let A=0;A<fi;++A){const L=A/y,w=Math.exp(-L*L/2);h.push(w),A===0?p+=w:A<_&&(p+=2*w)}for(let A=0;A<h.length;A++)h[A]=h[A]/p;u.envMap.value=t.texture,u.samples.value=_,u.weights.value=h,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;const g=this._sizeLods[s],S=3*g*(s>v-Zi?s-v+Zi:0),b=4*(this._cubeSize-g);uo(e,S,b,3*g,2*g),c.setRenderTarget(e),c.render(f,mr)}}function u0(i){const t=[],e=[],n=[];let s=i;const o=i-Zi+1+Oc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Zi?c=Oc[r-i+Zi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,x=6,y=3,_=2,h=1,p=new Float32Array(y*x*m),v=new Float32Array(_*x*m),g=new Float32Array(h*x*m);for(let b=0;b<m;b++){const A=b%3*2/3-1,L=b>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];p.set(w,y*x*b),v.set(u,_*x*b);const M=[b,b,b,b,b,b];g.set(M,h*x*b)}const S=new Re;S.setAttribute("position",new qe(p,y)),S.setAttribute("uv",new qe(v,_)),S.setAttribute("faceIndex",new qe(g,h)),t.push(S),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hc(i,t,e){const n=new xi(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function f0(i,t,e){const n=new Float32Array(fi),s=new k(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Vc(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Wc(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Xa(){return`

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
	`}function p0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Vr||c===Wr,d=c===ns||c===is;if(l||d){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new va(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||d&&m&&s(m)?(e===null&&(e=new va(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function m0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g0(i,t,e,n){const s={},o=new WeakMap;function r(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const y=u.morphAttributes[x];for(let _=0,h=y.length;_<h;_++)t.remove(y[_])}u.removeEventListener("dispose",r),delete s[u.id];const m=o.get(u);m&&(t.remove(m),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const x in m){const y=m[x];for(let _=0,h=y.length;_<h;_++)t.update(y[_],i.ARRAY_BUFFER)}}function l(f){const u=[],m=f.index,x=f.attributes.position;let y=0;if(m!==null){const p=m.array;y=m.version;for(let v=0,g=p.length;v<g;v+=3){const S=p[v+0],b=p[v+1],A=p[v+2];u.push(S,b,b,A,A,S)}}else if(x!==void 0){const p=x.array;y=x.version;for(let v=0,g=p.length/3-1;v<g;v+=3){const S=v+0,b=v+1,A=v+2;u.push(S,b,b,A,A,S)}}else return;const _=new(ih(u)?ch:ah)(u,1);_.version=y;const h=o.get(f);h&&t.remove(h),o.set(f,_)}function d(f){const u=o.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function _0(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,m){i.drawElements(n,m,o,u*r),e.update(m,n,1)}function l(u,m,x){x!==0&&(i.drawElementsInstanced(n,m,o,u*r,x),e.update(m,n,x))}function d(u,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,u,0,x);let _=0;for(let h=0;h<x;h++)_+=m[h];e.update(_,n,1)}function f(u,m,x,y){if(x===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let h=0;h<u.length;h++)l(u[h]/r,m[h],y[h]);else{_.multiDrawElementsInstancedWEBGL(n,m,0,o,u,0,y,0,x);let h=0;for(let p=0;p<x;p++)h+=m[p]*y[p];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function x0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v0(i,t,e){const n=new WeakMap,s=new Te;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var m=M;u!==void 0&&u.texture.dispose();const x=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let g=0;x===!0&&(g=1),y===!0&&(g=2),_===!0&&(g=3);let S=a.attributes.position.count*g,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*b*4*f),L=new oh(A,S,b,f);L.type=Sn,L.needsUpdate=!0;const w=g*4;for(let C=0;C<f;C++){const z=h[C],T=p[C],N=v[C],F=S*b*4*C;for(let P=0;P<z.count;P++){const O=P*w;x===!0&&(s.fromBufferAttribute(z,P),A[F+O+0]=s.x,A[F+O+1]=s.y,A[F+O+2]=s.z,A[F+O+3]=0),y===!0&&(s.fromBufferAttribute(T,P),A[F+O+4]=s.x,A[F+O+5]=s.y,A[F+O+6]=s.z,A[F+O+7]=0),_===!0&&(s.fromBufferAttribute(N,P),A[F+O+8]=s.x,A[F+O+9]=s.y,A[F+O+10]=s.z,A[F+O+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new gt(S,b)},n.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let x=0;for(let _=0;_<l.length;_++)x+=l[_];const y=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function y0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class ph extends Ge{constructor(t,e,n,s,o,r,a,c,l,d=Qi){if(d!==Qi&&d!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Qi&&(n=_i),n===void 0&&d===os&&(n=ss),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const mh=new Ge,Xc=new ph(1,1),gh=new oh,_h=new ou,xh=new dh,Yc=[],qc=[],Zc=new Float32Array(16),$c=new Float32Array(9),Kc=new Float32Array(4);function us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Yc[s];if(o===void 0&&(o=new Float32Array(s),Yc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function E0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),Ie(e,n)}}function T0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),Ie(e,n)}}function A0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),Ie(e,n)}}function R0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function I0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function F0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Xc.compareFunction=nh,o=Xc):o=mh,e.setTexture2D(t||o,s)}function z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function B0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xh,s)}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gh,s)}function k0(i){switch(i){case 5126:return M0;case 35664:return w0;case 35665:return S0;case 35666:return b0;case 35674:return E0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return I0;case 36294:return D0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return O0}}function G0(i,t){i.uniform1fv(this.addr,t)}function H0(i,t){const e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function V0(i,t){const e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function W0(i,t){const e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function X0(i,t){const e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y0(i,t){const e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q0(i,t){const e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z0(i,t){i.uniform1iv(this.addr,t)}function $0(i,t){i.uniform2iv(this.addr,t)}function K0(i,t){i.uniform3iv(this.addr,t)}function j0(i,t){i.uniform4iv(this.addr,t)}function J0(i,t){i.uniform1uiv(this.addr,t)}function Q0(i,t){i.uniform2uiv(this.addr,t)}function tm(i,t){i.uniform3uiv(this.addr,t)}function em(i,t){i.uniform4uiv(this.addr,t)}function nm(i,t,e){const n=this.cache,s=t.length,o=ko(e,s);Le(n,o)||(i.uniform1iv(this.addr,o),Ie(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||mh,o[r])}function im(i,t,e){const n=this.cache,s=t.length,o=ko(e,s);Le(n,o)||(i.uniform1iv(this.addr,o),Ie(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||_h,o[r])}function sm(i,t,e){const n=this.cache,s=t.length,o=ko(e,s);Le(n,o)||(i.uniform1iv(this.addr,o),Ie(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||xh,o[r])}function om(i,t,e){const n=this.cache,s=t.length,o=ko(e,s);Le(n,o)||(i.uniform1iv(this.addr,o),Ie(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||gh,o[r])}function rm(i){switch(i){case 5126:return G0;case 35664:return H0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return Y0;case 35676:return q0;case 5124:case 35670:return Z0;case 35667:case 35671:return $0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return J0;case 36294:return Q0;case 36295:return tm;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return om}}class am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}}class cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}}class lm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const yr=/(\w+)(\])?(\[|\.)?/g;function jc(i,t){i.seq.push(t),i.map[t.id]=t}function hm(i,t,e){const n=i.name,s=n.length;for(yr.lastIndex=0;;){const o=yr.exec(n),r=yr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){jc(e,l===void 0?new am(a,i,t):new cm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new lm(a),jc(e,f)),e=f}}}class Co{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);hm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Jc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const dm=37297;let um=0;function fm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Qc=new jt;function pm(i){oe._getMatrix(Qc,oe.workingColorSpace,i);const t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+fm(i.getShaderSource(t),r)}else return s}function mm(i,t){const e=pm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gm(i,t){let e;switch(t){case xd:e="Linear";break;case vd:e="Reinhard";break;case yd:e="Cineon";break;case Wl:e="ACESFilmic";break;case wd:e="AgX";break;case Sd:e="Neutral";break;case Md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fo=new k;function _m(){oe.getLuminanceCoefficients(fo);const i=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function vm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ym(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function As(i){return i!==""}function el(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ya(i){return i.replace(Mm,Sm)}const wm=new Map;function Sm(i,t){let e=Qt[t];if(e===void 0){const n=wm.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ya(e)}const bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(i){return i.replace(bm,Em)}function Em(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function sl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function Am(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function Cm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:t="ENVMAP_BLENDING_MULTIPLY";break;case gd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function Pm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Tm(e),l=Am(e),d=Rm(e),f=Cm(e),u=Pm(e),m=xm(e),x=vm(o),y=s.createProgram();let _,h,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(As).join(`
`),_.length>0&&(_+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(As).join(`
`),h.length>0&&(h+=`
`)):(_=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),h=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?gm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,mm("linearToOutputTexel",e.outputColorSpace),_m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),r=ya(r),r=el(r,e),r=nl(r,e),a=ya(a),a=el(a,e),a=nl(a,e),r=il(r),a=il(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,h=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=p+_+r,g=p+h+a,S=Jc(s,s.VERTEX_SHADER,v),b=Jc(s,s.FRAGMENT_SHADER,g);s.attachShader(y,S),s.attachShader(y,b),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(C){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(y).trim(),T=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(b).trim();let F=!0,P=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,b);else{const O=tl(s,S,"vertex"),B=tl(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+O+`
`+B)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(T===""||N==="")&&(P=!1);P&&(C.diagnostics={runnable:F,programLog:z,vertexShader:{log:T,prefix:_},fragmentShader:{log:N,prefix:h}})}s.deleteShader(S),s.deleteShader(b),L=new Co(s,y),w=ym(s,y)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,dm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=um++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=b,this}let Im=0;class Dm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Um(t),e.set(t,n)),n}}class Um{constructor(t){this.id=Im++,this.code=t,this.usedTimes=0}}function Nm(i,t,e,n,s,o,r){const a=new Va,c=new Dm,l=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let m=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function _(w,M,C,z,T){const N=z.fog,F=T.geometry,P=w.isMeshStandardMaterial?z.environment:null,O=(w.isMeshStandardMaterial?e:t).get(w.envMap||P),B=O&&O.mapping===zo?O.image.height:null,G=x[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=j!==void 0?j.length:0;let rt=0;F.morphAttributes.position!==void 0&&(rt=1),F.morphAttributes.normal!==void 0&&(rt=2),F.morphAttributes.color!==void 0&&(rt=3);let _t,X,K,Q;if(G){const ne=yn[G];_t=ne.vertexShader,X=ne.fragmentShader}else _t=w.vertexShader,X=w.fragmentShader,c.update(w),K=c.getVertexShaderID(w),Q=c.getFragmentShaderID(w);const ct=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Rt=T.isInstancedMesh===!0,tt=T.isBatchedMesh===!0,Mt=!!w.map,nt=!!w.matcap,lt=!!O,U=!!w.aoMap,ut=!!w.lightMap,at=!!w.bumpMap,xt=!!w.normalMap,mt=!!w.displacementMap,Bt=!!w.emissiveMap,Lt=!!w.metalnessMap,D=!!w.roughnessMap,E=w.anisotropy>0,Z=w.clearcoat>0,J=w.dispersion>0,ot=w.iridescence>0,et=w.sheen>0,bt=w.transmission>0,wt=E&&!!w.anisotropyMap,At=Z&&!!w.clearcoatMap,qt=Z&&!!w.clearcoatNormalMap,vt=Z&&!!w.clearcoatRoughnessMap,Ut=ot&&!!w.iridescenceMap,Ft=ot&&!!w.iridescenceThicknessMap,Nt=et&&!!w.sheenColorMap,It=et&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Xt=!!w.specularColorMap,de=!!w.specularIntensityMap,W=bt&&!!w.transmissionMap,Ct=bt&&!!w.thicknessMap,ht=!!w.gradientMap,ft=!!w.alphaMap,dt=w.alphaTest>0,yt=!!w.alphaHash,zt=!!w.extensions;let te=Kn;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(te=i.toneMapping);const ye={shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:_t,fragmentShader:X,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:tt,batchingColor:tt&&T._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&T.instanceColor!==null,instancingMorph:Rt&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:hs,alphaToCoverage:!!w.alphaToCoverage,map:Mt,matcap:nt,envMap:lt,envMapMode:lt&&O.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:ut,bumpMap:at,normalMap:xt,displacementMap:u&&mt,emissiveMap:Bt,normalMapObjectSpace:xt&&w.normalMapType===Ad,normalMapTangentSpace:xt&&w.normalMapType===eh,metalnessMap:Lt,roughnessMap:D,anisotropy:E,anisotropyMap:wt,clearcoat:Z,clearcoatMap:At,clearcoatNormalMap:qt,clearcoatRoughnessMap:vt,dispersion:J,iridescence:ot,iridescenceMap:Ut,iridescenceThicknessMap:Ft,sheen:et,sheenColorMap:Nt,sheenRoughnessMap:It,specularMap:Zt,specularColorMap:Xt,specularIntensityMap:de,transmission:bt,transmissionMap:W,thicknessMap:Ct,gradientMap:ht,opaque:w.transparent===!1&&w.blending===Ji&&w.alphaToCoverage===!1,alphaMap:ft,alphaTest:dt,alphaHash:yt,combine:w.combine,mapUv:Mt&&y(w.map.channel),aoMapUv:U&&y(w.aoMap.channel),lightMapUv:ut&&y(w.lightMap.channel),bumpMapUv:at&&y(w.bumpMap.channel),normalMapUv:xt&&y(w.normalMap.channel),displacementMapUv:mt&&y(w.displacementMap.channel),emissiveMapUv:Bt&&y(w.emissiveMap.channel),metalnessMapUv:Lt&&y(w.metalnessMap.channel),roughnessMapUv:D&&y(w.roughnessMap.channel),anisotropyMapUv:wt&&y(w.anisotropyMap.channel),clearcoatMapUv:At&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&y(w.sheenRoughnessMap.channel),specularMapUv:Zt&&y(w.specularMap.channel),specularColorMapUv:Xt&&y(w.specularColorMap.channel),specularIntensityMapUv:de&&y(w.specularIntensityMap.channel),transmissionMapUv:W&&y(w.transmissionMap.channel),thicknessMapUv:Ct&&y(w.thicknessMap.channel),alphaMapUv:ft&&y(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(xt||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!F.attributes.uv&&(Mt||ft),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:pt,skinning:T.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Mt&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Oe,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function h(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(p(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function p(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function g(w){const M=x[w.type];let C;if(M){const z=yn[M];C=_u.clone(z.uniforms)}else C=w.uniforms;return C}function S(w,M){let C;for(let z=0,T=d.length;z<T;z++){const N=d[z];if(N.cacheKey===M){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Lm(i,M,w,o),d.push(C)),C}function b(w){if(--w.usedTimes===0){const M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function A(w){c.remove(w)}function L(){c.dispose()}return{getParameters:_,getProgramCacheKey:h,getUniforms:g,acquireProgram:S,releaseProgram:b,releaseShaderCache:A,programs:d,dispose:L}}function Fm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ol(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(f,u,m,x,y,_){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:u,material:m,groupOrder:x,renderOrder:f.renderOrder,z:y,group:_},i[t]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=m,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=_),t++,h}function a(f,u,m,x,y,_){const h=r(f,u,m,x,y,_);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function c(f,u,m,x,y,_){const h=r(f,u,m,x,y,_);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function l(f,u){e.length>1&&e.sort(f||zm),n.length>1&&n.sort(u||ol),s.length>1&&s.sort(u||ol)}function d(){for(let f=t,u=i.length;f<u;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Bm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new rl,i.set(n,[r])):s>=o.length?(r=new rl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Om(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new St};break;case"SpotLight":e={position:new k,direction:new k,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function km(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gm=0;function Hm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vm(i){const t=new Om,e=km(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,o=new fe,r=new fe;function a(l){let d=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,x=0,y=0,_=0,h=0,p=0,v=0,g=0,S=0,b=0,A=0;l.sort(Hm);for(let w=0,M=l.length;w<M;w++){const C=l[w],z=C.color,T=C.intensity,N=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=z.r*T,f+=z.g*T,u+=z.b*T;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],T);A++}else if(C.isDirectionalLight){const P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,B=e.get(C);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=C.shadow.matrix,p++}n.directional[m]=P,m++}else if(C.isSpotLight){const P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(z).multiplyScalar(T),P.distance=N,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[y]=P;const O=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,O.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[y]=O.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=F,g++}y++}else if(C.isRectAreaLight){const P=t.get(C);P.color.copy(z).multiplyScalar(T),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[_]=P,_++}else if(C.isPointLight){const P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){const O=C.shadow,B=e.get(C);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=C.shadow.matrix,v++}n.point[x]=P,x++}else if(C.isHemisphereLight){const P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(T),P.groundColor.copy(C.groundColor).multiplyScalar(T),n.hemi[h]=P,h++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==m||L.pointLength!==x||L.spotLength!==y||L.rectAreaLength!==_||L.hemiLength!==h||L.numDirectionalShadows!==p||L.numPointShadows!==v||L.numSpotShadows!==g||L.numSpotMaps!==S||L.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=_,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=p,n.directionalShadowMap.length=p,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=p,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,L.directionalLength=m,L.pointLength=x,L.spotLength=y,L.rectAreaLength=_,L.hemiLength=h,L.numDirectionalShadows=p,L.numPointShadows=v,L.numSpotShadows=g,L.numSpotMaps=S,L.numLightProbes=A,n.version=Gm++)}function c(l,d){let f=0,u=0,m=0,x=0,y=0;const _=d.matrixWorldInverse;for(let h=0,p=l.length;h<p;h++){const v=l[h];if(v.isDirectionalLight){const g=n.directional[f];g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(_),f++}else if(v.isSpotLight){const g=n.spot[m];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(_),m++}else if(v.isRectAreaLight){const g=n.rectArea[x];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(_),r.identity(),o.copy(v.matrixWorld),o.premultiply(_),r.extractRotation(o),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(r),g.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){const g=n.point[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){const g=n.hemi[y];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(_),y++}}}return{setup:a,setupView:c,state:n}}function al(i){const t=new Vm(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Wm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new al(i),t.set(s,[a])):o>=r.length?(a=new al(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Xm extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ym extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $m(i,t,e){let n=new Wa;const s=new gt,o=new gt,r=new Te,a=new Xm({depthPacking:Td}),c=new Ym,l={},d=e.maxTextureSize,f={[ei]:ke,[ke]:ei,[Oe]:Oe},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:qm,fragmentShader:Zm}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const x=new Re;x.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new R(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let h=this.type;this.render=function(b,A,L){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending($n),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const T=h!==Nn&&this.type===Nn,N=h===Nn&&this.type!==Nn;for(let F=0,P=b.length;F<P;F++){const O=b[F],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const G=B.getFrameExtents();if(s.multiply(G),o.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/G.x),s.x=o.x*G.x,B.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/G.y),s.y=o.y*G.y,B.mapSize.y=o.y)),B.map===null||T===!0||N===!0){const $=this.type!==Nn?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new xi(s.x,s.y,$),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const j=B.getViewportCount();for(let $=0;$<j;$++){const rt=B.getViewport($);r.set(o.x*rt.x,o.y*rt.y,o.x*rt.z,o.y*rt.w),z.viewport(r),B.updateMatrices(O,$),n=B.getFrustum(),g(A,L,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Nn&&p(B,L),B.needsUpdate=!1}h=this.type,_.needsUpdate=!1,i.setRenderTarget(w,M,C)};function p(b,A){const L=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new xi(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,L,u,y,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,L,m,y,null)}function v(b,A,L,w){let M=null;const C=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=M.uuid,T=A.uuid;let N=l[z];N===void 0&&(N={},l[z]=N);let F=N[T];F===void 0&&(F=M.clone(),N[T]=F,A.addEventListener("dispose",S)),M=F}if(M.visible=A.visible,M.wireframe=A.wireframe,w===Nn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=i.properties.get(M);z.light=L}return M}function g(b,A,L,w,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Nn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const T=t.update(b),N=b.material;if(Array.isArray(N)){const F=T.groups;for(let P=0,O=F.length;P<O;P++){const B=F[P],G=N[B.materialIndex];if(G&&G.visible){const j=v(b,G,w,M);b.onBeforeShadow(i,b,A,L,T,j,B),i.renderBufferDirect(L,null,T,j,b,B),b.onAfterShadow(i,b,A,L,T,j,B)}}}else if(N.visible){const F=v(b,N,w,M);b.onBeforeShadow(i,b,A,L,T,F,null),i.renderBufferDirect(L,null,T,F,b,null),b.onAfterShadow(i,b,A,L,T,F,null)}}const z=b.children;for(let T=0,N=z.length;T<N;T++)g(z[T],A,L,w,M)}function S(b){b.target.removeEventListener("dispose",S);for(const L in l){const w=l[L],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Km={[Fr]:zr,[Br]:Gr,[Or]:Hr,[es]:kr,[zr]:Fr,[Gr]:Br,[Hr]:Or,[kr]:es};function jm(i,t){function e(){let W=!1;const Ct=new Te;let ht=null;const ft=new Te(0,0,0,0);return{setMask:function(dt){ht!==dt&&!W&&(i.colorMask(dt,dt,dt,dt),ht=dt)},setLocked:function(dt){W=dt},setClear:function(dt,yt,zt,te,ye){ye===!0&&(dt*=te,yt*=te,zt*=te),Ct.set(dt,yt,zt,te),ft.equals(Ct)===!1&&(i.clearColor(dt,yt,zt,te),ft.copy(Ct))},reset:function(){W=!1,ht=null,ft.set(-1,0,0,0)}}}function n(){let W=!1,Ct=!1,ht=null,ft=null,dt=null;return{setReversed:function(yt){if(Ct!==yt){const zt=t.get("EXT_clip_control");Ct?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const te=dt;dt=null,this.setClear(te)}Ct=yt},getReversed:function(){return Ct},setTest:function(yt){yt?ct(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(yt){ht!==yt&&!W&&(i.depthMask(yt),ht=yt)},setFunc:function(yt){if(Ct&&(yt=Km[yt]),ft!==yt){switch(yt){case Fr:i.depthFunc(i.NEVER);break;case zr:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Or:i.depthFunc(i.EQUAL);break;case kr:i.depthFunc(i.GEQUAL);break;case Gr:i.depthFunc(i.GREATER);break;case Hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=yt}},setLocked:function(yt){W=yt},setClear:function(yt){dt!==yt&&(Ct&&(yt=1-yt),i.clearDepth(yt),dt=yt)},reset:function(){W=!1,ht=null,ft=null,dt=null,Ct=!1}}}function s(){let W=!1,Ct=null,ht=null,ft=null,dt=null,yt=null,zt=null,te=null,ye=null;return{setTest:function(ne){W||(ne?ct(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(ne){Ct!==ne&&!W&&(i.stencilMask(ne),Ct=ne)},setFunc:function(ne,Ve,je){(ht!==ne||ft!==Ve||dt!==je)&&(i.stencilFunc(ne,Ve,je),ht=ne,ft=Ve,dt=je)},setOp:function(ne,Ve,je){(yt!==ne||zt!==Ve||te!==je)&&(i.stencilOp(ne,Ve,je),yt=ne,zt=Ve,te=je)},setLocked:function(ne){W=ne},setClear:function(ne){ye!==ne&&(i.clearStencil(ne),ye=ne)},reset:function(){W=!1,Ct=null,ht=null,ft=null,dt=null,yt=null,zt=null,te=null,ye=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let d={},f={},u=new WeakMap,m=[],x=null,y=!1,_=null,h=null,p=null,v=null,g=null,S=null,b=null,A=new St(0,0,0),L=0,w=!1,M=null,C=null,z=null,T=null,N=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,O=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=O>=2);let G=null,j={};const $=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),_t=new Te().fromArray($),X=new Te().fromArray(rt);function K(W,Ct,ht,ft){const dt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(W,yt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<ht;zt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Ct+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return yt}const Q={};Q[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),r.setFunc(es),at(!1),xt(uc),ct(i.CULL_FACE),U($n);function ct(W){d[W]!==!0&&(i.enable(W),d[W]=!0)}function pt(W){d[W]!==!1&&(i.disable(W),d[W]=!1)}function Rt(W,Ct){return f[W]!==Ct?(i.bindFramebuffer(W,Ct),f[W]=Ct,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ct),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function tt(W,Ct){let ht=m,ft=!1;if(W){ht=u.get(Ct),ht===void 0&&(ht=[],u.set(Ct,ht));const dt=W.textures;if(ht.length!==dt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,zt=dt.length;yt<zt;yt++)ht[yt]=i.COLOR_ATTACHMENT0+yt;ht.length=dt.length,ft=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ht)}function Mt(W){return x!==W?(i.useProgram(W),x=W,!0):!1}const nt={[ui]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};nt[ed]=i.MIN,nt[nd]=i.MAX;const lt={[id]:i.ZERO,[sd]:i.ONE,[od]:i.SRC_COLOR,[Ur]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Nr]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function U(W,Ct,ht,ft,dt,yt,zt,te,ye,ne){if(W===$n){y===!0&&(pt(i.BLEND),y=!1);return}if(y===!1&&(ct(i.BLEND),y=!0),W!==Jh){if(W!==_||ne!==w){if((h!==ui||g!==ui)&&(i.blendEquation(i.FUNC_ADD),h=ui,g=ui),ne)switch(W){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}p=null,v=null,S=null,b=null,A.set(0,0,0),L=0,_=W,w=ne}return}dt=dt||Ct,yt=yt||ht,zt=zt||ft,(Ct!==h||dt!==g)&&(i.blendEquationSeparate(nt[Ct],nt[dt]),h=Ct,g=dt),(ht!==p||ft!==v||yt!==S||zt!==b)&&(i.blendFuncSeparate(lt[ht],lt[ft],lt[yt],lt[zt]),p=ht,v=ft,S=yt,b=zt),(te.equals(A)===!1||ye!==L)&&(i.blendColor(te.r,te.g,te.b,ye),A.copy(te),L=ye),_=W,w=!1}function ut(W,Ct){W.side===Oe?pt(i.CULL_FACE):ct(i.CULL_FACE);let ht=W.side===ke;Ct&&(ht=!ht),at(ht),W.blending===Ji&&W.transparent===!1?U($n):U(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),o.setMask(W.colorWrite);const ft=W.stencilWrite;a.setTest(ft),ft&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Bt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(W){M!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),M=W)}function xt(W){W!==Kh?(ct(i.CULL_FACE),W!==C&&(W===uc?i.cullFace(i.BACK):W===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),C=W}function mt(W){W!==z&&(P&&i.lineWidth(W),z=W)}function Bt(W,Ct,ht){W?(ct(i.POLYGON_OFFSET_FILL),(T!==Ct||N!==ht)&&(i.polygonOffset(Ct,ht),T=Ct,N=ht)):pt(i.POLYGON_OFFSET_FILL)}function Lt(W){W?ct(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function D(W){W===void 0&&(W=i.TEXTURE0+F-1),G!==W&&(i.activeTexture(W),G=W)}function E(W,Ct,ht){ht===void 0&&(G===null?ht=i.TEXTURE0+F-1:ht=G);let ft=j[ht];ft===void 0&&(ft={type:void 0,texture:void 0},j[ht]=ft),(ft.type!==W||ft.texture!==Ct)&&(G!==ht&&(i.activeTexture(ht),G=ht),i.bindTexture(W,Ct||Q[W]),ft.type=W,ft.texture=Ct)}function Z(){const W=j[G];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(W){_t.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),_t.copy(W))}function It(W){X.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function Zt(W,Ct){let ht=l.get(Ct);ht===void 0&&(ht=new WeakMap,l.set(Ct,ht));let ft=ht.get(W);ft===void 0&&(ft=i.getUniformBlockIndex(Ct,W.name),ht.set(W,ft))}function Xt(W,Ct){const ft=l.get(Ct).get(W);c.get(Ct)!==ft&&(i.uniformBlockBinding(Ct,ft,W.__bindingPointIndex),c.set(Ct,ft))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},G=null,j={},f={},u=new WeakMap,m=[],x=null,y=!1,_=null,h=null,p=null,v=null,g=null,S=null,b=null,A=new St(0,0,0),L=0,w=!1,M=null,C=null,z=null,T=null,N=null,_t.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ct,disable:pt,bindFramebuffer:Rt,drawBuffers:tt,useProgram:Mt,setBlending:U,setMaterial:ut,setFlipSided:at,setCullFace:xt,setLineWidth:mt,setPolygonOffset:Bt,setScissorTest:Lt,activeTexture:D,bindTexture:E,unbindTexture:Z,compressedTexImage2D:J,compressedTexImage3D:ot,texImage2D:Ut,texImage3D:Ft,updateUBOMapping:Zt,uniformBlockBinding:Xt,texStorage2D:qt,texStorage3D:vt,texSubImage2D:et,texSubImage3D:bt,compressedTexSubImage2D:wt,compressedTexSubImage3D:At,scissor:Nt,viewport:It,reset:de}}function cl(i,t,e,n){const s=Jm(n);switch(e){case $l:return i*t;case jl:return i*t;case Jl:return i*t*2;case Ba:return i*t/s.components*s.byteLength;case Oa:return i*t/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case ka:return i*t*2/s.components*s.byteLength;case Kl:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Ga:return i*t*4/s.components*s.byteLength;case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qr:case $r:return Math.max(i,16)*Math.max(t,8)/4;case Yr:case Zr:return Math.max(i,8)*Math.max(t,8)/2;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ua:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case fa:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case th:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jm(i){switch(i){case Bn:case Yl:return{byteLength:1,components:1};case Ds:case ql:case Vs:return{byteLength:2,components:1};case Fa:case za:return{byteLength:2,components:4};case _i:case Na:case Sn:return{byteLength:4,components:1};case Zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qm(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,d=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,E){return m?new OffscreenCanvas(D,E):Do("canvas")}function y(D,E,Z){let J=1;const ot=Lt(D);if((ot.width>Z||ot.height>Z)&&(J=Z/Math.max(ot.width,ot.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const et=Math.floor(J*ot.width),bt=Math.floor(J*ot.height);f===void 0&&(f=x(et,bt));const wt=E?x(et,bt):f;return wt.width=et,wt.height=bt,wt.getContext("2d").drawImage(D,0,0,et,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+et+"x"+bt+")."),wt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function _(D){return D.generateMipmaps}function h(D){i.generateMipmap(D)}function p(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(D,E,Z,J,ot=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let et=E;if(E===i.RED&&(Z===i.FLOAT&&(et=i.R32F),Z===i.HALF_FLOAT&&(et=i.R16F),Z===i.UNSIGNED_BYTE&&(et=i.R8)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.R8UI),Z===i.UNSIGNED_SHORT&&(et=i.R16UI),Z===i.UNSIGNED_INT&&(et=i.R32UI),Z===i.BYTE&&(et=i.R8I),Z===i.SHORT&&(et=i.R16I),Z===i.INT&&(et=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(et=i.RG32F),Z===i.HALF_FLOAT&&(et=i.RG16F),Z===i.UNSIGNED_BYTE&&(et=i.RG8)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RG8UI),Z===i.UNSIGNED_SHORT&&(et=i.RG16UI),Z===i.UNSIGNED_INT&&(et=i.RG32UI),Z===i.BYTE&&(et=i.RG8I),Z===i.SHORT&&(et=i.RG16I),Z===i.INT&&(et=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Z===i.UNSIGNED_INT&&(et=i.RGB32UI),Z===i.BYTE&&(et=i.RGB8I),Z===i.SHORT&&(et=i.RGB16I),Z===i.INT&&(et=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Z===i.UNSIGNED_INT&&(et=i.RGBA32UI),Z===i.BYTE&&(et=i.RGBA8I),Z===i.SHORT&&(et=i.RGBA16I),Z===i.INT&&(et=i.RGBA32I)),E===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),E===i.RGBA){const bt=ot?Bo:oe.getTransfer(J);Z===i.FLOAT&&(et=i.RGBA32F),Z===i.HALF_FLOAT&&(et=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(et=bt===me?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(D,E){let Z;return D?E===null||E===_i||E===ss?Z=i.DEPTH24_STENCIL8:E===Sn?Z=i.DEPTH32F_STENCIL8:E===Ds&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_i||E===ss?Z=i.DEPTH_COMPONENT24:E===Sn?Z=i.DEPTH_COMPONENT32F:E===Ds&&(Z=i.DEPTH_COMPONENT16),Z}function S(D,E){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function b(D){const E=D.target;E.removeEventListener("dispose",b),L(E),E.isVideoTexture&&d.delete(E)}function A(D){const E=D.target;E.removeEventListener("dispose",A),M(E)}function L(D){const E=n.get(D);if(E.__webglInit===void 0)return;const Z=D.source,J=u.get(Z);if(J){const ot=J[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(D),Object.keys(J).length===0&&u.delete(Z)}n.remove(D)}function w(D){const E=n.get(D);i.deleteTexture(E.__webglTexture);const Z=D.source,J=u.get(Z);delete J[E.__cacheKey],r.memory.textures--}function M(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let ot=0;ot<E.__webglFramebuffer[J].length;ot++)i.deleteFramebuffer(E.__webglFramebuffer[J][ot]);else i.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)i.deleteFramebuffer(E.__webglFramebuffer[J]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Z=D.textures;for(let J=0,ot=Z.length;J<ot;J++){const et=n.get(Z[J]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),r.memory.textures--),n.remove(Z[J])}n.remove(D)}let C=0;function z(){C=0}function T(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function N(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function F(D,E){const Z=n.get(D);if(D.isVideoTexture&&mt(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,D,E);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function P(D,E){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){X(Z,D,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function O(D,E){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){X(Z,D,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function B(D,E){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){K(Z,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}const G={[he]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},j={[en]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},$={[Rd]:i.NEVER,[Ud]:i.ALWAYS,[Cd]:i.LESS,[nh]:i.LEQUAL,[Pd]:i.EQUAL,[Dd]:i.GEQUAL,[Ld]:i.GREATER,[Id]:i.NOTEQUAL};function rt(D,E){if(E.type===Sn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===wn||E.magFilter===Zo||E.magFilter===Ys||E.magFilter===pi||E.minFilter===wn||E.minFilter===Zo||E.minFilter===Ys||E.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,G[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,G[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,G[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,j[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==Ys&&E.minFilter!==pi||E.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function _t(D,E){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",b));const J=E.source;let ot=u.get(J);ot===void 0&&(ot={},u.set(J,ot));const et=N(E);if(et!==D.__cacheKey){ot[et]===void 0&&(ot[et]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ot[et].usedTimes++;const bt=ot[D.__cacheKey];bt!==void 0&&(ot[D.__cacheKey].usedTimes--,bt.usedTimes===0&&w(E)),D.__cacheKey=et,D.__webglTexture=ot[et].texture}return Z}function X(D,E,Z){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);const ot=_t(D,E),et=E.source;e.bindTexture(J,D.__webglTexture,i.TEXTURE0+Z);const bt=n.get(et);if(et.version!==bt.__version||ot===!0){e.activeTexture(i.TEXTURE0+Z);const wt=oe.getPrimaries(oe.workingColorSpace),At=E.colorSpace===Zn?null:oe.getPrimaries(E.colorSpace),qt=E.colorSpace===Zn||wt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let vt=y(E.image,!1,s.maxTextureSize);vt=Bt(E,vt);const Ut=o.convert(E.format,E.colorSpace),Ft=o.convert(E.type);let Nt=v(E.internalFormat,Ut,Ft,E.colorSpace,E.isVideoTexture);rt(J,E);let It;const Zt=E.mipmaps,Xt=E.isVideoTexture!==!0,de=bt.__version===void 0||ot===!0,W=et.dataReady,Ct=S(E,vt);if(E.isDepthTexture)Nt=g(E.format===os,E.type),de&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Nt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,vt.width,vt.height,0,Ut,Ft,null));else if(E.isDataTexture)if(Zt.length>0){Xt&&de&&e.texStorage2D(i.TEXTURE_2D,Ct,Nt,Zt[0].width,Zt[0].height);for(let ht=0,ft=Zt.length;ht<ft;ht++)It=Zt[ht],Xt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,It.width,It.height,Ut,Ft,It.data):e.texImage2D(i.TEXTURE_2D,ht,Nt,It.width,It.height,0,Ut,Ft,It.data);E.generateMipmaps=!1}else Xt?(de&&e.texStorage2D(i.TEXTURE_2D,Ct,Nt,vt.width,vt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Ut,Ft,vt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,vt.width,vt.height,0,Ut,Ft,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Nt,Zt[0].width,Zt[0].height,vt.depth);for(let ht=0,ft=Zt.length;ht<ft;ht++)if(It=Zt[ht],E.format!==xn)if(Ut!==null)if(Xt){if(W)if(E.layerUpdates.size>0){const dt=cl(It.width,It.height,E.format,E.type);for(const yt of E.layerUpdates){const zt=It.data.subarray(yt*dt/It.data.BYTES_PER_ELEMENT,(yt+1)*dt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,yt,It.width,It.height,1,Ut,zt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,It.width,It.height,vt.depth,Ut,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Nt,It.width,It.height,vt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,It.width,It.height,vt.depth,Ut,Ft,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Nt,It.width,It.height,vt.depth,0,Ut,Ft,It.data)}else{Xt&&de&&e.texStorage2D(i.TEXTURE_2D,Ct,Nt,Zt[0].width,Zt[0].height);for(let ht=0,ft=Zt.length;ht<ft;ht++)It=Zt[ht],E.format!==xn?Ut!==null?Xt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,It.width,It.height,Ut,It.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Nt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,It.width,It.height,Ut,Ft,It.data):e.texImage2D(i.TEXTURE_2D,ht,Nt,It.width,It.height,0,Ut,Ft,It.data)}else if(E.isDataArrayTexture)if(Xt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Nt,vt.width,vt.height,vt.depth),W)if(E.layerUpdates.size>0){const ht=cl(vt.width,vt.height,E.format,E.type);for(const ft of E.layerUpdates){const dt=vt.data.subarray(ft*ht/vt.data.BYTES_PER_ELEMENT,(ft+1)*ht/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,vt.width,vt.height,1,Ut,Ft,dt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ut,Ft,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,vt.width,vt.height,vt.depth,0,Ut,Ft,vt.data);else if(E.isData3DTexture)Xt?(de&&e.texStorage3D(i.TEXTURE_3D,Ct,Nt,vt.width,vt.height,vt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ut,Ft,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,vt.width,vt.height,vt.depth,0,Ut,Ft,vt.data);else if(E.isFramebufferTexture){if(de)if(Xt)e.texStorage2D(i.TEXTURE_2D,Ct,Nt,vt.width,vt.height);else{let ht=vt.width,ft=vt.height;for(let dt=0;dt<Ct;dt++)e.texImage2D(i.TEXTURE_2D,dt,Nt,ht,ft,0,Ut,Ft,null),ht>>=1,ft>>=1}}else if(Zt.length>0){if(Xt&&de){const ht=Lt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Nt,ht.width,ht.height)}for(let ht=0,ft=Zt.length;ht<ft;ht++)It=Zt[ht],Xt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Ut,Ft,It):e.texImage2D(i.TEXTURE_2D,ht,Nt,Ut,Ft,It);E.generateMipmaps=!1}else if(Xt){if(de){const ht=Lt(vt);e.texStorage2D(i.TEXTURE_2D,Ct,Nt,ht.width,ht.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,Ft,vt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Ut,Ft,vt);_(E)&&h(J),bt.__version=et.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function K(D,E,Z){if(E.image.length!==6)return;const J=_t(D,E),ot=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);const et=n.get(ot);if(ot.version!==et.__version||J===!0){e.activeTexture(i.TEXTURE0+Z);const bt=oe.getPrimaries(oe.workingColorSpace),wt=E.colorSpace===Zn?null:oe.getPrimaries(E.colorSpace),At=E.colorSpace===Zn||bt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const qt=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,Ut=[];for(let ft=0;ft<6;ft++)!qt&&!vt?Ut[ft]=y(E.image[ft],!0,s.maxCubemapSize):Ut[ft]=vt?E.image[ft].image:E.image[ft],Ut[ft]=Bt(E,Ut[ft]);const Ft=Ut[0],Nt=o.convert(E.format,E.colorSpace),It=o.convert(E.type),Zt=v(E.internalFormat,Nt,It,E.colorSpace),Xt=E.isVideoTexture!==!0,de=et.__version===void 0||J===!0,W=ot.dataReady;let Ct=S(E,Ft);rt(i.TEXTURE_CUBE_MAP,E);let ht;if(qt){Xt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Zt,Ft.width,Ft.height);for(let ft=0;ft<6;ft++){ht=Ut[ft].mipmaps;for(let dt=0;dt<ht.length;dt++){const yt=ht[dt];E.format!==xn?Nt!==null?Xt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt,0,0,yt.width,yt.height,Nt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt,Zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt,0,0,yt.width,yt.height,Nt,It,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt,Zt,yt.width,yt.height,0,Nt,It,yt.data)}}}else{if(ht=E.mipmaps,Xt&&de){ht.length>0&&Ct++;const ft=Lt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Zt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(vt){Xt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ut[ft].width,Ut[ft].height,Nt,It,Ut[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Zt,Ut[ft].width,Ut[ft].height,0,Nt,It,Ut[ft].data);for(let dt=0;dt<ht.length;dt++){const zt=ht[dt].image[ft].image;Xt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt+1,0,0,zt.width,zt.height,Nt,It,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt+1,Zt,zt.width,zt.height,0,Nt,It,zt.data)}}else{Xt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Nt,It,Ut[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Zt,Nt,It,Ut[ft]);for(let dt=0;dt<ht.length;dt++){const yt=ht[dt];Xt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt+1,0,0,Nt,It,yt.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt+1,Zt,Nt,It,yt.image[ft])}}}_(E)&&h(i.TEXTURE_CUBE_MAP),et.__version=ot.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Q(D,E,Z,J,ot,et){const bt=o.convert(Z.format,Z.colorSpace),wt=o.convert(Z.type),At=v(Z.internalFormat,bt,wt,Z.colorSpace),qt=n.get(E),vt=n.get(Z);if(vt.__renderTarget=E,!qt.__hasExternalTextures){const Ut=Math.max(1,E.width>>et),Ft=Math.max(1,E.height>>et);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,et,At,Ut,Ft,E.depth,0,bt,wt,null):e.texImage2D(ot,et,At,Ut,Ft,0,bt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),xt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ot,vt.__webglTexture,0,at(E)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ot,vt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(D,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){const J=E.depthTexture,ot=J&&J.isDepthTexture?J.type:null,et=g(E.stencilBuffer,ot),bt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=at(E);xt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,et,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,D)}else{const J=E.textures;for(let ot=0;ot<J.length;ot++){const et=J[ot],bt=o.convert(et.format,et.colorSpace),wt=o.convert(et.type),At=v(et.internalFormat,bt,wt,et.colorSpace),qt=at(E);Z&&xt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,At,E.width,E.height):xt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,At,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,At,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const ot=J.__webglTexture,et=at(E);if(E.depthTexture.format===Qi)xt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(E.depthTexture.format===os)xt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Rt(D){const E=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const J=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",ot)};J.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=J}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");pt(E.__webglFramebuffer,D)}else if(Z){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(E.__webglDepthbuffer[J],D,!1);else{const ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ct(E.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(D,E,Z){const J=n.get(D);E!==void 0&&Q(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Rt(D)}function Mt(D){const E=D.texture,Z=n.get(D),J=n.get(E);D.addEventListener("dispose",A);const ot=D.textures,et=D.isWebGLCubeRenderTarget===!0,bt=ot.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,r.memory.textures++),et){Z.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[wt]=[];for(let At=0;At<E.mipmaps.length;At++)Z.__webglFramebuffer[wt][At]=i.createFramebuffer()}else Z.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let wt=0;wt<E.mipmaps.length;wt++)Z.__webglFramebuffer[wt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let wt=0,At=ot.length;wt<At;wt++){const qt=n.get(ot[wt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&xt(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let wt=0;wt<ot.length;wt++){const At=ot[wt];Z.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[wt]);const qt=o.convert(At.format,At.colorSpace),vt=o.convert(At.type),Ut=v(At.internalFormat,qt,vt,At.colorSpace,D.isXRRenderTarget===!0),Ft=at(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Ut,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),rt(i.TEXTURE_CUBE_MAP,E);for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)Q(Z.__webglFramebuffer[wt][At],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At);else Q(Z.__webglFramebuffer[wt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);_(E)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let wt=0,At=ot.length;wt<At;wt++){const qt=ot[wt],vt=n.get(qt);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),rt(i.TEXTURE_2D,qt),Q(Z.__webglFramebuffer,D,qt,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),_(qt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(wt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,J.__webglTexture),rt(wt,E),E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)Q(Z.__webglFramebuffer[At],D,E,i.COLOR_ATTACHMENT0,wt,At);else Q(Z.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,wt,0);_(E)&&h(wt),e.unbindTexture()}D.depthBuffer&&Rt(D)}function nt(D){const E=D.textures;for(let Z=0,J=E.length;Z<J;Z++){const ot=E[Z];if(_(ot)){const et=p(D),bt=n.get(ot).__webglTexture;e.bindTexture(et,bt),h(et),e.unbindTexture()}}}const lt=[],U=[];function ut(D){if(D.samples>0){if(xt(D)===!1){const E=D.textures,Z=D.width,J=D.height;let ot=i.COLOR_BUFFER_BIT;const et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(D),wt=E.length>1;if(wt)for(let At=0;At<E.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let At=0;At<E.length;At++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[At]);const qt=n.get(E[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,Z,J,0,0,Z,J,ot,i.NEAREST),c===!0&&(lt.length=0,U.length=0,lt.push(i.COLOR_ATTACHMENT0+At),D.depthBuffer&&D.resolveDepthBuffer===!1&&(lt.push(et),U.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let At=0;At<E.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,bt.__webglColorRenderbuffer[At]);const qt=n.get(E[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(D){return Math.min(s.maxSamples,D.samples)}function xt(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(D){const E=r.render.frame;d.get(D)!==E&&(d.set(D,E),D.update())}function Bt(D,E){const Z=D.colorSpace,J=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==hs&&Z!==Zn&&(oe.getTransfer(Z)===me?(J!==xn||ot!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function Lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=z,this.setTexture2D=F,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=B,this.rebindTextures=tt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=xt}function tg(i,t){function e(n,s=Zn){let o;const r=oe.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.BYTE;if(n===ql)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Kl)return i.RGB;if(n===xn)return i.RGBA;if(n===jl)return i.LUMINANCE;if(n===Jl)return i.LUMINANCE_ALPHA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Ba)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===Ql)return i.RG;if(n===ka)return i.RG_INTEGER;if(n===Ga)return i.RGBA_INTEGER;if(n===bo||n===Eo||n===To||n===Ao)if(r===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===bo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===bo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yr||n===qr||n===Zr||n===$r)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Yr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===jr||n===Jr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Kr||n===jr)return r===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Jr)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qr||n===ta||n===ea||n===na||n===ia||n===sa||n===oa||n===ra||n===aa||n===ca||n===la||n===ha||n===da||n===ua)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Qr)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ea)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ra)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===la)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ua)return r===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===fa||n===pa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ro)return r===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===ma||n===ga||n===_a)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ro)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class eg extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ee extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ng={type:"move"};class Mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const y of t.hand.values()){const _=e.getJointPose(y,n),h=this._getHandJoint(l,y);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&u>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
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

}`;class og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Tn({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new R(new ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rg extends wi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,f=null,u=null,m=null,x=null;const y=new og,_=e.getContextAttributes();let h=null,p=null;const v=[],g=[],S=new gt;let b=null;const A=new ln;A.viewport=new Te;const L=new ln;L.viewport=new Te;const w=[A,L],M=new eg;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=v[X];return K===void 0&&(K=new Mr,v[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=v[X];return K===void 0&&(K=new Mr,v[X]=K),K.getGripSpace()},this.getHand=function(X){let K=v[X];return K===void 0&&(K=new Mr,v[X]=K),K.getHandSpace()};function T(X){const K=g.indexOf(X.inputSource);if(K===-1)return;const Q=v[K];Q!==void 0&&(Q.update(X.inputSource,X.frame,l||r),Q.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let X=0;X<v.length;X++){const K=g[X];K!==null&&(g[X]=null,v[X].disconnect(K))}C=null,z=null,y.reset(),t.setRenderTarget(h),m=null,u=null,f=null,s=null,p=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){const K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),p=new xi(m.framebufferWidth,m.framebufferHeight,{format:xn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,Q=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=_.stencil?os:Qi,Q=_.stencil?ss:_i);const pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:o};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new xi(u.textureWidth,u.textureHeight,{format:xn,type:Bn,depthTexture:new ph(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function F(X){for(let K=0;K<X.removed.length;K++){const Q=X.removed[K],ct=g.indexOf(Q);ct>=0&&(g[ct]=null,v[ct].disconnect(Q))}for(let K=0;K<X.added.length;K++){const Q=X.added[K];let ct=g.indexOf(Q);if(ct===-1){for(let Rt=0;Rt<v.length;Rt++)if(Rt>=g.length){g.push(Q),ct=Rt;break}else if(g[Rt]===null){g[Rt]=Q,ct=Rt;break}if(ct===-1)break}const pt=v[ct];pt&&pt.connect(Q)}}const P=new k,O=new k;function B(X,K,Q){P.setFromMatrixPosition(K.matrixWorld),O.setFromMatrixPosition(Q.matrixWorld);const ct=P.distanceTo(O),pt=K.projectionMatrix.elements,Rt=Q.projectionMatrix.elements,tt=pt[14]/(pt[10]-1),Mt=pt[14]/(pt[10]+1),nt=(pt[9]+1)/pt[5],lt=(pt[9]-1)/pt[5],U=(pt[8]-1)/pt[0],ut=(Rt[8]+1)/Rt[0],at=tt*U,xt=tt*ut,mt=ct/(-U+ut),Bt=mt*-U;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Bt),X.translateZ(mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),pt[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Lt=tt+mt,D=Mt+mt,E=at-Bt,Z=xt+(ct-Bt),J=nt*Mt/D*Lt,ot=lt*Mt/D*Lt;X.projectionMatrix.makePerspective(E,Z,J,ot,Lt,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function G(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let K=X.near,Q=X.far;y.texture!==null&&(y.depthNear>0&&(K=y.depthNear),y.depthFar>0&&(Q=y.depthFar)),M.near=L.near=A.near=K,M.far=L.far=A.far=Q,(C!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,z=M.far),A.layers.mask=X.layers.mask|2,L.layers.mask=X.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const ct=X.parent,pt=M.cameras;G(M,ct);for(let Rt=0;Rt<pt.length;Rt++)G(pt[Rt],ct);pt.length===2?B(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),j(X,M,ct)};function j(X,K,Q){Q===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(Q.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Us*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let $=null;function rt(X,K){if(d=K.getViewerPose(l||r),x=K,d!==null){const Q=d.views;m!==null&&(t.setRenderTargetFramebuffer(p,m.framebuffer),t.setRenderTarget(p));let ct=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Rt=0;Rt<Q.length;Rt++){const tt=Q[Rt];let Mt=null;if(m!==null)Mt=m.getViewport(tt);else{const lt=f.getViewSubImage(u,tt);Mt=lt.viewport,Rt===0&&(t.setRenderTargetTextures(p,lt.colorTexture,u.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(p))}let nt=w[Rt];nt===void 0&&(nt=new ln,nt.layers.enable(Rt),nt.viewport=new Te,w[Rt]=nt),nt.matrix.fromArray(tt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(tt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Rt===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(nt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const Rt=f.getDepthInformation(Q[0]);Rt&&Rt.isValid&&Rt.texture&&y.init(t,Rt,s.renderState)}}for(let Q=0;Q<v.length;Q++){const ct=g[Q],pt=v[Q];ct!==null&&pt!==void 0&&pt.update(ct,K,l||r)}$&&$(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}const _t=new uh;_t.setAnimationLoop(rt),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}const li=new En,ag=new fe;function cg(i,t){function e(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function n(_,h){h.color.getRGB(_.fogColor.value,lh(i)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function s(_,h,p,v,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(_,h):h.isMeshToonMaterial?(o(_,h),f(_,h)):h.isMeshPhongMaterial?(o(_,h),d(_,h)):h.isMeshStandardMaterial?(o(_,h),u(_,h),h.isMeshPhysicalMaterial&&m(_,h,g)):h.isMeshMatcapMaterial?(o(_,h),x(_,h)):h.isMeshDepthMaterial?o(_,h):h.isMeshDistanceMaterial?(o(_,h),y(_,h)):h.isMeshNormalMaterial?o(_,h):h.isLineBasicMaterial?(r(_,h),h.isLineDashedMaterial&&a(_,h)):h.isPointsMaterial?c(_,h,p,v):h.isSpriteMaterial?l(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,e(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,e(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,e(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===ke&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,e(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===ke&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,e(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,e(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);const p=t.get(h),v=p.envMap,g=p.envMapRotation;v&&(_.envMap.value=v,li.copy(g),li.x*=-1,li.y*=-1,li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),_.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(li)),_.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,_.aoMapTransform))}function r(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,e(h.map,_.mapTransform))}function a(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function c(_,h,p,v){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*p,_.scale.value=v*.5,h.map&&(_.map.value=h.map,e(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,e(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function l(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,e(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,e(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function d(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function f(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function u(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function m(_,h,p){_.ior.value=h.ior,h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ke&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=p.texture,_.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,h){h.matcap&&(_.matcap.value=h.matcap)}function y(_,h){const p=t.get(h).light;_.referencePosition.value.setFromMatrixPosition(p.matrixWorld),_.nearDistance.value=p.shadow.camera.near,_.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(p,v){const g=v.program;n.uniformBlockBinding(p,g)}function l(p,v){let g=s[p.id];g===void 0&&(x(p),g=d(p),s[p.id]=g,p.addEventListener("dispose",_));const S=v.program;n.updateUBOMapping(p,S);const b=t.render.frame;o[p.id]!==b&&(u(p),o[p.id]=b)}function d(p){const v=f();p.__bindingPointIndex=v;const g=i.createBuffer(),S=p.__size,b=p.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,g),g}function f(){for(let p=0;p<a;p++)if(r.indexOf(p)===-1)return r.push(p),p;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(p){const v=s[p.id],g=p.uniforms,S=p.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,A=g.length;b<A;b++){const L=Array.isArray(g[b])?g[b]:[g[b]];for(let w=0,M=L.length;w<M;w++){const C=L[w];if(m(C,b,w,S)===!0){const z=C.__offset,T=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let F=0;F<T.length;F++){const P=T[F],O=y(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,z+N,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,N),N+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(p,v,g,S){const b=p.value,A=v+"_"+g;if(S[A]===void 0)return typeof b=="number"||typeof b=="boolean"?S[A]=b:S[A]=b.clone(),!0;{const L=S[A];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return S[A]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function x(p){const v=p.uniforms;let g=0;const S=16;for(let A=0,L=v.length;A<L;A++){const w=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,C=w.length;M<C;M++){const z=w[M],T=Array.isArray(z.value)?z.value:[z.value];for(let N=0,F=T.length;N<F;N++){const P=T[N],O=y(P),B=g%S,G=B%O.boundary,j=B+G;g+=G,j!==0&&S-j<O.storage&&(g+=S-j),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=g,g+=O.storage}}}const b=g%S;return b>0&&(g+=S-b),p.__size=g,p.__cache={},this}function y(p){const v={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(v.boundary=4,v.storage=4):p.isVector2?(v.boundary=8,v.storage=8):p.isVector3||p.isColor?(v.boundary=16,v.storage=12):p.isVector4?(v.boundary=16,v.storage=16):p.isMatrix3?(v.boundary=48,v.storage=48):p.isMatrix4?(v.boundary=64,v.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),v}function _(p){const v=p.target;v.removeEventListener("dispose",_);const g=r.indexOf(v.__bindingPointIndex);r.splice(g,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function h(){for(const p in s)i.deleteBuffer(s[p]);r=[],s={},o={}}return{bind:c,update:l,dispose:h}}class hg{constructor(t={}){const{canvas:e=jd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const x=new Uint32Array(4),y=new Int32Array(4);let _=null,h=null;const p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=se,this.toneMapping=Kn,this.toneMappingExposure=1;const g=this;let S=!1,b=0,A=0,L=null,w=-1,M=null;const C=new Te,z=new Te;let T=null;const N=new St(0);let F=0,P=e.width,O=e.height,B=1,G=null,j=null;const $=new Te(0,0,P,O),rt=new Te(0,0,P,O);let _t=!1;const X=new Wa;let K=!1,Q=!1;const ct=new fe,pt=new fe,Rt=new k,tt=new Te,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function lt(){return L===null?B:1}let U=n;function ut(I,Y){return e.getContext(I,Y)}try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ua}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){const Y="webgl2";if(U=ut(Y,I),U===null)throw ut(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let at,xt,mt,Bt,Lt,D,E,Z,J,ot,et,bt,wt,At,qt,vt,Ut,Ft,Nt,It,Zt,Xt,de,W;function Ct(){at=new m0(U),at.init(),Xt=new tg(U,at),xt=new l0(U,at,t,Xt),mt=new jm(U,at),xt.reverseDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),Bt=new x0(U),Lt=new Fm,D=new Qm(U,at,mt,Lt,xt,Xt,Bt),E=new d0(g),Z=new p0(g),J=new bu(U),de=new a0(U,J),ot=new g0(U,J,Bt,de),et=new y0(U,ot,J,Bt),Nt=new v0(U,xt,D),vt=new h0(Lt),bt=new Nm(g,E,Z,at,xt,de,vt),wt=new cg(g,Lt),At=new Bm,qt=new Wm(at),Ft=new r0(g,E,Z,mt,et,m,c),Ut=new $m(g,et,xt),W=new lg(U,Bt,xt,mt),It=new c0(U,at,Bt),Zt=new _0(U,at,Bt),Bt.programs=bt.programs,g.capabilities=xt,g.extensions=at,g.properties=Lt,g.renderLists=At,g.shadowMap=Ut,g.state=mt,g.info=Bt}Ct();const ht=new rg(g,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const I=at.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=at.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(P,O,!1))},this.getSize=function(I){return I.set(P,O)},this.setSize=function(I,Y,it=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=I,O=Y,e.width=Math.floor(I*B),e.height=Math.floor(Y*B),it===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(P*B,O*B).floor()},this.setDrawingBufferSize=function(I,Y,it){P=I,O=Y,B=it,e.width=Math.floor(I*it),e.height=Math.floor(Y*it),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy($)},this.setViewport=function(I,Y,it,st){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,Y,it,st),mt.viewport(C.copy($).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(rt)},this.setScissor=function(I,Y,it,st){I.isVector4?rt.set(I.x,I.y,I.z,I.w):rt.set(I,Y,it,st),mt.scissor(z.copy(rt).multiplyScalar(B).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(I){mt.setScissorTest(_t=I)},this.setOpaqueSort=function(I){G=I},this.setTransparentSort=function(I){j=I},this.getClearColor=function(I){return I.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(I=!0,Y=!0,it=!0){let st=0;if(I){let q=!1;if(L!==null){const Et=L.texture.format;q=Et===Ga||Et===ka||Et===Oa}if(q){const Et=L.texture.type,Dt=Et===Bn||Et===_i||Et===Ds||Et===ss||Et===Fa||Et===za,Ot=Ft.getClearColor(),kt=Ft.getClearAlpha(),Yt=Ot.r,Kt=Ot.g,Gt=Ot.b;Dt?(x[0]=Yt,x[1]=Kt,x[2]=Gt,x[3]=kt,U.clearBufferuiv(U.COLOR,0,x)):(y[0]=Yt,y[1]=Kt,y[2]=Gt,y[3]=kt,U.clearBufferiv(U.COLOR,0,y))}else st|=U.COLOR_BUFFER_BIT}Y&&(st|=U.DEPTH_BUFFER_BIT),it&&(st|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),At.dispose(),qt.dispose(),Lt.dispose(),E.dispose(),Z.dispose(),et.dispose(),de.dispose(),W.dispose(),bt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ii),ht.removeEventListener("sessionend",Ei),un.stop()};function ft(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const I=Bt.autoReset,Y=Ut.enabled,it=Ut.autoUpdate,st=Ut.needsUpdate,q=Ut.type;Ct(),Bt.autoReset=I,Ut.enabled=Y,Ut.autoUpdate=it,Ut.needsUpdate=st,Ut.type=q}function yt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function zt(I){const Y=I.target;Y.removeEventListener("dispose",zt),te(Y)}function te(I){ye(I),Lt.remove(I)}function ye(I){const Y=Lt.get(I).programs;Y!==void 0&&(Y.forEach(function(it){bt.releaseProgram(it)}),I.isShaderMaterial&&bt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,it,st,q,Et){Y===null&&(Y=Mt);const Dt=q.isMesh&&q.matrixWorld.determinant()<0,Ot=qh(I,Y,it,st,q);mt.setMaterial(st,Dt);let kt=it.index,Yt=1;if(st.wireframe===!0){if(kt=ot.getWireframeAttribute(it),kt===void 0)return;Yt=2}const Kt=it.drawRange,Gt=it.attributes.position;let ae=Kt.start*Yt,_e=(Kt.start+Kt.count)*Yt;Et!==null&&(ae=Math.max(ae,Et.start*Yt),_e=Math.min(_e,(Et.start+Et.count)*Yt)),kt!==null?(ae=Math.max(ae,0),_e=Math.min(_e,kt.count)):Gt!=null&&(ae=Math.max(ae,0),_e=Math.min(_e,Gt.count));const Me=_e-ae;if(Me<0||Me===1/0)return;de.setup(q,st,Ot,it,kt);let Ze,ce=It;if(kt!==null&&(Ze=J.get(kt),ce=Zt,ce.setIndex(Ze)),q.isMesh)st.wireframe===!0?(mt.setLineWidth(st.wireframeLinewidth*lt()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(q.isLine){let Ht=st.linewidth;Ht===void 0&&(Ht=1),mt.setLineWidth(Ht*lt()),q.isLineSegments?ce.setMode(U.LINES):q.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else q.isPoints?ce.setMode(U.POINTS):q.isSprite&&ce.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ce.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ht=q._multiDrawStarts,Cn=q._multiDrawCounts,le=q._multiDrawCount,fn=kt?J.get(kt).bytesPerElement:1,Ti=Lt.get(st).currentProgram.getUniforms();for(let Je=0;Je<le;Je++)Ti.setValue(U,"_gl_DrawID",Je),ce.render(Ht[Je]/fn,Cn[Je])}else if(q.isInstancedMesh)ce.renderInstances(ae,Me,q.count);else if(it.isInstancedBufferGeometry){const Ht=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Cn=Math.min(it.instanceCount,Ht);ce.renderInstances(ae,Me,Cn)}else ce.render(ae,Me)};function ne(I,Y,it){I.transparent===!0&&I.side===Oe&&I.forceSinglePass===!1?(I.side=ke,I.needsUpdate=!0,Xs(I,Y,it),I.side=ei,I.needsUpdate=!0,Xs(I,Y,it),I.side=Oe):Xs(I,Y,it)}this.compile=function(I,Y,it=null){it===null&&(it=I),h=qt.get(it),h.init(Y),v.push(h),it.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),I!==it&&I.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),h.setupLights();const st=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Et=q.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){const Ot=Et[Dt];ne(Ot,it,q),st.add(Ot)}else ne(Et,it,q),st.add(Et)}),v.pop(),h=null,st},this.compileAsync=function(I,Y,it=null){const st=this.compile(I,Y,it);return new Promise(q=>{function Et(){if(st.forEach(function(Dt){Lt.get(Dt).currentProgram.isReady()&&st.delete(Dt)}),st.size===0){q(I);return}setTimeout(Et,10)}at.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ve=null;function je(I){Ve&&Ve(I)}function ii(){un.stop()}function Ei(){un.start()}const un=new uh;un.setAnimationLoop(je),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(I){Ve=I,ht.setAnimationLoop(I),I===null?un.stop():un.start()},ht.addEventListener("sessionstart",ii),ht.addEventListener("sessionend",Ei),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(Y),Y=ht.getCamera()),I.isScene===!0&&I.onBeforeRender(g,I,Y,L),h=qt.get(I,v.length),h.init(Y),v.push(h),pt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),X.setFromProjectionMatrix(pt),Q=this.localClippingEnabled,K=vt.init(this.clippingPlanes,Q),_=At.get(I,p.length),_.init(),p.push(_),ht.enabled===!0&&ht.isPresenting===!0){const Et=g.xr.getDepthSensingMesh();Et!==null&&qo(Et,Y,-1/0,g.sortObjects)}qo(I,Y,0,g.sortObjects),_.finish(),g.sortObjects===!0&&_.sort(G,j),nt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,nt&&Ft.addToRenderList(_,I),this.info.render.frame++,K===!0&&vt.beginShadows();const it=h.state.shadowsArray;Ut.render(it,I,Y),K===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=_.opaque,q=_.transmissive;if(h.setupLights(),Y.isArrayCamera){const Et=Y.cameras;if(q.length>0)for(let Dt=0,Ot=Et.length;Dt<Ot;Dt++){const kt=Et[Dt];ac(st,q,I,kt)}nt&&Ft.render(I);for(let Dt=0,Ot=Et.length;Dt<Ot;Dt++){const kt=Et[Dt];rc(_,I,kt,kt.viewport)}}else q.length>0&&ac(st,q,I,Y),nt&&Ft.render(I),rc(_,I,Y);L!==null&&(D.updateMultisampleRenderTarget(L),D.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(g,I,Y),de.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(h=v[v.length-1],K===!0&&vt.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function qo(I,Y,it,st){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)it=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)h.pushLight(I),I.castShadow&&h.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||X.intersectsSprite(I)){st&&tt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);const Dt=et.update(I),Ot=I.material;Ot.visible&&_.push(I,Dt,Ot,it,tt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||X.intersectsObject(I))){const Dt=et.update(I),Ot=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),tt.copy(I.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),tt.copy(Dt.boundingSphere.center)),tt.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(Ot)){const kt=Dt.groups;for(let Yt=0,Kt=kt.length;Yt<Kt;Yt++){const Gt=kt[Yt],ae=Ot[Gt.materialIndex];ae&&ae.visible&&_.push(I,Dt,ae,it,tt.z,Gt)}}else Ot.visible&&_.push(I,Dt,Ot,it,tt.z,null)}}const Et=I.children;for(let Dt=0,Ot=Et.length;Dt<Ot;Dt++)qo(Et[Dt],Y,it,st)}function rc(I,Y,it,st){const q=I.opaque,Et=I.transmissive,Dt=I.transparent;h.setupLightsView(it),K===!0&&vt.setGlobalState(g.clippingPlanes,it),st&&mt.viewport(C.copy(st)),q.length>0&&Ws(q,Y,it),Et.length>0&&Ws(Et,Y,it),Dt.length>0&&Ws(Dt,Y,it),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ac(I,Y,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[st.id]===void 0&&(h.state.transmissionRenderTarget[st.id]=new xi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Vs:Bn,minFilter:pi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const Et=h.state.transmissionRenderTarget[st.id],Dt=st.viewport||C;Et.setSize(Dt.z,Dt.w);const Ot=g.getRenderTarget();g.setRenderTarget(Et),g.getClearColor(N),F=g.getClearAlpha(),F<1&&g.setClearColor(16777215,.5),g.clear(),nt&&Ft.render(it);const kt=g.toneMapping;g.toneMapping=Kn;const Yt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),h.setupLightsView(st),K===!0&&vt.setGlobalState(g.clippingPlanes,st),Ws(I,it,st),D.updateMultisampleRenderTarget(Et),D.updateRenderTargetMipmap(Et),at.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Gt=0,ae=Y.length;Gt<ae;Gt++){const _e=Y[Gt],Me=_e.object,Ze=_e.geometry,ce=_e.material,Ht=_e.group;if(ce.side===Oe&&Me.layers.test(st.layers)){const Cn=ce.side;ce.side=ke,ce.needsUpdate=!0,cc(Me,it,st,Ze,ce,Ht),ce.side=Cn,ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(D.updateMultisampleRenderTarget(Et),D.updateRenderTargetMipmap(Et))}g.setRenderTarget(Ot),g.setClearColor(N,F),Yt!==void 0&&(st.viewport=Yt),g.toneMapping=kt}function Ws(I,Y,it){const st=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Et=I.length;q<Et;q++){const Dt=I[q],Ot=Dt.object,kt=Dt.geometry,Yt=st===null?Dt.material:st,Kt=Dt.group;Ot.layers.test(it.layers)&&cc(Ot,Y,it,kt,Yt,Kt)}}function cc(I,Y,it,st,q,Et){I.onBeforeRender(g,Y,it,st,q,Et),I.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(g,Y,it,st,I,Et),q.transparent===!0&&q.side===Oe&&q.forceSinglePass===!1?(q.side=ke,q.needsUpdate=!0,g.renderBufferDirect(it,Y,st,q,I,Et),q.side=ei,q.needsUpdate=!0,g.renderBufferDirect(it,Y,st,q,I,Et),q.side=Oe):g.renderBufferDirect(it,Y,st,q,I,Et),I.onAfterRender(g,Y,it,st,q,Et)}function Xs(I,Y,it){Y.isScene!==!0&&(Y=Mt);const st=Lt.get(I),q=h.state.lights,Et=h.state.shadowsArray,Dt=q.state.version,Ot=bt.getParameters(I,q.state,Et,Y,it),kt=bt.getProgramCacheKey(Ot);let Yt=st.programs;st.environment=I.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(I.isMeshStandardMaterial?Z:E).get(I.envMap||st.environment),st.envMapRotation=st.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Yt===void 0&&(I.addEventListener("dispose",zt),Yt=new Map,st.programs=Yt);let Kt=Yt.get(kt);if(Kt!==void 0){if(st.currentProgram===Kt&&st.lightsStateVersion===Dt)return hc(I,Ot),Kt}else Ot.uniforms=bt.getUniforms(I),I.onBeforeCompile(Ot,g),Kt=bt.acquireProgram(Ot,kt),Yt.set(kt,Kt),st.uniforms=Ot.uniforms;const Gt=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=vt.uniform),hc(I,Ot),st.needsLights=$h(I),st.lightsStateVersion=Dt,st.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),st.currentProgram=Kt,st.uniformsList=null,Kt}function lc(I){if(I.uniformsList===null){const Y=I.currentProgram.getUniforms();I.uniformsList=Co.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function hc(I,Y){const it=Lt.get(I);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function qh(I,Y,it,st,q){Y.isScene!==!0&&(Y=Mt),D.resetTextureUnits();const Et=Y.fog,Dt=st.isMeshStandardMaterial?Y.environment:null,Ot=L===null?g.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:hs,kt=(st.isMeshStandardMaterial?Z:E).get(st.envMap||Dt),Yt=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Kt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Gt=!!it.morphAttributes.position,ae=!!it.morphAttributes.normal,_e=!!it.morphAttributes.color;let Me=Kn;st.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Me=g.toneMapping);const Ze=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ce=Ze!==void 0?Ze.length:0,Ht=Lt.get(st),Cn=h.state.lights;if(K===!0&&(Q===!0||I!==M)){const rn=I===M&&st.id===w;vt.setState(st,I,rn)}let le=!1;st.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Cn.state.version||Ht.outputColorSpace!==Ot||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==kt||st.fog===!0&&Ht.fog!==Et||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==vt.numPlanes||Ht.numIntersection!==vt.numIntersection)||Ht.vertexAlphas!==Yt||Ht.vertexTangents!==Kt||Ht.morphTargets!==Gt||Ht.morphNormals!==ae||Ht.morphColors!==_e||Ht.toneMapping!==Me||Ht.morphTargetsCount!==ce)&&(le=!0):(le=!0,Ht.__version=st.version);let fn=Ht.currentProgram;le===!0&&(fn=Xs(st,Y,q));let Ti=!1,Je=!1,ps=!1;const we=fn.getUniforms(),vn=Ht.uniforms;if(mt.useProgram(fn.program)&&(Ti=!0,Je=!0,ps=!0),st.id!==w&&(w=st.id,Je=!0),Ti||M!==I){mt.buffers.depth.getReversed()?(ct.copy(I.projectionMatrix),Qd(ct),tu(ct),we.setValue(U,"projectionMatrix",ct)):we.setValue(U,"projectionMatrix",I.projectionMatrix),we.setValue(U,"viewMatrix",I.matrixWorldInverse);const On=we.map.cameraPosition;On!==void 0&&On.setValue(U,Rt.setFromMatrixPosition(I.matrixWorld)),xt.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&we.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Je=!0,ps=!0)}if(q.isSkinnedMesh){we.setOptional(U,q,"bindMatrix"),we.setOptional(U,q,"bindMatrixInverse");const rn=q.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),we.setValue(U,"boneTexture",rn.boneTexture,D))}q.isBatchedMesh&&(we.setOptional(U,q,"batchingTexture"),we.setValue(U,"batchingTexture",q._matricesTexture,D),we.setOptional(U,q,"batchingIdTexture"),we.setValue(U,"batchingIdTexture",q._indirectTexture,D),we.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&we.setValue(U,"batchingColorTexture",q._colorsTexture,D));const ms=it.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&Nt.update(q,it,fn),(Je||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,we.setValue(U,"receiveShadow",q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(vn.envMap.value=kt,vn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Y.environment!==null&&(vn.envMapIntensity.value=Y.environmentIntensity),Je&&(we.setValue(U,"toneMappingExposure",g.toneMappingExposure),Ht.needsLights&&Zh(vn,ps),Et&&st.fog===!0&&wt.refreshFogUniforms(vn,Et),wt.refreshMaterialUniforms(vn,st,B,O,h.state.transmissionRenderTarget[I.id]),Co.upload(U,lc(Ht),vn,D)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Co.upload(U,lc(Ht),vn,D),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&we.setValue(U,"center",q.center),we.setValue(U,"modelViewMatrix",q.modelViewMatrix),we.setValue(U,"normalMatrix",q.normalMatrix),we.setValue(U,"modelMatrix",q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const rn=st.uniformsGroups;for(let On=0,kn=rn.length;On<kn;On++){const dc=rn[On];W.update(dc,fn),W.bind(dc,fn)}}return fn}function Zh(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function $h(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,Y,it){Lt.get(I.texture).__webglTexture=Y,Lt.get(I.depthTexture).__webglTexture=it;const st=Lt.get(I);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){const it=Lt.get(I);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,it=0){L=I,b=Y,A=it;let st=!0,q=null,Et=!1,Dt=!1;if(I){const kt=Lt.get(I);if(kt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(U.FRAMEBUFFER,null),st=!1;else if(kt.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(kt.__hasExternalTextures)D.rebindTextures(I,Lt.get(I.texture).__webglTexture,Lt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Gt=I.depthTexture;if(kt.__boundDepthTexture!==Gt){if(Gt!==null&&Lt.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}const Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Dt=!0);const Kt=Lt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Kt[Y])?q=Kt[Y][it]:q=Kt[Y],Et=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?q=Lt.get(I).__webglMultisampledFramebuffer:Array.isArray(Kt)?q=Kt[it]:q=Kt,C.copy(I.viewport),z.copy(I.scissor),T=I.scissorTest}else C.copy($).multiplyScalar(B).floor(),z.copy(rt).multiplyScalar(B).floor(),T=_t;if(mt.bindFramebuffer(U.FRAMEBUFFER,q)&&st&&mt.drawBuffers(I,q),mt.viewport(C),mt.scissor(z),mt.setScissorTest(T),Et){const kt=Lt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,it)}else if(Dt){const kt=Lt.get(I.texture),Yt=Y||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.__webglTexture,it||0,Yt)}w=-1},this.readRenderTargetPixels=function(I,Y,it,st,q,Et,Dt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){mt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{const kt=I.texture,Yt=kt.format,Kt=kt.type;if(!xt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-st&&it>=0&&it<=I.height-q&&U.readPixels(Y,it,st,q,Xt.convert(Yt),Xt.convert(Kt),Et)}finally{const kt=L!==null?Lt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(I,Y,it,st,q,Et,Dt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){const kt=I.texture,Yt=kt.format,Kt=kt.type;if(!xt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-st&&it>=0&&it<=I.height-q){mt.bindFramebuffer(U.FRAMEBUFFER,Ot);const Gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.bufferData(U.PIXEL_PACK_BUFFER,Et.byteLength,U.STREAM_READ),U.readPixels(Y,it,st,q,Xt.convert(Yt),Xt.convert(Kt),0);const ae=L!==null?Lt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,ae);const _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Jd(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Et),U.deleteBuffer(Gt),U.deleteSync(_e),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,it=0){I.isTexture!==!0&&(Ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);const st=Math.pow(2,-it),q=Math.floor(I.image.width*st),Et=Math.floor(I.image.height*st),Dt=Y!==null?Y.x:0,Ot=Y!==null?Y.y:0;D.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,it,0,0,Dt,Ot,q,Et),mt.unbindTexture()},this.copyTextureToTexture=function(I,Y,it=null,st=null,q=0){I.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,I=arguments[1],Y=arguments[2],q=arguments[3]||0,it=null);let Et,Dt,Ot,kt,Yt,Kt,Gt,ae,_e;const Me=I.isCompressedTexture?I.mipmaps[q]:I.image;it!==null?(Et=it.max.x-it.min.x,Dt=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,kt=it.min.x,Yt=it.min.y,Kt=it.isBox3?it.min.z:0):(Et=Me.width,Dt=Me.height,Ot=Me.depth||1,kt=0,Yt=0,Kt=0),st!==null?(Gt=st.x,ae=st.y,_e=st.z):(Gt=0,ae=0,_e=0);const Ze=Xt.convert(Y.format),ce=Xt.convert(Y.type);let Ht;Y.isData3DTexture?(D.setTexture3D(Y,0),Ht=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),Ht=U.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);const Cn=U.getParameter(U.UNPACK_ROW_LENGTH),le=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ti=U.getParameter(U.UNPACK_SKIP_ROWS),Je=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);const ps=I.isDataArrayTexture||I.isData3DTexture,we=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const vn=Lt.get(I),ms=Lt.get(Y),rn=Lt.get(vn.__renderTarget),On=Lt.get(ms.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,rn.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let kn=0;kn<Ot;kn++)ps&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(I).__webglTexture,q,Kt+kn),I.isDepthTexture?(we&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(Y).__webglTexture,q,_e+kn),U.blitFramebuffer(kt,Yt,Et,Dt,Gt,ae,Et,Dt,U.DEPTH_BUFFER_BIT,U.NEAREST)):we?U.copyTexSubImage3D(Ht,q,Gt,ae,_e+kn,kt,Yt,Et,Dt):U.copyTexSubImage2D(Ht,q,Gt,ae,_e+kn,kt,Yt,Et,Dt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else we?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Ht,q,Gt,ae,_e,Et,Dt,Ot,Ze,ce,Me.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,q,Gt,ae,_e,Et,Dt,Ot,Ze,Me.data):U.texSubImage3D(Ht,q,Gt,ae,_e,Et,Dt,Ot,Ze,ce,Me):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,q,Gt,ae,Et,Dt,Ze,ce,Me.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,q,Gt,ae,Me.width,Me.height,Ze,Me.data):U.texSubImage2D(U.TEXTURE_2D,q,Gt,ae,Et,Dt,Ze,ce,Me);U.pixelStorei(U.UNPACK_ROW_LENGTH,Cn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ti),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Je),q===0&&Y.generateMipmaps&&U.generateMipmap(Ht),mt.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,it=null,st=null,q=0){return I.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,I=arguments[2],Y=arguments[3],q=arguments[4]||0),Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,it,st,q)},this.initRenderTarget=function(I){Lt.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),mt.unbindTexture()},this.resetState=function(){b=0,A=0,L=null,mt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class Ya{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new Ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vh extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class dg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new k;class Uo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),o=ue(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Uo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yh extends bi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const ys=new k,Hi=new k,Vi=new k,Wi=new gt,Ms=new gt,Mh=new fe,po=new k,ws=new k,mo=new k,ll=new gt,wr=new gt,hl=new gt;class ug extends Se{constructor(t=new yh){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dg(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Uo(n,3,0,!1)),Gi.setAttribute("uv",new Uo(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Mh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Vi.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;go(po.set(-.5,-.5,0),Vi,r,Hi,s,o),go(ws.set(.5,-.5,0),Vi,r,Hi,s,o),go(mo.set(.5,.5,0),Vi,r,Hi,s,o),ll.set(0,0),wr.set(1,0),hl.set(1,1);let a=t.ray.intersectTriangle(po,ws,mo,!1,ys);if(a===null&&(go(ws.set(-.5,.5,0),Vi,r,Hi,s,o),wr.set(0,1),a=t.ray.intersectTriangle(po,mo,ws,!1,ys),a===null))return;const c=t.ray.origin.distanceTo(ys);c<t.near||c>t.far||e.push({distance:c,point:ys.clone(),uv:hn.getInterpolation(ys,po,ws,mo,ll,wr,hl,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function go(i,t,e,n,s,o){Wi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ms.x=o*Wi.x-s*Wi.y,Ms.y=s*Wi.x+o*Wi.y):Ms.copy(Wi),i.copy(t),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(Mh)}class fg extends Ge{constructor(t=null,e=1,n=1,s,o,r,a,c,l=en,d=en,f,u){super(null,r,a,c,l,d,s,o,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dl extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xi=new fe,ul=new fe,_o=[],fl=new Si,pg=new fe,Ss=new R,bs=new ds;class Jt extends R{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),fl.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(fl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),bs.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Xi),ul.multiplyMatrices(n,Xi),Ss.matrixWorld=ul,Ss.raycast(t,_o);for(let r=0,a=_o.length;r<a;r++){const c=_o[r];c.instanceId=o,c.object=this,e.push(c)}_o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fg(new Float32Array(s*this.count),s,this.count,Ba,Sn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qa extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pl=new fe,Ma=new Oo,xo=new ds,vo=new k;class wh extends Se{constructor(t=new Re,e=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=o,t.ray.intersectsSphere(xo)===!1)return;pl.copy(s).invert(),Ma.copy(t.ray).applyMatrix4(pl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let x=u,y=m;x<y;x++){const _=l.getX(x);vo.fromBufferAttribute(f,_),ml(vo,_,c,s,t,e,this)}}else{const u=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let x=u,y=m;x<y;x++)vo.fromBufferAttribute(f,x),ml(vo,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ml(i,t,e,n,s,o,r){const a=Ma.distanceSqToPoint(i);if(a<e){const c=new k;Ma.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class pe extends Ge{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,m=(r-d)/u;return(s+m)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new gt:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,s=[],o=[],r=[],a=new k,c=new fe;for(let m=0;m<=t;m++){const x=m/t;s[m]=this.getTangentAt(x,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let m=1;m<=t;m++){if(o[m]=o[m-1].clone(),r[m]=r[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Pe(s[m-1].dot(s[m]),-1,1));o[m].applyMatrix4(c.makeRotationAxis(a,x))}r[m].crossVectors(s[m],o[m])}if(e===!0){let m=Math.acos(Pe(o[0].dot(o[t]),-1,1));m/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(m=-m);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Za extends Rn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*d-m*f+this.aX,l=u*f+m*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mg extends Za{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function $a(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,f){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,m=(a-r)/d-(c-r)/(d+f)+(c-a)/f;u*=d,m*=d,s(r,a,u,m)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const yo=new k,Sr=new $a,br=new $a,Er=new $a;class gg extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(yo.subVectors(s[0],s[1]).add(s[0]),l=yo);const f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(yo.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=yo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(d),m);y<1e-4&&(y=1),x<1e-4&&(x=y),_<1e-4&&(_=y),Sr.initNonuniformCatmullRom(l.x,f.x,u.x,d.x,x,y,_),br.initNonuniformCatmullRom(l.y,f.y,u.y,d.y,x,y,_),Er.initNonuniformCatmullRom(l.z,f.z,u.z,d.z,x,y,_)}else this.curveType==="catmullrom"&&(Sr.initCatmullRom(l.x,f.x,u.x,d.x,this.tension),br.initCatmullRom(l.y,f.y,u.y,d.y,this.tension),Er.initCatmullRom(l.z,f.z,u.z,d.z,this.tension));return n.set(Sr.calc(c),br.calc(c),Er.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function _g(i,t){const e=1-i;return e*e*t}function xg(i,t){return 2*(1-i)*i*t}function vg(i,t){return i*i*t}function Ps(i,t,e,n){return _g(i,t)+xg(i,e)+vg(i,n)}function yg(i,t){const e=1-i;return e*e*e*t}function Mg(i,t){const e=1-i;return 3*e*e*i*t}function wg(i,t){return 3*(1-i)*i*i*t}function Sg(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return yg(i,t)+Mg(i,e)+wg(i,n)+Sg(i,s)}class Sh extends Rn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ls(t,s.x,o.x,r.x,a.x),Ls(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bg extends Rn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ls(t,s.x,o.x,r.x,a.x),Ls(t,s.y,o.y,r.y,a.y),Ls(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bh extends Rn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eg extends Rn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends Rn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ps(t,s.x,o.x,r.x),Ps(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tg extends Rn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ps(t,s.x,o.x,r.x),Ps(t,s.y,o.y,r.y),Ps(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(gl(a,c.x,l.x,d.x,f.x),gl(a,c.y,l.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:mg,CatmullRomCurve3:gg,CubicBezierCurve:Sh,CubicBezierCurve3:bg,EllipseCurve:Za,LineCurve:bh,LineCurve3:Eg,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:Tg,SplineCurve:Th});class Ag extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new wa[s.type]().fromJSON(s))}return this}}class No extends Ag{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bh(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Eh(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Sh(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Th(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Za(t,e,n,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ka extends Re{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,f=new k,u=new gt,m=new k,x=new k,y=new k;let _=0,h=0;for(let p=0;p<=t.length-1;p++)switch(p){case 0:_=t[p+1].x-t[p].x,h=t[p+1].y-t[p].y,m.x=h*1,m.y=-_,m.z=h*0,y.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:_=t[p+1].x-t[p].x,h=t[p+1].y-t[p].y,m.x=h*1,m.y=-_,m.z=h*0,x.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),c.push(m.x,m.y,m.z),y.copy(x)}for(let p=0;p<=e;p++){const v=n+p*d*s,g=Math.sin(v),S=Math.cos(v);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*g,f.y=t[b].y,f.z=t[b].x*S,r.push(f.x,f.y,f.z),u.x=p/e,u.y=b/(t.length-1),a.push(u.x,u.y);const A=c[3*b+0]*g,L=c[3*b+1],w=c[3*b+0]*S;l.push(A,L,w)}}for(let p=0;p<e;p++)for(let v=0;v<t.length-1;v++){const g=v+p*t.length,S=g,b=g+t.length,A=g+t.length+1,L=g+1;o.push(S,b,L),o.push(A,L,b)}this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.points,t.segments,t.phiStart,t.phiLength)}}class dn extends Ka{constructor(t=1,e=1,n=4,s=8){const o=new No;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new dn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Is extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,d=new gt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tt extends Re{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],f=[],u=[],m=[];let x=0;const y=[],_=n/2;let h=0;p(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(m,2));function p(){const g=new k,S=new k;let b=0;const A=(e-t)/n;for(let L=0;L<=o;L++){const w=[],M=L/o,C=M*(e-t)+t;for(let z=0;z<=s;z++){const T=z/s,N=T*c+a,F=Math.sin(N),P=Math.cos(N);S.x=C*F,S.y=-M*n+_,S.z=C*P,f.push(S.x,S.y,S.z),g.set(F,A,P).normalize(),u.push(g.x,g.y,g.z),m.push(T,1-M),w.push(x++)}y.push(w)}for(let L=0;L<s;L++)for(let w=0;w<o;w++){const M=y[w][L],C=y[w+1][L],z=y[w+1][L+1],T=y[w][L+1];(t>0||w!==0)&&(d.push(M,C,T),b+=3),(e>0||w!==o-1)&&(d.push(C,z,T),b+=3)}l.addGroup(h,b,0),h+=b}function v(g){const S=x,b=new gt,A=new k;let L=0;const w=g===!0?t:e,M=g===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,_*M,0),u.push(0,M,0),m.push(.5,.5),x++;const C=x;for(let z=0;z<=s;z++){const N=z/s*c+a,F=Math.cos(N),P=Math.sin(N);A.x=w*P,A.y=_*M,A.z=w*F,f.push(A.x,A.y,A.z),u.push(0,M,0),b.x=F*.5+.5,b.y=P*.5*M+.5,m.push(b.x,b.y),x++}for(let z=0;z<s;z++){const T=S+z,N=C+z;g===!0?d.push(N,N+1,T):d.push(N+1,N,T),L+=3}l.addGroup(h,L,g===!0?1:2),h+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ue extends Tt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ue(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ja extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(o.slice(),3)),this.setAttribute("uv",new re(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const v=new k,g=new k,S=new k;for(let b=0;b<e.length;b+=3)m(e[b+0],v),m(e[b+1],g),m(e[b+2],S),c(v,g,S,p)}function c(p,v,g,S){const b=S+1,A=[];for(let L=0;L<=b;L++){A[L]=[];const w=p.clone().lerp(g,L/b),M=v.clone().lerp(g,L/b),C=b-L;for(let z=0;z<=C;z++)z===0&&L===b?A[L][z]=w:A[L][z]=w.clone().lerp(M,z/C)}for(let L=0;L<b;L++)for(let w=0;w<2*(b-L)-1;w++){const M=Math.floor(w/2);w%2===0?(u(A[L][M+1]),u(A[L+1][M]),u(A[L][M])):(u(A[L][M+1]),u(A[L+1][M+1]),u(A[L+1][M]))}}function l(p){const v=new k;for(let g=0;g<o.length;g+=3)v.x=o[g+0],v.y=o[g+1],v.z=o[g+2],v.normalize().multiplyScalar(p),o[g+0]=v.x,o[g+1]=v.y,o[g+2]=v.z}function d(){const p=new k;for(let v=0;v<o.length;v+=3){p.x=o[v+0],p.y=o[v+1],p.z=o[v+2];const g=_(p)/2/Math.PI+.5,S=h(p)/Math.PI+.5;r.push(g,1-S)}x(),f()}function f(){for(let p=0;p<r.length;p+=6){const v=r[p+0],g=r[p+2],S=r[p+4],b=Math.max(v,g,S),A=Math.min(v,g,S);b>.9&&A<.1&&(v<.2&&(r[p+0]+=1),g<.2&&(r[p+2]+=1),S<.2&&(r[p+4]+=1))}}function u(p){o.push(p.x,p.y,p.z)}function m(p,v){const g=p*3;v.x=t[g+0],v.y=t[g+1],v.z=t[g+2]}function x(){const p=new k,v=new k,g=new k,S=new k,b=new gt,A=new gt,L=new gt;for(let w=0,M=0;w<o.length;w+=9,M+=6){p.set(o[w+0],o[w+1],o[w+2]),v.set(o[w+3],o[w+4],o[w+5]),g.set(o[w+6],o[w+7],o[w+8]),b.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),L.set(r[M+4],r[M+5]),S.copy(p).add(v).add(g).divideScalar(3);const C=_(S);y(b,M+0,p,C),y(A,M+2,v,C),y(L,M+4,g,C)}}function y(p,v,g,S){S<0&&p.x===1&&(r[v]=p.x-1),g.x===0&&g.z===0&&(r[v]=S/2/Math.PI+.5)}function _(p){return Math.atan2(p.z,-p.x)}function h(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.vertices,t.indices,t.radius,t.details)}}class yi extends No{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new No().fromJSON(s))}return this}}const Rg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Ah(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,d,f,u,m;if(n&&(o=Dg(i,t,o,e)),i.length>80*e){a=l=i[0],c=d=i[1];for(let x=e;x<s;x+=e)f=i[x],u=i[x+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>d&&(d=u);m=Math.max(l-a,d-c),m=m!==0?32767/m:0}return Ns(o,r,e,a,c,m,0),r}};function Ah(i,t,e,n,s){let o,r;if(s===Wg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=_l(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=_l(o,i[o],i[o+1],r);return r&&Go(r,r.next)&&(zs(r),r=r.next),r}function Mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Go(e,e.next)||be(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Bg(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Pg(i,n,s,o):Cg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zs(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Lg(Mi(i),t,e),Ns(i,t,e,n,s,o,2)):r===2&&Ig(i,t,e,n,s,o):Ns(Mi(i),t,e,n,s,o,1);break}}}function Cg(i){const t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,d=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,m=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=u&&x.y>=f&&x.y<=m&&$i(s,a,o,c,r,l,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Pg(i,t,e,n){const s=i.prev,o=i,r=i.next;if(be(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,d=s.y,f=o.y,u=r.y,m=a<c?a<l?a:l:c<l?c:l,x=d<f?d<u?d:u:f<u?f:u,y=a>c?a>l?a:l:c>l?c:l,_=d>f?d>u?d:u:f>u?f:u,h=Sa(m,x,t,e,n),p=Sa(y,_,t,e,n);let v=i.prevZ,g=i.nextZ;for(;v&&v.z>=h&&g&&g.z<=p;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=_&&v!==s&&v!==r&&$i(a,d,c,f,l,u,v.x,v.y)&&be(v.prev,v,v.next)>=0||(v=v.prevZ,g.x>=m&&g.x<=y&&g.y>=x&&g.y<=_&&g!==s&&g!==r&&$i(a,d,c,f,l,u,g.x,g.y)&&be(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;v&&v.z>=h;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=_&&v!==s&&v!==r&&$i(a,d,c,f,l,u,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;g&&g.z<=p;){if(g.x>=m&&g.x<=y&&g.y>=x&&g.y<=_&&g!==s&&g!==r&&$i(a,d,c,f,l,u,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Lg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Go(s,o)&&Rh(s,n,n.next,o)&&Fs(s,o)&&Fs(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),zs(n),zs(n.next),n=i=o),n=n.next}while(n!==i);return Mi(n)}function Ig(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Gg(r,a)){let c=Ch(r,a);r=Mi(r,r.next),c=Mi(c,c.next),Ns(r,t,e,n,s,o,0),Ns(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Dg(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Ah(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(kg(l));for(s.sort(Ug),o=0;o<s.length;o++)e=Ng(s[o],e);return e}function Ug(i,t){return i.x-t.x}function Ng(i,t){const e=Fg(i,t);if(!e)return t;const n=Ch(e,i);return Mi(n,n.next),Mi(e,e.next)}function Fg(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let d=1/0,f;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&$i(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(o-e.x),Fs(e,i)&&(f<d||f===d&&(e.x>s.x||e.x===s.x&&zg(s,e)))&&(s=e,d=f)),e=e.next;while(e!==a);return s}function zg(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function Bg(i,t,e,n){let s=i;do s.z===0&&(s.z=Sa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Sa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $i(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hg(i,t)&&(Fs(i,t)&&Fs(t,i)&&Vg(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||Go(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Go(i,t){return i.x===t.x&&i.y===t.y}function Rh(i,t,e,n){const s=wo(be(i,t,e)),o=wo(be(i,t,n)),r=wo(be(e,n,i)),a=wo(be(e,n,t));return!!(s!==o&&r!==a||s===0&&Mo(i,e,t)||o===0&&Mo(i,n,t)||r===0&&Mo(e,i,n)||a===0&&Mo(e,t,n))}function Mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function Hg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fs(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function Vg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ch(i,t){const e=new ba(i.i,i.x,i.y),n=new ba(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function _l(i,t,e,n){const s=new ba(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ba(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Wg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class jn{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return jn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];xl(t),vl(n,t);let r=t.length;e.forEach(xl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,vl(n,e[c]);const a=Rg.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function xl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Bs extends Re{constructor(t=new yi([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:m-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const h=e.extrudePath,p=e.UVGenerator!==void 0?e.UVGenerator:Xg;let v,g=!1,S,b,A,L;h&&(v=h.getSpacedPoints(d),g=!0,u=!1,S=h.computeFrenetFrames(d,!1),b=new k,A=new k,L=new k),u||(_=0,m=0,x=0,y=0);const w=a.extractPoints(l);let M=w.shape;const C=w.holes;if(!jn.isClockWise(M)){M=M.reverse();for(let nt=0,lt=C.length;nt<lt;nt++){const U=C[nt];jn.isClockWise(U)&&(C[nt]=U.reverse())}}const T=jn.triangulateShape(M,C),N=M;for(let nt=0,lt=C.length;nt<lt;nt++){const U=C[nt];M=M.concat(U)}function F(nt,lt,U){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(lt,U)}const P=M.length,O=T.length;function B(nt,lt,U){let ut,at,xt;const mt=nt.x-lt.x,Bt=nt.y-lt.y,Lt=U.x-nt.x,D=U.y-nt.y,E=mt*mt+Bt*Bt,Z=mt*D-Bt*Lt;if(Math.abs(Z)>Number.EPSILON){const J=Math.sqrt(E),ot=Math.sqrt(Lt*Lt+D*D),et=lt.x-Bt/J,bt=lt.y+mt/J,wt=U.x-D/ot,At=U.y+Lt/ot,qt=((wt-et)*D-(At-bt)*Lt)/(mt*D-Bt*Lt);ut=et+mt*qt-nt.x,at=bt+Bt*qt-nt.y;const vt=ut*ut+at*at;if(vt<=2)return new gt(ut,at);xt=Math.sqrt(vt/2)}else{let J=!1;mt>Number.EPSILON?Lt>Number.EPSILON&&(J=!0):mt<-Number.EPSILON?Lt<-Number.EPSILON&&(J=!0):Math.sign(Bt)===Math.sign(D)&&(J=!0),J?(ut=-Bt,at=mt,xt=Math.sqrt(E)):(ut=mt,at=Bt,xt=Math.sqrt(E/2))}return new gt(ut/xt,at/xt)}const G=[];for(let nt=0,lt=N.length,U=lt-1,ut=nt+1;nt<lt;nt++,U++,ut++)U===lt&&(U=0),ut===lt&&(ut=0),G[nt]=B(N[nt],N[U],N[ut]);const j=[];let $,rt=G.concat();for(let nt=0,lt=C.length;nt<lt;nt++){const U=C[nt];$=[];for(let ut=0,at=U.length,xt=at-1,mt=ut+1;ut<at;ut++,xt++,mt++)xt===at&&(xt=0),mt===at&&(mt=0),$[ut]=B(U[ut],U[xt],U[mt]);j.push($),rt=rt.concat($)}for(let nt=0;nt<_;nt++){const lt=nt/_,U=m*Math.cos(lt*Math.PI/2),ut=x*Math.sin(lt*Math.PI/2)+y;for(let at=0,xt=N.length;at<xt;at++){const mt=F(N[at],G[at],ut);ct(mt.x,mt.y,-U)}for(let at=0,xt=C.length;at<xt;at++){const mt=C[at];$=j[at];for(let Bt=0,Lt=mt.length;Bt<Lt;Bt++){const D=F(mt[Bt],$[Bt],ut);ct(D.x,D.y,-U)}}}const _t=x+y;for(let nt=0;nt<P;nt++){const lt=u?F(M[nt],rt[nt],_t):M[nt];g?(A.copy(S.normals[0]).multiplyScalar(lt.x),b.copy(S.binormals[0]).multiplyScalar(lt.y),L.copy(v[0]).add(A).add(b),ct(L.x,L.y,L.z)):ct(lt.x,lt.y,0)}for(let nt=1;nt<=d;nt++)for(let lt=0;lt<P;lt++){const U=u?F(M[lt],rt[lt],_t):M[lt];g?(A.copy(S.normals[nt]).multiplyScalar(U.x),b.copy(S.binormals[nt]).multiplyScalar(U.y),L.copy(v[nt]).add(A).add(b),ct(L.x,L.y,L.z)):ct(U.x,U.y,f/d*nt)}for(let nt=_-1;nt>=0;nt--){const lt=nt/_,U=m*Math.cos(lt*Math.PI/2),ut=x*Math.sin(lt*Math.PI/2)+y;for(let at=0,xt=N.length;at<xt;at++){const mt=F(N[at],G[at],ut);ct(mt.x,mt.y,f+U)}for(let at=0,xt=C.length;at<xt;at++){const mt=C[at];$=j[at];for(let Bt=0,Lt=mt.length;Bt<Lt;Bt++){const D=F(mt[Bt],$[Bt],ut);g?ct(D.x,D.y+v[d-1].y,v[d-1].x+U):ct(D.x,D.y,f+U)}}}X(),K();function X(){const nt=s.length/3;if(u){let lt=0,U=P*lt;for(let ut=0;ut<O;ut++){const at=T[ut];pt(at[2]+U,at[1]+U,at[0]+U)}lt=d+_*2,U=P*lt;for(let ut=0;ut<O;ut++){const at=T[ut];pt(at[0]+U,at[1]+U,at[2]+U)}}else{for(let lt=0;lt<O;lt++){const U=T[lt];pt(U[2],U[1],U[0])}for(let lt=0;lt<O;lt++){const U=T[lt];pt(U[0]+P*d,U[1]+P*d,U[2]+P*d)}}n.addGroup(nt,s.length/3-nt,0)}function K(){const nt=s.length/3;let lt=0;Q(N,lt),lt+=N.length;for(let U=0,ut=C.length;U<ut;U++){const at=C[U];Q(at,lt),lt+=at.length}n.addGroup(nt,s.length/3-nt,1)}function Q(nt,lt){let U=nt.length;for(;--U>=0;){const ut=U;let at=U-1;at<0&&(at=nt.length-1);for(let xt=0,mt=d+_*2;xt<mt;xt++){const Bt=P*xt,Lt=P*(xt+1),D=lt+ut+Bt,E=lt+at+Bt,Z=lt+at+Lt,J=lt+ut+Lt;Rt(D,E,Z,J)}}}function ct(nt,lt,U){c.push(nt),c.push(lt),c.push(U)}function pt(nt,lt,U){tt(nt),tt(lt),tt(U);const ut=s.length/3,at=p.generateTopUV(n,s,ut-3,ut-2,ut-1);Mt(at[0]),Mt(at[1]),Mt(at[2])}function Rt(nt,lt,U,ut){tt(nt),tt(lt),tt(ut),tt(lt),tt(U),tt(ut);const at=s.length/3,xt=p.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Mt(xt[0]),Mt(xt[1]),Mt(xt[3]),Mt(xt[1]),Mt(xt[2]),Mt(xt[3])}function tt(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Mt(nt){o.push(nt.x),o.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yg(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wa[s.type]().fromJSON(s)),new Bs(n,t.options)}}const Xg={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new gt(o,r),new gt(a,c),new gt(l,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],f=t[n*3+2],u=t[s*3],m=t[s*3+1],x=t[s*3+2],y=t[o*3],_=t[o*3+1],h=t[o*3+2];return Math.abs(a-d)<Math.abs(r-l)?[new gt(r,1-c),new gt(l,1-f),new gt(u,1-x),new gt(y,1-h)]:[new gt(a,1-c),new gt(d,1-f),new gt(m,1-x),new gt(_,1-h)]}};function Yg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class cn extends ja{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cn(t.radius,t.detail)}}class Ho extends Re{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let f=t;const u=(e-t)/s,m=new k,x=new gt;for(let y=0;y<=s;y++){for(let _=0;_<=n;_++){const h=o+_/n*r;m.x=f*Math.cos(h),m.y=f*Math.sin(h),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,d.push(x.x,x.y)}f+=u}for(let y=0;y<s;y++){const _=y*(n+1);for(let h=0;h<n;h++){const p=h+_,v=p,g=p+n+1,S=p+n+2,b=p+1;a.push(v,g,b),a.push(g,S,b)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Os extends Re{constructor(t=new yi([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let d=0;d<t.length;d++)l(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(r,2));function l(d){const f=s.length/3,u=d.extractPoints(e);let m=u.shape;const x=u.holes;jn.isClockWise(m)===!1&&(m=m.reverse());for(let _=0,h=x.length;_<h;_++){const p=x[_];jn.isClockWise(p)===!0&&(x[_]=p.reverse())}const y=jn.triangulateShape(m,x);for(let _=0,h=x.length;_<h;_++){const p=x[_];m=m.concat(p)}for(let _=0,h=m.length;_<h;_++){const p=m[_];s.push(p.x,p.y,0),o.push(0,0,1),r.push(p.x,p.y)}for(let _=0,h=y.length;_<h;_++){const p=y[_],v=p[0]+f,g=p[1]+f,S=p[2]+f;n.push(v,g,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return qg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Os(n,t.curveSegments)}}function qg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ne extends Re{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],f=new k,u=new k,m=[],x=[],y=[],_=[];for(let h=0;h<=n;h++){const p=[],v=h/n;let g=0;h===0&&r===0?g=.5/e:h===n&&c===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){const b=S/e;f.x=-t*Math.cos(s+b*o)*Math.sin(r+v*a),f.y=t*Math.cos(r+v*a),f.z=t*Math.sin(s+b*o)*Math.sin(r+v*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),_.push(b+g,1-v),p.push(l++)}d.push(p)}for(let h=0;h<n;h++)for(let p=0;p<e;p++){const v=d[h][p+1],g=d[h][p],S=d[h+1][p],b=d[h+1][p+1];(h!==0||r>0)&&m.push(v,g,b),(h!==n-1||c<Math.PI)&&m.push(g,S,b)}this.setIndex(m),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gi extends Re{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new k,f=new k,u=new k;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){const y=x/s*o,_=m/n*Math.PI*2;f.x=(t+e*Math.cos(_))*Math.cos(y),f.y=(t+e*Math.cos(_))*Math.sin(y),f.z=e*Math.sin(_),a.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){const y=(s+1)*m+x-1,_=(s+1)*(m-1)+x-1,h=(s+1)*(m-1)+x,p=(s+1)*m+x;r.push(y,_,p),r.push(_,h,p)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class H extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ph extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Zg extends Ph{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tr=new fe,yl=new k,Ml=new k;class $g{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(yl),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),Tr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Kg extends $g{constructor(){super(new fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jg extends Ph{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Kg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wl(){return performance.now()}const Sl=new fe;class Qg{constructor(t,e,n=0,s=1/0){this.ray=new Oo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sl),this}intersectObject(t,e=!0,n=[]){return Ea(t,this,n,e),n.sort(bl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Ea(t[s],this,n,e);return n.sort(bl),n}}function bl(i,t){return i.distance-t.distance}function Ea(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Ea(o[r],t,e,!0)}}class El{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class t2 extends wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ua}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ua);const Lh={meta:{schoolName:"天津商业大学（北辰主校区）",enName:"Tianjin University of Commerce",address:"天津市北辰区光荣道409号",motto:"笃学 弘毅 明德 济世",worldBounds:{minX:-590,maxX:835,minZ:-500,maxZ:550},spawnPoint:{x:766,z:-2.5,rotY:-1.5707963267948966}},gates:[{id:"gate_main",name:"主校门（光荣道409号迎宾门）",x:730,z:0,rotY:0,type:"main_2018",desc:"2018年落成的新主校门：高耸的米白风帆弧形石塔镶嵌天商校徽与毛体校名，底部镌刻百商浮雕，横跨现代极简门楣。"},{id:"gate_east",name:"东门",x:752,z:-160,rotY:0,type:"east_steel",desc:"香樟路东端校门，采用经典不锈钢多排悬挑圆管顶棚与竖向校名牌设计。"},{id:"gate_west",name:"西门",x:-514,z:0,rotY:3.141592653589793,type:"west_modern",desc:"中央迎宾大道西端出入口，紧邻综合体育馆与96号FIU国际教育交流大楼。"}],plazas:[{id:"plaza_central_ring",name:"中心双子湖环岛广场（喷泉景观）",x:0,z:0,outerR:40,innerR:25,hasFountain:!0},{id:"plaza_west_ring",name:"北湖西岸圆形观景广场",x:-244,z:-104,outerR:28,innerR:17,hasFountain:!1},{id:"plaza_main_gate",name:"主校门迎宾广场",x:716,z:0,outerR:22,innerR:0,hasFountain:!1}],stadiums:[{id:"stadium_north",name:"北区标准田径运动场",x:148,z:-300,w:92,d:182},{id:"stadium_south",name:"南区中心田径运动场",x:288,z:108,w:88,d:178}],courts:[{id:"courts_north",name:"北区综合篮球/网球场",x:166,z:-156,w:42,d:68}],lakes:[{id:"water_north_lake",name:"北湖（双子湖·北湖）",x:-114.8,z:-117.8,hasFountain:!0,polygon:[[-204.2,-126.6],[-199,-143.4],[-198.4,-162.6],[-194.4,-183],[-181.2,-198.6],[-164.2,-210.2],[-145.2,-218],[-125,-221.2],[-105.2,-215.6],[-87.2,-208.6],[-64.8,-211.2],[-43.4,-204.8],[-29,-188.2],[-26,-165.2],[-27.4,-144.4],[-28.8,-126.2],[-22.8,-108.8],[-17.8,-88.4],[-13.6,-63.6],[-25.6,-44.6],[-46.8,-35],[-65.6,-25.6],[-86.6,-25],[-106,-28.8],[-123.2,-32.4],[-142.8,-25.6],[-165.6,-23],[-186.4,-30.6],[-202.8,-45.6],[-211,-66.4],[-215.4,-87.4],[-209.2,-108.4]]},{id:"water_south_lake",name:"南湖（双子湖·南湖）",x:-91.4,z:72.4,hasFountain:!1,polygon:[[-197.4,62],[-196.8,40.4],[-174.2,28.2],[-140.8,31.8],[-123.2,33.6],[-111.6,34.6],[-102.8,34.8],[-95,35.6],[-87.8,35.8],[-80.2,35.2],[-71,34.2],[-59.2,33.2],[-44.8,34.2],[-35,42.2],[-28.8,53.4],[-27.8,66.2],[-19,79.6],[-13.8,96],[-12.8,114.4],[-21.4,129.8],[-56,115.6],[-69.2,113.8],[-78.4,115],[-86.6,121.8],[-96.6,126.2],[-106.4,121.8],[-115,116.6],[-118.8,105.8],[-115.8,92.4],[-117.8,86.4],[-121.6,81.6],[-189.6,82]]},{id:"water_youth_lake",name:"青年湖",x:276.6,z:-256.8,hasFountain:!0,polygon:[[225.4,-261.8],[224.8,-272.6],[223.2,-285.4],[223.2,-300.6],[231.8,-311.4],[245.4,-315.2],[259.2,-313.8],[271.4,-310.4],[281.8,-310.6],[292.4,-308.8],[294,-289.2],[303.8,-290],[319.2,-291.8],[343.8,-292.6],[350.8,-279.4],[336.8,-262.8],[332.8,-251.2],[333.2,-239.6],[329.2,-228.6],[321.6,-220],[313.8,-211.4],[304.2,-205],[293.6,-200.4],[282.4,-197.2],[270.8,-198.2],[261,-205.2],[253.6,-213.8],[238.2,-210.2],[228.6,-217.4],[223.4,-228.4],[224.2,-241],[225.4,-251.8]]},{id:"water_south_pond",name:"南区生态塘",x:279,z:252.2,hasFountain:!1,polygon:[[225.6,247],[228.4,236.8],[235.4,229],[245.2,224.4],[254.2,222],[262.2,220.8],[269,219],[275.6,218.2],[282.4,217.8],[289.6,217.2],[298,216.8],[308.2,216.6],[317.4,220.6],[324.8,227.6],[329,237],[332.2,247],[332.4,257.4],[329,267.4],[324,276.2],[316,282.6],[305.4,284.4],[297,285.8],[289,285],[282.2,284.2],[275.8,284.2],[269,285],[261,285.8],[250.8,286.6],[240.8,283.6],[231.8,277.4],[226.6,268],[223.8,257.6]]},{id:"water_south_cove",name:"南湖西湾",x:-159.2,z:98.4,hasFountain:!1,polygon:[[-185.8,95.8],[-180,92],[-177.4,88.6],[-174.2,86.2],[-171.4,83.6],[-169.6,78.8],[-166,76],[-161.6,73.6],[-156.8,74],[-151.6,73.4],[-147,75.4],[-143,78.8],[-139.4,82.2],[-136,86],[-132.4,90.2],[-131.8,95.6],[-131.8,101],[-132.6,106.4],[-136.4,110.6],[-140,114],[-145.4,115.2],[-150.6,114.4],[-154.4,114.2],[-157.4,116],[-161.2,118.2],[-166,120.8],[-172.4,123],[-178.2,121.6],[-182.4,117.4],[-185.8,112.6],[-188.2,107.2],[-188.4,101.2]]},{id:"water_east_pond",name:"东区北塘",x:672.2,z:-288,hasFountain:!1,polygon:[[658,-289.4],[658,-292.2],[659.4,-294.8],[661.2,-297],[663,-299.2],[665,-301.6],[668,-302],[670.8,-302.2],[673.6,-302],[676.4,-301.8],[679.4,-301.4],[682,-300],[684.2,-297.8],[685.4,-295],[686,-292.2],[686,-289.4],[686,-286.6],[686,-283.8],[685.4,-281],[684.2,-278.2],[682,-276],[679.4,-274.6],[676.4,-274.2],[673.6,-274],[670.8,-273.8],[668,-274],[665,-274.4],[663,-276.8],[661.2,-279],[659.4,-281.2],[658,-283.8],[658,-286.6]]}],lawns:[{id:"lawn_0",x:389,z:-448.6,polygon:[[217,-471.2],[230.4,-514.2],[292.6,-522.6],[346.6,-503.8],[369.8,-494.8],[383.4,-491],[394,-486.8],[404,-484.8],[415.8,-483.6],[432.2,-481.8],[464.6,-480],[554.6,-470.4],[689.6,-409],[518.2,-395],[446.8,-404.2],[419.8,-408.4],[405.2,-409.6],[394,-411.2],[384,-411.2],[372.8,-409.6],[358.2,-408.4],[331.2,-404.2],[259.8,-395],[216,-425.8]]},{id:"lawn_1",x:-73.2,z:98,polygon:[[-221.6,78.4],[-233.4,31.6],[-206,-4],[-145,4.4],[-110,9.2],[-84.4,12.2],[-61.8,12.2],[-39.6,17],[-25.2,35.6],[34.6,15.4],[45.4,49],[40.4,83],[40.4,113],[45.4,147],[42.4,186.6],[9.2,205.2],[-34,192.8],[-60.8,192],[-80.2,151],[-96,153],[-112.2,149],[-132.8,143.8],[-191,146.8],[-218.8,117.2]]},{id:"lawn_2",x:-169,z:-348.6,polygon:[[-296,-365.4],[-250.4,-382.4],[-212.2,-381.8],[-194.2,-381.4],[-182.6,-381.6],[-173.4,-381.8],[-164.6,-382.4],[-153.6,-385.8],[-137,-390.4],[-103.8,-398.6],[-51.4,-397.4],[-45,-365],[-44,-332.2],[-89.6,-315.6],[-127.6,-316.8],[-145,-317.2],[-155.6,-316.2],[-164.6,-315.6],[-173.6,-313.2],[-185.2,-309.6],[-201.6,-306.2],[-236,-297.2],[-282,-301.8],[-291.2,-332.6]]},{id:"lawn_4",x:-165,z:-255,polygon:[[-277.2,-269.8],[-238.8,-285.6],[-201,-282.6],[-186.6,-283],[-176.8,-283.6],[-168.8,-284.6],[-160.8,-286.6],[-149.8,-291.8],[-128.8,-302.2],[-90.8,-312],[-63.8,-296.8],[-55,-269.4],[-56.8,-240.8],[-76,-218.2],[-119.8,-220.4],[-141.8,-224.8],[-153.2,-226.4],[-161.6,-229.8],[-168.4,-229.8],[-176.8,-226.4],[-189.2,-223.6],[-239.2,-198],[-272,-210.6],[-280.6,-239.8]]},{id:"lawn_6",x:30,z:-346.4,polygon:[[-27.2,-354],[-33.6,-372.8],[-31.8,-393.8],[-12,-401.2],[7.6,-400.6],[23,-399],[37.2,-401.4],[53.6,-403.2],[76.4,-406.8],[90.4,-392.8],[86.8,-370],[85.2,-353.6],[85.4,-339.2],[87.2,-322.6],[89.6,-300.6],[75.8,-286.6],[53.8,-289],[37.4,-290.8],[22.6,-290.8],[6.2,-289],[-14.2,-288.8],[-25.2,-304],[-24.8,-323.8],[-25.6,-339]]},{id:"lawn_7",x:393.6,z:387.6,polygon:[[353.2,382.2],[352,370.4],[350.2,354.4],[349,329.6],[366.8,322.8],[385.4,324.6],[402,324.4],[420.6,322.4],[437.2,330.8],[434,356.6],[431.8,371.8],[431,382.6],[430.6,392.4],[432.2,403.6],[433.4,418],[440.2,448.4],[425,463.4],[402.6,455.4],[385.8,447.6],[370.6,443.2],[355.6,437.2],[349.8,421.2],[351.6,405],[353,393]]},{id:"lawn_8",x:-95.4,z:287.2,polygon:[[-246.8,267.2],[-238,228.2],[-138.2,254.4],[-111.6,266],[-102,271],[-97.2,273.8],[-93.6,273.6],[-90.6,275.8],[-86.4,275.6],[-81.2,276.2],[-74.6,278.6],[-54.4,281.8],[47.6,306],[45.4,345.6],[-50,322],[-79.8,307.6],[-88,305],[-93.4,302.2],[-97.2,300.2],[-99.8,298],[-103.8,298.2],[-109,297.6],[-115.4,295.6],[-133.6,292.2]]},{id:"lawn_9",x:471,z:112.8,polygon:[[431.4,107.6],[430.2,95.8],[432.6,83.2],[445.2,79.2],[457.6,80.2],[466.8,81.4],[475.2,81.4],[484.4,80.2],[496.8,79.2],[510.8,82.2],[511.8,95.8],[510.6,107.6],[510.8,118],[512,129.8],[511,143.4],[497.8,147.6],[484.6,145.6],[475.2,144.6],[466.8,144.6],[457.4,145.6],[444.2,147.6],[432.4,142.4],[430,129.8],[431.2,118]]},{id:"lawn_10",x:149,z:-28,polygon:[[92.8,-35.4],[95,-50.4],[118.4,-51.4],[132.2,-49.8],[140.2,-49],[146.4,-48.4],[151.6,-48.4],[157.8,-49],[165.8,-49.8],[179.6,-51.4],[203,-50.4],[205.2,-35.4],[205.2,-20.6],[203,-5.6],[179.6,-4.6],[165.8,-6.2],[157.8,-7],[151.6,-7.6],[146.4,-7.6],[140.2,-7],[132.2,-6.2],[118.4,-4.6],[95,-5.6],[92.8,-20.6]]},{id:"lawn_11",x:563,z:-181,polygon:[[504.6,-188.6],[508,-203.8],[534.2,-203.2],[546.6,-202.4],[555,-200.4],[560.4,-200.4],[565.6,-200.4],[571,-200.4],[578.6,-201.2],[591.8,-203.2],[618,-203.8],[621.4,-188.6],[621.4,-173.4],[618,-158.2],[591.8,-158.8],[579.4,-159.6],[571,-161.6],[565.6,-161.6],[560.4,-161.6],[555,-161.6],[547.4,-160.8],[534.2,-158.8],[512.2,-160],[505,-173.4]]},{id:"lawn_12",x:614.6,z:287.6,polygon:[[589.6,284.4],[588.6,276.8],[587.6,266.8],[587.2,252],[598.2,248],[609.6,249.4],[619.6,249.2],[631.2,247.6],[646.8,245.6],[659,253.6],[649.4,273.2],[642.4,284],[639.8,291],[635.8,296.4],[633.6,302.2],[630.4,308.4],[628.2,320.6],[621.2,337.6],[607.8,340],[593.2,339.4],[584.8,326.4],[587.2,308.6],[589.2,298.2],[589.4,291]]},{id:"lawn_13",x:89,z:158,polygon:[[53.4,153.4],[51.8,142.6],[54.4,131.4],[65.4,127.2],[76.8,128.6],[85.2,129.4],[92.8,129.4],[101.2,128.6],[112.6,127.2],[123.6,131.4],[126.2,142.6],[124.6,153.4],[124.6,162.6],[126.2,173.4],[123.6,184.6],[112.6,188.8],[101.2,187.4],[92.8,186.6],[85.2,186.6],[76.8,187.4],[65.4,188.8],[54.4,184.6],[51.8,173.4],[53.4,162.6]]},{id:"lawn_14",x:-126.8,z:-25.2,polygon:[[-217.4,-37.2],[-218.2,-63],[-134.6,-31.2],[-132,-32],[-129.6,-32.2],[-127.8,-32],[-126,-32],[-124,-32],[-121.8,-31.8],[-120.2,-30.2],[-110.6,-31.8],[-15.6,-39.8],[-36.8,-13.4],[-80,-5.8],[-105.8,-9.2],[-115.6,-10.6],[-121.2,-11.4],[-125,-11.8],[-128.6,-11.8],[-132.6,-11.4],[-137.4,-11.4],[-146.6,-10],[-173.8,-5.8],[-219.2,-13]]},{id:"lawn_15",x:166,z:158,polygon:[[131.4,153.4],[130.4,143.2],[132,132],[141.8,126.6],[153.6,128.2],[162.2,129.6],[169.8,129.6],[178.4,128.2],[189.2,127.6],[200,132],[201.6,143.2],[200.6,153.4],[200.6,162.6],[201.6,172.8],[201,184.8],[190.2,189.4],[178.4,187.8],[169.8,186.4],[162.2,186.4],[153.6,187.8],[142.8,188.4],[131,184.8],[130.4,172.8],[131.4,162.6]]},{id:"lawn_16",x:117.4,z:335.6,polygon:[[56,327.6],[83.6,321.6],[97.2,320.2],[104,318.2],[110,318],[115,317.8],[120,315.6],[126.6,313.4],[137.2,309.6],[154.6,307],[166.8,315],[171.2,328.6],[167.8,342.2],[164.4,355],[145.8,357.4],[125.6,346.4],[121,344.4],[118.4,344],[116,346],[106,363],[97.6,361.4],[86.4,359.4],[66.4,356.8],[55.2,343.8]]},{id:"lawn_17",x:671.2,z:-286.6,polygon:[[646.2,-289.8],[648.8,-296],[651.6,-301.6],[653.2,-310],[657.8,-319.2],[664,-341.6],[679.2,-347.6],[684.2,-318],[692.8,-314.8],[701.8,-310.2],[718,-306],[728.2,-294.2],[722,-280],[695.4,-276.6],[689.2,-272.8],[684,-270],[681,-263],[676.6,-246],[665.8,-245.4],[653.4,-243.4],[637.6,-243],[629.8,-254.8],[636,-272],[641.6,-282.6]]},{id:"lawn_18",x:-326,z:187.6,polygon:[[-349.8,184.4],[-347.6,178.6],[-347.2,171.4],[-347,160.2],[-342.6,147.6],[-331.8,143.2],[-321.6,154.2],[-315.8,162.8],[-310.4,167.2],[-305.4,171.8],[-299.2,176.4],[-292.2,183.2],[-279.2,193.8],[-282,205.8],[-291,214.4],[-313.8,203.6],[-320.8,200.4],[-324.6,198],[-327.4,198],[-339.8,221],[-350.2,219.2],[-363.2,216.2],[-373.2,207.2],[-354.4,191.4]]},{id:"lawn_19",x:361.2,z:-243.2,polygon:[[341.6,-245.8],[339.2,-252.4],[340.6,-259],[345.2,-264.2],[350.4,-269.4],[356.4,-279.8],[366.8,-285],[380.8,-290.6],[393,-284.6],[390.2,-265.4],[389.4,-255],[388.6,-246.8],[388,-239.6],[371.6,-238.8],[365.8,-239.6],[391.2,-204.2],[380.2,-197.2],[367.2,-198.4],[355,-195.8],[342.4,-197.8],[331.8,-204.8],[326.2,-216.2],[341.6,-235],[342.2,-240.6]]},{id:"lawn_20",x:162,z:-146,polygon:[[137.4,-149.2],[137.2,-156.2],[136.2,-165.8],[138.6,-176.4],[149,-177.4],[158,-176.8],[166,-176.8],[175,-177.4],[184.6,-175.6],[189,-166.6],[186.8,-156.2],[186.6,-149.2],[186.6,-142.8],[186.8,-135.8],[187.8,-126.2],[184.6,-116.4],[175,-114.6],[166,-115.2],[158,-115.2],[149,-114.6],[138.6,-115.6],[135,-125.4],[137.2,-135.8],[137.4,-142.8]]},{id:"lawn_21",x:493.4,z:-359.2,polygon:[[463.4,-363.2],[462.2,-372.2],[460.8,-384.2],[462.4,-399.6],[474.8,-404.2],[491.6,-372.4],[495.2,-372.2],[499,-372.6],[504.4,-373.4],[512.6,-374],[529.2,-374],[530.8,-364.2],[530.8,-354.2],[531.6,-343.4],[527,-333.4],[511.4,-335.8],[502.4,-337.4],[496.2,-337.6],[490.6,-337.6],[484.2,-337],[476,-336.4],[465.6,-337.8],[462.8,-346.6],[463.4,-355.2]]},{id:"lawn_22",x:657,z:-198.6,polygon:[[635.6,-201.4],[635,-207.8],[634.4,-216],[632,-231.2],[641.6,-235.8],[652.2,-234.8],[660.2,-222.4],[667.2,-223.4],[676.2,-223.6],[679.6,-216],[679,-207.8],[678.4,-201.4],[678.4,-195.8],[685.4,-186.8],[687,-175.6],[679.2,-169.6],[668.6,-170.4],[660.6,-171.4],[653.4,-171.4],[645.4,-170.4],[635.6,-170.8],[633.6,-180.6],[635.2,-189.6],[635.6,-195.8]]},{id:"lawn_23",x:196.6,z:348.4,polygon:[[177.6,346],[175.2,339.6],[177,333.4],[177.6,323.6],[182.6,314.6],[191.6,310],[201.6,311.2],[211.8,311.8],[215.2,324.2],[213.4,335.6],[212.8,341.6],[212,346.4],[212.2,350.4],[212.4,355],[212.8,361],[214.8,372.2],[213.6,389.4],[202,388.8],[191.6,385.6],[182.8,381.6],[179,371.2],[180.8,360.6],[180.4,355.2],[178,350.8]]},{id:"lawn_24",x:478.4,z:-294.8,polygon:[[465.8,-296.4],[463.6,-301],[454,-313.6],[456,-324],[465.6,-325.8],[474.4,-324.4],[482.4,-324.8],[491,-325.4],[499.2,-321.8],[500.2,-311.6],[499.2,-303.4],[498.6,-297.4],[498.4,-292.2],[499,-286.2],[500,-278.2],[499.6,-267.2],[491,-264.6],[482.2,-265.2],[474.6,-265.6],[465.8,-264.2],[456.2,-265.8],[454.2,-276.2],[454.6,-285],[465.8,-293.2]]},{id:"lawn_25",x:420.6,z:-294.8,polygon:[[403.8,-297],[403,-302],[402.8,-308.6],[401.2,-320],[408.2,-325],[416.6,-324.4],[424.6,-324.6],[433.2,-325.2],[442,-322.6],[442.2,-311.4],[430.6,-299],[430,-296],[430,-293.6],[432,-290],[442,-278.4],[441.8,-267.2],[433,-264.6],[424.4,-265.4],[416.8,-265.6],[407.8,-264],[401.4,-269.8],[403,-281.2],[403.2,-287.6],[404,-292.6]]},{id:"lawn_26",x:577.8,z:-140,polygon:[[541.4,-144.8],[543.4,-154.2],[559.4,-154],[567.6,-153.4],[572.6,-152.4],[576.2,-152],[579.4,-152],[583,-152.4],[587.4,-152.4],[596.4,-154.4],[611.2,-153.8],[614.6,-144.8],[614.6,-135.2],[612.4,-125.6],[596.4,-125.6],[587.4,-127.6],[583,-127.6],[579.4,-128],[576.2,-128],[572.6,-127.6],[567.6,-126.6],[559.4,-126],[543,-125.6],[541.4,-135.2]]},{id:"lawn_27",x:-329.2,z:-222.4,polygon:[[-344.4,-224.4],[-342.2,-227.8],[-340.6,-231.2],[-338,-234],[-335.4,-237.4],[-332,-243.8],[-325.2,-252.6],[-314.6,-257.4],[-307.8,-250.4],[-303.8,-241.8],[-301.2,-234],[-307.4,-225.2],[-318,-221],[-319.6,-218.4],[-321.6,-216.6],[-323.2,-214.6],[-324.8,-211.6],[-325.2,-192],[-333.2,-191.6],[-341.4,-192.8],[-349.6,-195.8],[-358.2,-200.2],[-354.8,-211.8],[-348.4,-219.8]]},{id:"lawn_28",x:-215.8,z:-190.2,polygon:[[-251.8,-195],[-239.2,-200],[-227.2,-199],[-222.8,-199.4],[-219.8,-200],[-217.4,-202.2],[-214,-204],[-208,-209],[-197,-214.6],[-190,-210],[-186.2,-202.4],[-189.6,-193.6],[-199.6,-188],[-199.4,-183.4],[-199,-177.2],[-198.2,-167.2],[-204.4,-162.8],[-212.6,-165.6],[-217.6,-176.2],[-220,-180],[-223.8,-179.8],[-231,-178.6],[-244.8,-178.2],[-253.6,-185.2]]},{id:"lawn_29",x:563,z:-352.8,polygon:[[539.6,-355.8],[538.4,-363],[542.4,-368.6],[550,-369.8],[556.6,-368.2],[561,-368.2],[565,-368.2],[569.4,-368.2],[576,-369.8],[583.6,-368.6],[587.6,-363],[586.4,-355.8],[586.2,-349.8],[587.4,-342.8],[584.6,-336.2],[575,-337.2],[569.2,-337.6],[565,-337.8],[561,-337.8],[556.8,-337.6],[551,-337.2],[541.4,-336.2],[538.6,-342.8],[539.8,-349.8]]},{id:"lawn_30",x:512.4,z:-138.2,polygon:[[485.6,-141.8],[485.6,-149.2],[491.6,-154.2],[506.2,-146.2],[509,-146.4],[511,-148.2],[514.2,-152.4],[518.4,-152.8],[524.2,-153.6],[532.8,-153.8],[538.4,-149],[538.4,-141.6],[538.6,-134.8],[537.8,-127.6],[530.8,-124.2],[522.6,-124.8],[517.6,-125.8],[514,-126],[510.8,-125.8],[507.2,-125.4],[502.6,-125.4],[493.6,-123.8],[486.2,-127.4],[485.6,-134.6]]},{id:"lawn_31",x:324.2,z:390,polygon:[[322,389.8],[310,384.2],[301.6,372.6],[306,366.4],[313.8,364.8],[319.2,351.4],[329.4,350],[338.4,355.6],[335.6,375.2],[334.2,382.2],[334,386],[334.2,388.6],[334.2,391.4],[334,394],[334.2,397.8],[335.6,404.8],[338.4,424.4],[329.4,429],[319.4,425.8],[310.8,422.4],[300.8,420.4],[291.4,415.2],[305,398],[312.8,391.4]]}],roads:[{id:"road_central_west",name:"中央迎宾大道（西段）",width:16,points:[[-514,0],[-370,0],[-40,0]]},{id:"road_central_east",name:"中央迎宾大道（东段）",width:18,points:[[40,0],[216,0],[360,0],[516,0],[730,0]]},{id:"road_west_outer",name:"西环外路",width:12,points:[[-450,-340],[-490,-160],[-514,0],[-530,130]]},{id:"road_west_inner",name:"西区体育馆大道",width:14,points:[[-330,-350],[-370,-190],[-370,-110],[-370,0],[-370,70],[-210,210],[64,316]]},{id:"road_north_lake_loop",name:"北湖环湖路",width:11,points:[[-370,-190],[-270,-280],[-20,-290],[0,-44]]},{id:"road_west_plaza_link",name:"北湖西观景道",width:11,points:[[-370,-116],[-274,-104]]},{id:"road_south_lake_east",name:"白杨西路（新图西道）",width:12,points:[[32,24],[44,190],[64,316],[216,350]]},{id:"road_shiliu",name:"石榴路",width:11,points:[[88,-400],[88,-240],[88,-44],[40,-16]]},{id:"road_baiyang",name:"白杨路",width:14,points:[[208,-400],[208,-190],[208,0],[216,210],[216,370]]},{id:"road_taoli",name:"桃李路",width:11,points:[[396,-400],[396,-320],[396,-190],[396,-90],[360,-90],[360,0],[350,210],[350,350]]},{id:"road_zhongyang_mid",name:"中区学院路",width:11,points:[[466,-400],[466,-270],[466,-130],[466,-84],[466,0]]},{id:"road_nanqu_mid",name:"南区学府路",width:11,points:[[516,0],[516,150],[516,310],[436,310],[436,450]]},{id:"road_haitang",name:"海棠路",width:11,points:[[612,-390],[612,-270],[612,-160],[600,-80],[584,0],[584,150],[584,310]]},{id:"road_dongmen_inner",name:"东区东内环路",width:11,points:[[670,-370],[644,-270],[644,-160],[644,-84],[644,0]]},{id:"road_east_gate_outer",name:"东门至主校门迎宾外道",width:14,points:[[752,-160],[730,0],[712,156]]},{id:"road_yingchun",name:"迎春路",width:12,points:[[208,-320],[396,-320],[466,-320],[612,-320],[664,-320]]},{id:"road_qingnian_south",name:"青年湖南路",width:10,points:[[208,-190],[396,-190],[466,-190],[612,-190]]},{id:"road_xiangzhang",name:"香樟路（东门大道）",width:14,points:[[612,-160],[644,-160],[756,-160]]},{id:"road_dorm_north",name:"北区公寓横路",width:10,points:[[88,-84],[208,-84],[360,-84],[466,-84],[600,-84]]},{id:"road_south_mid1",name:"南区三食堂横路",width:10,points:[[350,156],[516,156],[584,156],[712,156]]},{id:"road_south_mid2",name:"南区七教横路",width:11,points:[[216,292],[350,292],[350,312],[436,312],[516,312],[584,312]]}],buildings:[{id:"1",num:1,name:"国际培训中心",category:"教工培训",x:628,z:-382,w:45.8,d:26.4,floors:5,h:19,tier:2,shape:"box",color:"#e8dfd1",rotY:0,desc:"学校对外学术交流与国际培训接待中心，位于校园东北角迎春路北侧。"},{id:"2",num:2,name:"青云馆",category:"教工培训",x:566,z:-382,w:42.2,d:26.4,floors:4,h:15.4,tier:2,shape:"box",color:"#dfd6c7",rotY:0,desc:"专家学者公寓及校内宾馆配套楼宇。"},{id:"3",num:3,name:"3号教师公寓",category:"教工培训",x:500,z:-382,w:45.8,d:26.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"青年教师与教职工周转公寓楼。"},{id:"4",num:4,name:"教工餐厅",category:"食堂生活",x:430,z:-360,w:42.2,d:49.3,floors:2,h:8.2,tier:2,shape:"canteen",color:"#f0d9b5",rotY:0,desc:"北部教职工就餐与生活服务中心，南临迎春路。"},{id:"5",num:5,name:"2号教师公寓",category:"教工培训",x:372,z:-382,w:45.8,d:22.9,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北部教职工住宅公寓2号楼。"},{id:"6",num:6,name:"1号教师公寓",category:"教工培训",x:372,z:-342,w:45.8,d:22.9,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北部教职工住宅公寓1号楼，南邻迎春路。"},{id:"7",num:7,name:"4号教师公寓",category:"教工培训",x:290,z:-382,w:59.8,d:22.9,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北部教职工住宅公寓4号楼。"},{id:"8",num:8,name:"5号教学楼（管理学院旅游系）",category:"教学科研",x:312,z:-342,w:35.2,d:26.4,floors:5,h:19,tier:2,shape:"academic",color:"#dce4ec",rotY:0,desc:"5号教学楼，管理学院旅游系及专业实验教学驻地。"},{id:"9",num:9,name:"5号教师公寓",category:"教工培训",x:266,z:-342,w:31.7,d:26.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北部教职工住宅公寓5号楼。"},{id:"10",num:10,name:"西平房",category:"后勤配套",x:226,z:-360,w:24.6,d:56.3,floors:1,h:4.6,tier:3,shape:"utility",color:"#cfd8dc",rotY:0,desc:"北区运动场东北侧平房保障用房。"},{id:"11",num:11,name:"公共管理学院 / 经济学院",category:"教学科研",x:702,z:-334,w:35.2,d:45.8,floors:5,h:19,tier:2,shape:"academic_angled",color:"#d8e2eb",rotY:.35,desc:"公共管理学院与经济学院办公及专业教学科研大楼，位于东区北塘北侧。"},{id:"12",num:12,name:"后勤处 / 基建处",category:"行政办公",x:736,z:-284,w:28.2,d:17.6,floors:3,h:11.8,tier:3,shape:"office",color:"#dde3e8",rotY:0,desc:"学校后勤管理处与基建处办公驻地。"},{id:"13",num:13,name:"2号办公楼 / 信息工程学院",category:"教学科研",x:716,z:-228,w:42.2,d:63.4,floors:6,h:22.6,tier:2,shape:"l_shape",color:"#d4e0ec",rotY:0,desc:"2号综合办公楼及信息工程学院实验与办公大楼，紧邻东门内北侧。"},{id:"14",num:14,name:"管理学院 / 会计学院",category:"教学科研",x:544,z:-286,w:38.7,d:42.2,floors:5,h:19,tier:2,shape:"courtyard",color:"#dce6f0",rotY:0,desc:"管理学院与会计学院主力院楼，东侧配有条形附属教学翼楼。"},{id:"15",num:15,name:"法学院 / 马克思主义学院",category:"教学科研",x:584,z:-248,w:38.7,d:21.1,floors:4,h:15.4,tier:2,shape:"academic",color:"#e2e8ee",rotY:0,desc:"法学院、马克思主义学院教学与模拟法庭所在地。"},{id:"16",num:16,name:"圆厅",category:"图书地标",x:584,z:-218,w:28.2,d:28.2,floors:3,h:13.3,tier:1,shape:"rotunda",color:"#f2efe9",rotY:0,desc:"天商东区经典标志性圆形学术报告厅，流线圆弧穹顶造型极具辨识度。"},{id:"17",num:17,name:"学术交流中心",category:"行政办公",x:528,z:-218,w:35.2,d:24.6,floors:4,h:15.4,tier:2,shape:"office",color:"#e5dfd5",rotY:0,desc:"校内学术会议报告与嘉宾接待中心。"},{id:"18",num:18,name:"1号教学楼",category:"教学科研",x:498,z:-250,w:35.2,d:22.9,floors:5,h:19,tier:2,shape:"academic",color:"#e8ecf0",rotY:0,desc:"东区历史悠久的主力公共基础课教学楼（1教）。"},{id:"19",num:19,name:"理学院",category:"教学科研",x:458,z:-250,w:31.7,d:22.9,floors:5,h:19,tier:2,shape:"academic",color:"#e3eaf0",rotY:0,desc:"理学院数学、物理与统计学科教学办公楼。"},{id:"20",num:20,name:"4号教学楼",category:"教学科研",x:420,z:-248,w:28.2,d:26.4,floors:5,h:19,tier:2,shape:"academic",color:"#e8ecf0",rotY:0,desc:"桃李路东侧公共教学楼（4教），西望青年湖美景。"},{id:"21",num:21,name:"校医院",category:"后勤配套",x:324,z:-310,w:45.8,d:24.6,floors:3,h:11.8,tier:2,shape:"hospital",color:"#f4f7f9",rotY:0,desc:"天津商业大学校医院，位于青年湖北岸，守护师生日常健康。"},{id:"22",num:22,name:"服务用房北区",category:"后勤配套",x:376,z:-224,w:26.4,d:31.7,floors:2,h:8.2,tier:3,shape:"utility",color:"#d7e0d8",rotY:0,desc:"青年湖东南岸园林绿化与园区服务用房。"},{id:"23",num:23,name:"华润超市（东门）",category:"食堂生活",x:700,z:-144,w:38.7,d:22.9,floors:2,h:8.2,tier:2,shape:"shop",color:"#f3e5d0",rotY:0,desc:"东门香樟路南侧校园综合超市便利店。"},{id:"24",num:24,name:"经济研究所",category:"教学科研",x:646,z:-140,w:31.7,d:24.6,floors:4,h:15.4,tier:3,shape:"academic",color:"#dfe6ed",rotY:0,desc:"现代商学与区域经济研究机构驻地。"},{id:"25",num:25,name:"学生公寓40号楼",category:"学生公寓",x:676,z:-110,w:49.3,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"东区学生公寓40号楼。"},{id:"26",num:26,name:"3号教学楼",category:"教学科研",x:688,z:-52,w:66.9,d:42.2,floors:5,h:20.5,tier:1,shape:"bldg26_curved",color:"#efe6d5",rotY:0,desc:"紧邻主校门内北侧的标志性弧形转角教学大楼（3教），米黄石材外立面配水平遮阳百叶，与主校门共同构成天商迎宾门户形象。"},{id:"27",num:27,name:"学生公寓39号楼",category:"学生公寓",x:668,z:-68,w:38.7,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"东区学生公寓39号楼。"},{id:"28",num:28,name:"科学会堂 / 校团委 / 学生会",category:"图书地标",x:620,z:-100,w:35.2,d:45.8,floors:3,h:11.8,tier:2,shape:"auditorium",color:"#e4ebf2",rotY:0,desc:"科学会堂大型礼堂及校团委、校学生会活动中心。"},{id:"29",num:29,name:"阶三、阶四教室",category:"教学科研",x:564,z:-96,w:31.7,d:28.2,floors:2,h:8.2,tier:3,shape:"academic",color:"#e6ebf0",rotY:0,desc:"大型合班阶梯教室（阶三、阶四）。"},{id:"30",num:30,name:"1号实验楼",category:"教学科研",x:504,z:-88,w:66.9,d:21.1,floors:5,h:19,tier:2,shape:"academic",color:"#dae4ee",rotY:0,desc:"东中区综合基础与专业实验教学大楼（南翼）。"},{id:"31",num:31,name:"环境能源+X创新实验室",category:"教学科研",x:504,z:-114,w:66.9,d:21.1,floors:5,h:19,tier:2,shape:"academic",color:"#d2e0ee",rotY:0,desc:"国家级/省部级制冷、环境能源交叉学科重点实验室驻地（天商特色王牌学科方向）。"},{id:"32",num:32,name:"阶五、阶六教室",category:"教学科研",x:528,z:-52,w:28.2,d:19.4,floors:2,h:8.2,tier:3,shape:"academic",color:"#e6ebf0",rotY:0,desc:"中央大道北侧合班阶梯教室（阶五、阶六）。"},{id:"33",num:33,name:"2号实验楼",category:"教学科研",x:488,z:-52,w:31.7,d:19.4,floors:4,h:15.4,tier:2,shape:"academic",color:"#dae4ee",rotY:0,desc:"2号专业实验楼，东侧与长廊实验楼相连。"},{id:"34",num:34,name:"财务处 / 审计处 / 网信办 / 工会 / 档案馆",category:"行政办公",x:436,z:-164,w:49.3,d:66.9,floors:5,h:19,tier:2,shape:"courtyard",color:"#dce3ea",rotY:0,desc:"中区大型综合行政服务楼（含财务处、网络安全和信息化办公室、档案馆等核心职能部门）。"},{id:"35",num:35,name:"学生公寓2号楼",category:"学生公寓",x:370,z:-134,w:45.8,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"中北区青年湖南岸学生公寓2号楼。"},{id:"36",num:36,name:"学生公寓1号楼",category:"学生公寓",x:370,z:-98,w:45.8,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"中北区学生公寓1号楼。"},{id:"37",num:37,name:"学生公寓4号楼",category:"学生公寓",x:306,z:-134,w:49.3,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"中北区学生公寓4号楼。"},{id:"38",num:38,name:"学生公寓3号楼",category:"学生公寓",x:306,z:-98,w:49.3,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"中北区学生公寓3号楼。"},{id:"39",num:39,name:"学生公寓7号楼",category:"学生公寓",x:236,z:-168,w:45.8,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"中北区学生公寓7号楼，紧邻青年湖西南岸。"},{id:"40",num:40,name:"学生公寓6号楼",category:"学生公寓",x:236,z:-134,w:45.8,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"中北区学生公寓6号楼。"},{id:"41",num:41,name:"学生公寓5号楼",category:"学生公寓",x:236,z:-98,w:45.8,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"中北区学生公寓5号楼。"},{id:"42",num:42,name:"2号教学楼",category:"教学科研",x:438,z:-66,w:35.2,d:24.6,floors:5,h:19,tier:2,shape:"academic",color:"#e6ecf2",rotY:0,desc:"中央大道北侧2号公共教学楼（2教）。"},{id:"43",num:43,name:"机械工程学院 / 生物技术与食品科学学院",category:"教学科研",x:396,z:-66,w:31.7,d:24.6,floors:5,h:19,tier:2,shape:"academic",color:"#dce6f0",rotY:0,desc:"机械工程学院、生物技术与食品科学学院办公及科研驻地。"},{id:"44",num:44,name:"3号实验楼",category:"教学科研",x:396,z:-30,w:31.7,d:24.6,floors:5,h:19,tier:2,shape:"academic",color:"#dae4ee",rotY:0,desc:"紧邻中央大道北侧的3号实验大楼。"},{id:"45",num:45,name:"第一学生食堂",category:"食堂生活",x:326,z:-46,w:66.9,d:49.3,floors:3,h:11.8,tier:2,shape:"canteen",color:"#f5dec0",rotY:0,desc:"北区主力大型学生餐饮中心（一食堂），紧邻中央迎宾大道北侧，南北风味齐全。"},{id:"46",num:46,name:"华润超市 / 浴室（北区）",category:"食堂生活",x:266,z:-44,w:17.6,d:42.2,floors:2,h:8.2,tier:2,shape:"shop",color:"#ebd9c3",rotY:0,desc:"第一食堂西侧综合商超与公共洗浴中心。"},{id:"47",num:47,name:"清真食堂 / 邮局 / 开水房",category:"食堂生活",x:230,z:-52,w:28.2,d:35.2,floors:2,h:8.2,tier:2,shape:"canteen",color:"#f2e2c9",rotY:0,desc:"特色清真餐厅及校园邮政、开水房综合服务楼。"},{id:"48",num:48,name:"学生公寓43号楼",category:"学生公寓",x:652,z:70,w:91.5,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#c66c50",rotY:0,desc:"东南生活区大型条式学生公寓43号楼。"},{id:"49",num:49,name:"学生公寓46号楼",category:"学生公寓",x:694,z:124,w:24.6,d:59.8,floors:6,h:22.6,tier:3,shape:"dorm",color:"#ce775a",rotY:0,desc:"东南生活区学生公寓46号楼（南北向）。"},{id:"50",num:50,name:"第五学生食堂",category:"食堂生活",x:646,z:124,w:42.2,d:59.8,floors:3,h:11.8,tier:2,shape:"canteen",color:"#f6dfbe",rotY:0,desc:"东南学生公寓组团核心餐饮大楼（五食堂），环境整洁明亮，人气极高。"},{id:"51",num:51,name:"学生公寓44号楼",category:"学生公寓",x:602,z:124,w:22.9,d:59.8,floors:6,h:22.6,tier:3,shape:"dorm",color:"#bf6449",rotY:0,desc:"东南生活区学生公寓44号楼（紧邻五食堂西侧）。"},{id:"52",num:52,name:"学生公寓45号楼",category:"学生公寓",x:672,z:176,w:52.8,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#cc7255",rotY:0,desc:"东南生活区学生公寓45号楼。"},{id:"53",num:53,name:"学生公寓20号楼",category:"学生公寓",x:630,z:222,w:59.8,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#c66c50",rotY:0,desc:"东南生活区学生公寓20号楼。"},{id:"54",num:54,name:"实训楼 / 5号实验楼",category:"教学科研",x:552,z:32,w:42.2,d:35.2,floors:5,h:19,tier:2,shape:"academic",color:"#d8e3ee",rotY:0,desc:"经管商科综合实训中心与5号实验楼，紧邻中央大道南侧。"},{id:"55",num:55,name:"学生公寓14号楼",category:"学生公寓",x:554,z:70,w:42.2,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#ce775a",rotY:0,desc:"南区学生公寓14号楼。"},{id:"56",num:56,name:"学生公寓15号楼",category:"学生公寓",x:554,z:98,w:42.2,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#bf6449",rotY:0,desc:"南区学生公寓15号楼。"},{id:"57",num:57,name:"学生公寓16号楼",category:"学生公寓",x:554,z:128,w:42.2,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#cc7255",rotY:0,desc:"南区学生公寓16号楼。"},{id:"58",num:58,name:"开水房 / 浴室（南区）",category:"食堂生活",x:572,z:182,w:24.6,d:31.7,floors:2,h:8.2,tier:3,shape:"shop",color:"#e5d5c0",rotY:0,desc:"南区学生公寓开水房与公共浴室。"},{id:"59",num:59,name:"21号楼",category:"后勤配套",x:536,z:182,w:24.6,d:31.7,floors:3,h:11.8,tier:3,shape:"utility",color:"#dfe5ea",rotY:0,desc:"南区生活配套服务21号楼。"},{id:"60",num:60,name:"学生公寓17号楼",category:"学生公寓",x:556,z:222,w:42.2,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#c66c50",rotY:0,desc:"南区学生公寓17号楼。"},{id:"61",num:61,name:"1号办公楼",category:"行政办公",x:476,z:54,w:66.9,d:26.4,floors:7,h:25.2,tier:2,shape:"admin_main",color:"#e4dfd7",rotY:0,desc:"天津商业大学1号行政办公主楼，庄重对称现代立面，南拥开阔中心草坪广场。"},{id:"62",num:62,name:"第三学生食堂 / 物美超市",category:"食堂生活",x:476,z:112,w:63.4,d:49.3,floors:3,h:11.8,tier:2,shape:"canteen",color:"#f4dec0",rotY:0,desc:"中南生活区第三学生食堂与物美综合超市商业中心。"},{id:"63",num:63,name:"第四学生食堂",category:"食堂生活",x:476,z:194,w:66.9,d:63.4,floors:3,h:11.8,tier:2,shape:"canteen",color:"#f6dcba",rotY:0,desc:"南区超大型综合学生餐饮中心（四食堂），服务正南及东南大片宿舍区。"},{id:"64",num:64,name:"学生公寓41号楼",category:"学生公寓",x:390,z:26,w:52.8,d:31.7,floors:6,h:22.6,tier:3,shape:"l_shape",color:"#ce775a",rotY:0,desc:"中央大道南侧L型学生公寓41号楼。"},{id:"65",num:65,name:"6号教学楼 / 大学外语教学部 / 高职与继续教育学院",category:"教学科研",x:392,z:130,w:52.8,d:42.2,floors:5,h:19,tier:2,shape:"u_shape",color:"#dde6f0",rotY:0,desc:"南区运动场东侧U型庭院教学大楼（6教），大学外语教学部与继续教育学院驻地。"},{id:"66",num:66,name:"学生公寓18号楼",category:"学生公寓",x:556,z:260,w:42.2,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#bf6449",rotY:0,desc:"南区学生公寓18号楼。"},{id:"67",num:67,name:"学生公寓19号楼",category:"学生公寓",x:556,z:296,w:42.2,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#cc7255",rotY:0,desc:"南区学生公寓19号楼。"},{id:"68",num:68,name:"党委学工部（学生处/创业中心）/ 武装部 / 招就处",category:"行政办公",x:476,z:282,w:45.8,d:42.2,floors:4,h:15.4,tier:2,shape:"l_shape",color:"#d9e4ef",rotY:0,desc:"学生事务、大学生创新创业中心、人民武装部及招生与就业处综合大楼。"},{id:"69",num:69,name:"学生公寓33号楼",category:"学生公寓",x:560,z:356,w:63.4,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#c66c50",rotY:0,desc:"南部公寓组团33号楼。"},{id:"70",num:70,name:"学生公寓32号楼",category:"学生公寓",x:594,z:396,w:21.1,d:49.3,floors:6,h:22.6,tier:3,shape:"dorm",color:"#ce775a",rotY:0,desc:"南部公寓组团32号楼。"},{id:"71",num:71,name:"学生公寓31号楼",category:"学生公寓",x:556,z:416,w:38.7,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#bf6449",rotY:0,desc:"南部公寓组团31号楼。"},{id:"72",num:72,name:"学生公寓30号楼",category:"学生公寓",x:582,z:448,w:21.1,d:35.2,floors:6,h:22.6,tier:3,shape:"dorm",color:"#cc7255",rotY:0,desc:"南部公寓组团30号楼。"},{id:"73",num:73,name:"学生公寓29号楼",category:"学生公寓",x:560,z:476,w:35.2,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#c66c50",rotY:0,desc:"南部公寓组团最南端29号楼。"},{id:"74",num:74,name:"学生公寓28号楼",category:"学生公寓",x:520,z:462,w:35.2,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#ce775a",rotY:0,desc:"南部公寓组团28号楼。"},{id:"75",num:75,name:"学生公寓27号楼",category:"学生公寓",x:482,z:446,w:31.7,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#bf6449",rotY:0,desc:"南部公寓组团27号楼。"},{id:"76",num:76,name:"学生公寓26号楼",category:"学生公寓",x:460,z:412,w:21.1,d:42.2,floors:6,h:22.6,tier:3,shape:"dorm",color:"#cc7255",rotY:0,desc:"南部公寓组团26号楼。"},{id:"77",num:77,name:"学生公寓25号楼",category:"学生公寓",x:490,z:392,w:38.7,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#c66c50",rotY:0,desc:"南部公寓组团25号楼。"},{id:"78",num:78,name:"学生公寓24号楼",category:"学生公寓",x:460,z:356,w:21.1,d:45.8,floors:6,h:22.6,tier:3,shape:"dorm",color:"#ce775a",rotY:0,desc:"南部公寓组团24号楼。"},{id:"79",num:79,name:"学生公寓23号楼",category:"学生公寓",x:490,z:326,w:42.2,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#bf6449",rotY:0,desc:"南部公寓组团23号楼。"},{id:"80",num:80,name:"7号教学楼",category:"教学科研",x:392,z:264,w:59.8,d:73.9,floors:5,h:20.5,tier:1,shape:"bldg80_semi",color:"#e2eaf2",rotY:0,desc:"南区主力大型现代化教学楼（7教），北侧配有标志性半圆形大型阶梯报告厅裙房，西临南塘水景。"},{id:"81",num:81,name:"金工车间",category:"教学科研",x:278,z:312,w:91.5,d:35.2,floors:2,h:8.2,tier:2,shape:"workshop",color:"#cfd8e0",rotY:0,desc:"工程实训中心金工实习车间大楼，位于南塘正南侧。"},{id:"82",num:82,name:"学生公寓49号楼",category:"学生公寓",x:278,z:352,w:88,d:19.4,floors:6,h:22.6,tier:3,shape:"dorm",color:"#cc7255",rotY:0,desc:"南区学生公寓49号楼。"},{id:"83",num:83,name:"金工厂",category:"教学科研",x:154,z:-74,w:31.7,d:17.6,floors:2,h:8.2,tier:3,shape:"workshop",color:"#cfd8e0",rotY:0,desc:"机械金工实训工场。"},{id:"84",num:84,name:"学生公寓13号楼",category:"学生公寓",x:64,z:-272,w:28.2,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"西北湖畔组团学生公寓13号楼。"},{id:"85",num:85,name:"学生公寓12号楼",category:"学生公寓",x:22,z:-264,w:24.6,d:24.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"西北湖畔组团学生公寓12号楼。"},{id:"86",num:86,name:"学生公寓11号楼",category:"学生公寓",x:44,z:-216,w:59.8,d:22.9,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北湖东岸学生公寓11号楼，推窗可揽北湖风光。"},{id:"87",num:87,name:"学生公寓10号楼",category:"学生公寓",x:44,z:-178,w:59.8,d:22.9,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北湖东岸学生公寓10号楼。"},{id:"88",num:88,name:"学生公寓9号楼",category:"学生公寓",x:44,z:-140,w:59.8,d:22.9,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北湖东岸学生公寓9号楼。"},{id:"89",num:89,name:"学生公寓8号楼",category:"学生公寓",x:44,z:-104,w:59.8,d:22.9,floors:6,h:22.6,tier:3,shape:"dorm",color:"#f2ece1",rotY:0,desc:"北湖东岸学生公寓8号楼。"},{id:"90",num:90,name:"第二学生食堂",category:"食堂生活",x:48,z:-52,w:56.3,d:45.8,floors:3,h:11.8,tier:2,shape:"canteen",color:"#f6dfbe",rotY:0,desc:"中心环岛东北侧、北湖东南角黄金位置餐饮中心（二食堂），毗邻新图书馆与西北宿舍群。"},{id:"91",num:91,name:"新图书馆",category:"图书地标",x:128,z:72,w:130.2,d:73.9,floors:5,h:20.5,tier:1,shape:"library_91",color:"#e6eaee",rotY:0,desc:"天津商业大学标志性文化殿堂（建筑面积3.3万㎡）。一层为暖棕褐石材基座，二至五层采用浅银灰白石材网格立面与斜挑遮阳檐口，北门大草坪矗立“笃学 弘毅 明德 济世”校训巨石。"},{id:"92",num:92,name:"4号实验楼",category:"教学科研",x:128,z:248,w:126.7,d:84.5,floors:5,h:21,tier:1,shape:"lab_92",color:"#edf2f7",rotY:0,desc:"南湖东南畔现代新工科实验巨构（4号实验楼）：洁白石材立面密布竖向遮阳格栅肋片，中段设双跨恢弘架空桥洞连廊，北临南湖前伸单层圆形天井滨水退台长廊。"},{id:"93",num:93,name:"高尔夫专业能力实践教育基地",category:"运动场馆",x:-294,z:-194,w:42.2,d:42.2,floors:2,h:8.2,tier:2,shape:"golf_dome",color:"#eef3f7",rotY:0,desc:"北湖西北侧高尔夫专业实践教育圆顶场馆与生态果岭练习场。"},{id:"94",num:94,name:"体育馆副馆 / 体育教学部",category:"运动场馆",x:-426,z:-244,w:56.3,d:119.7,floors:3,h:13.3,tier:1,shape:"gym_94",color:"#dce4ec",rotY:0,desc:"西区体育馆副馆及体育教学部驻地，由北侧矩形训练馆与南侧椭圆形弧顶馆组合而成。"},{id:"95",num:95,name:"体育馆",category:"运动场馆",x:-438,z:-78,w:66.9,d:98.6,floors:4,h:16.9,tier:1,shape:"gym_95",color:"#e5ebf0",rotY:0,desc:"西门内北侧核心地标！拥有极具视觉张力的飞碟形银灰金属百叶悬挑大圆顶、天商蓝环形玻璃幕墙与米白柱廊裙房，连廊悬挂奥运五环标志。"},{id:"96",num:96,name:"国际教育交流中心 / FIU合作学院 / 外国语学院 / 艺术学院 / 物美超市",category:"教学科研",x:-420,z:142,w:133.8,d:109.1,floors:5,h:20.5,tier:1,shape:"fiu_oval_96",color:"#edeae2",rotY:-.32,desc:"西门内南侧天际线地标建筑群（含中美合作 TUC-FIU 国际酒店管理学院、国际教育学院、外国语学院、艺术学院及物美超市）：西南矗立64米高19层弧面梭形酒店实训塔楼，东北围合4层青灰砖白腰线椭圆环形裙楼与四柱空中连廊大门，内院设圆柱学术厅与红色新月雕塑。"},{id:"97",num:97,name:"变电站",category:"后勤配套",x:444,z:-28,w:21.1,d:17.6,floors:2,h:8.2,tier:3,shape:"utility",color:"#cfd8dc",rotY:0,desc:"中区电力保障变电站。"},{id:"98",num:98,name:"保卫处",category:"行政办公",x:488,z:-28,w:45.8,d:19.4,floors:3,h:11.8,tier:2,shape:"office",color:"#d8e0e8",rotY:0,desc:"校园安全保卫处办公驻地，紧邻中央迎宾大道北侧。"},{id:"99",num:99,name:"35KV变电站",category:"后勤配套",x:-310,z:220,w:31.7,d:17.6,floors:2,h:8.2,tier:3,shape:"utility",color:"#cfd8dc",rotY:0,desc:"西区35KV主变电站。"},{id:"100",num:100,name:"热交换站（西区）",category:"后勤配套",x:-250,z:250,w:21.1,d:17.6,floors:1,h:4.6,tier:3,shape:"utility",color:"#cfd8dc",rotY:0,desc:"西区供暖热交换站。"},{id:"101",num:101,name:"热交换站（南区）",category:"后勤配套",x:146,z:364,w:31.7,d:17.6,floors:1,h:4.6,tier:3,shape:"utility",color:"#cfd8dc",rotY:0,desc:"南区供暖热交换站。"},{id:"102",num:102,name:"基建仓库",category:"后勤配套",x:-6,z:-264,w:17.6,d:24.6,floors:1,h:4.6,tier:3,shape:"utility",color:"#cfd8dc",rotY:0,desc:"西北区基建后勤仓库。"},{id:"103",num:103,name:"学生公寓47号楼",category:"学生公寓",x:242,z:382,w:42.2,d:17.6,floors:6,h:22.6,tier:3,shape:"dorm",color:"#c66c50",rotY:0,desc:"南区南缘学生公寓47号楼。"},{id:"104",num:104,name:"学生公寓48号楼",category:"学生公寓",x:314,z:398,w:42.2,d:21.1,floors:6,h:22.6,tier:3,shape:"dorm",color:"#ce775a",rotY:0,desc:"南区南缘学生公寓48号楼。"},{id:"aux_14e",num:null,name:"管理/会计学院东附楼",category:"教学科研",x:584,z:-296,w:28.2,d:45.8,floors:5,h:19,tier:3,shape:"academic",color:"#dce6f0",rotY:0,desc:"管理学院与会计学院东侧条形教学实验附楼。"},{id:"aux_33e",num:null,name:"中央大道北翼教学长廊楼",category:"教学科研",x:584,z:-32,w:84.5,d:22.9,floors:4,h:15.4,tier:3,shape:"academic",color:"#dfe7ef",rotY:0,desc:"连接2号实验楼与3号教学楼西侧的条形教学实验楼。"},{id:"aux_48n1",num:null,name:"东南区北翼公寓A楼",category:"学生公寓",x:608,z:32,w:35.2,d:28.2,floors:6,h:22.6,tier:3,shape:"dorm",color:"#bf6449",rotY:0,desc:"中央大道南侧公寓组团配套楼宇。"},{id:"aux_48n2",num:null,name:"东南区北翼公寓B楼",category:"学生公寓",x:672,z:32,w:45.8,d:28.2,floors:6,h:22.6,tier:3,shape:"dorm",color:"#cc7255",rotY:0,desc:"主校门内南侧公寓组团配套楼宇。"},{id:"aux_west_gym",num:null,name:"北区球类训练馆",category:"运动场馆",x:112,z:-156,w:31.7,d:63.4,floors:2,h:8.2,tier:2,shape:"workshop",color:"#dce4ec",rotY:0,desc:"北区运动场南侧室内球类训练馆，东伴室外篮球/网球场。"}]},Vt=new Map;function Ih(i,t,e,n,s="#0b3f78",o="#f7f3eb"){i.save(),i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill(),i.strokeStyle=o,i.lineWidth=Math.max(1.5,n*.065),i.beginPath(),i.arc(t,e,n*.91,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(1.2,n*.048),i.beginPath(),i.arc(t,e,n*.68,0,Math.PI*2),i.stroke(),i.strokeStyle=o,i.fillStyle=o,i.lineCap="square",i.lineJoin="miter";const r=Math.max(1.6,n*.075);i.lineWidth=r,i.beginPath(),i.moveTo(t-n*.22,e-n*.36),i.lineTo(t,e-n*.48),i.lineTo(t+n*.22,e-n*.36),i.stroke();for(const a of[-1,1])i.beginPath(),i.moveTo(t+a*n*.12,e-n*.3),i.lineTo(t+a*n*.16,e-n*.12),i.lineTo(t+a*n*.32,e-n*.04),i.lineTo(t+a*n*.38,e+n*.34),i.lineTo(t+a*n*.17,e+n*.27),i.lineTo(t+a*n*.17,e+n*.12),i.stroke();i.beginPath(),i.moveTo(t-n*.14,e+n*.04),i.lineTo(t,e-n*.05),i.lineTo(t+n*.14,e+n*.04),i.stroke(),i.fillStyle=o,i.globalAlpha=.72;for(let a=-Math.PI*1.15;a<=Math.PI*.15;a+=.22){const c=t+Math.cos(a)*(n*.795),l=e+Math.sin(a)*(n*.795);i.fillRect(c-n*.02,l-n*.02,n*.04,n*.04)}i.restore()}function e2(i="academic"){if(Vt.has(`facade_${i}`))return Vt.get(`facade_${i}`);const t=512,e=512,n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d"),o=document.createElement("canvas");o.width=t,o.height=e;const r=o.getContext("2d"),a=document.createElement("canvas");a.width=t,a.height=e;const c=a.getContext("2d"),l=document.createElement("canvas");l.width=t,l.height=e;const d=l.getContext("2d");let f=i.split("").reduce((C,z)=>C+z.charCodeAt(0)*13,37);const u=()=>(f=f*16807%2147483647,(f-1)/2147483646);s.fillStyle="#f8f8f7",s.fillRect(0,0,t,e),r.fillStyle="#d8d8d8",r.fillRect(0,0,t,e),c.fillStyle="#929292",c.fillRect(0,0,t,e),d.fillStyle="#000000",d.fillRect(0,0,t,e);const m=i==="dorm_south"||i==="fiu_ring",x=i==="library"||i==="bldg26"||i==="admin"||i==="lab_modern";if(m)for(let T=0;T<e;T+=8){const N=T/8%2*12;s.fillStyle="rgba(0,0,0,0.08)",s.fillRect(0,T,t,1.3),c.fillStyle="#5c5c5c",c.fillRect(0,T,t,1.3);for(let F=-24;F<t;F+=24){const P=(u()-.5)*18;s.fillStyle=P>0?`rgba(255,255,255,${P/255})`:`rgba(0,0,0,${-P/255})`,s.fillRect(F+N+1,T+1,22,6),s.fillStyle="rgba(0,0,0,0.07)",s.fillRect(F+N,T,1.2,8),c.fillStyle="#626262",c.fillRect(F+N,T,1.2,8)}}else if(x)for(let T=0;T<e;T+=26){s.fillStyle="rgba(30,38,48,0.09)",s.fillRect(0,T,t,1.4),c.fillStyle="#666666",c.fillRect(0,T,t,1.4);for(let N=0;N<t;N+=48){const F=(u()-.5)*10;s.fillStyle=F>0?`rgba(255,255,255,${F/255})`:`rgba(15,25,35,${-F/255})`,s.fillRect(N+1,T+1,46,24),s.fillStyle="rgba(30,38,48,0.07)",s.fillRect(N,T,1.3,26),c.fillStyle="#686868",c.fillRect(N,T,1.3,26)}}else for(let C=0;C<1800;C++){const z=u()*t,T=u()*e;s.fillStyle=u()>.5?"rgba(0,0,0,0.035)":"rgba(255,255,255,0.04)",s.fillRect(z,T,3,3)}const y=i==="dorm_north"||i==="dorm_south"?6:i==="fiu_tower"?8:i==="fiu_ring"?4:i==="canteen"?3:5,_=i==="canteen"?5:i==="library"||i==="dorm_north"||i==="dorm_south"?6:7,h=e/y,p=t/_;for(let C=0;C<y;C++){const z=C*h;i==="fiu_ring"?(s.fillStyle="#ffffff",s.fillRect(0,z,t,10),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(0,z+10,t,4),c.fillStyle="#dadada",c.fillRect(0,z,t,10)):(s.fillStyle="rgba(255,255,255,0.55)",s.fillRect(0,z,t,4),s.fillStyle="rgba(0,0,0,0.14)",s.fillRect(0,z+4,t,3),c.fillStyle="#c2c2c2",c.fillRect(0,z,t,4));for(let T=0;T<_;T++){const N=T*p,F=i==="dorm_south"||i==="fiu_tower"?10:6;s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(N,z,F*.6,h),s.fillStyle="rgba(0,0,0,0.11)",s.fillRect(N+F*.6,z,3,h),c.fillStyle="#bababa",c.fillRect(N,z,F,h);const P=i==="lab_modern"?5:i==="canteen"?8:i==="library"?12:i==="dorm_south"?11:12,O=i==="lab_modern"?8:i==="fiu_ring"?16:i==="canteen"?14:15,B=i==="lab_modern"?8:i==="dorm_north"?22:i==="dorm_south"?14:i==="canteen"?12:16,G=N+P,j=z+O,$=Math.max(14,p-P*2),rt=Math.max(14,h-O-B);i==="library"&&(s.fillStyle="#eef2f6",s.fillRect(G,z+4,$,h-8),C===1&&(s.fillStyle="#aeb8c4",s.fillRect(G-4,j-8,$+8,7),s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(G-3,j-1,$+6,5),c.fillStyle="#efefef",c.fillRect(G-4,j-8,$+8,7))),s.fillStyle="rgba(15, 22, 32, 0.48)",s.fillRect(G-2.5,j-2.5,$+5,rt+5),c.fillStyle="#383838",c.fillRect(G-2,j-2,$+4,rt+4);const _t=s.createLinearGradient(G,j,G+$*.35,j+rt);if(i==="canteen"?(_t.addColorStop(0,"#365878"),_t.addColorStop(.45,"#5982a6"),_t.addColorStop(1,"#2b445c")):i==="bldg26"||i==="fiu_ring"||i==="fiu_tower"?(_t.addColorStop(0,"#273c4f"),_t.addColorStop(.5,"#486882"),_t.addColorStop(1,"#1d2d3c")):i==="dorm_north"||i==="dorm_south"?(_t.addColorStop(0,"#2a4359"),_t.addColorStop(.55,"#4b6c88"),_t.addColorStop(1,"#1e3142")):(_t.addColorStop(0,"#1f446b"),_t.addColorStop(.48,"#4676a3"),_t.addColorStop(1,"#183350")),s.fillStyle=_t,s.fillRect(G,j,$,rt),s.fillStyle="rgba(215, 238, 255, 0.18)",s.beginPath(),s.moveTo(G+2,j+2),s.lineTo(G+$*.55,j+2),s.lineTo(G+$*.22,j+rt-2),s.lineTo(G+2,j+rt-2),s.closePath(),s.fill(),(i.startsWith("dorm")||i==="academic")&&u()>.52){const Q=$*(.22+u()*.2);s.fillStyle="rgba(232, 226, 214, 0.28)",s.fillRect(G+2,j+2,Q,rt-4)}r.fillStyle="#202020",r.fillRect(G,j,$,rt);const X=i==="library"||i==="dorm_south"||i==="bldg26"?"#2c353f":"#dce4ec";if(s.strokeStyle=X,s.lineWidth=2.2,s.strokeRect(G+1,j+1,$-2,rt-2),s.fillStyle=X,i==="library"?(s.fillStyle="#eef2f6",s.fillRect(G+$*.44,j-2,$*.12,rt+4),r.fillStyle="#d0d0d0",r.fillRect(G+$*.44,j-2,$*.12,rt+4),s.fillStyle="#2c353f",s.fillRect(G,j+rt*.34,$*.44,2),s.fillRect(G+$*.56,j+rt*.34,$*.44,2)):(s.fillRect(G+$*.485,j,2.2,rt),s.fillRect(G,j+rt*.3,$,2),r.fillStyle="#999999",r.fillRect(G+$*.485,j,2.2,rt)),s.fillStyle="rgba(240,242,245,0.85)",s.fillRect(G-3,j+rt,$+6,3.5),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(G-2,j+rt+3.5,$+4,2.5),c.fillStyle="#d8d8d8",c.fillRect(G-3,j+rt,$+6,4),i==="dorm_north"||i==="academic"&&u()>.62){const pt=G+$-15-1,Rt=j+rt+5;s.fillStyle="rgba(0,0,0,0.28)",s.fillRect(pt+2,Rt+2,15,10),s.fillStyle="#f0f2f4",s.fillRect(pt,Rt,15,10),s.fillStyle="#3b424a",s.beginPath(),s.arc(pt+5.5,Rt+5,3.6,0,Math.PI*2),s.fill(),c.fillStyle="#f5f5f5",c.fillRect(pt,Rt,15,10),r.fillStyle="#9a9a9a",r.fillRect(pt,Rt,15,10)}if(i==="dorm_south"){const Q=j+rt*.58,ct=rt*.42;s.fillStyle="#eceff2",s.fillRect(G+$-16,Q+2,14,ct-3),s.fillStyle="#3c434a",s.beginPath(),s.arc(G+$-10,Q+ct*.52,3.2,0,Math.PI*2),s.fill(),s.strokeStyle="#1e242b",s.lineWidth=1.8,s.strokeRect(G,Q,$,ct);for(let pt=G+6;pt<G+$;pt+=6.5)s.beginPath(),s.moveTo(pt,Q),s.lineTo(pt,Q+ct),s.stroke();c.fillStyle="#dcdcdc",c.fillRect(G,Q,$,2.5)}i==="fiu_tower"&&(s.fillStyle="#4c545c",s.fillRect(G+2,j+rt+3,$*.45,7));const K=i==="library"?.8:i==="canteen"?.86:i.startsWith("dorm")?.62:i==="fiu_tower"?.55:.48;if(u()<K){const Q=["#ffd484","#ffe3a8","#d6ecff","#ffc970"],ct=Q[Math.floor(u()*Q.length)],pt=d.createLinearGradient(G,j,G,j+rt);pt.addColorStop(0,ct),pt.addColorStop(1,"#b88642"),d.fillStyle=pt,d.fillRect(G+2,j+2,$-4,rt-4),d.fillStyle="#111111",d.fillRect(G+$*.485,j,2.2,rt),d.fillRect(G,j+rt*.3,$,2)}}}const v=document.createElement("canvas");v.width=256,v.height=512;const g=v.getContext("2d"),S=document.createElement("canvas");S.width=256,S.height=512;const b=S.getContext("2d"),A=document.createElement("canvas");A.width=256,A.height=512;const L=A.getContext("2d");g.fillStyle="#f6f6f5",g.fillRect(0,0,256,512),b.fillStyle="#dcdcdc",b.fillRect(0,0,256,512),L.fillStyle="#929292",L.fillRect(0,0,256,512);for(let C=0;C<512;C+=m?8:24)g.fillStyle="rgba(0,0,0,0.065)",g.fillRect(0,C,256,1.3),L.fillStyle="#686868",L.fillRect(0,C,256,1.3);for(let C=0;C<y;C++){const z=C*h;g.fillStyle="rgba(255,255,255,0.45)",g.fillRect(0,z,256,3.5),g.fillStyle="rgba(0,0,0,0.10)",g.fillRect(0,z+3.5,256,2.5);const T=104,N=z+h*.26,F=48,P=h*.44;g.fillStyle="rgba(15,22,32,0.42)",g.fillRect(T-2,N-2,F+4,P+4),g.fillStyle="#2d4b68",g.fillRect(T,N,F,P),g.strokeStyle="#cfd8e0",g.lineWidth=2,g.strokeRect(T+1,N+1,F-2,P-2),g.fillStyle="#cfd8e0",g.fillRect(T+F*.5-1,N,2,P),b.fillStyle="#222222",b.fillRect(T,N,F,P),L.fillStyle="#3c3c3c",L.fillRect(T-2,N-2,F+4,P+4)}const w=(C,z=!0)=>{const T=new pe(C);return T.wrapS=he,T.wrapT=he,z&&(T.colorSpace=se),T.anisotropy=8,T},M={map:w(n,!0),roughnessMap:w(o,!1),bumpMap:w(a,!1),emissiveMap:w(l,!0),sideMap:w(v,!0),sideRoughnessMap:w(S,!1),sideBumpMap:w(A,!1)};return Vt.set(`facade_${i}`,M),M}function n2(){if(Vt.has("baishang_relief"))return Vt.get("baishang_relief");const i=512,t=256,e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d"),s=document.createElement("canvas");s.width=i,s.height=t;const o=s.getContext("2d");n.fillStyle="#c8bfb0",n.fillRect(0,0,i,t),o.fillStyle="#787878",o.fillRect(0,0,i,t);for(let f=0;f<t;f+=3)n.fillStyle=f%6===0?"rgba(110,96,78,0.10)":"rgba(255,250,242,0.08)",n.fillRect(0,f,i,2);const r=["商","SOWDA","商","kommers","Handel","商","commerce","商","kauppa","Trgovina","商","Comercio","商","Kereskedelem","tecim","商","Sowda","商"];let a=0;for(let f=0;f<4;f++){let u=8;const m=8+f*60;for(;u<i-24;){const x=68+(f*31+u*17)%58,y=Math.min(x,i-u-8),_=a*37%3*18;n.fillStyle="rgba(45,38,30,0.32)",n.fillRect(u+2,m+2,y-3,54),n.fillStyle=_>18?"#dad2c4":_>0?"#cfc6b7":"#c1b7a7",n.fillRect(u,m,y-4,53),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.2,n.strokeRect(u+.5,m+.5,y-5,52),o.fillStyle=_>18?"#d6d6d6":_>0?"#aeaeae":"#8a8a8a",o.fillRect(u,m,y-4,53);const h=r[a%r.length];n.fillStyle="#8b8070",n.font=h==="商"?'bold 34px "STKaiti", "SimSun", serif':"bold 14px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText(h,u+(y-4)/2,m+27),o.fillStyle="#f0f0f0",o.font=n.font,o.textAlign="center",o.textBaseline="middle",o.fillText(h,u+(y-4)/2,m+27),u+=y,a++}}const c=new pe(e);c.colorSpace=se;const l=new pe(s),d={map:c,bumpMap:l};return Vt.set("baishang_relief",d),d}function i2(){if(Vt.has("motto_stone"))return Vt.get("motto_stone");const i=1024,t=512,e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d"),s=document.createElement("canvas");s.width=i,s.height=t;const o=s.getContext("2d"),r=n.createRadialGradient(i*.45,t*.4,20,i*.5,t*.5,i*.6);r.addColorStop(0,"#d8d1c5"),r.addColorStop(.65,"#c4bcb0"),r.addColorStop(1,"#aba295"),n.fillStyle=r,n.fillRect(0,0,i,t),o.fillStyle="#909090",o.fillRect(0,0,i,t);let a=91;const c=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let u=0;u<4500;u++){const m=c()*i,x=c()*t,y=1+c()*2.6;n.fillStyle=c()>.5?"rgba(65,58,50,0.18)":"rgba(250,246,238,0.22)",n.fillRect(m,x,y,y),o.fillStyle=c()>.5?"#707070":"#b2b2b2",o.fillRect(m,x,y,y)}n.strokeStyle="rgba(135, 118, 102, 0.35)",n.lineWidth=4,n.beginPath(),n.moveTo(60,210),n.quadraticCurveTo(220,255,390,330),n.stroke(),n.fillStyle="rgba(38,10,10,0.38)",n.font='bold 49px "STKaiti", "KaiTi", "STXingkai", serif',n.textAlign="center",n.textBaseline="middle",n.fillText("笃学 弘毅",i*.51+2,t*.35+2),n.fillText("明德 济世",i*.53+2,t*.54+2),n.fillStyle="#bd1c1c",n.fillText("笃学 弘毅",i*.51,t*.35),n.fillText("明德 济世",i*.53,t*.54),n.font='bold 16px "STKaiti", "KaiTi", serif',n.fillStyle="#9e2424",n.fillText("九一届校友李春波捐赠",i*.59,t*.73),n.fillText("二零一零年五月",i*.61,t*.8),o.fillStyle="#2c2c2c",o.font='bold 49px "STKaiti", "KaiTi", serif',o.textAlign="center",o.textBaseline="middle",o.fillText("笃学 弘毅",i*.51,t*.35),o.fillText("明德 济世",i*.53,t*.54);const l=new pe(e);l.colorSpace=se;const d=new pe(s),f={map:l,bumpMap:d};return Vt.set("motto_stone",f),f}function Ta(){if(Vt.has("plaza_tile"))return Vt.get("plaza_tile");const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#cfc7ba",t.fillRect(0,0,512,512);let e=109;const n=()=>(e=e*16807%2147483647,(e-1)/2147483646),s=32;for(let r=0;r<512;r+=s){const a=r/s%8===0;for(let c=0;c<512;c+=s){const l=c/s%8===0,d=(n()-.5)*14;if(a||l)t.fillStyle=`rgb(${188+d}, ${160+d*.8}, ${144+d*.7})`;else{const u=(c/s+r/s)%2===0?218:209;t.fillStyle=`rgb(${u+d}, ${u-4+d}, ${u-13+d})`}t.fillRect(c+1,r+1,s-2,s-2),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(c+1,r+1,s-2,1.2)}}for(let r=0;r<4200;r++){const a=n()*512,c=n()*512;t.fillStyle=n()>.5?"rgba(40,35,30,0.065)":"rgba(255,252,246,0.075)",t.fillRect(a,c,2,2)}t.strokeStyle="rgba(135, 112, 96, 0.22)",t.lineWidth=2.5;for(let r=80;r<=240;r+=80)t.beginPath(),t.arc(256,256,r,0,Math.PI*2),t.stroke();const o=new pe(i);return o.wrapS=he,o.wrapT=he,o.colorSpace=se,o.anisotropy=8,Vt.set("plaza_tile",o),o}function s2(){if(Vt.has("campus_ground_pbr"))return Vt.get("campus_ground_pbr");const i=512,t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");e.fillStyle="#aba79e",e.fillRect(0,0,i,i),s.fillStyle="#767676",s.fillRect(0,0,i,i);let o=733;const r=()=>(o=o*16807%2147483647,(o-1)/2147483646),a=32,c=16;for(let u=0;u<i;u+=c){const m=u/c%2*(a/2);for(let x=-a;x<i;x+=a){const y=x+m,_=Math.sin(y*.025)*Math.cos(u*.025)*7,h=(r()-.5)*13+_,p=Math.round(186+h),v=Math.round(182+h*.95),g=Math.round(173+h*.88);e.fillStyle=`rgb(${p},${v},${g})`,e.fillRect(y+1.2,u+1.2,a-2.2,c-2.2);const S=Math.round(145+h*1.4);s.fillStyle=`rgb(${S},${S},${S})`,s.fillRect(y+1.4,u+1.4,a-2.6,c-2.6)}}e.fillStyle="rgba(65, 62, 58, 0.24)",s.fillStyle="#484848";for(let u=0;u<i;u+=128)e.fillRect(u,0,2.5,i),e.fillRect(0,u,i,2.5),s.fillRect(u,0,2.5,i),s.fillRect(0,u,i,2.5);for(let u=0;u<6500;u++){const m=r()*i,x=r()*i,y=1+r()*2.2;e.fillStyle=r()>.48?"rgba(38,36,32,0.065)":"rgba(250,247,240,0.065)",e.fillRect(m,x,y,y)}const l=new pe(t);l.wrapS=he,l.wrapT=he,l.colorSpace=se,l.anisotropy=8;const d=new pe(n);d.wrapS=he,d.wrapT=he,d.anisotropy=4;const f={map:l,bumpMap:d};return Vt.set("campus_ground_pbr",f),f}function Tl(){if(Vt.has("grass_lawn_pbr"))return Vt.get("grass_lawn_pbr");const i=512,t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");e.fillStyle="#4b8f3e",e.fillRect(0,0,i,i),s.fillStyle="#808080",s.fillRect(0,0,i,i);let o=409;const r=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let f=0;f<i;f+=32)e.fillStyle=f/32%2===0?"rgba(135, 198, 88, 0.11)":"rgba(28, 72, 26, 0.09)",e.fillRect(0,f,i,32);for(let f=0;f<420;f++){const u=r()*i,m=r()*i,x=10+r()*26,y=e.createRadialGradient(u,m,1,u,m,x),_=r()>.45;y.addColorStop(0,_?"rgba(116, 178, 74, 0.20)":"rgba(42, 98, 38, 0.20)"),y.addColorStop(1,"rgba(75, 143, 62, 0)"),e.fillStyle=y,e.beginPath(),e.arc(u,m,x,0,Math.PI*2),e.fill()}const a=["#3a7a32","#579f46","#69b252","#2f6829","#78be5b"];for(let f=0;f<11e3;f++){const u=r()*i,m=r()*i,x=-Math.PI/2+(r()-.5)*1.1,y=3+r()*5.5;e.strokeStyle=a[f%a.length],e.lineWidth=1.1+r()*.9,e.beginPath(),e.moveTo(u,m),e.lineTo(u+Math.cos(x)*y,m+Math.sin(x)*y),e.stroke(),s.fillStyle=f%2===0?"rgba(220,220,220,0.28)":"rgba(55,55,55,0.25)",s.fillRect(u,m,2,3)}const c=new pe(t);c.wrapS=he,c.wrapT=he,c.colorSpace=se,c.anisotropy=8;const l=new pe(n);l.wrapS=he,l.wrapT=he;const d={map:c,bumpMap:l};return Vt.set("grass_lawn_pbr",d),d}function Es(i="broadleaf"){const t=`foliage_pbr_${i}`;if(Vt.has(t))return Vt.get(t);const e=256,n=document.createElement("canvas");n.width=e,n.height=e;const s=n.getContext("2d"),o=document.createElement("canvas");o.width=e,o.height=e;const r=o.getContext("2d");let a=i.split("").reduce((x,y)=>x+y.charCodeAt(0)*19,97);const c=()=>(a=a*16807%2147483647,(a-1)/2147483646),l={broadleaf:{base:"#2c682e",tones:["#1e4d22","#397d39","#4f9948","#68b357","#80c466"]},willow:{base:"#3d7d38",tones:["#2b5e28","#4f9645","#6bb358","#86cc6a","#9ad87c"]},pine:{base:"#1c4a2b",tones:["#12351e","#235935","#2e6e42","#3d8251","#184026"]},blossom:{base:"#b8768c",tones:["#54854c","#e09bb3","#f4c4d5","#fde6ee","#ffffff"]},hedge:{base:"#275e29",tones:["#1b461d","#327334","#448c42","#5aa352","#225224"]}},d=l[i]||l.broadleaf;if(s.fillStyle=d.base,s.fillRect(0,0,e,e),r.fillStyle="#555555",r.fillRect(0,0,e,e),i==="pine")for(let x=0;x<1800;x++){const y=c()*e,_=c()*e,h=d.tones[Math.floor(c()*d.tones.length)];s.strokeStyle=h,s.lineWidth=1.3;for(let p=0;p<5;p++){const v=Math.PI*.2+p/4*Math.PI*.6+(c()-.5)*.25,g=4+c()*5.5;s.beginPath(),s.moveTo(y,_),s.lineTo(y+Math.cos(v)*g,_+Math.sin(v)*g),s.stroke()}r.fillStyle=c()>.45?"#cdcdcd":"#303030",r.fillRect(y-2,_-1,5,3)}else{const x=i==="willow"?3200:2600;for(let y=0;y<x;y++){const _=c()*e,h=c()*e,p=i==="willow"?1.6+c()*3.4:2.2+c()*4.6,v=i==="willow"?1+c()*2:1.5+c()*3.2,g=c()*Math.PI,S=Math.min(d.tones.length-1,Math.floor(Math.pow(c(),.9)*d.tones.length));s.fillStyle=d.tones[S],s.beginPath(),s.ellipse(_,h,p,v,g,0,Math.PI*2),s.fill();const b=52+S*46;r.fillStyle=`rgb(${b},${b},${b})`,r.beginPath(),r.ellipse(_,h,p*.9,v*.9,g,0,Math.PI*2),r.fill()}}const f=new pe(n);f.wrapS=he,f.wrapT=he,f.repeat.set(i==="hedge"?2:2.4,i==="hedge"?1.4:2),f.colorSpace=se,f.anisotropy=4;const u=new pe(o);u.wrapS=he,u.wrapT=he,u.repeat.copy(f.repeat);const m={map:f,bumpMap:u};return Vt.set(t,m),m}function o2(){if(Vt.has("tree_bark_pbr"))return Vt.get("tree_bark_pbr");const i=128,t=256,e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d"),s=document.createElement("canvas");s.width=i,s.height=t;const o=s.getContext("2d");n.fillStyle="#684f3a",n.fillRect(0,0,i,t),o.fillStyle="#808080",o.fillRect(0,0,i,t);let r=313;const a=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let f=0;f<420;f++){const u=a()*i,m=a()*t,x=14+a()*36,y=a()>.45;n.fillStyle=y?"rgba(42,28,18,0.42)":"rgba(138,112,86,0.32)",n.fillRect(u,m,1.5+a()*2.2,x),o.fillStyle=y?"#383838":"#c6c6c6",o.fillRect(u,m,2,x)}const c=new pe(e);c.wrapS=he,c.wrapT=he,c.colorSpace=se;const l=new pe(s);l.wrapS=he,l.wrapT=he;const d={map:c,bumpMap:l};return Vt.set("tree_bark_pbr",d),d}function Al(i="res_warm"){const t=`skyline_facade_${i}`;if(Vt.has(t))return Vt.get(t);const e=256,n=512,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d"),r=document.createElement("canvas");r.width=e,r.height=n;const a=r.getContext("2d"),c={res_warm:{wall:"#cfc8bc",rib:"#ded8ce",accent:"#a87d65",winTop:"#334a5e",winBot:"#1f3040",rows:22,cols:8},res_terracotta:{wall:"#b87b68",rib:"#d9d2c7",accent:"#945a49",winTop:"#2e4354",winBot:"#1c2b38",rows:20,cols:8},office_cool:{wall:"#9fb0bf",rib:"#c3cfd9",accent:"#6d8296",winTop:"#2b4f6e",winBot:"#1b354d",rows:24,cols:10}},l=c[i]||c.res_warm;o.fillStyle=l.wall,o.fillRect(0,0,e,n),a.fillStyle="#000000",a.fillRect(0,0,e,n),o.fillStyle=l.rib,o.fillRect(0,0,14,n),o.fillRect(e-14,0,14,n),o.fillRect(e*.46,0,e*.08,n),o.fillStyle=l.accent,o.fillRect(0,0,e,14),o.fillStyle=l.rib,o.fillRect(0,14,e,5);let d=i.length*131+17;const f=()=>(d=d*16807%2147483647,(d-1)/2147483646),u=22,m=(n-u-10)/l.rows,x=(e-28)/l.cols;for(let v=0;v<l.rows;v++){const g=u+v*m;o.fillStyle="rgba(255,255,255,0.28)",o.fillRect(10,g,e-20,2.2),o.fillStyle="rgba(20,28,36,0.18)",o.fillRect(10,g+2.2,e-20,1.5);for(let S=0;S<l.cols;S++){const b=14+S*x,A=S===Math.floor(l.cols/2)-1,L=A?x*.28:3.5,w=b+L,M=g+4,C=Math.max(6,x-L*2),z=Math.max(6,m-6.5);o.fillStyle="rgba(15,22,30,0.45)",o.fillRect(w-1,M-1,C+2,z+2);const T=o.createLinearGradient(w,M,w,M+z);T.addColorStop(0,l.winTop),T.addColorStop(1,l.winBot),o.fillStyle=T,o.fillRect(w,M,C,z),o.fillStyle="rgba(228,235,242,0.55)",o.fillRect(w+C*.5-.6,M,1.2,z),!A&&S%2===1&&(o.fillStyle="rgba(210,216,222,0.45)",o.fillRect(w,M+z*.62,C,1.6)),f()<.36&&(a.fillStyle=f()>.28?"#ffd38a":"#cde6ff",a.fillRect(w+1,M+1,C-2,z-2))}}const y=o.createLinearGradient(0,n-36,0,n);y.addColorStop(0,"rgba(70,76,82,0)"),y.addColorStop(1,"rgba(55,62,68,0.36)"),o.fillStyle=y,o.fillRect(0,n-36,e,36);const _=new pe(s);_.colorSpace=se,_.anisotropy=4;const h=new pe(r);h.colorSpace=se;const p={map:_,emissiveMap:h};return Vt.set(t,p),p}function Jn(i=!1){const t=i?"ao_shadow_rect":"ao_shadow_disc";if(Vt.has(t))return Vt.get(t);const e=128,n=document.createElement("canvas");n.width=e,n.height=e;const s=n.getContext("2d");if(s.clearRect(0,0,e,e),i)for(let r=0;r<18;r++){const a=4+r*2.6;s.fillStyle="rgba(10, 16, 24, 0.032)",s.beginPath(),s.roundRect(a,a,e-a*2,e-a*2,22),s.fill()}else{const r=s.createRadialGradient(e/2,e/2,4,e/2,e/2,e*.48);r.addColorStop(0,"rgba(10, 16, 24, 0.48)"),r.addColorStop(.55,"rgba(12, 18, 28, 0.24)"),r.addColorStop(1,"rgba(12, 18, 28, 0.0)"),s.fillStyle=r,s.fillRect(0,0,e,e)}const o=new pe(n);return o.colorSpace=se,Vt.set(t,o),o}function r2(i=[]){const t=document.createElement("canvas");t.width=256,t.height=320;const e=t.getContext("2d");e.fillStyle="#0d4a8a",e.fillRect(0,0,256,72),Ih(e,36,36,22,"#093566","#ffffff"),e.fillStyle="#ffffff",e.font='bold 20px "Microsoft YaHei", sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText("天津商业大学",68,27),e.font='600 11px "Microsoft YaHei", sans-serif',e.fillStyle="#b9dcff",e.fillText("CAMPUS WAYFINDING",68,50),e.fillStyle="#f2f6fa",e.fillRect(0,72,256,248),i.slice(0,4).forEach((s,o)=>{const r=84+o*56;e.fillStyle=o%2===0?"#e4ecf5":"#edf3f9",e.beginPath(),e.roundRect(10,r,236,46,8),e.fill(),e.fillStyle="#1565c0",e.beginPath(),e.arc(34,r+23,15,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.font='bold 18px "Microsoft YaHei", sans-serif',e.textAlign="center",e.fillText(s.dir||"↑",34,r+24),e.fillStyle="#142638",e.font='bold 16px "Microsoft YaHei", sans-serif',e.textAlign="left",e.fillText(s.label,58,r+24)}),e.strokeStyle="#8cb4dc",e.lineWidth=4,e.strokeRect(2,2,252,316);const n=new pe(t);return n.colorSpace=se,n.anisotropy=4,n}function a2(){if(Vt.has("gate_chevron"))return Vt.get("gate_chevron");const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.clearRect(0,0,512,256),t.save(),t.beginPath(),t.moveTo(24,128),t.lineTo(488,22),t.lineTo(488,234),t.closePath(),t.strokeStyle="rgba(255,255,255,0.88)",t.lineWidth=6,t.stroke(),t.clip(),t.strokeStyle="rgba(255,255,255,0.82)",t.lineWidth=9;for(let n=-200;n<680;n+=28)t.beginPath(),t.moveTo(n,0),t.lineTo(n+160,256),t.stroke();t.restore();const e=new pe(i);return e.colorSpace=se,Vt.set("gate_chevron",e),e}function c2(){if(Vt.has("stadium"))return Vt.get("stadium");const i=1024,t=2048,e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");n.fillStyle="#c8d1da",n.fillRect(0,0,i,t),n.fillStyle="#3b7ea8",n.fillRect(18,18,i-36,t-36);const s=(d,f)=>{const m=(i-d*2)/2;n.fillStyle=f,n.beginPath(),n.arc(i/2,d+m,m,Math.PI,0),n.arc(i/2,t-d-m,m,0,Math.PI),n.closePath(),n.fill()};s(42,"#c54635"),n.strokeStyle="rgba(255,255,255,0.78)",n.lineWidth=2.6;for(let d=1;d<=8;d++){const f=42+d*18,m=(i-f*2)/2;n.beginPath(),n.arc(i/2,f+m,m,Math.PI,0),n.arc(i/2,t-f-m,m,0,Math.PI),n.closePath(),n.stroke()}s(192,"#3c8c42");const o=212,r=430,a=i-424,c=t-860;for(let d=0;d<14;d++)n.fillStyle=d%2===0?"#459c4c":"#38843f",n.fillRect(o,r+c/14*d,a,c/14);n.strokeStyle="rgba(255,255,255,0.92)",n.lineWidth=5,n.strokeRect(o,r,a,c),n.beginPath(),n.moveTo(o,t/2),n.lineTo(o+a,t/2),n.stroke(),n.beginPath(),n.arc(i/2,t/2,92,0,Math.PI*2),n.stroke(),n.strokeRect(i/2-165,r,330,130),n.strokeRect(i/2-78,r,156,46),n.strokeRect(i/2-165,r+c-130,330,130),n.strokeRect(i/2-78,r+c-46,156,46);const l=new pe(e);return l.colorSpace=se,l.anisotropy=8,Vt.set("stadium",l),l}function l2(){if(Vt.has("courts"))return Vt.get("courts");const i=document.createElement("canvas");i.width=512,i.height=1024;const t=i.getContext("2d");t.fillStyle="#256fa8",t.fillRect(0,0,512,1024);for(let n=0;n<3;n++)for(let s=0;s<2;s++){const o=32+s*232,r=36+n*324,a=184,c=276,l=n===2;t.fillStyle=l?"#398850":"#3a86be",t.fillRect(o,r,a,c),l||(t.fillStyle="#c84d38",t.fillRect(o+a/2-30,r,60,56),t.fillRect(o+a/2-30,r+c-56,60,56),t.beginPath(),t.arc(o+a/2,r+c/2,26,0,Math.PI*2),t.fill()),t.strokeStyle="#ffffff",t.lineWidth=4,t.strokeRect(o,r,a,c),t.beginPath(),t.moveTo(o,r+c/2),t.lineTo(o+a,r+c/2),t.stroke(),l?(t.strokeRect(o+18,r,a-36,c),t.strokeRect(o+18,r+62,a-36,c-124),t.beginPath(),t.moveTo(o+a/2,r+62),t.lineTo(o+a/2,r+c-62),t.stroke()):(t.beginPath(),t.arc(o+a/2,r+c/2,26,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(o+a/2,r+18,66,.12*Math.PI,.88*Math.PI),t.stroke(),t.beginPath(),t.arc(o+a/2,r+c-18,66,1.12*Math.PI,1.88*Math.PI),t.stroke())}const e=new pe(i);return e.colorSpace=se,e.anisotropy=8,Vt.set("courts",e),e}function Ar(i=!1){const t=i?"road_main":"road_sub";if(Vt.has(t))return Vt.get(t);const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.fillStyle="#c8bfb6",n.fillRect(0,0,512,512),n.fillStyle="#bc8d7a",n.fillRect(6,0,34,512),n.fillRect(472,0,34,512);for(let a=0;a<512;a+=16)n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,a,44,1.5),n.fillRect(468,a,44,1.5);n.fillStyle="#dde2e7",n.fillRect(40,0,8,512),n.fillRect(464,0,8,512),n.fillStyle="#2d3238",n.fillRect(48,0,4,512),n.fillRect(460,0,4,512),n.fillStyle="#3d434b",n.fillRect(52,0,408,512);let s=43;const o=()=>(s=s*16807%2147483647,(s-1)/2147483646);for(let a=0;a<3800;a++){const c=52+o()*408,l=o()*512;n.fillStyle=o()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.06)",n.fillRect(c,l,2.5,2.5)}if(n.fillStyle="rgba(255,255,255,0.025)",n.fillRect(120,0,64,512),n.fillRect(328,0,64,512),n.fillStyle="rgba(255,255,255,0.78)",n.fillRect(68,0,5,512),n.fillRect(439,0,5,512),i){n.fillStyle="#f5be2e",n.fillRect(249,0,5,512),n.fillRect(258,0,5,512),n.fillStyle="rgba(255,255,255,0.75)";for(let a=24;a<512;a+=128)n.fillRect(156,a,5,68),n.fillRect(351,a,5,68)}else{n.fillStyle="rgba(255,255,255,0.68)";for(let a=28;a<512;a+=128)n.fillRect(253,a,6,66)}const r=new pe(e);return r.wrapS=Mn,r.wrapT=he,r.colorSpace=se,r.anisotropy=8,Vt.set(t,r),r}function mi({text:i,subText:t="",bg:e="#dfd5c3",fg:n="#b71c1c",vertical:s=!1,width:o=256,height:r=512,fontSize:a=54,withCrest:c=!1,borderColor:l=""}){const d=document.createElement("canvas");d.width=o,d.height=r;const f=d.getContext("2d");if(f.fillStyle=e,f.fillRect(0,0,o,r),l&&(f.strokeStyle=l,f.lineWidth=6,f.strokeRect(5,5,o-10,r-10)),c&&Ih(f,o/2,66,44,"#8c2824","#f4ede1"),f.fillStyle=n,f.font=`bold ${a}px "STXingkai", "STKaiti", "KaiTi", "Microsoft YaHei", serif`,f.textAlign="center",f.textBaseline="middle",s){const m=c?148:62,x=(r-m-36)/Math.max(i.length,1);for(let y=0;y<i.length;y++)f.fillStyle="rgba(0,0,0,0.22)",f.fillText(i[y],o/2+2,m+y*x+x*.38+2),f.fillStyle=n,f.fillText(i[y],o/2,m+y*x+x*.38)}else{const m=i.split(`
`),x=m.length*(a*1.28),y=r/2-x/2+a*.55-(t?10:0);m.forEach((_,h)=>{f.fillStyle="rgba(0,0,0,0.25)",f.fillText(_,o/2+2,y+h*(a*1.28)+2),f.fillStyle=n,f.fillText(_,o/2,y+h*(a*1.28))}),t&&(f.fillStyle=n,f.font=`600 ${Math.round(a*.38)}px "Microsoft YaHei", sans-serif`,f.globalAlpha=.88,f.fillText(t,o/2,r-22),f.globalAlpha=1)}const u=new pe(d);return u.colorSpace=se,u.anisotropy=4,u}function Rl(i,t,e,n=!1){const s=t.split("/")[0].split("（")[0].trim(),o=i?`#${i} ${s}`:s,r=document.createElement("canvas");r.width=512,r.height=112;const a=r.getContext("2d"),l={图书地标:"#1565c0",运动场馆:"#0e8a6d",教学科研:"#1e5b94",行政办公:"#4c5b70",食堂生活:"#e06d1b",学生公寓:"#a35638",教工培训:"#6c5b7b",后勤配套:"#607d8b"}[e]||"#1e5b94";a.font=`bold ${n?33:28}px "Microsoft YaHei", sans-serif`;const d=Math.min(476,a.measureText(o).width+62),f=(512-d)/2,u=20,m=66,x=33;a.fillStyle=n?"rgba(9, 34, 68, 0.90)":"rgba(18, 28, 42, 0.78)",a.beginPath(),a.roundRect(f,u,d,m,x),a.fill(),a.strokeStyle=n?"#64c4ff":"rgba(255,255,255,0.42)",a.lineWidth=n?3.2:1.8,a.stroke(),a.fillStyle=l,a.beginPath(),a.arc(f+24,u+m/2,9,0,Math.PI*2),a.fill(),a.fillStyle="#ffffff",a.textAlign="center",a.textBaseline="middle",a.fillText(o,266,u+m/2+1);const y=new pe(r);y.colorSpace=se;const _=new yh({map:y,transparent:!0,depthTest:!0,depthWrite:!1}),h=new ug(_),p=n?23.5:16.5;return h.scale.set(p,p*(112/512),1),h.renderOrder=20,h}function h2(){if(Vt.has("willow_frond_cutout"))return Vt.get("willow_frond_cutout");const i=256,t=256,e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");n.clearRect(0,0,i,t);let s=811;const o=()=>(s=s*16807%2147483647,(s-1)/2147483646),r=["#2e6629","#3f8236","#569f47","#6eb857","#85ca68"];for(let l=0;l<240;l++)n.fillStyle=r[l%r.length],n.beginPath(),n.ellipse(o()*i,o()*54,5+o()*6,3+o()*4,o()*Math.PI,0,Math.PI*2),n.fill();const a=68;for(let l=0;l<a;l++){const d=l/a*i+(o()-.5)*4,f=128+o()*120,u=(o()-.5)*16;n.strokeStyle="#3b7331",n.lineWidth=1.6,n.beginPath(),n.moveTo(d,8),n.quadraticCurveTo(d+u*.5,f*.52,d+u,f),n.stroke();const m=Math.floor(f/11);for(let x=1;x<=m;x++){const y=x/m,_=d+u*y*y,h=10+(f-10)*y;n.fillStyle=r[(l+x)%r.length];for(const p of[-1,1])n.beginPath(),n.ellipse(_+p*(2.2+o()*1.4),h,3.8*(1.08-y*.25),1.45,p*.58,0,Math.PI*2),n.fill()}}const c=new pe(e);return c.wrapS=he,c.wrapT=Mn,c.repeat.set(3,1),c.colorSpace=se,Vt.set("willow_frond_cutout",c),c}function Aa(i="snow"){const t=`weather_particle_${i}`;if(Vt.has(t))return Vt.get(t);const e=64,n=document.createElement("canvas");n.width=e,n.height=e;const s=n.getContext("2d");s.clearRect(0,0,e,e);const o=e/2,r=e/2;if(i==="rain"){s.save(),s.translate(o,r),s.rotate(.14);const c=s.createLinearGradient(0,-26,0,26);c.addColorStop(0,"rgba(210, 235, 255, 0.0)"),c.addColorStop(.35,"rgba(220, 240, 255, 0.72)"),c.addColorStop(.8,"rgba(240, 250, 255, 0.95)"),c.addColorStop(1,"rgba(240, 250, 255, 0.0)"),s.fillStyle=c,s.beginPath(),s.ellipse(0,0,2.4,25,0,0,Math.PI*2),s.fill(),s.restore()}else{const c=s.createRadialGradient(o,r,1,o,r,e*.46);if(c.addColorStop(0,"rgba(255, 255, 255, 1.0)"),c.addColorStop(.38,"rgba(248, 252, 255, 0.82)"),c.addColorStop(.72,"rgba(235, 245, 255, 0.28)"),c.addColorStop(1,"rgba(235, 245, 255, 0.0)"),s.fillStyle=c,s.beginPath(),s.arc(o,r,e*.46,0,Math.PI*2),s.fill(),i==="snow"){s.strokeStyle="rgba(255, 255, 255, 0.55)",s.lineWidth=1.6;for(let l=0;l<3;l++){const d=l*Math.PI/3;s.beginPath(),s.moveTo(o-Math.cos(d)*18,r-Math.sin(d)*18),s.lineTo(o+Math.cos(d)*18,r+Math.sin(d)*18),s.stroke()}}}const a=new pe(n);return a.colorSpace=se,Vt.set(t,a),a}function Cl(i="curtain_grid"){const t=`curtain_glass_${i}`;if(Vt.has(t))return Vt.get(t);const e=256,n=256,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d"),r=document.createElement("canvas");r.width=e,r.height=n;const a=r.getContext("2d"),c=i==="lobby_warm",l=c?4:3,d=c?2:4,f=e/l,u=n/d,m=o.createLinearGradient(0,0,e*.3,n);c?(m.addColorStop(0,"#2c4d6b"),m.addColorStop(.45,"#4b7394"),m.addColorStop(.75,"#5e5a52"),m.addColorStop(1,"#3d3934")):(m.addColorStop(0,"#1e3a56"),m.addColorStop(.5,"#3b6488"),m.addColorStop(1,"#182e44")),o.fillStyle=m,o.fillRect(0,0,e,n),a.fillStyle="#080c12",a.fillRect(0,0,e,n);for(let h=0;h<d;h++)for(let p=0;p<l;p++){const v=p*f+4,g=h*u+4,S=f-8,b=u-8;if(c&&(o.fillStyle="rgba(255, 224, 170, 0.26)",o.fillRect(v+6,g+8,S-12,6),o.fillStyle="rgba(235, 190, 130, 0.14)",o.fillRect(v+4,g+b*.45,S-8,b*.45)),o.fillStyle="rgba(220, 240, 255, 0.16)",o.beginPath(),o.moveTo(v+2,g+2),o.lineTo(v+S*.58,g+2),o.lineTo(v+S*.24,g+b-2),o.lineTo(v+2,g+b-2),o.closePath(),o.fill(),c||(h*7+p*5)%4!==0){const L=a.createLinearGradient(v,g,v,g+b);L.addColorStop(0,c?"#ffe0a3":"#ffd896"),L.addColorStop(1,c?"#c98e46":"#a8793e"),a.fillStyle=L,a.fillRect(v+2,g+2,S-4,b-4)}else a.fillStyle="#1c2a3a",a.fillRect(v+2,g+2,S-4,b-4)}o.fillStyle=c?"#cfd8e2":"#9fb0c0",a.fillStyle="#0c1218";for(let h=0;h<=l;h++){const p=Math.min(e-5,Math.max(0,h*f-2.5));o.fillRect(p,0,5,n),a.fillRect(p,0,5,n)}for(let h=0;h<=d;h++){const p=Math.min(n-5,Math.max(0,h*u-2.5));o.fillRect(0,p,e,5),a.fillRect(0,p,e,5)}const x=new pe(s);x.wrapS=he,x.wrapT=he,x.colorSpace=se,x.anisotropy=4;const y=new pe(r);y.wrapS=he,y.wrapT=he,y.colorSpace=se;const _={map:x,emissiveMap:y};return Vt.set(t,_),_}const Rr=new Map;function Ra(i,t,e,n,s){const o=Math.max(1,Math.round(e)),r=Math.max(1,Math.round(n)),a=`${i}_${t}_${o}_${r}`;if(Rr.has(a)){const v=Rr.get(a);return s&&!s.includes(v.front)&&s.push(v.front),v}const c=e2(i),l=c.map.clone();l.needsUpdate=!0,l.repeat.set(o,r);const d=c.roughnessMap.clone();d.needsUpdate=!0,d.repeat.set(o,r);const f=c.bumpMap.clone();f.needsUpdate=!0,f.repeat.set(o,r);const u=c.emissiveMap.clone();u.needsUpdate=!0,u.repeat.set(o,r);const m=new H({color:new St(t||"#dce4ec"),map:l,roughnessMap:d,bumpMap:f,bumpScale:.18,emissive:new St("#ffd080"),emissiveMap:u,emissiveIntensity:0,roughness:.92,metalness:.08}),x=c.sideMap.clone();x.needsUpdate=!0,x.repeat.set(1,r);const y=c.sideRoughnessMap.clone();y.needsUpdate=!0,y.repeat.set(1,r);const _=c.sideBumpMap.clone();_.needsUpdate=!0,_.repeat.set(1,r);const h=new H({color:new St(t||"#dce4ec"),map:x,roughnessMap:y,bumpMap:_,bumpScale:.16,roughness:.92,metalness:.05});s&&!s.includes(m)&&s.push(m);const p={front:m,side:h};return Rr.set(a,p),p}function xe(i,t,e,n,s,o,r,a=25,c=17){const l=i>=e*1.18,d=e>i*1.18,f=d?e:i,u=a<=16?a*1.65:a,m=Math.max(1,Math.round(f/u)),x=Math.max(1,Math.round(t/c)),{front:y,side:_}=Ra(n,s,m,x,r);let h;l?h=[_,_,o,o,y,y]:d?h=[y,y,o,o,_,_]:h=[y,y,o,o,y,y];const p=new R(new V(i,t,e),h);return p.castShadow=!0,p.receiveShadow=!0,p}function d2(i){const t=new ee;t.position.set(i.x,0,i.z),t.rotation.y=i.rotY||0,t.userData={entityType:"gate",data:i};const e=new H({color:"#e5dcc8",roughness:.62,metalness:.04}),n=new H({color:"#3e434a",roughness:.55,metalness:.12}),s=new H({color:"#d4cab6",roughness:.7}),o=new H({color:"#5fa89c",roughness:.12,metalness:.55,transparent:!0,opacity:.76});if(i.type==="main_2018"){const r=new yi;r.moveTo(0,0),r.lineTo(2.75,0),r.quadraticCurveTo(3.45,4.18,7.2,4.32),r.lineTo(14.2,4.32),r.lineTo(14.2,5.46),r.quadraticCurveTo(4,6.4,3,22.2),r.lineTo(0,22.2),r.closePath();const a=new Bs(r,{depth:3.24,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,curveSegments:32});a.rotateY(Math.PI/2);const c=new R(a,e);c.position.set(-1.62,0,16.5),c.castShadow=!0,c.receiveShadow=!0,t.add(c);const l=new H({color:"#6b604e",roughness:.86}),d=new R(new V(3.48,16.8,.78),l);d.position.set(0,8.5,15.48);const f=new R(new V(.62,16.8,1.05),l);f.position.set(1.46,8.5,15.15),t.add(d,f);const u=mi({text:"",bg:"#e5dcc8",fg:"#8c2824",withCrest:!0,width:160,height:160}),m=new H({map:u,roughness:.45});for(const K of[1.74,-1.74]){const Q=new R(new ie(2.05,2.05),m);Q.position.set(K,19.8,15.42),Q.rotation.y=K>0?Math.PI/2:-Math.PI/2,t.add(Q)}const x=mi({text:"天津商業大學",bg:"#e5dcc8",fg:"#9e2020",vertical:!0,withCrest:!1,width:128,height:512,fontSize:48}),y=new H({map:x,roughness:.55});for(const K of[1.74,-1.74]){const Q=new R(new ie(1.65,8.8),y);Q.position.set(K,13.5,14.05),Q.rotation.y=K>0?Math.PI/2:-Math.PI/2,t.add(Q)}const{map:_,bumpMap:h}=n2(),p=new H({map:_,bumpMap:h,bumpScale:.26,roughness:.74}),v=new R(new V(3.16,.34,8.3),n);v.position.set(0,.17,9.65);const g=new R(new V(2.96,4.02,8.05),[p,p,s,s,s,s]);g.position.set(0,2.28,9.65),g.castShadow=!0,g.receiveShadow=!0,t.add(v,g);const S=new R(new V(3.26,.32,3.45),n);S.position.set(0,.16,3.85);const b=new R(new V(3.06,3.88,3.22),o);b.position.set(0,2.24,3.85);const A=new R(new V(2.1,1.05,1.8),new H({color:"#d8cfc0",roughness:.7}));A.position.set(0,.82,3.85),t.add(S,b,A);const L=new H({color:"#cfd8e0",metalness:.7,roughness:.25});for(const K of[2.26,3.32,4.38,5.44]){const Q=new R(new V(3.14,3.92,.1),L);Q.position.set(0,2.24,K),t.add(Q)}const w=new R(new V(3.16,.1,3.26),L);w.position.set(0,2.55,3.85),t.add(w);const M=new R(new V(2.7,1.32,16.8),e);M.position.set(0,5.36,-4.6),M.castShadow=!0,M.receiveShadow=!0,t.add(M);const C=new R(new Tt(.72,.76,5.2,20),e);C.position.set(0,2.6,-12.1),C.castShadow=!0,t.add(C);const z=28,T=3.75,N=new R(new V(.95,.36,z),e);N.position.set(0,T+.12,-12.5-z/2),N.castShadow=!0,t.add(N);const F=28,P=z/F;for(let K=0;K<F;K++){const Q=-12.8-(K+.5)*P,ct=K/F*Math.PI*2.3,pt=Math.max(.2,1.45+Math.sin(ct-.5)*1.45),Rt=Math.max(.45,T-pt),tt=new R(new V(.72,Rt,P+.04),e);if(tt.position.set(0,pt+Rt/2,Q),tt.castShadow=!0,tt.receiveShadow=!0,t.add(tt),pt>.45){const Mt=new R(new V(.32,pt,.26),s);Mt.position.set(0,pt/2,Q),Mt.castShadow=!0,t.add(Mt)}}const O=new ve({map:a2(),transparent:!0,opacity:.9,depthWrite:!1}),B=new R(new ie(16.5,7.2),O);B.rotation.x=-Math.PI/2,B.position.set(11.5,.11,2.2),t.add(B);const G=new R(new Tt(.05,.05,2.6,8),n);G.position.set(6.5,1.3,-1.8);const j=new R(new Ue(1.75,.65,8),new H({color:"#1557c0",roughness:.6}));j.position.set(6.5,2.65,-1.8);const $=new R(new Tt(.55,.55,.32,16),new H({color:"#dce3ec",roughness:.5}));$.position.set(6.5,.16,-1.8),t.add(G,j,$);const rt=new H({color:"#1e64b4",roughness:.4}),_t=new H({color:"#e53935",roughness:.4});for(const K of[-2.2,-9.8]){const Q=new R(new V(.45,1.15,.38),rt);Q.position.set(.8,.58,K);const ct=new R(new V(.08,.1,3.6),_t);ct.position.set(.8,.98,K+(K>-5?-1.9:1.9)),t.add(Q,ct)}const X=new H({color:"#f4511e",roughness:.5});for(let K=0;K<6;K++){const Q=4.5+K*2.8,ct=new R(new Ue(.22,.62,10),X);ct.position.set(Q,.31,-9.2-K*.35);const pt=ct.clone();pt.position.set(Q,.31,5.8+K*.25),t.add(ct,pt)}}else if(i.type==="east_steel"){const r=new H({color:"#dce3eb",metalness:.88,roughness:.16}),a=new H({color:"#78828c",metalness:.7,roughness:.3}),c=new H({color:"#c4ad94",roughness:.72}),l=new R(new V(5.2,3.6,6.8),c);l.position.set(-.6,1.8,-9.6),l.castShadow=!0,l.receiveShadow=!0,t.add(l);const d=new R(new V(6.2,.48,7.6),c);d.position.set(-.4,3.72,-9.6),t.add(d);const f=new R(new V(5.3,1.65,4.4),o);f.position.set(-.55,2.1,-9.2),t.add(f);for(let h=0;h<3;h++){const p=-1.6+h*1.5,v=new R(new V(.42,5.6,.42),a);v.position.set(p,2.8,-5.8),v.castShadow=!0;const g=new R(new V(.55,.45,2.6),a);g.position.set(p,5.4,-6.5),t.add(v,g)}for(let h=0;h<7;h++){const p=18.8+(h%2===0?1.6:.4),v=new R(new Tt(.13,.13,p,14),r);v.rotation.x=Math.PI/2,v.position.set(-1.95+h*.65,5.82,2.2),v.castShadow=!0,t.add(v)}for(let h=-4;h<=9;h+=3.2){const p=new R(new Tt(.05,.05,4.2,8),r);p.rotation.z=Math.PI/2,p.position.set(0,5.66,h),t.add(p)}for(let h=0;h<3;h++){const p=new R(new Tt(1.8-h*.25,1.9-h*.25,.22,20),n);p.position.set(0,.11+h*.22,9.2),t.add(p)}const u=mi({text:"天津商業大學",bg:"#f4f6f8",fg:"#182028",vertical:!0,width:128,height:512,fontSize:50}),m=new R(new V(.32,5.2,1.38),new H({map:u,roughness:.4}));m.position.set(.35,3.2,9.2),m.castShadow=!0,t.add(m);const x=new H({color:"#d32f2f",roughness:.5}),y=new R(new Tt(.58,.58,.36,16),x);y.position.set(1.85,.18,8.2);const _=new R(new V(.45,.07,13.5),new H({color:"#f2b705",roughness:.8}));_.position.set(3.2,.05,1.2),t.add(y,_)}else{const r=new R(new V(2.6,5.8,3.2),e);r.position.set(0,2.9,-9.2),r.castShadow=!0;const a=r.clone();a.position.z=9.2,t.add(r,a);const c=new R(new V(3.4,3.6,4.2),o);c.position.set(0,1.8,-12.6);const l=new R(new V(3.8,.65,22.8),e);l.position.set(0,5.75,-1.2),l.castShadow=!0,t.add(c,l);const d=mi({text:"天津商業大學",subText:"TIANJIN UNIVERSITY OF COMMERCE · 西门",bg:"#0f4c8a",fg:"#ffffff",vertical:!1,width:512,height:128,fontSize:44,borderColor:"#cbe4ff"}),f=new H({map:d,roughness:.35});for(const u of[1.95,-1.95]){const m=new R(new ie(7.8,1.6),f);m.position.set(u,5.75,0),m.rotation.y=u>0?Math.PI/2:-Math.PI/2,t.add(m)}}return t}function u2(i,t,e=null){const n=new ee;n.position.set(i.x,0,i.z),n.rotation.y=i.rotY||0,n.userData={entityType:"building",buildingId:i.id,data:i};const s=(T,N)=>(T.userData.summerHex=N,e&&!e.includes(T)&&e.push(T),T),o=i.color||"#dce4ec",r=new H({color:new St(o).multiplyScalar(.76),roughness:.88}),a=new H({color:"#454f59",roughness:.78}),c=new H({color:"#dce2e8",roughness:.58}),l=new H({color:"#394450",roughness:.5,metalness:.3}),d=new H({color:"#6b5850",roughness:.72}),f=new H({color:"#b5afa6",roughness:.82}),u=Cl("curtain_grid"),m=Cl("lobby_warm"),x=new H({color:"#1b5e9e",map:u.map,emissive:new St("#70b8ff"),emissiveMap:u.emissiveMap,emissiveIntensity:0,roughness:.14,metalness:.62}),y=new H({color:"#b8cadb",map:u.map,emissive:new St("#ffd996"),emissiveMap:u.emissiveMap,emissiveIntensity:0,roughness:.16,metalness:.52}),_=new H({color:"#d4e2ee",map:m.map,emissive:new St("#ffe2a8"),emissiveMap:m.emissiveMap,emissiveIntensity:0,roughness:.18,metalness:.38});t.push(x,y,_);const h=Math.max(8,i.w),p=Math.max(8,i.d),v=Math.max(4,i.h),g=["fiu_oval_96","gym_95","gym_94","rotunda","golf_dome"].includes(i.shape),S=Jn(!g),b=new R(new ie(h+6.8,p+6.8),new ve({map:S,transparent:!0,opacity:.72,depthWrite:!1}));if(b.rotation.x=-Math.PI/2,b.position.y=.036,n.add(b),!g){const T=new R(new V(h+1.8,.1,p+1.8),new H({color:"#b4afa5",roughness:.86}));T.position.y=.04,T.receiveShadow=!0,n.add(T)}if(i.shape==="library_91"){const T=Math.min(5.2,v*.25),N=v-T,F=new R(new V(h,T,p),d);F.position.y=T/2,F.castShadow=!0,F.receiveShadow=!0,n.add(F);const P=new R(new V(h+.9,.55,p+.9),new H({color:"#7d685e",roughness:.65}));P.position.y=T+.1,n.add(P);const O=14,B=h*.88/O;for(let J=0;J<O;J++){const ot=-h*.44+(J+.5)*B;if(!(Math.abs(ot)<h*.14))for(const et of[-1,1]){const bt=new R(new V(B*.56,T*.68,.35),_);bt.position.set(ot,T*.48,et*(p*.5+.05)),n.add(bt)}}const G=xe(h*.96,N,p*.94,"library",o,a,t,15,N);G.position.y=T+N/2,n.add(G);const j=new H({color:"#d8dfe6",roughness:.68});for(const J of[-1,1])for(const ot of[-1,1]){const et=new R(new V(h*.11,N+.8,p*.16),j);et.position.set(J*h*.435,T+(N+.8)/2,ot*p*.4),et.castShadow=!0,n.add(et)}{const J=T+N*.72;for(let ot=0;ot<12;ot++){const et=-h*.42+(ot+.5)*(h*.84/12);if(!(Math.abs(et)<h*.16))for(const bt of[-1,1]){const wt=new R(new V(4.2,.55,1.35),c);wt.position.set(et,J,bt*(p*.47+.45)),wt.rotation.x=bt*.25,wt.castShadow=!0,n.add(wt)}}}const $=new R(new V(h*.92,1.6,p*.9),y);$.position.y=v+.8;const rt=new R(new V(h*1.01,.75,p*.99),l);rt.position.y=v+1.85,rt.castShadow=!0,n.add($,rt);const _t=new R(new V(.6,N*.82,p*.46),y);_t.position.set(-h*.482,T+N*.44,0),n.add(_t);const X=h*.27,K=v+5.2,{side:Q}=Ra("library","#e4e9ef",1,2,t),ct=Q.map.clone();ct.needsUpdate=!0,ct.offset.x=.5;const pt=Q.bumpMap.clone();pt.needsUpdate=!0,pt.offset.x=.5;const Rt=new H({color:new St("#e3e8ee"),map:ct,bumpMap:pt,bumpScale:.14,roughness:.78}),tt=new R(new V(X,K,p*1.03),Rt);tt.position.y=K/2,tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt);const Mt=new R(new V(X*.92,1.5,p*1),y);Mt.position.y=K+.75;const nt=new R(new V(X*1.2,.9,p*1.12),c);nt.position.y=K+1.85,nt.castShadow=!0,n.add(Mt,nt);const lt=new H({color:"#cfd7df",metalness:.55,roughness:.3});for(const J of[-1,1]){const ot=J*(p*.515);for(const Ft of[-1,1]){const Nt=new R(new V(2.6,K*.86,.5),y);Nt.position.set(Ft*(X*.38),K*.46,ot),n.add(Nt);for(let It=1;It<=5;It++){const Zt=new R(new V(2.75,.2,.62),lt);Zt.position.set(Ft*(X*.38),It*3.8,ot),n.add(Zt)}}const et=X*.4,bt=v*.56,wt=new R(new V(et,bt,.68),_);wt.position.set(0,bt*.54,ot),n.add(wt);for(const Ft of[-et*.25,0,et*.25]){const Nt=new R(new V(.22,bt,.78),lt);Nt.position.set(Ft,bt*.54,ot),n.add(Nt)}for(const Ft of[bt*.35,bt*.68]){const Nt=new R(new V(et,.22,.78),lt);Nt.position.set(0,Ft+.5,ot),n.add(Nt)}const At=Math.min(1.55,X*.74/6),qt=Math.min(.42,At*.38);for(let Ft=-3;Ft<=3;Ft++){const Nt=new R(new V(qt,3.8,.55),l);Nt.position.set(Ft*At,v*.84,ot);const It=new R(new V(qt*1.1,.46,.55),l);It.position.set(Ft*At,v*.69,ot),n.add(Nt,It)}for(const Ft of[-X*.28,X*.28]){const Nt=new R(new V(1.8,1.1,.55),l);Nt.position.set(Ft,K-.85,ot),n.add(Nt)}const vt=new R(new V(X*.64,.42,6.4),l);vt.position.set(0,T+.45,J*(p*.5+2.9)),vt.castShadow=!0;for(const Ft of[-X*.22,X*.22]){const Nt=new R(new Tt(.06,.06,5.2,6),lt);Nt.position.set(Ft,T+2.1,J*(p*.5+2.2)),Nt.rotation.x=J*.72,n.add(Nt)}const Ut=new R(new V(X*.74,.85,4.9),new H({color:"#c2bab0",roughness:.75}));Ut.position.set(0,.42,J*(p*.5+2.2)),n.add(vt,Ut)}const U=-p/2-8.5,ut=new R(new Tt(4.4,5.1,.26,24),new H({color:"#4d3b2f",roughness:.95}));ut.scale.set(1.18,1,.76),ut.position.set(0,.13,U),n.add(ut);const at=s(new H({color:"#2f6e31",roughness:.88}),"#2f6e31"),xt=[new H({color:"#c62828",roughness:.82}),new H({color:"#ef6c00",roughness:.82}),new H({color:"#56233b",roughness:.86}),new H({color:"#d85780",roughness:.82})];[{rx:4.9,rz:3.5,y:.24,r:.48,count:22,matIdx:3},{rx:4.1,rz:2.9,y:.34,r:.46,count:18,matIdx:2},{rx:3.4,rz:2.3,y:.44,r:.5,count:16,matIdx:0}].forEach((J,ot)=>{for(let et=0;et<J.count;et++){const bt=et/J.count*Math.PI*2+ot*.2,wt=ot===2&&et%3===0?xt[1]:ot===0&&et%4===0?at:xt[J.matIdx],At=new R(new cn(J.r,1),wt);At.scale.set(1.25,.68,1.15),At.position.set(Math.cos(bt)*J.rx,J.y,U+Math.sin(bt)*J.rz),n.add(At)}});const{map:Bt,bumpMap:Lt}=i2(),D=new Ne(2.45,28,22),E=D.attributes.position;for(let J=0;J<E.count;J++){let ot=E.getX(J),et=E.getY(J),bt=E.getZ(J);const wt=et>0?1-Math.max(0,bt*.085)+Math.max(0,-bt*.045):.72,At=1+Math.sin(ot*1.9+et*1.5)*.035+Math.cos(bt*1.7-et*1.3)*.03;ot*=.54*At,et*=.92*wt,bt*=1.36*At,E.setXYZ(J,ot,et,bt)}D.computeVertexNormals();const Z=new R(D,new H({map:Bt,bumpMap:Lt,bumpScale:.16,roughness:.86}));return Z.position.set(0,1.95,U),Z.rotation.y=Math.PI/2-.18,Z.castShadow=!0,Z.receiveShadow=!0,n.add(Z),n}if(i.shape==="fiu_oval_96"){const T=h*.5,N=p*.5,F=h*.31,P=p*.29,O=17.6,B=new H({color:"#2b9478",roughness:.72}),G=new H({color:"#6e1d27",emissive:new St("#ff9d6c"),emissiveIntensity:0,roughness:.18,metalness:.45});t.push(G);const{front:j}=Ra("fiu_ring","#9da5ad",1,1,t),$=.34,rt=Math.PI*2-.48,_t=44,X=new yi;for(let dt=0;dt<=_t;dt++){const yt=$+(rt-$)*dt/_t,zt=Math.cos(yt)*T,te=Math.sin(yt)*N;dt===0?X.moveTo(zt,te):X.lineTo(zt,te)}for(let dt=_t;dt>=0;dt--){const yt=$+(rt-$)*dt/_t,zt=Math.cos(yt)*F,te=Math.sin(yt)*P;X.lineTo(zt,te)}X.closePath();const K=new Bs(X,{depth:O,bevelEnabled:!1});K.rotateX(-Math.PI/2);const Q=K.attributes.uv;for(let dt=0;dt<Q.count;dt++)Q.setXY(dt,Q.getX(dt)*.045,Q.getY(dt)/O);const ct=new R(K,[B,j]);ct.castShadow=!0,ct.receiveShadow=!0,n.add(ct);for(const[dt,yt]of[[1.4,12],[2.8,10],[4.5,14]]){const zt=(T+F)*.5,te=(N+P)*.5,ye=new R(new V(yt,2.4,5.2),new H({color:"#cfd8df",roughness:.5,metalness:.3}));ye.position.set(Math.cos(dt)*zt,O+1.2,-Math.sin(dt)*te),ye.rotation.y=dt,ye.castShadow=!0,n.add(ye)}const pt=h/133.8,Rt=p/109.1,tt=Ke.clamp(Math.min(pt,Rt),.14,2.2),Mt=-.07;for(const[dt,yt]of[[$,1],[rt,-1]]){const zt=Math.cos(dt)*((T+F)*.5),te=-Math.sin(dt)*((N+P)*.5),ye=11.8*tt,ne=13.8*tt,Ve=xe(ye,O+2.6,ne,"bldg26","#dce1e6",B,t,11,O+2.6);Ve.position.set(zt,(O+2.6)/2,te),Ve.rotation.y=dt,n.add(Ve);for(let Ei=1;Ei<=3;Ei++){const un=new R(new V(2.4*tt,.36,1.45*tt),c);un.position.set(zt+Math.cos(dt)*(1.8*tt)+Math.sin(dt)*yt*(ne*.5+.45*tt),4.2+Ei*3.8,te-Math.sin(dt)*(1.8*tt)+Math.cos(dt)*yt*(ne*.5+.45*tt)),un.rotation.y=dt,n.add(un)}const je=new R(new V(5.6*tt,O+1.4,6*tt),G);je.position.set(zt+Math.cos(dt)*(3.3*tt),(O+1.4)*.52,te-Math.sin(dt)*(3.3*tt)-yt*(4*tt)),je.rotation.y=dt,n.add(je);const ii=new R(new V(5.4*tt,.55,9.2*tt),new H({color:"#aeb8c2",metalness:.5,roughness:.35}));ii.position.set(zt+Math.cos(dt)*(6.8*tt),3.8,te-Math.sin(dt)*(6.8*tt)),ii.rotation.y=dt,ii.castShadow=!0,n.add(ii)}const nt=Math.cos(Mt)*(T*.82),lt=-Math.sin(Mt)*(N*.82),U=29*tt,ut=new R(new V(5.8*tt,2.05,U),new H({color:"#b8c2cc",metalness:.52,roughness:.32}));ut.position.set(nt,8.25,lt),ut.rotation.y=Mt,ut.castShadow=!0;const at=new R(new V(6.02*tt,.78,U*.94),l);at.position.set(nt,8.32,lt),at.rotation.y=Mt,n.add(ut,at);for(const dt of[-9.5,-3.2,3.2,9.5]){const yt=new R(new V(1.18*tt,7.4,1.38*tt),c);yt.position.set(nt-Math.sin(Mt)*(dt*tt),3.7,lt-Math.cos(Mt)*(dt*tt)),yt.rotation.y=Mt,yt.castShadow=!0,n.add(yt)}const xt=Ta().clone();xt.needsUpdate=!0,xt.repeat.set(4,4);const mt=new R(new ie(36*tt,34*tt),new H({map:xt,color:"#dbd4c7",roughness:.76}));mt.rotation.order="YXZ",mt.rotation.y=Mt,mt.rotation.x=-Math.PI/2,mt.position.set(nt+Math.cos(Mt)*(14.5*tt),.068,lt-Math.sin(Mt)*(14.5*tt)),mt.receiveShadow=!0,n.add(mt);const Bt=new ee;Bt.position.set(nt+Math.cos(Mt)*(13.5*tt)+Math.sin(Mt)*(12.5*tt),0,lt-Math.sin(Mt)*(13.5*tt)+Math.cos(Mt)*(12.5*tt)),Bt.rotation.y=Mt;const Lt=new R(new V(2.6,2.5,2.2),new H({color:"#f2f6fa",roughness:.5}));Lt.position.y=1.25;const D=new R(new Ue(2.1,.7,4),new H({color:"#0288d1",roughness:.4}));D.rotation.y=Math.PI/4,D.position.y=2.82,Bt.add(Lt,D),n.add(Bt);const E=Math.max(18,v*3.12),Z=41*tt,J=15.8*tt,ot=new ee;ot.position.set(-T*.52,0,N*.48),ot.rotation.y=1.05;const et=new R(new V(Z*.98,7.2,J+.8*tt),d);et.position.y=3.6,et.castShadow=!0,ot.add(et);const bt=Math.max(8,E-9.4),wt=[{ox:0,oz:.55*tt,w:Z*.44,ry:0},{ox:-Z*.31,oz:0,w:Z*.33,ry:.13},{ox:Z*.31,oz:0,w:Z*.33,ry:-.13}];for(const dt of wt){const yt=xe(dt.w,bt,J,"fiu_tower","#c8bda9",a,t,13.5,bt/2);yt.position.set(dt.ox,7.2+bt/2,dt.oz),yt.rotation.y=dt.ry,ot.add(yt)}const At=new H({color:"#bfb5a2",roughness:.72});for(const dt of[-1,1]){const yt=dt*(Z*.47),zt=new R(new V(3*tt,E-1.2,J*.86),At);zt.position.set(yt,(E-1.2)/2,-.4*tt),zt.rotation.y=-dt*.13,zt.castShadow=!0,ot.add(zt);for(let te=0;te<15;te++){const ye=8.8+te*(bt/16),ne=new R(new V(3.22*tt,.32,3.2*tt),At);ne.position.set(yt+dt*.15,ye,-.4*tt),ot.add(ne)}}const qt=new R(new V(Z*.9,1.9,J*.82),l);qt.position.y=E-1.15;const vt=new R(new V(Z*.93,.55,J*.88),new H({color:"#b84830",roughness:.55}));vt.position.y=E-.15;const Ut=new R(new V(Z*.99,.68,J*.98),new H({color:"#cfc6b8",roughness:.58}));Ut.position.y=E+.42,ot.add(qt,vt,Ut);const Ft=new R(new V(12*tt,O-1,9.5*tt),G);Ft.position.set(12*tt,(O-1)/2,10.5*tt),ot.add(Ft),n.add(ot);const Nt=new R(new Tt(1,1,.16,36),new H({color:"#c98874",roughness:.86}));Nt.scale.set(F*.96,1,P*.96),Nt.position.y=.08,Nt.receiveShadow=!0,n.add(Nt);const It=s(new H({color:"#559e4c",roughness:.88}),"#559e4c");for(const[dt,yt]of[[-9,-7],[9,-7],[-9,8],[7,8]]){const zt=new R(new V(11.5*tt,.26,8.5*tt),It);zt.position.set(dt*tt,.16,yt*tt),n.add(zt)}const Zt=8.5*tt,Xt=new R(new Tt(Zt,Zt,O+.6,24),y);Xt.position.set(F*.42,(O+.6)/2,P*.48),Xt.castShadow=!0;const de=new R(new Tt(Zt*1.05,Zt*1.05,.6,24),B);de.position.set(F*.42,O+.9,P*.48),n.add(Xt,de);const W=new ee;W.position.set(8.5*tt,2.3,-6.5*tt),W.scale.setScalar(Math.max(.4,Math.min(1.3,tt)));const Ct=new H({color:"#e62617",roughness:.25,metalness:.2}),ht=new R(new gi(2.1,.28,12,28,Math.PI*1.35),Ct);ht.rotation.z=-.5;const ft=new R(new gi(1.8,.24,12,24,Math.PI*1.15),Ct);return ft.rotation.x=Math.PI/2,ft.position.y=.2,W.add(ht,ft),n.add(W),n}if(i.shape==="lab_92"){const T=new H({color:"#eff3f7",roughness:.62}),N=new H({color:"#f7f9fb",roughness:.52}),F=p*.28,P=v*.54,O=xe(h*.92,P,F,"lab_modern","#edf2f7",a,t,14,P);O.position.set(0,v-P/2,-p*.14),n.add(O);const B=v-P;for(const ut of[-h*.34,0,h*.34]){const at=ut===0?h*.16:h*.24,xt=xe(at,B,F*.96,"lab_modern","#e8eef4",a,t,12,B);xt.position.set(ut,B/2,-p*.14),n.add(xt)}const G=new R(new V(h*.93,.95,F+1.5),T);G.position.set(0,v-.35,-p*.14);const j=new R(new V(h*.93,.85,F+1.4),T);j.position.set(0,v-P+.35,-p*.14),n.add(G,j);const $=54;for(let ut=0;ut<=$;ut++){const at=-h*.445+h*.89*ut/$,xt=new R(new V(.46,P-.5,1.38),N);xt.position.set(at,v-P/2,-p*.14-F*.5-.45),xt.castShadow=!0,n.add(xt)}for(const ut of[-1,1]){const at=xe(h*.18,v+.8,p*.68,"lab_modern","#eff3f7",a,t,14,v);at.position.set(ut*h*.41,(v+.8)/2,p*.08),n.add(at);for(let xt=-5;xt<=5;xt++){const mt=new R(new V(.42,v*.74,1.1),N);mt.position.set(ut*h*.41+xt*(h*.015),v*.58,p*.08-p*.34-.35),n.add(mt)}for(let xt=-4;xt<=4;xt++){const mt=new R(new V(.95,v*.72,.35),N);mt.position.set(ut*(h*.5+.2),v*.56,p*.08+xt*(p*.065)),n.add(mt)}}const rt=xe(h*.72,v*.92,p*.24,"lab_modern","#e5ecf3",a,t,16,v);rt.position.set(0,v*.92/2,p*.3),n.add(rt);const _t=h*.76,X=p*.18,K=5.1,Q=-p*.39,ct=-h*.05,pt=Math.min(6.2,X*.36,_t*.22),Rt=Math.max(6.8,pt*1.15),tt=new yi;tt.moveTo(-_t/2,-X/2),tt.lineTo(_t/2,-X/2),tt.lineTo(_t/2,X/2),tt.lineTo(-_t/2,X/2),tt.closePath();const Mt=new No;Mt.absarc(0,0,pt,0,Math.PI*2,!0),tt.holes.push(Mt);const nt=new Bs(tt,{depth:.88,bevelEnabled:!1});nt.rotateX(-Math.PI/2);const lt=new R(nt,T);lt.position.set(ct,K-.88,Q),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt);const U=Math.max(4,_t*.5-Rt);for(const ut of[-1,1]){const at=ct+ut*(Rt+U*.5),xt=new R(new V(U-.6,K-.9,X*.82),_);xt.position.set(at,(K-.9)/2,Q);const mt=new R(new V(1.4,K,X),T);mt.position.set(ct+ut*(_t*.5-.7),K/2,Q),mt.castShadow=!0;const Bt=new R(new V(1.2,K-.8,X*.96),T);Bt.position.set(ct+ut*Rt,(K-.8)/2,Q),Bt.castShadow=!0,n.add(xt,mt,Bt);const Lt=Math.max(6,Math.round(U/2.1));for(let D=1;D<Lt;D++){const E=at-U*.5+U*D/Lt,Z=new R(new V(.42,K-.85,.95),N);Z.position.set(E,(K-.85)/2,Q-X*.46),Z.castShadow=!0,n.add(Z)}}for(let ut=0;ut<3;ut++){const at=new R(new Tt(14+ut*2.4,15.2+ut*2.4,.24,28),new H({color:ut%2===0?"#dce3ea":"#cfd8e0",roughness:.74}));at.scale.set(1.55,1,.46),at.position.set(ct,.38-ut*.12,Q-X*.45),at.receiveShadow=!0,n.add(at)}return n}if(i.shape==="gym_95"){const T=h*.5,N=p*.5,F=v*.33,P=new R(new Tt(.84,.86,F,36),y);P.scale.set(T,1,N),P.position.y=F/2,n.add(P);const O=28;for(let U=0;U<O;U++){const ut=U/O*Math.PI*2,at=new R(new Tt(.45,.48,F,12),c);at.position.set(Math.cos(ut)*(T*.98),F/2,Math.sin(ut)*(N*.98)),at.castShadow=!0,n.add(at)}const B=new R(new Tt(1.04,1.03,1.35,44),c);B.scale.set(T,1,N),B.position.y=F+.55,B.castShadow=!0,n.add(B);const G=v*.34,j=F+1.1+G/2,$=new R(new Tt(.92,.9,G,44),x);$.scale.set(T,1,N),$.position.y=j,n.add($);const rt=new H({color:"#d8e0e8",metalness:.7,roughness:.25});for(let U=0;U<32;U++){const ut=U/32*Math.PI*2,at=new R(new V(.22,G,.22),rt);at.position.set(Math.cos(ut)*(T*.915),j,Math.sin(ut)*(N*.915)),n.add(at)}const _t=new H({color:"#8f9ba6",metalness:.65,roughness:.3}),X=new R(new Tt(1.2,.91,v*.24,48),_t);X.scale.set(T,1,N),X.position.y=v*.79,X.castShadow=!0,n.add(X);const K=new H({color:"#454e57",metalness:.5,roughness:.4});for(let U=0;U<48;U++){const ut=U/48*Math.PI*2,at=new R(new V(T*.26,.32,.24),K);at.position.set(Math.cos(ut)*(T*1.05),v*.78,Math.sin(ut)*(N*1.05)),at.rotation.y=-ut,at.rotation.z=.36,n.add(at)}const Q=new R(new Ne(1,40,18,0,Math.PI*2,0,Math.PI*.35),new H({color:"#d4dce4",metalness:.58,roughness:.26}));Q.scale.set(T*1.2,v*.34,N*1.2),Q.position.y=v*.86,Q.castShadow=!0,n.add(Q);const ct=p*.58,pt=new R(new V(7.2,1.15,ct),c);pt.position.set(T+3.2,F+.55,0),pt.castShadow=!0,n.add(pt);for(let U=-3;U<=3;U++){const ut=new R(new Tt(.42,.45,F,12),c);ut.position.set(T+6.1,F/2,U*(ct/6.6)),ut.castShadow=!0,n.add(ut)}["#0081c8","#fcb131","#222222","#00a651","#ee334e"].forEach((U,ut)=>{const at=new R(new gi(1.22,.17,12,28),new H({color:U,roughness:.25,metalness:.2})),xt=(ut-2)*1.5,mt=ut%2===0?F+1.85:F+.65;at.position.set(T+6.95,mt,xt),at.rotation.y=Math.PI/2,n.add(at)});const tt=mi({text:"天津商業大學體育館",bg:"#1d1f22",fg:"#d4af37",vertical:!1,width:512,height:96,fontSize:42}),Mt=new H({color:"#1d1f22",roughness:.25}),nt=new R(new V(1.1,1.35,11.5),[new H({map:tt,roughness:.22,metalness:.3}),Mt,Mt,Mt,Mt,Mt]);nt.position.set(T+14.5,.68,0),nt.castShadow=!0,n.add(nt);const lt=new H({color:"#e4eaf0",metalness:.85,roughness:.16});return[-3.4,0,3.4].forEach((U,ut)=>{const at=ut===1?15.6:14,xt=new R(new Tt(.08,.13,at,10),lt);xt.position.set(T+13,at/2,U),xt.castShadow=!0,n.add(xt);const mt=new R(new ie(2.5,1.55),new H({color:ut===1?"#de2910":"#f5f8fc",side:Oe,roughness:.6}));mt.position.set(T+13,at-1,U+1.25),mt.rotation.y=Math.PI/2+.12,n.add(mt)}),n}if(i.shape==="gym_94"){const T=xe(h*.84,v*.88,p*.44,"academic",o,a,t,14,v);T.position.set(-1.5,v*.88/2,-p*.25),n.add(T);const N=h*.49,F=p*.31,P=p*.18,O=new R(new Tt(.96,1,v*.45,32),c);O.scale.set(N,1,F),O.position.set(1.5,v*.225,P),O.castShadow=!0,n.add(O);const B=new R(new Tt(.98,.96,v*.3,32),x);B.scale.set(N,1,F),B.position.set(1.5,v*.58,P),n.add(B);const G=new R(new Ne(1,36,16,0,Math.PI*2,0,Math.PI*.42),new H({color:"#d2dae2",metalness:.62,roughness:.26}));return G.scale.set(N*1.12,v*.48,F*1.12),G.position.set(1.5,v*.68,P),G.castShadow=!0,n.add(G),n}if(i.shape==="bldg26_curved"){const T=o,N=new H({color:"#6b6257",roughness:.85}),F=new H({color:"#dde3e9",metalness:.58,roughness:.28}),P=3.6,O=xe(h*.76,v-P,p*.38,"bldg26",T,a,t,12,v-P);O.position.set(-h*.1,P+(v-P)/2,p*.25);const B=new R(new V(h*.76,P,p*.38),N);B.position.set(-h*.1,P/2,p*.25),n.add(B,O);const G=xe(h*.34,v-P,p*.84,"bldg26",T,a,t,12,v-P);G.position.set(h*.25,P+(v-P)/2,-p*.08),G.rotation.y=.28;const j=new R(new V(h*.34,P,p*.84),N);j.position.set(h*.25,P/2,-p*.08),j.rotation.y=.28,n.add(j,G);const $=new R(new V(.6,v*.72,3.6),y);$.position.set(h*.42,v*.46,p*.02),$.rotation.y=.28,n.add($);const rt=p*.26,_t=h*.2,X=p*.21,K=new H({color:T,roughness:.66}),Q=new R(new Tt(rt,rt,P,28),N);Q.position.set(_t,P/2,X),n.add(Q);const ct=new R(new Tt(rt*.94,rt*.94,v*.64,28),y);ct.position.set(_t,P+v*.32,X),n.add(ct);const pt=(v-P-2.6)/3;for(let Mt=0;Mt<=3;Mt++){const nt=P+Mt*pt,lt=new R(new Tt(rt*1.005,rt*1.005,1.08,32),K);lt.position.set(_t,nt+.35,X),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt)}for(let Mt=0;Mt<7;Mt++){const nt=-.35+Mt/6*(Math.PI*.88),lt=new R(new V(.68,v-P,.68),K);lt.position.set(_t+Math.sin(nt)*(rt*.985),P+(v-P)/2,X+Math.cos(nt)*(rt*.985)),lt.rotation.y=nt,lt.castShadow=!0,n.add(lt)}for(let Mt=0;Mt<3;Mt++){const nt=P+1.15+Mt*pt;for(let lt=0;lt<4;lt++){const U=new R(new Tt(rt*1.022,rt*1.022,.11,32,1,!0,-.32,Math.PI*.86),F);U.position.set(_t,nt+lt*.44,X),n.add(U)}}const Rt=2.9,tt=new R(new Tt(rt*1.01,rt*1.01,Rt,32),K);tt.position.set(_t,v+.35-Rt/2,X),tt.castShadow=!0;for(let Mt=0;Mt<3;Mt++){const nt=new R(new Tt(rt*1.024,rt*1.024,.14,32,1,!0,-.3,Math.PI*.84),F);nt.position.set(_t,v-1.35+Mt*.34,X),n.add(nt)}return n.add(tt),n}if(i.shape==="bldg80_semi"){const T=xe(h,v,p*.56,"academic",o,a,t,15,v);T.position.set(0,v/2,p*.2),n.add(T);const N=new R(new V(h+.6,.7,p*.56+.6),c);N.position.set(0,v+.35,p*.2),n.add(N);const F=v*.58,P=h*.46,O=-p*.1,B=new R(new Tt(P*.96,P*.98,F,32,1,!1,Math.PI*.5,Math.PI),y);B.rotation.y=Math.PI/2,B.position.set(0,F/2,O),B.castShadow=!0,n.add(B);for(let $=0;$<=10;$++){const rt=Math.PI+$/10*Math.PI,_t=new R(new V(.65,F+.4,.9),c);_t.position.set(Math.cos(rt)*P,(F+.4)/2,O+Math.sin(rt)*P),_t.rotation.y=-rt,_t.castShadow=!0,n.add(_t)}const G=new R(new Tt(P*1.04,P*1.04,.75,32),c);G.position.set(0,F+.38,O);const j=new R(new Tt(P*.55,P*.62,1.1,24),x);return j.position.set(0,F+1.1,O-1.5),n.add(G,j),n}if(i.shape==="rotunda"||i.shape==="golf_dome"){const T=Math.min(h,p)*.48,N=i.shape==="rotunda",F=new R(new Tt(T*1.08,T*1.14,.9,32),f);F.position.y=.45,F.receiveShadow=!0,n.add(F);const P=v*.74,O=new R(new Tt(T*.88,T*.9,P,32),N?y:new H({color:o,roughness:.7}));O.position.y=.9+P/2,O.castShadow=!0,n.add(O);const B=N?16:12;for(let $=0;$<B;$++){const rt=$/B*Math.PI*2,_t=new R(new Tt(.36,.4,P,10),c);_t.position.set(Math.cos(rt)*(T*.98),.9+P/2,Math.sin(rt)*(T*.98)),_t.castShadow=!0,n.add(_t)}const G=new R(new Tt(T*1.06,T*1.03,.85,36),c);G.position.y=.9+P+.35,G.castShadow=!0,n.add(G);const j=new R(new Ne(T*.96,32,16,0,Math.PI*2,0,Math.PI*.44),N?new H({color:"#4578a8",metalness:.55,roughness:.25}):new H({color:"#eef3f8",roughness:.45}));if(j.position.y=.9+P+.4,j.castShadow=!0,n.add(j),N){const $=new R(new V(7.2,4.6,4.2),c);$.position.set(0,2.6,T+1.2),$.castShadow=!0,n.add($)}return n}if(i.shape==="auditorium"){const T=xe(h*.92,v,p*.84,"admin",o,a,t,14,v);T.position.set(0,v/2,-p*.04),n.add(T);const N=new R(new V(h*.68,v*.36,p*.26),new H({color:o,roughness:.72}));N.position.set(0,v+v*.36/2,-p*.28),N.castShadow=!0,n.add(N);const F=new Tt(h*.52,h*.52,p*.86,3);F.rotateZ(Math.PI/2),F.rotateY(Math.PI/2),F.scale(1,.28,1);const P=new R(F,new H({color:"#455a6e",metalness:.4,roughness:.5}));P.position.set(0,v+1.1,-p*.04),P.castShadow=!0,n.add(P);const O=p*.38,B=new R(new V(h*.62,v*.78,.6),y);B.position.set(0,v*.42,O);const G=new R(new V(h*.76,1.1,4.8),c);G.position.set(0,v*.88,O+1.8),G.castShadow=!0,n.add(B,G);for(let $=0;$<6;$++){const rt=-h*.32+$/5*(h*.64),_t=new R(new V(.75,v*.84,.75),c);_t.position.set(rt,v*.84/2,O+3.4),_t.castShadow=!0,n.add(_t)}const j=new R(new V(h*.72,1,5.2),f);return j.position.set(0,.5,O+3.6),n.add(j),n}if(i.shape==="courtyard"){const T=Math.min(13.5,Math.min(h,p)*.28),N=xe(h,v,T,"admin",o,a,t,14,v);N.position.set(0,v/2,p/2-T/2);const F=xe(h,v,T,"admin",o,a,t,14,v);F.position.set(0,v/2,-p/2+T/2);const P=Math.max(4,p-T*2),O=xe(T,v,P,"admin",o,a,t,14,v);O.position.set(-h/2+T/2,v/2,0);const B=xe(T,v,P,"admin",o,a,t,14,v);B.position.set(h/2-T/2,v/2,0),n.add(N,F,O,B);const G=new R(new V(h+.6,.65,T+.6),c);G.position.set(0,v+.32,-p/2+T/2);const j=G.clone();j.position.z=p/2-T/2,n.add(G,j);const $=new R(new V(Math.max(4,h-T*2),.25,P),s(new H({color:"#58a24e",roughness:.9}),"#58a24e"));$.position.y=.12,n.add($);const rt=new R(new V(h*.26,v+1.6,1.8),c);rt.position.set(0,(v+1.6)/2,p/2+.4);const _t=new R(new V(h*.18,v*.72,2.1),y);_t.position.set(0,v*.42,p/2+.4);const X=new R(new V(h*.3,.55,4.2),l);return X.position.set(0,4.2,p/2+2.4),X.castShadow=!0,n.add(rt,_t,X),n}if(i.shape==="u_shape"){const T=xe(h,v,p*.32,"academic",o,a,t,14,v);T.position.set(0,v/2,-p*.34);const N=h*.26,F=p*.68,P=xe(N,v,F,"academic",o,a,t,14,v);P.position.set(-h*.37,v/2,p*.16);const O=xe(N,v,F,"academic",o,a,t,14,v);O.position.set(h*.37,v/2,p*.16);const B=new R(new V(h*.2,v+2,2.2),y);B.position.set(0,(v+2)/2,-p*.17);const G=new R(new V(h+.6,.65,p*.33),c);return G.position.set(0,v+.32,-p*.34),n.add(T,P,O,B,G),n}if(i.shape==="l_shape"){const N=i.category==="学生公寓"?"dorm_south":"academic",F=xe(h,v,p*.38,N,o,a,t,14,v);F.position.set(0,v/2,-p*.31);const P=xe(h*.38,v,p*.62,N,o,a,t,14,v);P.position.set(h*.31,v/2,p*.19);const O=new R(new V(h*.18,v+2.2,p*.18),y);O.position.set(h*.14,(v+2.2)/2,-p*.1);const B=new R(new V(h+.5,.65,p*.38+.5),c);B.position.set(0,v+.32,-p*.31);const G=new R(new V(h*.38+.5,.65,p*.62+.5),c);return G.position.set(h*.31,v+.32,p*.19),n.add(F,P,O,B,G),n}if(i.shape==="workshop"){const T=xe(h,v*.82,p,"academic",o,a,t,18,v);T.position.y=v*.82/2,n.add(T);const N=h>=p,F=N?p*.56:h*.56,P=N?h+1.2:p+1.2,O=new Tt(F,F,P,3);O.rotateZ(Math.PI/2),N||O.rotateY(Math.PI/2),O.scale(1,.24,1);const B=new H({color:"#2e6da4",metalness:.45,roughness:.48}),G=new R(O,B);G.position.y=v*.82+.7,G.castShadow=!0,n.add(G);const j=new R(new V(N?h*.65:4.2,1.2,N?4.2:p*.65),x);return j.position.y=v+.45,n.add(j),n}if(i.shape==="hospital"){const T=xe(h,v,p,"academic","#f5f8fb",a,t,14,v);T.position.y=v/2,n.add(T);const N=new R(new V(h+.4,.75,p+.4),new H({color:"#1976d2",roughness:.4}));N.position.y=v+.35;const F=new R(new V(h*.32,.55,4.8),c);F.position.set(0,3.8,p/2+2.1),F.castShadow=!0,n.add(N,F);const P=new H({color:"#e53935",emissive:new St("#ff3b30"),emissiveIntensity:.45,roughness:.3}),O=new R(new V(2.8,.85,.45),P);O.position.set(0,v+2.2,p/2-.5);const B=new R(new V(.85,2.8,.45),P);return B.position.set(0,v+2.2,p/2-.5),n.add(O,B),n}if(i.category==="学生公寓"||i.shape==="dorm"){const T=i.z<-10,N=T?"dorm_north":"dorm_south",F=T?3.3:1.35,P=T?new H({color:"#b84a32",roughness:.82}):new H({color:"#dfdbd2",roughness:.88}),O=new R(new V(h+.25,F,p+.25),P);O.position.y=F/2,O.castShadow=!0,O.receiveShadow=!0,n.add(O);const B=v-F,G=o==="#e6c9a8"||o==="#edd0ae"?T?"#f2ece1":"#c46b50":o,j=xe(h,B,p,N,G,r,t,14,B);if(j.position.y=F+B/2,n.add(j),T){const tt=new H({color:"#c4563d",roughness:.8});for(const Mt of[-1,1])for(const nt of[-1,1]){const lt=new R(new V(1.1,v+.3,1.1),tt);lt.position.set(Mt*(h/2-.4),(v+.3)/2,nt*(p/2-.4)),n.add(lt)}}const $=new R(new V(h+.55,.68,p+.55),c);$.position.y=v+.34;const rt=new R(new V(Math.min(6.5,h*.18),2.3,Math.min(5.2,p*.28)),new H({color:G,roughness:.82}));rt.position.set(h*.18,v+1.15,0),rt.castShadow=!0,n.add($,rt);const _t=new H({color:"#1b3b6f",metalness:.65,roughness:.22}),X=h>=p,K=X?5:3;for(let tt=0;tt<K;tt++){const Mt=X?-h*.32+tt*(h*.13):0,nt=X?-p*.12:-p*.3+tt*(p*.28),lt=new R(new V(X?4.2:h*.45,.14,X?p*.28:3.2),_t);lt.position.set(Mt,v+.85,nt),lt.rotation.x=.38,n.add(lt)}const Q=h>=p,ct=new R(new V(Q?5.6:.7,v*.68,Q?.7:5.6),y);ct.position.set(Q?-h*.16:p*0+h/2+.1,v*.38,Q?p/2+.1:-p*.16);const pt=new R(new V(Q?6.8:2.8,.45,Q?2.8:6.8),T?c:P);pt.position.set(Q?-h*.16:h/2+1.2,3.55,Q?p/2+1.2:-p*.16),pt.castShadow=!0;const Rt=s(new H({color:"#397d3b",roughness:.92}),"#397d3b");if(Q&&h>22){const tt=new R(new V(h*.46,.85,1.15),Rt);tt.position.set(h*.2,.42,p/2+1.1),n.add(tt)}return n.add(ct,pt),n}if(i.category==="食堂生活"||i.shape==="canteen"||i.shape==="shop"){const T=xe(h,v,p,"canteen",o,a,t,15,v);T.position.y=v/2,n.add(T);const N=h>=p,F=new H({color:"#c96228",roughness:.5}),P=new R(new V(h+.6,.75,p+.6),F);P.position.y=v+.35;const O=new R(new V(Math.min(10,h*.25),2.1,Math.min(6,p*.22)),new H({color:"#b8c2cc",metalness:.5,roughness:.4}));O.position.set(-h*.18,v+1.05,-p*.15),n.add(P,O);const B=i.name.split("/")[0].split("（")[0].trim(),G=mi({text:B,bg:"#a83c18",fg:"#fff8ec",vertical:!1,width:512,height:112,fontSize:46,borderColor:"#f5cb86"}),j=new H({map:G,roughness:.4}),$=Math.min(18,(N?h:p)*.44),rt=new H({color:"#dce4ec",metalness:.45,roughness:.35});for(const K of[-1,1]){const Q=(N?h:p)*.72,ct=Math.min(4,v*.38),pt=new R(new V(N?Q:.55,ct,N?.55:Q),_);pt.position.set(N?0:K*(h/2+.05),ct*.52,N?K*(p/2+.05):0);const Rt=Math.max(4,Math.round(Q/4.2));for(let nt=0;nt<=Rt;nt++){const lt=-Q*.5+Q*nt/Rt,U=new R(new V(N?.18:.66,ct+.1,N?.66:.18),rt);U.position.set(N?lt:K*(h/2+.06),ct*.52,N?K*(p/2+.06):lt),n.add(U)}const tt=new R(new V(N?$:3.6,.62,N?3.6:$),F);tt.position.set(N?0:K*(h/2+1.6),4.1,N?K*(p/2+1.6):0),tt.castShadow=!0;const Mt=new R(new ie($*.86,1.75),j);N?(Mt.position.set(0,5.25,K*(p/2+.45)),K<0&&(Mt.rotation.y=Math.PI)):(Mt.position.set(K*(h/2+.45),5.25,0),Mt.rotation.y=K*(Math.PI/2)),n.add(pt,tt,Mt)}if(!N){const K=Math.min(18,h*.56),Q=h*.68,ct=Math.min(4,v*.38),pt=new R(new V(Q,ct,.55),_);pt.position.set(0,ct*.52,p/2+.05);const Rt=Math.max(5,Math.round(Q/3.6));for(let U=0;U<=Rt;U++){const ut=-Q*.5+Q*U/Rt,at=new R(new V(.18,ct+.1,.66),rt);at.position.set(ut,ct*.52,p/2+.06),n.add(at)}const tt=new R(new V(Q+.2,.2,.68),rt);tt.position.set(0,2.55,p/2+.06);const Mt=new R(new V(K*.85,.24,2.6),f);Mt.position.set(0,.12,p/2+1.2);const nt=new R(new V(K,.62,3.6),F);nt.position.set(0,4.1,p/2+1.6),nt.castShadow=!0;const lt=new R(new ie(K*.88,1.75),j);lt.position.set(0,5.25,p/2+.45),n.add(pt,tt,Mt,nt,lt)}const _t=new H({color:"#d95f2a",roughness:.65}),X=new H({color:"#eee6da",roughness:.6});for(const K of[-6.5,6.5]){const Q=K,ct=p/2+4.2,pt=new R(new Tt(.05,.05,2.35,6),l);pt.position.set(Q,1.18,ct);const Rt=new R(new Ue(1.55,.55,8),_t);Rt.position.set(Q,2.42,ct),Rt.castShadow=!0;const tt=new R(new Tt(.75,.75,.08,10),X);tt.position.set(Q,.76,ct),n.add(pt,Rt,tt)}return n}const L=i.shape==="admin_main"||i.category==="行政办公"?"admin":"academic",w=v>=12?1.6:.8,M=new R(new V(h+.4,w,p+.4),d);M.position.y=w/2,M.receiveShadow=!0,n.add(M);const C=xe(h,v-w,p,L,o,a,t,15,v-w);C.position.y=w+(v-w)/2,n.add(C);const z=new R(new V(h+.8,.65,p+.8),c);if(z.position.y=v+.32,z.castShadow=!0,n.add(z),v>=14){const T=h>=p,N=Math.min(12,(T?h:p)*.24),F=new R(new V(T?N:1.6,v+1.8,T?1.6:N),c);F.position.set(T?0:h/2+.4,(v+1.8)/2,T?p/2+.4:0),F.castShadow=!0;const P=new R(new V(T?N*.68:1.9,v*.78,T?1.9:N*.68),y);P.position.set(T?0:h/2+.4,v*.48,T?p/2+.4:0);const O=new R(new V(T?N*1.15:4.2,.55,T?4.2:N*1.15),l);O.position.set(T?0:h/2+2,4,T?p/2+2:0),O.castShadow=!0;const B=new R(new V(Math.min(7.5,h*.22),2.5,Math.min(5.5,p*.3)),a);if(B.position.set(h*.2,v+1.25,0),B.castShadow=!0,n.add(F,P,O,B),i.shape==="admin_main"){const G=new R(new V(3.2,.6,3.2),f);G.position.set(0,.3,p/2+9.5);const j=new R(new Tt(.08,.13,15,10),new H({color:"#e2e8f0",metalness:.85,roughness:.18}));j.position.set(0,7.5,p/2+9.5);const $=new R(new ie(2.6,1.65),new H({color:"#de2910",side:Oe}));$.position.set(1.3,14,p/2+9.5),n.add(G,j,$)}}return n}const f2=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec3 vNormalW;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    float wave =
      sin(wp.x * 0.11 + uTime * 1.45) * 0.022 +
      cos(wp.z * 0.13 + uTime * 1.18) * 0.022;
    wp.y += wave;
    vWorldPos = wp.xyz;
    vNormalW = vec3(0.0, 1.0, 0.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,p2=`
  uniform float uTime;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uSkyZenith;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uNightFactor;
  uniform float uIceFactor;

  varying vec3 vWorldPos;

  float waveHeight(vec2 p) {
    float w1 = sin(p.x * 0.52 + uTime * 1.35 + cos(p.y * 0.38) * 0.9);
    float w2 = cos(p.y * 0.64 - uTime * 1.12 + sin(p.x * 0.44) * 0.8);
    float w3 = sin((p.x + p.y) * 1.15 + uTime * 1.85) * 0.45;
    float w4 = cos((p.x - p.y * 1.2) * 2.1 - uTime * 2.1) * 0.22;
    return (w1 * 0.38 + w2 * 0.34 + w3 * 0.18 + w4 * 0.10);
  }

  void main() {
    vec2 p = vWorldPos.xz;
    float eps = 0.22;
    float hC = waveHeight(p);
    float hX = waveHeight(p + vec2(eps, 0.0));
    float hZ = waveHeight(p + vec2(0.0, eps));

    float bumpAmp = mix(0.095, 0.018, uIceFactor);
    vec3 N = normalize(vec3((hC - hX) * bumpAmp, 1.0, (hC - hZ) * bumpAmp));

    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(dot(N, V), 0.02, 1.0);

    // 深翠与宝石蓝湖水吸收体色（平视与俯视均饱满清澈，彻底杜绝地平线灰雾泛白！）
    float rippleTint = clamp(hC * 0.5 + 0.5, 0.0, 1.0);
    vec3 bodyCol = mix(uDeepColor, uShallowColor, 0.28 + rippleTint * 0.26);
    bodyCol *= mix(1.0, 0.30, uNightFactor);

    // 反射方向采样天空天顶至中空色彩（抑制低掠射角灰白地平线过曝）
    vec3 R = reflect(-V, N);
    float skyElev = clamp(R.y * 1.35 + 0.28, 0.0, 1.0);
    vec3 reflCol = mix(uSkyHorizon, uSkyZenith, pow(skyElev, 0.62));

    // 柔和树影与云影微变化，增强湖面层次真实感
    float cloudWave = sin(p.x * 0.035 + p.y * 0.025 + uTime * 0.08) * 0.5 + 0.5;
    reflCol = mix(reflCol, reflCol * 1.14 + vec3(0.03, 0.05, 0.06), cloudWave * 0.28);

    // 受控菲涅尔反射系数：低角度平视保留充足深蓝湖底体色与澄澈蓝天倒影
    float fresnel = 0.18 + 0.46 * pow(1.0 - NdotV, 2.6);
    vec3 col = mix(bodyCol, reflCol, fresnel);

    // 太阳波光粼粼高光闪烁
    vec3 L = normalize(uSunDir);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 160.0) * 1.15 + pow(max(dot(N, H), 0.0), 32.0) * 0.14;
    col += uSunColor * spec * (1.0 - uNightFactor * 0.78) * (1.0 - uIceFactor * 0.55);

    // 冬日瑞雪薄冰霜泽模式
    if (uIceFactor > 0.01) {
      float frost = 0.5 + 0.5 * sin(p.x * 0.18) * cos(p.y * 0.19);
      vec3 iceCol = mix(vec3(0.56, 0.75, 0.88), vec3(0.84, 0.92, 0.97), frost * 0.55);
      iceCol *= mix(1.0, 0.38, uNightFactor);
      col = mix(col, iceCol, uIceFactor * 0.82);
    }

    // 指数雾融合（与全局 FogExp2 一致）
    float dist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 0.82));

    gl_FragColor = vec4(col, 0.95);
  }
`;class m2{constructor(t){this.group=new ee,this.group.name="WaterAndFountains",t.add(this.group),this.waterMeshes=[],this.fountainJets=[],this.pavilionLanternMats=[],this.waterUniforms={uTime:{value:0},uDeepColor:{value:new St("#084369")},uShallowColor:{value:new St("#137085")},uSkyZenith:{value:new St("#1f6fd1")},uSkyHorizon:{value:new St("#6db2eb")},uSunDir:{value:new k(.5,.72,.35).normalize()},uSunColor:{value:new St("#fff6e0")},uFogColor:{value:new St("#cce6fa")},uFogDensity:{value:48e-5},uNightFactor:{value:0},uIceFactor:{value:0}},this.waterMaterial=new Tn({vertexShader:f2,fragmentShader:p2,uniforms:this.waterUniforms,transparent:!0,fog:!1})}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.waterMeshes=[],this.fountainJets=[],this.pavilionLanternMats=[]}build(t){this.clear();const e=new H({color:"#cfc8ba",roughness:.78}),n=new H({color:"#ddd7cb",roughness:.72}),s=new H({color:"#0a3346",roughness:.95}),o=[],r=[];for(const a of t.lakes){if(!a.polygon||a.polygon.length<3)continue;const c=a.polygon,l=new yi;c.forEach((h,p)=>{p===0?l.moveTo(h[0],-h[1]):l.lineTo(h[0],-h[1])}),l.closePath();for(let h=0;h<c.length;h++){const[p,v]=c[h],[g,S]=c[(h+1)%c.length],b=g-p,A=S-v,L=Math.hypot(b,A);if(L<.4)continue;const w=(p+g)*.5,M=(v+S)*.5;let C=-A/L,z=b/L;C*(w-a.x)+z*(M-a.z)<0&&(C=-C,z=-z),o.push({x:w+C*.58,z:M+z*.58,len:L+.65,rotY:Math.atan2(b,A)}),h%2===0&&r.push({x:p+C*.85,z:v+z*.85})}const d=new Os(l,12);d.rotateX(-Math.PI/2);const f=new R(d,s);f.position.y=.048,this.group.add(f);const u=new Os(l,24);u.rotateX(-Math.PI/2);const m=u.attributes.position,x=u.attributes.uv,y=new Float32Array(m.array.length);y.set(m.array),u.userData.basePos=y;for(let h=0;h<m.count;h++)x.setXY(h,m.getX(h)*.038,m.getZ(h)*.038);const _=new R(u,this.waterMaterial);_.position.y=.185,_.receiveShadow=!0,this.group.add(_),this.waterMeshes.push(_),a.id==="water_youth_lake"&&this._buildYouthLakeTwinPavilion(a.x,a.z),a.id==="water_north_lake"?(this._buildLakesideDeck(a.x+94,a.z+26,-Math.PI/2),this._buildReedAndLotusCluster(a.x-62,a.z-55,22)):a.id==="water_south_lake"&&this._buildReedAndLotusCluster(a.x-36,a.z-22,26)}if(o.length>0){const a=new Jt(new V(1.42,.31,1),e,o.length);a.receiveShadow=!0,a.castShadow=!0;const c=new Se;o.forEach((l,d)=>{c.position.set(l.x,.175,l.z),c.rotation.set(0,l.rotY,0),c.scale.set(1,1,l.len),c.updateMatrix(),a.setMatrixAt(d,c.matrix)}),this.group.add(a)}if(r.length>0){const a=new Jt(new V(.32,.62,.32),n,r.length);a.castShadow=!0;const c=new Se;r.forEach((l,d)=>{c.position.set(l.x,.34,l.z),c.rotation.set(0,0,0),c.scale.set(1,1,1),c.updateMatrix(),a.setMatrixAt(d,c.matrix)}),this.group.add(a)}for(const a of t.plazas||[])a.hasFountain&&this._buildFountain(a.x,a.z,12)}_buildYouthLakeTwinPavilion(t,e){const n=new ee;n.position.set(t+18,.18,e+15);const s=new H({color:"#ece6da",roughness:.82}),o=new H({color:"#cfc7b8",roughness:.86}),r=new H({color:"#837b6e",roughness:.94}),a=new H({color:"#be2e22",roughness:.8}),c=new H({color:"#d4651e",roughness:.82}),l=new H({color:"#2e7232",roughness:.84}),d=new H({color:"#b82929",roughness:.45}),f=new H({color:"#175a46",roughness:.5}),u=new H({color:"#1d4d8c",roughness:.52}),m=new H({color:"#eef2f5",roughness:.55}),x=new ve({color:"#c8baa8"});this.pavilionLanternMats.push(x);const y=new H({color:"#eb9814",roughness:.28,metalness:.2}),_=new R(new Tt(7.2,8.6,.55,14),r);_.scale.set(1.08,1,.85),_.position.y=.22,_.receiveShadow=!0,n.add(_);const h=new R(new V(10.8,.72,6.2),o);h.position.set(0,.72,0),h.castShadow=!0,h.receiveShadow=!0,n.add(h),[[9.6,.34,-1.8,3.8,.44,3.6,.18],[8.8,.76,-1.5,3.5,.4,3,-.08],[7.6,1.18,-1.1,3.1,.38,2.5,.12],[10.2,.32,2.2,4.2,.46,3.4,-.22],[9.1,.78,2.5,3.6,.42,2.8,.15],[7.8,1.24,2.1,3,.4,2.4,-.06],[6.4,1.66,1.6,2.5,.36,2,.08],[8.5,.38,5.2,4,.46,2.9,.32],[7.5,.84,4.8,3.3,.42,2.4,.2],[6.3,1.28,4.2,2.7,.38,1.9,-.14],[8.4,.36,-4.6,3.8,.44,2.8,-.28],[7.3,.8,-4.1,3.1,.4,2.3,-.12],[-6.8,.4,5.2,4.4,.46,2.5,.18],[-5.6,.86,4.8,3.4,.42,2,.08],[-2.6,.44,6.4,4.8,.48,2.6,-.12],[-2,.94,5.8,3.8,.42,2.1,-.05],[2.2,.46,6.2,4.8,.48,2.7,.1],[2.8,.96,5.6,3.8,.44,2.2,.16],[3.5,1.42,4.9,2.9,.38,1.8,.04],[-8.8,.42,1.2,3.6,.5,3.2,-.22],[-7.8,.92,.8,2.9,.44,2.5,.14],[4.8,.44,-5.4,4.4,.48,2.5,.28],[3.8,.92,-4.8,3.4,.42,2,-.1],[-4.6,.42,-5.4,4.2,.48,2.4,-.18],[-3.8,.9,-4.7,3.2,.42,1.9,.12]].forEach(([L,w,M,C,z,T,N],F)=>{const P=new R(new V(C*.82,z*.58,T*.82),r);P.position.set(L*.95,Math.max(.14,w-z*.48),M*.95),P.rotation.y=N,n.add(P);const O=new R(new V(C,z,T),F%3===0?o:s);O.position.set(L,w,M),O.rotation.y=N,O.castShadow=!0,O.receiveShadow=!0,n.add(O)}),[[9.4,.68,-.2,1,a],[8.3,1.08,.4,.85,c],[8.9,.66,3.6,1.05,a],[7.4,1.12,3.3,.82,a],[8.2,.64,-3.4,.95,l],[7,1.02,-2.8,.78,l],[-1,.82,6.2,1.1,a],[3.8,.84,5.8,1,c],[-5.8,.76,5,.95,l],[5.4,.76,-5,.95,l]].forEach(([L,w,M,C,z],T)=>{for(let N=0;N<3;N++){const F=T*1.3+N*2.1,P=new R(new cn(.46*C,1),z);P.scale.set(1.35,.72,1.1),P.position.set(L+Math.cos(F)*.38*C,w-N*.16*C,M+Math.sin(F)*.38*C),P.castShadow=!0,n.add(P)}});const g=L=>{const w=new ee;w.position.set(L,.98,0);const M=2.3,C=3.7;for(const j of[-1,1])for(const $ of[-1,1]){const rt=new R(new Tt(.21,.23,C,12),d);rt.position.set(j*M,C/2,$*M),rt.castShadow=!0,w.add(rt)}const z=new R(new V(M*2.1,.44,M*2.1),f);z.position.y=C-.2;const T=new R(new V(M*2.13,.14,M*2.13),u);T.position.y=C+.05;const N=new R(new V(M*2.02,.22,M*2.02),m);N.position.y=C-.54;const F=new R(new Ne(.24,10,10),x);F.position.y=C-.35,w.add(z,T,N,F);for(const j of[-1,1]){const $=new R(new V(M*1.88,.42,.45),d);$.position.set(0,.36,j*M),w.add($)}const P=new R(new Ue(4.48,.55,4),f);P.rotation.y=Math.PI/4,P.position.y=C+.34,w.add(P);const O=new R(new Ue(4.62,1.25,4),y);O.rotation.y=Math.PI/4,O.position.y=C+.72,O.castShadow=!0,w.add(O);const B=new R(new Ue(2.72,1.75,4),y);B.rotation.y=Math.PI/4,B.position.y=C+1.68,B.castShadow=!0,w.add(B);for(let j=0;j<4;j++){const $=Math.PI/4+j*Math.PI/2,rt=new R(new Ue(.26,1.28,6),y);rt.position.set(Math.cos($)*4.45,C+.52,Math.sin($)*4.45),rt.rotation.z=-Math.cos($)*.62,rt.rotation.x=Math.sin($)*.62,w.add(rt)}const G=new R(new Tt(.18,.22,.92,12),d);return G.position.y=C+2.75,w.add(G),w};n.add(g(-2.5)),n.add(g(2.5));const S=new H({color:"#ebe6dc",roughness:.68}),b=new H({color:"#d4cdc0",roughness:.76}),A=[{x:14.2,z:2,len:13.8,rotY:-.24},{x:25.4,z:2.5,len:11.8,rotY:.26},{x:35.2,z:1.8,len:10.6,rotY:-.1}];for(const L of A){const w=new ee;w.position.set(L.x,.58,L.z),w.rotation.y=L.rotY;const M=new R(new V(L.len,.22,2.75),S);M.castShadow=!0,M.receiveShadow=!0;const C=new R(new V(L.len-.1,.14,2.86),b);C.position.y=-.12,w.add(M,C);const z=Math.max(3,Math.round(L.len/2.8));for(const T of[-1.24,1.24]){const N=new R(new V(L.len-.2,.09,.11),S);N.position.set(0,.58,T);const F=new R(new V(L.len-.2,.14,.07),b);F.position.set(0,.3,T),w.add(N,F);for(let P=0;P<=z;P++){const O=-L.len*.46+L.len*.92*P/z,B=new R(new V(.14,.68,.14),S);B.position.set(O,.36,T),B.castShadow=!0,w.add(B)}}for(const T of[-L.len*.3,L.len*.3]){const N=new R(new Tt(.32,.38,.72,10),r);N.position.set(T,-.4,0),w.add(N)}n.add(w)}this.group.add(n),this._buildReedAndLotusCluster(t+12,e+25,32),this._buildReedAndLotusCluster(t+26,e+6,24)}_buildReedAndLotusCluster(t,e,n){const s=new Tt(.82,.82,.04,12),o=new H({color:"#2f7a32",roughness:.68}),r=new H({color:"#479442",roughness:.7}),a=new H({color:"#f8c3d4",roughness:.48}),c=new ee;let l=Math.abs(Math.round(t*13+e*7))+11;const d=()=>(l=l*16807%2147483647,(l-1)/2147483646);for(let f=0;f<n;f++){const u=d()*Math.PI*2,m=1.6+d()*10.5,x=t+Math.cos(u)*m,y=e+Math.sin(u)*m*.72,_=.58+d()*.72,h=new R(s,f%3===0?r:o);if(h.scale.set(_,1,_),h.position.set(x,.215,y),c.add(h),f%3===0){const p=new R(new Ue(.24,.34,8),a);p.position.set(x+.12,.36,y),c.add(p)}}this.group.add(c)}_buildLakesideDeck(t,e,n=0){const s=new ee;s.position.set(t,.25,e),s.rotation.y=n;const o=new H({color:"#8f6544",roughness:.82}),r=new H({color:"#1976d2",roughness:.35,metalness:.3}),a=new H({color:"#f2f5f8",roughness:.4}),c=new R(new V(16,.35,6.5),o);c.position.y=.22,c.receiveShadow=!0,s.add(c);for(const[l,d]of[[-4.2,a],[4.2,r]]){const f=new R(new V(4.2,.28,4.2),d);f.position.set(l,3.4,.5),s.add(f);for(const u of[-1.9,1.9])for(const m of[-1.9,1.9]){const x=new R(new V(.2,3.2,.2),d);x.position.set(l+u,1.8,.5+m),s.add(x)}}this.group.add(s)}_buildFountain(t,e,n){const s=new ee;s.position.set(t,.2,e);const o=new H({color:"#dcd6cc",roughness:.55}),r=new R(new Tt(n,n+.9,.9,36),o);r.position.y=.38,r.receiveShadow=!0,s.add(r);const a=new R(new Tt(n-.8,n-.8,.22,36),this.waterMaterial);a.position.y=.76,s.add(a);const c=new R(new Tt(2.4,3.2,1.9,20),new H({color:"#145da0",roughness:.28,metalness:.45}));c.position.y=1.25;const l=new R(new Ue(.9,3.2,16),new H({color:"#dce6f2",roughness:.2,metalness:.8}));l.position.y=3.2,s.add(c,l);const d=260,f=new Float32Array(d*3),u=[];for(let _=0;_<d;_++){const h=_<85,p=_%20/20*Math.PI*2,v=h?.35:5.8;f[_*3]=Math.cos(p)*v,f[_*3+1]=1.4+Math.random()*6,f[_*3+2]=Math.sin(p)*v,u.push({isCenter:h,angle:p+(Math.random()-.5)*.22,phase:Math.random(),speed:.58+Math.random()*.35,maxH:h?10.2+Math.random()*2.5:5.4+Math.random()*1.6,startR:v,spread:h?2.4:3})}const m=new Re;m.setAttribute("position",new qe(f,3));const x=new qa({color:"#ecf9ff",map:Aa("droplet"),size:.82,transparent:!0,opacity:.88,alphaTest:.02,depthWrite:!1}),y=new wh(m,x);s.add(y),this.fountainJets.push({points:y,velocities:u}),this.group.add(s)}setWinterIceMode(t){this.waterUniforms.uIceFactor.value=t?1:0}syncAtmosphere({nightFactor:t=0,topColor:e,horizonColor:n,sunDir:s,sunColor:o,fogColor:r,fogDensity:a}){this.waterUniforms.uNightFactor.value=t,e&&this.waterUniforms.uSkyZenith.value.copy(e),n&&this.waterUniforms.uSkyHorizon.value.copy(n).lerp(e||n,.48),s&&this.waterUniforms.uSunDir.value.copy(s).normalize(),o&&this.waterUniforms.uSunColor.value.copy(o),r&&this.waterUniforms.uFogColor.value.copy(r),a!==void 0&&(this.waterUniforms.uFogDensity.value=a);for(const c of this.pavilionLanternMats)c.color.set(t>.26?"#ffd27d":"#c8baa8")}update(t,e){this.waterUniforms.uTime.value=t;for(const n of this.fountainJets){const s=n.points.geometry.attributes.position.array;for(let o=0;o<n.velocities.length;o++){const r=n.velocities[o];r.phase=(r.phase+e*r.speed)%1;const a=r.phase,c=1.1+Math.sin(a*Math.PI)*r.maxH,l=r.startR+(r.isCenter?a*r.spread:-a*r.spread*.55);s[o*3]=Math.cos(r.angle)*l,s[o*3+1]=c,s[o*3+2]=Math.sin(r.angle)*l}n.points.geometry.attributes.position.needsUpdate=!0}}}class g2{constructor(t){this.scene=t,this.root=new ee,this.root.name="TUC_Campus_World",this.scene.add(this.root),this.staticGroup=new ee,this.buildingsGroup=new ee,this.labelsGroup=new ee,this.root.add(this.staticGroup,this.buildingsGroup,this.labelsGroup),this.waterSystem=new m2(this.root),this.buildingEntries=new Map,this.colliders=[],this.emissiveBuildingMaterials=[],this.buildingGreeneryMaterials=[],this.skylineEmissiveMaterials=[],this.outerGroundMat=null,this._outerGrassMap=null,this._lastAtmoState={nightFactor:0,weather:"sunny"},this.streetLampBulbMat=new ve({color:"#9aa5b1"}),this.bollardBulbMat=new ve({color:"#b8c4cf"}),this.stadiumFloodMat=new ve({color:"#aeb8c2"});const e=s2(),n=e.map.clone();n.needsUpdate=!0,n.repeat.set(96,72);const s=e.bumpMap.clone();s.needsUpdate=!0,s.repeat.set(96,72),this.groundMat=new H({color:"#dedad0",map:n,bumpMap:s,bumpScale:.08,roughness:.9});const o=Tl(),r=o.map.clone();r.needsUpdate=!0,r.repeat.set(.068,.068);const a=o.bumpMap.clone();a.needsUpdate=!0,a.repeat.set(.068,.068),this.lawnMat=new H({color:"#9ee089",map:r,bumpMap:a,bumpScale:.07,roughness:.86});const c=Es("broadleaf"),l=Es("willow"),d=Es("pine"),f=Es("blossom"),u=Es("hedge");this.foliageMat1=new H({color:"#9fd890",map:c.map,bumpMap:c.bumpMap,bumpScale:.14,roughness:.8}),this.foliageMat2=new H({color:"#b6e69e",map:c.map,bumpMap:c.bumpMap,bumpScale:.14,roughness:.78}),this.willowMat=new H({color:"#a9e290",map:l.map,bumpMap:l.bumpMap,bumpScale:.12,roughness:.78}),this.willowFrondMat=new H({color:"#b4e89c",map:h2(),alphaTest:.34,side:Oe,roughness:.78}),this.pineMat=new H({color:"#8cc49a",map:d.map,bumpMap:d.bumpMap,bumpScale:.15,roughness:.84}),this.blossomMat=new H({color:"#ffeef4",map:f.map,bumpMap:f.bumpMap,bumpScale:.12,roughness:.75}),this.hedgeMat=new H({color:"#96d48a",map:u.map,bumpMap:u.bumpMap,bumpScale:.12,roughness:.85}),this._summerTexMaps={lawn:r,foliage1:c.map,foliage2:c.map,willow:l.map,hedge:u.map},this._isSnowActive=!1}buildAll(t){this.campusData=t,this._clearGroup(this.staticGroup),this._clearGroup(this.buildingsGroup),this._clearGroup(this.labelsGroup),this.buildingEntries.clear(),this.colliders=[],this.emissiveBuildingMaterials=[],this.buildingGreeneryMaterials=[],this.skylineEmissiveMaterials=[],this._buildTerrainAndCityContext(t),this._buildLawns(t),this._buildRoadsAndPlazas(t),this._buildStadiumsAndCourts(t),this.waterSystem.build(t),this._registerLakeColliders(t),this._buildGates(t),this._buildCampusPerimeterFence(t),this._buildAllBuildings(t),this._buildInstancedTreesLampsAndProps(t),this._buildStreetFurnitureAndWayfinding(t),this._isSnowActive=null,this._lastAtmoState&&this.applyAtmosphere(this._lastAtmoState)}rebuildSingleBuilding(t){const e=this.buildingEntries.get(t.id);e&&(this.buildingsGroup.remove(e.group),this.labelsGroup.remove(e.label)),this._addOneBuilding(t),this._rebuildBuildingColliders(),this._lastAtmoState&&this.applyAtmosphere(this._lastAtmoState)}_clearGroup(t){for(;t.children.length>0;)t.remove(t.children[0])}_buildTerrainAndCityContext(t){const e=Tl().map.clone();e.needsUpdate=!0,e.repeat.set(140,130),this._outerGrassMap=e,this.outerGroundMat=new H({color:"#89a87e",map:e,roughness:.95});const n=new R(new ie(4600,4200),this.outerGroundMat);n.rotation.x=-Math.PI/2,n.position.y=-.22,n.receiveShadow=!0,this.staticGroup.add(n);const s=new R(new ie(1560,1180),this.groundMat);s.rotation.x=-Math.PI/2,s.position.set(125,-.05,25),s.receiveShadow=!0,this.staticGroup.add(s);const o=Ar(!0).clone();o.needsUpdate=!0,o.repeat.set(1,56);const r=new H({map:o,roughness:.85}),a=new R(new ie(28,1280),r);a.rotation.x=-Math.PI/2,a.position.set(778,.04,10),a.receiveShadow=!0,this.staticGroup.add(a);const c=new R(new ie(22,1100),r);c.rotation.x=-Math.PI/2,c.position.set(-542,.04,10),c.receiveShadow=!0,this.staticGroup.add(c);let l=2026;const d=()=>(l=l*16807%2147483647,(l-1)/2147483646),f=[];for(let P=0;P<14;P++)f.push({x:-615-P%2*34,z:-260+P*38,w:36,d:13.5,h:18.5,rotY:0});for(let P=0;P<16;P++)f.push({x:-480+P*54,z:485+P%2*28,w:40,d:13.5,h:18.5,rotY:0});const u=Al("res_warm"),m=new H({color:"#dfd8cc",map:u.map,emissive:new St("#ffd38a"),emissiveMap:u.emissiveMap,emissiveIntensity:0,roughness:.86}),x=new H({color:"#a8523b",roughness:.78});this.skylineEmissiveMaterials.push(m);const y=new Jt(new V(1,1,1),[m,m,x,x,m,m],f.length),_=new Ue(.74,3.4,4);_.rotateY(Math.PI/4);const h=new Jt(_,x,f.length),p=new Se;f.forEach((P,O)=>{p.rotation.set(0,P.rotY,0),p.position.set(P.x,P.h/2-.2,P.z),p.scale.set(P.w,P.h,P.d),p.updateMatrix(),y.setMatrixAt(O,p.matrix),p.position.set(P.x,P.h+1.45,P.z),p.scale.set(P.w*1.03,1,P.d*1.06),p.updateMatrix(),h.setMatrixAt(O,p.matrix)}),this.staticGroup.add(y,h);const v=[],g=[...Array.from({length:30},(P,O)=>({x:-640+O*54+(d()-.5)*22,z:-620-d()*280,h:54+d()*44})),...Array.from({length:30},(P,O)=>({x:-620+O*54+(d()-.5)*22,z:640+d()*280,h:50+d()*48})),...Array.from({length:20},(P,O)=>({x:910+d()*280,z:-540+O*60,h:46+d()*48})),...Array.from({length:22},(P,O)=>({x:-740-d()*310,z:-540+O*56,h:48+d()*52}))];for(const P of g){const O=Math.hypot(P.x-100,P.z);v.push({x:P.x,z:P.z,w:26+d()*17,d:14+d()*8,h:P.h,rotY:(d()-.5)*.24,isFar:O>920})}const S=(P,O)=>{const B=Al(P),G=new H({color:O,map:B.map,emissive:new St("#ffd38a"),emissiveMap:B.emissiveMap,emissiveIntensity:0,roughness:.82}),j=new H({color:"#5c6670",roughness:.88});return this.skylineEmissiveMaterials.push(G),[G,G,j,j,G,G]},b=S("res_warm","#e5e2dc"),A=S("res_terracotta","#ded9d6"),L=S("office_cool","#c8d6e4"),w=[],M=[],C=[];v.forEach((P,O)=>{P.isFar||O%3===2?C.push(P):O%3===0?w.push(P):M.push(P)});const z=new H({color:"#aeb8c2",roughness:.78}),T=new Jt(new V(1,1,1),z,v.length);let N=0;const F=(P,O)=>{if(P.length===0)return;const B=new Jt(new V(1,1,1),O,P.length);P.forEach((G,j)=>{p.rotation.set(0,G.rotY,0),p.position.set(G.x,G.h/2-.2,G.z),p.scale.set(G.w,G.h,G.d),p.updateMatrix(),B.setMatrixAt(j,p.matrix),p.position.set(G.x,G.h+1.4,G.z),p.scale.set(G.w*.48,3,G.d*.56),p.updateMatrix(),T.setMatrixAt(N++,p.matrix)}),this.staticGroup.add(B)};F(w,b),F(M,A),F(C,L),this.staticGroup.add(T)}_buildCampusPerimeterFence(t){const e=[];for(let a=-390;a<=360;a+=8)a>-42&&a<22||a>-176&&a<-144||e.push({x:736,z:a,rotY:0});for(let a=-360;a<=280;a+=8)a>-20&&a<20||e.push({x:-514,z:a,rotY:0});if(e.length===0)return;const n=new Jt(new V(.55,2.3,.55),new H({color:"#dfd8c8",roughness:.72}),e.length),s=new Jt(new V(.12,1.65,7.6),new H({color:"#2c353e",metalness:.5,roughness:.45}),e.length),o=new Jt(new V(.42,.55,7.9),new H({color:"#9e9689",roughness:.85}),e.length),r=new Se;e.forEach((a,c)=>{r.position.set(a.x,1.15,a.z),r.rotation.y=a.rotY,r.updateMatrix(),n.setMatrixAt(c,r.matrix),r.position.set(a.x,1.35,a.z+4),r.updateMatrix(),s.setMatrixAt(c,r.matrix),r.position.set(a.x,.28,a.z+4),r.updateMatrix(),o.setMatrixAt(c,r.matrix)}),this.staticGroup.add(n,s,o)}_buildLawns(t){const e=(s,o=.025)=>{if(!s||s.length<3)return;const r=new yi;s.forEach((l,d)=>{d===0?r.moveTo(l[0],-l[1]):r.lineTo(l[0],-l[1])}),r.closePath();const a=new Os(r);a.rotateX(-Math.PI/2);const c=new R(a,this.lawnMat);c.position.y=o,c.receiveShadow=!0,this.staticGroup.add(c)};for(const s of t.lawns||[])e(s.polygon,.025);const n=[[[60,9.6],[116,9.6],[116,34.2],[60,34.2]],[[140,9.6],[196,9.6],[196,25.2],[140,25.2]],[[119.5,11.2],[136.5,11.2],[136.5,31.8],[119.5,31.8]],[[-486,-152],[-378,-152],[-378,-124],[-486,-124]],[[-486,-32],[-378,-32],[-378,-9.5],[-486,-9.5]],[[-512,58],[-334,58],[-312,128],[-312,315],[-512,315]],[[-512,-355],[-465,-355],[-465,58],[-512,58]],[[665,-36],[734,-36],[734,-10.2],[665,-10.2]],[[672,10.2],[734,10.2],[734,38],[672,38]],[[350,-196],[496,-196],[496,-178],[350,-178]],[[524,52],[576,52],[576,146],[524,146]],[[386,206],[504,206],[504,228],[386,228]]];for(const s of n)e(s,.028)}_buildRoadsAndPlazas(t){const e=new H({color:"#3d434b",roughness:.86}),n=new H({color:"#d4d0c8",roughness:.76}),s=Ta();s.repeat.set(6,6);const o=new H({map:s,color:"#e5dfd4",roughness:.72});for(const d of t.roads){const f=d.width>=16,u=Ar(f),m=d.points,x=f?.075:.058;for(let y=0;y<m.length;y++){const _=new R(new Is(d.width*.52,20),e);if(_.rotation.x=-Math.PI/2,_.position.set(m[y][0],x-.004,m[y][1]),_.receiveShadow=!0,this.staticGroup.add(_),y<m.length-1){const[h,p]=m[y],[v,g]=m[y+1],S=v-h,b=g-p,A=Math.hypot(S,b);if(A<.5)continue;const L=u.clone();L.needsUpdate=!0,L.repeat.set(1,Math.max(1,A/18));const w=new H({map:L,roughness:.84,polygonOffset:!0,polygonOffsetFactor:-1}),M=new R(new ie(d.width,A),w);M.rotation.order="YXZ",M.rotation.y=Math.atan2(S,b),M.rotation.x=-Math.PI/2,M.position.set((h+v)/2,x,(p+g)/2),M.receiveShadow=!0,this.staticGroup.add(M)}}}for(const[d,f,u]of[[754,0,22],[764,-160,14]]){const m=Ar(u>=18).clone();m.needsUpdate=!0,m.repeat.set(1,2.5);const x=new R(new ie(u,48),new H({map:m,roughness:.84}));x.rotation.order="YXZ",x.rotation.y=Math.PI/2,x.rotation.x=-Math.PI/2,x.position.set(d,.072,f),x.receiveShadow=!0,this.staticGroup.add(x)}const r=[...t.plazas||[],{id:"plaza_gym_east",x:-376,z:-78,outerR:22,innerR:0,hasFountain:!1}];for(const d of r){const f=new R(new Is(d.outerR,44),e);if(f.rotation.x=-Math.PI/2,f.position.set(d.x,.078,d.z),f.receiveShadow=!0,this.staticGroup.add(f),d.innerR>0){const u=new R(new Tt(d.innerR,d.innerR+.6,.28,40),o);u.position.set(d.x,.15,d.z),u.receiveShadow=!0,this.staticGroup.add(u);const m=new R(new Ho(d.innerR*.54,d.innerR*.88,36),this.lawnMat);m.rotation.x=-Math.PI/2,m.position.set(d.x,.3,d.z),this.staticGroup.add(m)}else{const u=new R(new Is(d.outerR,36),o);u.rotation.x=-Math.PI/2,u.position.set(d.x,.084,d.z),u.receiveShadow=!0,this.staticGroup.add(u)}}const a=(d,f,u,m,x=.052,y="#dfd8cc")=>{const _=Ta().clone();_.needsUpdate=!0,_.repeat.set(Math.max(1,Math.round(u/10)),Math.max(1,Math.round(m/10)));const h=new R(new ie(u,m),new H({map:_,color:y,roughness:.74}));h.rotation.x=-Math.PI/2,h.position.set(d,x,f),h.receiveShadow=!0,this.staticGroup.add(h)};a(117.7,22.5,4.2,26,.054),a(138.3,22.5,4.2,26,.054),a(128,34,44,6.5,.054),a(167,29.5,58,9.5,.052,"#d4cfc6"),a(-396.5,-78,39,94,.052,"#e2dcd0");const c=new R(new ie(8.8,25.5),this.lawnMat);c.rotation.x=-Math.PI/2,c.position.set(-390.2,.115,-78),c.receiveShadow=!0;const l=new R(new V(9.4,.11,26.1),n);l.position.set(-390.2,.055,-78),l.receiveShadow=!0,this.staticGroup.add(l,c),a(128,198,118,18,.05,"#dce2e8"),a(628,168,48,28,.05,"#dfd2c5"),a(425,-242,110,76,.035,"#d8d0c5"),a(455,265,128,88,.035,"#dcd2c6"),a(340,-240,15,28,.05,"#ded8cc")}_buildStadiumsAndCourts(t){const e=c2(),n=new H({color:"#e2e7ed",roughness:.68}),s=new H({color:"#2b73b8",roughness:.6}),o=new H({color:"#eef4fa",roughness:.38,metalness:.25}),r=new H({color:"#cfd8e2",metalness:.75,roughness:.25}),a=new H({color:"#ffffff",roughness:.4});for(const u of t.stadiums||[]){const m=new R(new ie(u.w,u.d),new H({map:e,roughness:.8}));m.rotation.x=-Math.PI/2,m.position.set(u.x,.085,u.z),m.receiveShadow=!0,this.staticGroup.add(m);const x=u.d*.46,y=u.x-u.w/2-4.8;for(let h=0;h<4;h++){const p=new R(new V(1.8,1.1+h*1.05,x),h%2===1?s:n);p.position.set(y+2.4-h*1.7,(1.1+h*1.05)/2,u.z),p.castShadow=!0,this.staticGroup.add(p)}const _=new R(new V(10.5,.48,x*.68),o);_.position.set(y-.5,6.8,u.z),_.rotation.z=.16,_.castShadow=!0,this.staticGroup.add(_);for(const h of[-1,1]){const p=u.z+h*(u.d*.29),v=new R(new Tt(.08,.08,7.3,8),a);v.rotation.z=Math.PI/2,v.position.set(u.x,2.44,p);const g=new R(new Tt(.08,.08,2.44,8),a);g.position.set(u.x-3.65,1.22,p);const S=g.clone();S.position.x=u.x+3.65,this.staticGroup.add(v,g,S)}for(const h of[-1,1])for(const p of[-1,1]){const v=u.x+h*(u.w*.48),g=u.z+p*(u.d*.45),S=new R(new Tt(.18,.34,21,8),r);S.position.set(v,10.5,g),S.castShadow=!0;const b=new R(new V(3.2,1.4,.5),this.stadiumFloodMat);b.position.set(v,21.2,g),b.lookAt(u.x,0,u.z),this.staticGroup.add(S,b)}}const c=l2(),l=new H({color:"#1e5b94",roughness:.45}),d=new H({color:"#e8f4ff",transparent:!0,opacity:.78,roughness:.15}),f=new H({color:"#ff5722",roughness:.4});for(const u of t.courts||[]){const m=new R(new ie(u.w,u.d),new H({map:c,roughness:.78}));m.rotation.x=-Math.PI/2,m.position.set(u.x,.085,u.z),m.receiveShadow=!0,this.staticGroup.add(m);for(let x=0;x<2;x++)for(let y=0;y<2;y++){const _=u.x+(y===0?-u.w*.24:u.w*.24),h=u.z-u.d*.33+x*(u.d*.32);for(const p of[-1,1]){const v=h+p*8.2,g=new R(new V(.22,3.35,.22),l);g.position.set(_,1.68,v),g.castShadow=!0;const S=new R(new V(.18,.18,1.2),l);S.position.set(_,3.25,v-p*.55);const b=new R(new V(1.8,1.05,.08),d);b.position.set(_,3.15,v-p*1.15);const A=new R(new gi(.24,.03,8,16),f);A.rotation.x=Math.PI/2,A.position.set(_,2.95,v-p*1.42),this.staticGroup.add(g,S,b,A)}}}}_buildGates(t){for(const e of t.gates||[]){const n=d2(e);this.staticGroup.add(n);const s=Rl(null,e.name,"图书地标",!0);s.position.set(e.x,e.type==="main_2018"?12.2:10.5,e.type==="main_2018"?e.z-4.2:e.z),s.userData={isHero:!0,basePos:s.position.clone()},this.labelsGroup.add(s)}}_buildAllBuildings(t){for(const e of t.buildings)this._addOneBuilding(e);this._rebuildBuildingColliders()}_addOneBuilding(t){const e=u2(t,this.emissiveBuildingMaterials,this.buildingGreeneryMaterials);this.buildingsGroup.add(e);const n=t.tier===1||t.category==="食堂生活",s=t.shape==="fiu_oval_96",o=s?26.5:t.h+(t.tier===1?5.2:4),r=Rl(t.num,t.name,t.category,t.tier===1);r.position.set(s?t.x+36:t.x,o,s?t.z+12:t.z),r.userData={buildingId:t.id,isHero:n,tier:t.tier,category:t.category},this.labelsGroup.add(r),this.buildingEntries.set(t.id,{group:e,label:r,data:t})}_registerLakeColliders(t){this.lakeColliders=[];for(const e of t.lakes||[]){if(!e.polygon||e.polygon.length<3)continue;let n=1/0,s=-1/0,o=1/0,r=-1/0;for(const[a,c]of e.polygon)a<n&&(n=a),a>s&&(s=a),c<o&&(o=c),c>r&&(r=c);this.lakeColliders.push({type:"lake_poly",minX:n,maxX:s,minZ:o,maxZ:r,polygon:e.polygon})}}_rebuildBuildingColliders(){this.colliders=[...this.lakeColliders||[]];for(const{data:t}of this.buildingEntries.values())if(t.shape==="fiu_oval_96")this.colliders.push({type:"oval_ring",buildingId:t.id,maxY:Math.max(66,t.h*3.15),x:t.x,z:t.z,rotY:t.rotY||0,outerRx:t.w*.5,outerRz:t.d*.5,innerRx:t.w*.3,innerRz:t.d*.28});else{const e=t.w*.47,n=t.d*.47;this.colliders.push({type:"aabb",buildingId:t.id,maxY:(t.h||16)+2.2,minX:t.x-e,maxX:t.x+e,minZ:t.z-n,maxZ:t.z+n})}for(const t of this.campusData.plazas||[])t.hasFountain&&this.colliders.push({type:"circle",x:t.x,z:t.z,r:12.6})}isPointBlocked(t,e,n=1.2){const s=this.campusData.meta.worldBounds;if(t<s.minX||t>s.maxX||e<s.minZ||e>s.maxZ)return!0;for(const o of this.colliders)if(o.type==="aabb"){if(t>o.minX-n&&t<o.maxX+n&&e>o.minZ-n&&e<o.maxZ+n)return!0}else if(o.type==="circle"){if(Math.hypot(t-o.x,e-o.z)<o.r+n)return!0}else if(o.type==="oval_ring"){const r=t-o.x,a=e-o.z,c=Math.cos(-(o.rotY||0)),l=Math.sin(-(o.rotY||0)),d=r*c-a*l,f=r*l+a*c,u=d*d/(o.outerRx+n)**2+f*f/(o.outerRz+n)**2,m=d*d/Math.max(2,o.innerRx-n)**2+f*f/Math.max(2,o.innerRz-n)**2;if(u<=1&&m>=1){const x=Math.atan2(-f,d);if(x>-.46&&x<.32)continue;return!0}}else if(o.type==="lake_poly"){if(t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ)continue;if(this._pointInPoly(t,e,o.polygon))return!0}return!1}isCameraOccluded(t,e,n,s=.75,o=null){const r=this.campusData.meta.worldBounds;if(t<r.minX-25||t>r.maxX+25||n<r.minZ-25||n>r.maxZ+25)return!0;for(const a of this.colliders)if(!(o&&a.buildingId===o)&&!(a.maxY!==void 0&&e>a.maxY)){if(a.type==="aabb"){if(t>a.minX-s&&t<a.maxX+s&&n>a.minZ-s&&n<a.maxZ+s)return!0}else if(a.type==="oval_ring"){const c=t-a.x,l=n-a.z,d=Math.cos(-(a.rotY||0)),f=Math.sin(-(a.rotY||0)),u=c*d-l*f,m=c*f+l*d,x=u*u/(a.outerRx+s)**2+m*m/(a.outerRz+s)**2,y=u*u/Math.max(2,a.innerRx-s)**2+m*m/Math.max(2,a.innerRz-s)**2;if(x<=1&&y>=1){const _=Math.atan2(-m,u);if(_>-.46&&_<.32&&e<7.2)continue;return!0}}}return!1}_pointInPoly(t,e,n){let s=!1;for(let o=0,r=n.length-1;o<n.length;r=o++){const a=n[o][0],c=n[o][1],l=n[r][0],d=n[r][1];c>e!=d>e&&t<(l-a)*(e-c)/(d-c+1e-9)+a&&(s=!s)}return s}_buildInstancedTreesLampsAndProps(t){const e=[],n=[],s=[],o=[],r=[],a=[],c=(g,S)=>{for(const b of t.gates||[])if(Math.hypot(g-b.x,S-b.z)<32)return!0;return g>676&&g<790&&S>-42&&S<26||g>92&&g<164&&S>-28&&S<46||g>74&&g<182&&S>148&&S<212||g>-410&&g<-325&&S>-106&&S<-50||g>-390&&g<-265&&S>122&&S<210||Math.hypot(g-344,S- -236)<28||g>604&&g<648&&S>150&&S<205},l=(g,S)=>g>106&&g<146&&S>-12&&S<16||g>-384&&g<-356&&S>-90&&S<-66;for(const g of t.roads){const S=g.width>=14,b=g.width*.5+2.35,A=S?19:25;for(let L=0;L<g.points.length-1;L++){const[w,M]=g.points[L],[C,z]=g.points[L+1],T=C-w,N=z-M,F=Math.hypot(T,N);if(F<14)continue;const P=-N/F,O=T/F,B=Math.atan2(T,N);for(let G=10;G<F-8;G+=A){const j=w+T/F*G,$=M+N/F*G;for(const rt of[-1,1]){const _t=j+P*b*rt,X=$+O*b*rt;if(!this.isPointBlocked(_t,X,2)&&!c(_t,X)){const K=.88+Math.round(G)*7%5*.09;_t>380&&_t<630&&X>-340&&X<-150&&Math.round(G)%3===0?o.push({x:_t,z:X,scale:K*.9}):e.push({x:_t,z:X,scale:K,hasPit:!0})}if(G+A*.5<F-8){const K=w+T/F*(G+A*.5)+P*(g.width*.5+1.95)*rt,Q=M+N/F*(G+A*.5)+O*(g.width*.5+1.95)*rt;!this.isPointBlocked(K,Q,1.8)&&!c(K,Q)&&r.push({x:K,z:Q,rotY:B,len:Math.min(8.5,A*.44)})}if(S&&G%(A*2)<A){const K=j+P*(g.width*.5+.85)*rt,Q=$+O*(g.width*.5+.85)*rt;!this.isPointBlocked(K,Q,.7)&&!l(K,Q)&&a.push({x:K,z:Q,rotY:B})}}}}}for(const g of t.lakes||[]){const S=g.polygon||[];for(let b=0;b<S.length;b++){const[A,L]=S[b],w=A-g.x,M=L-g.z,C=Math.hypot(w,M)||1,z=A+w/C*4.4,T=L+M/C*4.4;!this.isPointBlocked(z,T,1.8)&&!c(z,T)&&n.push({x:z,z:T,scale:1+b%4*.12})}}const d=[[74,22],[88,22],[170,18],[184,18],[448,72],[462,72],[490,72],[504,72],[682,24],[682,-24],[-392,-40],[-392,-116]];for(const[g,S]of d)!this.isPointBlocked(g,S,1.5)&&!c(g,S)&&s.push({x:g,z:S,scale:1.15});for(let g=75;g<=295;g+=18){const S=-502+g*7%11;this.isPointBlocked(S,g,2)||e.push({x:S,z:g,scale:1.05+g%3*.1,hasPit:!1})}for(let g=-490;g<=-335;g+=20){const S=236+Math.abs(g)*5%16;!this.isPointBlocked(g,S,2)&&!c(g,S)&&e.push({x:g,z:S,scale:1.02+Math.abs(g)%3*.1,hasPit:!1})}for(const g of t.lawns||[])if(!(!g.polygon||g.polygon.length<4))for(let S=0;S<g.polygon.length;S+=4){const b=g.x*.65+g.polygon[S][0]*.35,A=g.z*.65+g.polygon[S][1]*.35;!this.isPointBlocked(b,A,2.5)&&!c(b,A)&&(S%8===0?s.push({x:b,z:A,scale:1.05}):e.push({x:b,z:A,scale:1.12,hasPit:!1}))}const f=o2(),u=new H({color:"#8f7258",map:f.map,bumpMap:f.bumpMap,bumpScale:.12,roughness:.92}),m=new H({color:"#e6e3da",roughness:.88}),x=new H({color:"#c9382b",roughness:.75}),y=new H({color:"#c5bfb4",roughness:.84}),_=new H({color:"#cbc5ba",roughness:.82}),h=new ve({map:Jn(!1),transparent:!0,opacity:.62,depthWrite:!1}),p=new Se,v=[...e.map(g=>({x:g.x,z:g.z,r:4.9*g.scale})),...n.map(g=>({x:g.x,z:g.z,r:5.4*g.scale})),...s.map(g=>({x:g.x,z:g.z,r:4*g.scale})),...o.map(g=>({x:g.x,z:g.z,r:4.1*g.scale}))];if(v.length>0){const g=new ie(1,1);g.rotateX(-Math.PI/2);const S=new Jt(g,h,v.length);v.forEach((b,A)=>{p.rotation.set(0,0,0),p.position.set(b.x,.042,b.z),p.scale.set(b.r,1,b.r),p.updateMatrix(),S.setMatrixAt(A,p.matrix)}),this.staticGroup.add(S)}if(e.length>0){const g=e.length,S=new Jt(new Tt(.22,.3,1.28,8),m,g),b=new Jt(new Tt(.225,.228,.11,8),x,g),A=new Jt(new Tt(.15,.22,2.25,8),u,g),L=new Jt(new Tt(.08,.13,1.55,6),u,g),w=new Jt(new cn(2.22,2),this.foliageMat1,g),M=new Jt(new cn(1.72,2),this.foliageMat2,g),C=new Jt(new cn(1.65,2),this.foliageMat1,g),z=new Jt(new cn(1.52,2),this.foliageMat2,g),T=e.filter(P=>P.hasPit),N=T.length>0?new Jt(new V(1.36,.14,1.36),y,T.length):null;let F=0;A.castShadow=!0,w.castShadow=!0,M.castShadow=!0,e.forEach((P,O)=>{const B=P.scale,G=O*1.37,j=Math.cos(G),$=Math.sin(G);N&&P.hasPit&&(p.rotation.set(0,0,0),p.scale.set(1,1,1),p.position.set(P.x,.07,P.z),p.updateMatrix(),N.setMatrixAt(F++,p.matrix)),p.rotation.set(0,G,0),p.scale.set(B,B,B),p.position.set(P.x,.64*B,P.z),p.updateMatrix(),S.setMatrixAt(O,p.matrix),p.position.set(P.x,1.26*B,P.z),p.updateMatrix(),b.setMatrixAt(O,p.matrix),p.position.set(P.x,2.38*B,P.z),p.updateMatrix(),A.setMatrixAt(O,p.matrix),p.rotation.set(.48,G,.32),p.position.set(P.x+j*.36*B,3.25*B,P.z+$*.36*B),p.updateMatrix(),L.setMatrixAt(O,p.matrix),p.rotation.set(O*.5,G,.15),p.scale.set(B*1.12,B*.86,B*1.06),p.position.set(P.x,4.48*B,P.z),p.updateMatrix(),w.setMatrixAt(O,p.matrix),p.scale.set(B*.98,B*.84,B*.95),p.position.set(P.x+j*1.12*B,4.18*B,P.z+$*1.12*B),p.updateMatrix(),M.setMatrixAt(O,p.matrix),p.position.set(P.x-j*.96*B,4.28*B,P.z-$*.96*B),p.updateMatrix(),C.setMatrixAt(O,p.matrix),p.scale.set(B*.95,B*.88,B*.95),p.position.set(P.x-$*.35*B,5.62*B,P.z+j*.35*B),p.updateMatrix(),z.setMatrixAt(O,p.matrix)}),this.staticGroup.add(S,b,A,L,w,M,C,z),N&&this.staticGroup.add(N)}if(n.length>0){const g=n.length,S=new Jt(new Tt(.2,.34,3.4,8),u,g),b=new Jt(new cn(1.92,2),this.willowMat,g),A=new Jt(new cn(1.46,2),this.willowMat,g),L=new Jt(new Tt(1.95,3.05,3.65,16,1,!0),this.willowFrondMat,g),w=new Jt(new Tt(1.35,2.18,3.35,12,1,!0),this.willowFrondMat,g);b.castShadow=!0,L.castShadow=!0,n.forEach((M,C)=>{const z=M.scale,T=C*1.13;p.rotation.set(.08,T,.04),p.scale.set(z,z,z),p.position.set(M.x,1.7*z,M.z),p.updateMatrix(),S.setMatrixAt(C,p.matrix),p.rotation.set(.12,T,-.08),p.scale.set(z*1.18,z*.84,z*1.12),p.position.set(M.x,4.55*z,M.z),p.updateMatrix(),b.setMatrixAt(C,p.matrix),p.rotation.set(-.1,T+.8,.1),p.scale.set(z*1.05,z*.8,z*1.02),p.position.set(M.x+Math.cos(T)*.92*z,4.25*z,M.z+Math.sin(T)*.92*z),p.updateMatrix(),A.setMatrixAt(C,p.matrix),p.rotation.set(0,T,0),p.scale.set(z,z,z),p.position.set(M.x,3.05*z,M.z),p.updateMatrix(),L.setMatrixAt(C,p.matrix),p.rotation.set(0,T+.45,0),p.position.set(M.x,2.78*z,M.z),p.updateMatrix(),w.setMatrixAt(C,p.matrix)}),this.staticGroup.add(S,b,A,L,w)}if(s.length>0){const g=s.length,S=new Jt(new Tt(.18,.28,1.8,7),u,g),b=new Jt(new Ue(2.05,2.5,10),this.pineMat,g),A=new Jt(new Ue(1.72,2.3,10),this.pineMat,g),L=new Jt(new Ue(1.34,2.1,9),this.pineMat,g),w=new Jt(new Ue(.88,1.8,8),this.pineMat,g);b.castShadow=!0,A.castShadow=!0,s.forEach((M,C)=>{const z=M.scale;p.scale.set(z,z,z),p.rotation.set(0,0,0),p.position.set(M.x,.9*z,M.z),p.updateMatrix(),S.setMatrixAt(C,p.matrix),p.rotation.set(0,C*.7,0),p.position.set(M.x,2.15*z,M.z),p.updateMatrix(),b.setMatrixAt(C,p.matrix),p.rotation.set(0,C*.7+.35,0),p.position.set(M.x,3.45*z,M.z),p.updateMatrix(),A.setMatrixAt(C,p.matrix),p.rotation.set(0,C*.7+.7,0),p.position.set(M.x,4.65*z,M.z),p.updateMatrix(),L.setMatrixAt(C,p.matrix),p.position.set(M.x,5.75*z,M.z),p.updateMatrix(),w.setMatrixAt(C,p.matrix)}),this.staticGroup.add(S,b,A,L,w)}if(o.length>0){const g=o.length,S=new Jt(new Tt(.15,.23,2.5,7),u,g),b=new Jt(new cn(1.92,2),this.blossomMat,g),A=new Jt(new cn(1.38,2),this.blossomMat,g);b.castShadow=!0,o.forEach((L,w)=>{const M=L.scale;p.rotation.set(0,w*1.5,0),p.scale.set(M,M,M),p.position.set(L.x,1.25*M,L.z),p.updateMatrix(),S.setMatrixAt(w,p.matrix),p.scale.set(M*1.14,M*.84,M*1.08),p.position.set(L.x,3.35*M,L.z),p.updateMatrix(),b.setMatrixAt(w,p.matrix),p.scale.set(M*.95,M*.82,M*.95),p.position.set(L.x+.65*M,3.95*M,L.z-.35*M),p.updateMatrix(),A.setMatrixAt(w,p.matrix)}),this.staticGroup.add(S,b,A)}if(r.length>0){const g=r.length,S=new Jt(new V(1.16,.16,1),_,g),b=new Jt(new V(.96,.68,1),this.hedgeMat,g);b.castShadow=!0,b.receiveShadow=!0,r.forEach((A,L)=>{p.rotation.set(0,A.rotY,0),p.position.set(A.x,.08,A.z),p.scale.set(1,1,A.len+.25),p.updateMatrix(),S.setMatrixAt(L,p.matrix),p.position.set(A.x,.46,A.z),p.scale.set(1,1,A.len),p.updateMatrix(),b.setMatrixAt(L,p.matrix)}),this.staticGroup.add(S,b)}if(a.length>0){const g=a.length,S=new Jt(new Tt(.12,.16,2.2,8),new H({color:"#1967b2",roughness:.4,metalness:.4}),g),b=new Jt(new Tt(.08,.11,4.6,8),new H({color:"#dce3ec",roughness:.35,metalness:.6}),g),A=new Jt(new V(1.9,.1,.1),new H({color:"#1967b2",roughness:.4}),g),L=new Jt(new V(2.1,.22,.32),this.streetLampBulbMat,g);a.forEach((w,M)=>{p.scale.set(1,1,1),p.rotation.set(0,w.rotY,0),p.position.set(w.x,1.1,w.z),p.updateMatrix(),S.setMatrixAt(M,p.matrix),p.position.set(w.x,4.4,w.z),p.updateMatrix(),b.setMatrixAt(M,p.matrix),p.position.set(w.x,6.65,w.z),p.updateMatrix(),A.setMatrixAt(M,p.matrix),p.position.set(w.x,6.52,w.z),p.updateMatrix(),L.setMatrixAt(M,p.matrix)}),this.staticGroup.add(S,b,A,L)}this._buildParkedCars()}_buildParkedCars(){const t=[[148,28,0,"#1e3a5f"],[155,28,0,"#f4f6f8"],[162,28,0,"#cfd6de"],[-392,-62,Math.PI/2,"#f5f7fa"],[-392,-56,Math.PI/2,"#283038"],[-392,-94,Math.PI/2,"#dce2e8"],[-392,-100,Math.PI/2,"#1c497d"],[516,48,0,"#22262b"],[516,54,0,"#f4f6f8"],[-352,118,-.4,"#b71c1c"],[-348,124,-.4,"#f4f6f8"]],e=new ee,n=new H({color:"#26384a",roughness:.12,metalness:.7}),s=new H({color:"#1b1e22",roughness:.9}),o=new ve({color:"#f7f9fc"}),r=new ve({color:"#d32f2f"}),a=new ve({map:Jn(!0),transparent:!0,opacity:.72,depthWrite:!1}),c=new Tt(.34,.34,.24,14);c.rotateZ(Math.PI/2);for(const[l,d,f,u]of t){if(this.isPointBlocked(l,d,1))continue;const m=new ee;m.position.set(l,0,d),m.rotation.y=f;const x=new R(new ie(2.55,5.25),a);x.rotation.x=-Math.PI/2,x.position.y=.058,m.add(x);const y=new H({color:u,roughness:.22,metalness:.48}),_=new R(new V(1.84,.6,4.42),y);_.position.y=.56,_.castShadow=!0;const h=new R(new V(1.58,.52,2.28),y);h.position.set(0,1.1,-.14),h.castShadow=!0;const p=new R(new V(1.62,.42,2.08),n);p.position.set(0,1.09,-.14);const v=new R(new V(.36,.14,.08),o);v.position.set(.62,.62,2.2);const g=v.clone();g.position.x=-.62;const S=new R(new V(.4,.14,.08),r);S.position.set(.6,.65,-2.2);const b=S.clone();b.position.x=-.6,m.add(_,h,p,v,g,S,b);for(const A of[-.88,.88])for(const L of[-1.35,1.35]){const w=new R(c,s);w.position.set(A,.34,L),m.add(w)}e.add(m)}this.staticGroup.add(e)}_buildStreetFurnitureAndWayfinding(t){const e=new ee;e.name="StreetFurnitureAndWayfinding";const n=new H({color:"#2b343d",metalness:.6,roughness:.38}),s=new H({color:"#135ca3",metalness:.35,roughness:.42}),o=new H({color:"#9c683e",roughness:.72}),r=new H({color:"#9ad0f5",transparent:!0,opacity:.58,roughness:.12,metalness:.4}),a=new ve({map:Jn(!0),transparent:!0,opacity:.58,depthWrite:!1}),c=[{x:702,z:-11.2,rotY:Math.PI/2,entries:[{dir:"↑",label:"新图书馆 / 双子湖"},{dir:"→",label:"#26 3号教学楼 / 东门"},{dir:"←",label:"1号办公楼 / 第五食堂"},{dir:"↑",label:"综合体育馆 / FIU大楼"}]},{x:222,z:-11.2,rotY:-Math.PI/4,entries:[{dir:"←",label:"#91 新图书馆 / 南运动场"},{dir:"→",label:"青年湖双亭 / 北运动场"},{dir:"↑",label:"中心环岛喷泉 / 西区"},{dir:"↓",label:"主校门 / 科学会堂"}]},{x:113.5,z:12.2,rotY:.22,entries:[{dir:"↑",label:"#91 新图书馆正门"},{dir:"↑",label:"#92 4号实验楼"},{dir:"→",label:"双子湖 · 南湖栈道"},{dir:"←",label:"南区田径场 / 7号教学楼"}]},{x:-361.5,z:-60.5,rotY:Math.PI/2,entries:[{dir:"↑",label:"#95 综合体育馆"},{dir:"→",label:"#94 体育馆副馆"},{dir:"←",label:"#96 FIU国际交流大楼"},{dir:"↓",label:"北湖西观景广场"}]},{x:-318,z:150,rotY:.5,entries:[{dir:"↑",label:"#96 FIU国际交流中心"},{dir:"→",label:"西门 / #95 综合体育馆"},{dir:"←",label:"双子湖 · 南湖 / 实验楼"},{dir:"↑",label:"国际酒店管理实训塔楼"}]},{x:344,z:-224,rotY:-.4,entries:[{dir:"↑",label:"青年湖 · 鸳鸯双亭假山"},{dir:"←",label:"北区标准田径场"},{dir:"→",label:"桃李园学生公寓区"},{dir:"↓",label:"第一学生食堂"}]},{x:616,z:163,rotY:.22,entries:[{dir:"↑",label:"#50 第五学生食堂"},{dir:"→",label:"南区学生公寓组团"},{dir:"←",label:"海棠路 / 中央迎宾大道"},{dir:"←",label:"第三、第四学生食堂"}]}];for(const x of c){if(this.isPointBlocked(x.x,x.z,.8))continue;const y=new ee;y.position.set(x.x,0,x.z),y.rotation.y=x.rotY;const _=new R(new V(1.18,.28,.36),n);_.position.y=.14;const h=new R(new V(1.08,2.35,.14),s);h.position.y=1.42,h.castShadow=!0;const p=new H({map:r2(x.entries),roughness:.38});for(const g of[.076,-.076]){const S=new R(new ie(.98,2.15),p);S.position.set(0,1.44,g),g<0&&(S.rotation.y=Math.PI),y.add(S)}const v=new R(new ie(1.7,.9),a);v.rotation.x=-Math.PI/2,v.position.y=.056,y.add(_,h,v),e.add(y)}const l=[{x:642,z:-10.8,rotY:0,title:"主校门迎宾站"},{x:164,z:-10.8,rotY:0,title:"新图书馆站"},{x:-361.2,z:-38,rotY:-Math.PI/2,title:"综合体育馆站"},{x:-135,z:-288,rotY:.06,title:"北湖风景区站"}];for(const x of l){if(this.isPointBlocked(x.x,x.z,1.2))continue;const y=new ee;y.position.set(x.x,0,x.z),y.rotation.y=x.rotY;const _=new R(new ie(4.6,2.2),a);_.rotation.x=-Math.PI/2,_.position.y=.055,y.add(_);for(const b of[-1.7,1.7]){const A=new R(new Tt(.07,.08,2.55,8),n);A.position.set(b,1.28,-.45),A.castShadow=!0,y.add(A)}const h=new R(new V(4.1,.14,1.65),s);h.position.set(0,2.58,-.1),h.rotation.x=.06,h.castShadow=!0;const p=new R(new V(3.3,1.85,.06),r);p.position.set(0,1.38,-.45);const v=new R(new V(2.2,.08,.44),o);v.position.set(-.35,.48,-.18);const g=new R(new V(.1,.46,.38),n);g.position.set(-1.1,.23,-.18);const S=g.clone();S.position.x=.4,y.add(h,p,v,g,S),e.add(y)}const d=[[338.5,-228,-Math.PI/2],[338.5,-250,-Math.PI/2],[318,-203,-.45],[113.8,20,Math.PI/2],[113.8,28,Math.PI/2],[142.2,20,-Math.PI/2],[-24,-75,-Math.PI/2],[-24,-135,-Math.PI/2],[-24,72,-Math.PI/2],[-150,-18,0],[-379.5,-46,-Math.PI/2],[-379.5,-110,-Math.PI/2],[-336,184,-2.2],[518.5,95,-Math.PI/2],[518.5,130,-Math.PI/2],[405,-200,0]],f=new H({color:"#1976d2",roughness:.48}),u=new H({color:"#2e7d32",roughness:.48});d.forEach(([x,y,_],h)=>{if(this.isPointBlocked(x,y,.9))return;const p=new ee;p.position.set(x,0,y),p.rotation.y=_;const v=new R(new V(1.85,.08,.52),o);v.position.set(0,.46,0),v.castShadow=!0;const g=new R(new V(1.85,.44,.07),o);g.position.set(0,.76,-.23),g.rotation.x=-.16,g.castShadow=!0;for(const b of[-.75,.75]){const A=new R(new V(.08,.58,.54),n);A.position.set(b,.29,0),p.add(A)}const S=new R(new ie(2.3,1),a);if(S.rotation.x=-Math.PI/2,S.position.y=.056,p.add(v,g,S),h%2===0){const b=new R(new V(.86,.85,.36),n);b.position.set(1.45,.42,-.05);const A=new R(new V(.34,.62,.32),f);A.position.set(1.25,.42,-.05);const L=new R(new V(.34,.62,.32),u);L.position.set(1.65,.42,-.05),b.castShadow=!0,p.add(b,A,L)}e.add(p)});const m=[[115.2,14],[115.2,24],[115.2,32],[140.8,14],[140.8,24],[140.8,32],[-385,-62],[-385,-94],[-342,152],[-348,178],[335,-232],[335,-246],[710,-11],[710,11]];if(m.length>0){const x=new Jt(new Tt(.07,.09,.86,8),n,m.length),y=new Jt(new Tt(.11,.09,.24,8),this.bollardBulbMat,m.length),_=new Se;m.forEach(([h,p],v)=>{_.rotation.set(0,0,0),_.scale.set(1,1,1),_.position.set(h,.43,p),_.updateMatrix(),x.setMatrixAt(v,_.matrix),_.position.set(h,.95,p),_.updateMatrix(),y.setMatrixAt(v,_.matrix)}),e.add(x,y)}this.staticGroup.add(e)}applyAtmosphere(t){const{nightFactor:e=0,weather:n="sunny",topColor:s,horizonColor:o,sunDir:r,sunColor:a,fogColor:c,fogDensity:l}=t||{};this._lastAtmoState={...t};const d=e>.22?(e-.22)*1.55:0;for(const m of this.emissiveBuildingMaterials)m.emissiveIntensity=d;const f=e>.24?(e-.24)*1.25:0;for(const m of this.skylineEmissiveMaterials)m.emissiveIntensity=f;this.streetLampBulbMat.color.set(e>.28?"#ffe59e":"#9aa5b1"),this.bollardBulbMat.color.set(e>.26?"#ffdfa0":"#b8c4cf"),this.stadiumFloodMat.color.set(e>.35?"#f0f8ff":"#aeb8c2");const u=n==="snow";if(this._isSnowActive!==u){this._isSnowActive=u;const m=(x,y)=>{x&&(x.map=u?null:y,x.needsUpdate=!0)};m(this.lawnMat,this._summerTexMaps.lawn),m(this.outerGroundMat,this._outerGrassMap),m(this.foliageMat1,this._summerTexMaps.foliage1),m(this.foliageMat2,this._summerTexMaps.foliage2),m(this.willowMat,this._summerTexMaps.willow),m(this.hedgeMat,this._summerTexMaps.hedge)}this.groundMat.color.set(u?"#f0f5fa":"#dedad0"),this.lawnMat.color.set(u?"#e4eef7":"#9ee089"),this.outerGroundMat&&this.outerGroundMat.color.set(u?"#dbe6f0":"#89a87e");for(const m of this.buildingGreeneryMaterials)m.color.set(u?"#dde8f2":m.userData.summerHex||"#559e4c");this.foliageMat1.color.set(u?"#bdd1c8":"#9fd890"),this.foliageMat2.color.set(u?"#dce9f2":"#b6e69e"),this.willowMat.color.set(u?"#cfe2dc":"#a9e290"),this.willowFrondMat.color.set(u?"#dce8f0":"#b4e89c"),this.pineMat.color.set(u?"#b8d4c8":"#8cc49a"),this.blossomMat.color.set(u?"#eef2f7":"#ffeef4"),this.hedgeMat.color.set(u?"#d4e4ed":"#96d48a"),this.waterSystem.setWinterIceMode(u),this.waterSystem.syncAtmosphere({nightFactor:e,topColor:s,horizonColor:o,sunDir:r,sunColor:a,fogColor:c,fogDensity:l})}updateLabelsVisibility(t,e,n){for(const s of this.labelsGroup.children){const o=t.distanceTo(s.position),r=s.userData.buildingId&&s.userData.buildingId===n,a=s.userData.isHero,c=!!(r||e);s.material.depthTest!==!c&&(s.material.depthTest=!c,s.material.needsUpdate=!0),r||a?(s.visible=o<(e?1500:620),s.material.opacity=r?1:.93):e?(s.visible=o<520,s.material.opacity=Ke.clamp(1.25-o/520,.25,.9)):(s.visible=o<135,s.material.opacity=Ke.clamp(1.18-o/135,0,.88))}}update(t,e,n,s,o){this.waterSystem.update(t,e),this.updateLabelsVisibility(n,s,o)}}function _2(i="#1e88e5"){const t=new ee,e=new H({color:i,roughness:.32,metalness:.24}),n=new H({color:"#262b33",roughness:.68}),s=new H({color:"#dce3ea",roughness:.22,metalness:.82}),o=new H({color:"#1b1e22",roughness:.9}),r=new R(new ie(1.15,2.35),new ve({map:Jn(!1),transparent:!0,opacity:.66,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.06,t.add(r);const a=new gi(.32,.11,10,18),c=new R(a,o);c.rotation.y=Math.PI/2,c.position.set(0,.42,.75),c.castShadow=!0;const l=c.clone();l.position.set(0,.42,-.72),t.add(c,l);const d=new Tt(.18,.18,.12,12);d.rotateZ(Math.PI/2);const f=new R(d,s);f.position.copy(c.position);const u=f.clone();u.position.copy(l.position),t.add(f,u);const m=new R(new V(.46,.14,1.25),n);m.position.set(0,.46,-.02),m.castShadow=!0,t.add(m);const x=new R(new V(.5,.44,.68),e);x.position.set(0,.74,-.44),x.castShadow=!0,t.add(x);const y=new R(new V(.44,.14,.72),n);y.position.set(0,1.02,-.4),t.add(y);const _=new R(new V(.48,.85,.22),e);_.position.set(0,.88,.56),_.rotation.x=-.22,_.castShadow=!0,t.add(_);const h=new R(new Tt(.045,.055,.55,8),s);h.position.set(0,1.38,.48),h.rotation.x=-.2,t.add(h);const p=new R(new Tt(.032,.032,.82,8),s);p.rotation.z=Math.PI/2,p.position.set(0,1.58,.42),t.add(p);for(const w of[-.34,.34]){const M=new R(new Tt(.014,.014,.2,6),s);M.position.set(w,1.68,.42),M.rotation.z=-w*.45;const C=new R(new Tt(.065,.065,.025,10),s);C.rotation.x=Math.PI/2,C.position.set(w*1.14,1.77,.42),t.add(M,C)}const v=new R(new V(.24,.09,.06),new ve({color:"#ff3b30"}));v.position.set(0,.88,-.79),t.add(v);const g=new R(new V(.42,.28,.3),new H({color:"#1565c0",roughness:.5,wireframe:!1}));g.position.set(0,1.24,.74),t.add(g);const S=new ve({color:"#fff8cc"}),b=new R(new Tt(.11,.11,.08,12),S);b.rotation.x=Math.PI/2,b.position.set(0,1.35,.64),t.add(b);const A=new Ue(2.6,11,16,1,!0);A.translate(0,-5.5,0),A.rotateX(-Math.PI/2-.16);const L=new R(A,new ve({color:"#fff3b0",transparent:!0,opacity:.16,side:Oe,depthWrite:!1}));return L.position.set(0,1.32,.72),L.visible=!1,t.add(L),t.userData={frontWheel:c,rearWheel:l,lightCone:L},t}class x2{constructor(t){this.group=new ee,this.group.name="CampusScooters",t.add(this.group),this.scooters=[]}initDefaultScooters(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.scooters=[],[{x:t.x-4.2,z:t.z+4.2,rotY:-Math.PI/2,color:"#1e88e5",label:"主校门迎宾小电驴"},{x:162,z:14.5,rotY:Math.PI/2,color:"#00acc1",label:"新图书馆北门单车点"},{x:128,z:192,rotY:0,color:"#26a69a",label:"4号实验楼滨水单车点"},{x:325,z:-8,rotY:-Math.PI/2,color:"#1e88e5",label:"第一食堂门口小电驴"},{x:636,z:162,rotY:-Math.PI/5,color:"#43a047",label:"第五食堂共享电单车"},{x:-379.5,z:-50,rotY:0,color:"#1e88e5",label:"综合体育馆东广场电单车"},{x:-332,z:146,rotY:-Math.PI*.75,color:"#039be5",label:"FIU国际交流大楼前单车点"},{x:48,z:-18,rotY:Math.PI/3,color:"#ffb300",label:"第二食堂环岛电单车"},{x:498,z:-225,rotY:Math.PI/2,color:"#1e88e5",label:"1号教学楼停车点"}].forEach((n,s)=>{const o=_2(n.color);o.position.set(n.x,0,n.z),o.rotation.y=n.rotY,this.group.add(o),this.scooters.push({id:`scooter_${s}`,mesh:o,label:n.label})})}findNearest(t,e,n=7.5){let s=null,o=n;for(const r of this.scooters){const a=Math.hypot(r.mesh.position.x-t,r.mesh.position.z-e);a<o&&(o=a,s=r)}return s}setNightHeadlights(t){for(const e of this.scooters)e.mesh.userData.lightCone&&(e.mesh.userData.lightCone.visible=t)}}const Pl={type:"change"},Ja={type:"start"},Dh={type:"end"},So=new Oo,Ll=new qn,v2=Math.cos(70*Ke.DEG2RAD),Ce=new k,$e=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cr=1e-6;class y2 extends t2{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new vi,this._lastTargetPosition=new k,this._quat=new vi().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new El,this._sphericalDelta=new El,this._scale=1,this._panOffset=new k,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new k,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=w2.bind(this),this._onPointerDown=M2.bind(this),this._onPointerUp=S2.bind(this),this._onContextMenu=P2.bind(this),this._onMouseWheel=T2.bind(this),this._onKeyDown=A2.bind(this),this._onTouchStart=R2.bind(this),this._onTouchMove=C2.bind(this),this._onMouseDown=b2.bind(this),this._onMouseMove=E2.bind(this),this._interceptControlDown=L2.bind(this),this._interceptControlUp=I2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pl),this.update(),this.state=ge.NONE}update(t=null){const e=this.object.position;Ce.copy(e).sub(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromVector3(Ce),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$e:n>Math.PI&&(n-=$e),s<-Math.PI?s+=$e:s>Math.PI&&(s-=$e),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ce.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(So.origin.copy(this.object.position),So.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(So.direction))<v2?this.object.lookAt(this.target):(Ll.setFromNormalAndCoplanarPoint(this.object.up,this.target),So.intersectPlane(Ll,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Cr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cr||this._lastTargetPosition.distanceToSquared(this.target)>Cr?(this.dispatchEvent(Pl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$e/60*this.autoRotateSpeed*t:$e/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ce.setFromMatrixColumn(e,0),Ce.multiplyScalar(-t),this._panOffset.add(Ce)}_panUp(t,e){this.screenSpacePanning===!0?Ce.setFromMatrixColumn(e,1):(Ce.setFromMatrixColumn(e,0),Ce.crossVectors(this.object.up,Ce)),Ce.multiplyScalar(t),this._panOffset.add(Ce)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ce.copy(s).sub(this.target);let o=Ce.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function M2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function w2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function S2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dh),this.state=ge.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function b2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ge.DOLLY;break;case ji.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ge.ROTATE}break;case ji.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Ja)}function E2(i){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function T2(i){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(i.preventDefault(),this.dispatchEvent(Ja),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Dh))}function A2(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function R2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ge.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ge.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Ja)}function C2(i){switch(this._trackPointer(i),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ge.NONE}}function P2(i){this.enabled!==!1&&i.preventDefault()}function L2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function I2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function D2(){const i=new ee,t=new H({color:"#ffdfc6",roughness:.62}),e=new H({color:"#1e2229",roughness:.78}),n=new H({color:"#1764ba",roughness:.52}),s=new H({color:"#f2f6fa",roughness:.55}),o=new H({color:"#2b3340",roughness:.74}),r=new H({color:"#242b35",roughness:.6}),a=new H({color:"#f7f9fc",roughness:.5}),c=new H({color:"#d97324",roughness:.66}),l=new H({color:"#2e353d",roughness:.75}),d=new R(new ie(1.45,1.45),new ve({map:Jn(!1),transparent:!0,opacity:.68,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.048,i.add(d);const f=new R(new dn(.23,.42,8,16),n);f.scale.set(1.16,1,.74),f.position.y=1.18,f.castShadow=!0,i.add(f);const u=new R(new Tt(.245,.25,.06,16),s);u.scale.set(1.12,1,.74),u.position.y=.87,i.add(u);const m=new R(new Ne(.16,12,10),s);m.scale.set(1.25,.68,.85),m.position.set(0,1.51,-.1),i.add(m);const x=new R(new Tt(.075,.085,.14,10),t);x.position.y=1.56,i.add(x);const y=new R(new Ne(.205,20,16),t);y.scale.set(.96,1.04,.98),y.position.y=1.78,y.castShadow=!0,i.add(y);const _=new R(new Ne(.218,20,14,0,Math.PI*2,0,Math.PI*.62),e);_.position.set(0,1.8,-.015),_.rotation.x=-.16;const h=new R(new Ne(.18,14,12),e);h.scale.set(1.08,.95,.85),h.position.set(0,1.75,-.06),i.add(_,h);const p=new R(new dn(.16,.24,6,14),c);p.scale.set(1.22,1,.65),p.position.set(0,1.19,-.23),p.castShadow=!0;const v=new R(new V(.28,.2,.07),l);v.position.set(0,1.09,-.32);for(const M of[-.14,.14]){const C=new R(new V(.045,.46,.24),l);C.position.set(M,1.24,-.06),i.add(C)}i.add(p,v);const g=()=>{const M=new ee,C=new R(new dn(.078,.38,6,12),n);C.position.y=-.24,C.castShadow=!0;const z=new R(new Ne(.068,10,10),t);return z.position.y=-.49,M.add(C,z),M},S=()=>{const M=new ee,C=new R(new dn(.092,.52,6,12),o);C.position.y=-.36,C.castShadow=!0;const z=new R(new dn(.082,.14,6,10),r);z.rotation.x=Math.PI/2,z.scale.set(1.05,1,.72),z.position.set(0,-.73,.04);const T=new R(new V(.18,.045,.3),a);return T.position.set(0,-.785,.04),M.add(C,z,T),M},b=g();b.position.set(.33,1.44,0);const A=g();A.position.set(-.33,1.44,0);const L=S();L.position.set(.13,.81,0);const w=S();return w.position.set(-.13,.81,0),i.add(b,A,L,w),i.userData={leftArm:b,rightArm:A,leftLeg:L,rightLeg:w,torso:f,shadowDisc:d},i}class U2{constructor(t,e,n,s,o){this.scene=t,this.camera=e,this.domElement=n,this.campusBuilder=s,this.scooterManager=o,this.character=D2(),this.scene.add(this.character),this.position=new k(684,0,0),this.yaw=-Math.PI/2,this.verticalVel=0,this.isGrounded=!0,this.currentSpeed=0,this.walkCycle=0,this.activeScooter=null,this.scooterSpeed=0,this.camYaw=-Math.PI/2,this.camPitch=.12,this.camDistance=14.5,this.camFocusHeight=2.6,this.isDraggingCam=!1,this.lastMouse={x:0,y:0},this.isBirdsEye=!1,this.orbitControls=new y2(this.camera,this.domElement),this.orbitControls.enabled=!1,this.orbitControls.enableDamping=!0,this.orbitControls.dampingFactor=.08,this.orbitControls.maxPolarAngle=Math.PI*.46,this.orbitControls.minDistance=35,this.orbitControls.maxDistance=980,this.keys={},this.inputEnabled=!0,this._bindEvents()}spawnAt(t,e,n=-Math.PI/2){this.activeScooter&&this.dismountScooter(),this.position.set(t,0,e),this.yaw=n,this.camYaw=n,this.scooterSpeed=0,this.character.position.copy(this.position),this.character.rotation.y=this.yaw,this._syncThirdPersonCamera(1)}teleportToBuilding(t){if(!t)return;const n={91:{x:120,z:-10.2,yaw:Math.atan2(8,48- -10.2),pitch:-.045,focusH:3.95,dist:19.2},92:{x:108,z:170,yaw:Math.atan2(17,62),pitch:.015,focusH:3.85,dist:17.5},95:{x:-348,z:-79,yaw:Math.atan2(-78,1),pitch:.025,focusH:3.6,dist:16.5},96:{x:-302,z:182,yaw:Math.atan2(-116,-36),pitch:-.068,focusH:5.1,dist:20.5},26:{x:744,z:-12,yaw:Math.atan2(-52,-34),pitch:.035,focusH:3.4,dist:16},50:{x:633,z:175,yaw:Math.atan2(13,-29),pitch:.022,focusH:3.1,dist:14.5}}[String(t.id)];if(n&&!this.campusBuilder.isPointBlocked(n.x,n.z,1.4)){this.camFocusHeight=n.focusH,this.camDistance=n.dist||15.5,this.teleportTo(n.x,n.z,n.yaw,n.pitch);return}const s=t.d>t.w*1.18,o=2.9,r=[{edgeDist:17.5,camDist:13.5,pitch:.02},{edgeDist:25,camDist:15,pitch:.04},{edgeDist:10.5,camDist:8.2,pitch:-.04},{edgeDist:34,camDist:15.5,pitch:.05}],a=[];for(let f=0;f<20;f++)a.push(f/20*Math.PI*2);a.sort((f,u)=>{const m=Math.abs(s?Math.cos(f):Math.sin(f));return Math.abs(s?Math.cos(u):Math.sin(u))-m});let c=null,l=-1/0;for(const f of r){for(const u of a){const m=Math.cos(u),x=Math.sin(u),y=Math.abs(m)*(t.w*.5)+Math.abs(x)*(t.d*.5),_=t.x+m*(y+f.edgeDist),h=t.z+x*(y+f.edgeDist);if(this.campusBuilder.isPointBlocked(_,h,1.45))continue;const p=Math.atan2(t.x-_,t.z-h),v=Math.cos(f.pitch)*f.camDist,g=_-Math.sin(p)*v,S=Math.max(1.6,o+Math.sin(f.pitch)*f.camDist),b=h-Math.cos(p)*v;if(this.campusBuilder.isCameraOccluded(g,S,b,.95,t.id))continue;const A=t.x+m*(y*.82),L=Math.min(Math.max(4,(t.h||14)*.52),11),w=t.z+x*(y*.82);let M=!1;for(let F=1;F<=9;F++){const P=F/10,O=g+(A-g)*P,B=S+(L-S)*P,G=b+(w-b)*P;if(this.campusBuilder.isCameraOccluded(O,B,G,.35,t.id)){M=!0;break}}if(M)continue;const C=s?Math.abs(m)*10:Math.abs(x)*10,z=x>.5?2.5:0,T=Math.abs(f.edgeDist-19)*.25,N=C+z-T;N>l&&(l=N,c={tx:_,tz:h,yaw:p,pitch:f.pitch,camDist:f.camDist})}if(c&&l>7.5)break}if(c){this.camFocusHeight=o,this.camDistance=c.camDist,this.teleportTo(c.tx,c.tz,c.yaw,c.pitch);return}const d=Math.max(28,Math.max(t.w,t.d)*.68+24);this.camFocusHeight=o,this.camDistance=14,this.teleportTo(t.x,t.z+d,Math.atan2(0,-d),.04)}teleportTo(t,e,n=null,s=null){let o=t,r=e;if(this.campusBuilder.isPointBlocked(o,r,1.6)){const c=[[0,-48],[0,48],[52,0],[-52,0],[0,-68],[0,68],[72,-36],[-72,0]];for(const[l,d]of c)if(!this.campusBuilder.isPointBlocked(t+l,e+d,1.6)){o=t+l,r=e+d;break}}let a=n;a===null&&(o!==t||r!==e)&&(a=Math.atan2(t-o,e-r)),this.position.set(o,0,r),a!==null&&(this.yaw=a,this.camYaw=a),s!==null&&(this.camPitch=s),this.activeScooter?(this.activeScooter.mesh.position.set(o,0,r),this.activeScooter.mesh.rotation.y=this.yaw,this.scooterSpeed=0):(this.character.position.copy(this.position),this.character.rotation.y=this.yaw),this.isBirdsEye?(this.orbitControls.target.set(o,6,r),this.camera.position.set(o+65,165,r+145),this.orbitControls.update()):this._syncThirdPersonCamera(1)}toggleBirdsEye(t=null){const e=t!==null?t:!this.isBirdsEye;return e===this.isBirdsEye?this.isBirdsEye:(this.isBirdsEye=e,this.isBirdsEye?(this.orbitControls.enabled=!0,this.orbitControls.target.set(this.position.x,0,this.position.z),this.camera.position.set(this.position.x+35,240,this.position.z+210),this.orbitControls.update()):(this.orbitControls.enabled=!1,this._syncThirdPersonCamera(1)),this.isBirdsEye)}toggleMountNearbyScooter(){if(this.activeScooter)return this.dismountScooter(),{mounted:!1,message:"已下车，切换为步行漫游模式"};const t=this.scooterManager.findNearest(this.position.x,this.position.z,8.5);return t?(this._mountScooter(t),{mounted:!0,message:`已骑上「${t.label}」，按 Shift 可电门全开冲刺！`}):this.summonAndMountScooter()}summonAndMountScooter(){if(this.activeScooter)return{mounted:!0,message:"你当前已经骑在小电驴上啦！"};const t=this.scooterManager.scooters[0];return t?(t.mesh.position.set(this.position.x,0,this.position.z),t.mesh.rotation.y=this.yaw,this._mountScooter(t),{mounted:!0,message:"已召唤天商小电驴并上车！WASD 驾驶，F 键下车"}):{mounted:!1,message:"未找到可用小电驴"}}_mountScooter(t){this.activeScooter=t,this.scooterSpeed=0,this.position.copy(t.mesh.position),this.position.y=0,this.yaw=t.mesh.rotation.y,this.camDistance=Math.max(this.camDistance,16.5)}dismountScooter(){if(!this.activeScooter)return;const t=this.activeScooter;t.mesh.rotation.z=0,this.activeScooter=null,this.scooterSpeed=0;const e=this.position.x+Math.cos(this.yaw)*1.3,n=this.position.z-Math.sin(this.yaw)*1.3;this.campusBuilder.isPointBlocked(e,n,1)||this.position.set(e,0,n),this.character.rotation.set(0,this.yaw,0),this._resetCharacterPose()}_resetCharacterPose(){const{leftArm:t,rightArm:e,leftLeg:n,rightLeg:s}=this.character.userData;t.rotation.set(0,0,0),e.rotation.set(0,0,0),n.rotation.set(0,0,0),s.rotation.set(0,0,0)}_bindEvents(){window.addEventListener("keydown",t=>{var e;["INPUT","TEXTAREA","SELECT"].includes((e=document.activeElement)==null?void 0:e.tagName)||(this.keys[t.code]=!0)}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1}),this.domElement.addEventListener("mousedown",t=>{this.isBirdsEye||(t.button===0||t.button===2)&&(this.isDraggingCam=!0,this.lastMouse.x=t.clientX,this.lastMouse.y=t.clientY)}),window.addEventListener("mousemove",t=>{if(this.isBirdsEye||!this.isDraggingCam)return;const e=t.clientX-this.lastMouse.x,n=t.clientY-this.lastMouse.y;this.lastMouse.x=t.clientX,this.lastMouse.y=t.clientY,this.camYaw-=e*.0055,this.camPitch=Ke.clamp(this.camPitch+n*.0045,-.18,1.15)}),window.addEventListener("mouseup",()=>{this.isDraggingCam=!1}),this.domElement.addEventListener("wheel",t=>{this.isBirdsEye||(this.camDistance=Ke.clamp(this.camDistance+t.deltaY*.014,6.5,42))},{passive:!0}),this.domElement.addEventListener("contextmenu",t=>t.preventDefault())}update(t){if(this.isBirdsEye){this._updateBirdsEyePan(t),this.orbitControls.update();return}this.inputEnabled&&(this.activeScooter?this._updateScooterDriving(t):this._updateFootMovement(t),this._syncThirdPersonCamera(Math.min(1,t*10)))}_updateBirdsEyePan(t){if(!this.inputEnabled)return;const e=new k;this.camera.getWorldDirection(e),e.y=0,e.normalize();const n=new k().crossVectors(e,new k(0,1,0)).normalize(),s=(this.keys.ShiftLeft||this.keys.ShiftRight?260:135)*t,o=new k;(this.keys.KeyW||this.keys.ArrowUp)&&o.add(e),(this.keys.KeyS||this.keys.ArrowDown)&&o.sub(e),(this.keys.KeyD||this.keys.ArrowRight)&&o.add(n),(this.keys.KeyA||this.keys.ArrowLeft)&&o.sub(n),o.lengthSq()>0&&(o.normalize().multiplyScalar(s),this.camera.position.add(o),this.orbitControls.target.add(o))}_updateFootMovement(t){let e=0,n=0;(this.keys.KeyW||this.keys.ArrowUp)&&(e+=1),(this.keys.KeyS||this.keys.ArrowDown)&&(e-=1),(this.keys.KeyD||this.keys.ArrowRight)&&(n+=1),(this.keys.KeyA||this.keys.ArrowLeft)&&(n-=1);const s=this.keys.ShiftLeft||this.keys.ShiftRight,o=s?15.5:8.2;if(e!==0||n!==0){const r=Math.sin(this.camYaw),a=Math.cos(this.camYaw),c=-Math.cos(this.camYaw),l=Math.sin(this.camYaw);let d=r*e+c*n,f=a*e+l*n;const u=Math.hypot(d,f)||1;d/=u,f/=u;let x=Math.atan2(d,f)-this.yaw;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;this.yaw+=x*Math.min(1,t*14);const y=d*o*t,_=f*o*t;this._moveWithSlideCollision(y,_,.95),this.currentSpeed=o,this.walkCycle+=t*(s?15:9.5);const h=Math.sin(this.walkCycle)*(s?.78:.52),{leftArm:p,rightArm:v,leftLeg:g,rightLeg:S}=this.character.userData;p.rotation.x=h,v.rotation.x=-h,g.rotation.x=-h,S.rotation.x=h}else this.currentSpeed=0,this._resetCharacterPose();if(this.keys.Space&&this.isGrounded&&(this.verticalVel=7.8,this.isGrounded=!1),this.isGrounded||(this.position.y+=this.verticalVel*t,this.verticalVel-=20*t,this.position.y<=0&&(this.position.y=0,this.verticalVel=0,this.isGrounded=!0)),this.character.position.copy(this.position),this.character.rotation.set(0,this.yaw,0),this.character.userData.shadowDisc){this.character.userData.shadowDisc.visible=!0,this.character.userData.shadowDisc.position.y=Math.max(.045,.048-this.position.y);const r=Math.max(.45,1-this.position.y*.16);this.character.userData.shadowDisc.scale.set(r,r,1)}}_updateScooterDriving(t){const e=this.activeScooter.mesh,n=this.keys.ShiftLeft||this.keys.ShiftRight,s=n?34:23,o=n?30:20;this.keys.KeyW||this.keys.ArrowUp?this.scooterSpeed=Math.min(s,this.scooterSpeed+o*t):this.keys.KeyS||this.keys.ArrowDown?this.scooterSpeed=Math.max(-9,this.scooterSpeed-26*t):(this.scooterSpeed*=Math.max(0,1-2.6*t),Math.abs(this.scooterSpeed)<.15&&(this.scooterSpeed=0)),this.keys.Space&&(this.scooterSpeed*=Math.max(0,1-8.5*t));let r=0;if((this.keys.KeyA||this.keys.ArrowLeft)&&(r+=1),(this.keys.KeyD||this.keys.ArrowRight)&&(r-=1),Math.abs(this.scooterSpeed)>.4){const _=this.scooterSpeed>=0?1:-1,h=2.05*Math.min(1,Math.abs(this.scooterSpeed)/7);if(this.yaw+=r*h*_*t,!this.isDraggingCam){let p=this.yaw-this.camYaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.camYaw+=p*Math.min(1,t*2.8)}}const a=Math.sin(this.yaw)*this.scooterSpeed*t,c=Math.cos(this.yaw)*this.scooterSpeed*t;this._moveWithSlideCollision(a,c,1.25)&&(this.scooterSpeed*=.35),this.currentSpeed=Math.abs(this.scooterSpeed),e.position.set(this.position.x,0,this.position.z),e.rotation.y=this.yaw;const d=-r*Math.min(.22,Math.abs(this.scooterSpeed)/28*.22);e.rotation.z=Ke.lerp(e.rotation.z,d,Math.min(1,t*10));const f=this.scooterSpeed*t/.32;e.userData.frontWheel.rotation.x+=f,e.userData.rearWheel.rotation.x+=f,this.character.userData.shadowDisc&&(this.character.userData.shadowDisc.visible=!1),this.character.position.set(this.position.x,.42,this.position.z),this.character.rotation.set(0,this.yaw,e.rotation.z*.8);const{leftArm:u,rightArm:m,leftLeg:x,rightLeg:y}=this.character.userData;u.rotation.x=-.68,m.rotation.x=-.68,x.rotation.x=-.75,y.rotation.x=-.75}_moveWithSlideCollision(t,e,n){let s=!1;const o=this.position.x+t;this.campusBuilder.isPointBlocked(o,this.position.z,n)?s=!0:this.position.x=o;const r=this.position.z+e;return this.campusBuilder.isPointBlocked(this.position.x,r,n)?s=!0:this.position.z=r,s}_syncThirdPersonCamera(t=1){const e=this.activeScooter?2.15:this.camFocusHeight,n=new k(this.position.x,this.position.y+e,this.position.z),s=Math.cos(this.camPitch)*this.camDistance,o=Math.sin(this.camPitch)*this.camDistance,r=new k(n.x-Math.sin(this.camYaw)*s,Math.max(1.35,n.y+o),n.z-Math.cos(this.camYaw)*s);let a=1;if(this.campusBuilder&&typeof this.campusBuilder.isCameraOccluded=="function")for(let d=2;d<=14;d++){const f=d/14,u=n.x+(r.x-n.x)*f,m=n.y+(r.y-n.y)*f,x=n.z+(r.z-n.z)*f;if(this.campusBuilder.isCameraOccluded(u,m,x,.68)){a=Math.max(.18,(d-1.2)/14);break}}const c=new k(n.x+(r.x-n.x)*a,Math.max(1.35,n.y+(r.y-n.y)*a),n.z+(r.z-n.z)*a);this.camera.position.lerp(c,a<.99?Math.max(t,.45):t),this.camera.lookAt(n)}}class N2{constructor(t){this.group=new ee,this.group.name="AmbientCampusLife",t.add(this.group),this.npcs=[],this.shuttles=[]}init(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.npcs=[],this.shuttles=[],this._spawnWalkingStudents(t),this._spawnSeatedBenchStudents(),this._spawnCampusShuttles()}_buildNpcPersonMesh(t,e,n){const s=new ee,o=new H({color:"#ffdfc6",roughness:.65}),r=new H({color:n%4===0?"#3a271c":"#1f232a",roughness:.8}),a=new H({color:t,roughness:.58}),c=new H({color:e,roughness:.78}),l=new H({color:"#f2f5f8",roughness:.55}),d=new R(new ie(1.25,1.25),new ve({map:Jn(!1),transparent:!0,opacity:.6,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.048,s.add(d);const f=new R(new dn(.2,.38,6,12),a);f.scale.set(1.12,1,.72),f.position.y=1.12,f.castShadow=!0,s.add(f);const u=new R(new Ne(.185,14,12),o);u.position.y=1.66,u.castShadow=!0,s.add(u);const m=new R(new Ne(.196,14,10,0,Math.PI*2,0,Math.PI*.6),r);if(m.position.set(0,1.68,-.01),m.rotation.x=-.15,s.add(m),n%3===1){const g=new R(new dn(.05,.16,4,8),r);g.position.set(0,1.6,-.2),g.rotation.x=.45,s.add(g)}else if(n%5===0){const g=new R(new V(.22,.03,.16),new H({color:"#1565c0",roughness:.5}));g.position.set(0,1.73,.17),s.add(g)}if(n%2===0){const g=["#2c3e50","#d35400","#16a085","#7f8c8d"],S=new R(new dn(.14,.2,5,10),new H({color:g[n%g.length],roughness:.7}));S.scale.set(1.15,1,.62),S.position.set(0,1.13,-.2),s.add(S)}const x=()=>{const g=new ee,S=new R(new dn(.066,.34,5,10),a);S.position.y=-.22;const b=new R(new Ne(.055,8,8),o);return b.position.y=-.43,g.add(S,b),g},y=()=>{const g=new ee,S=new R(new dn(.08,.48,5,10),c);S.position.y=-.34,S.castShadow=!0;const b=new R(new V(.15,.08,.25),l);return b.position.set(0,-.71,.03),g.add(S,b),g},_=x();_.position.set(.28,1.38,0);const h=x();h.position.set(-.28,1.38,0);const p=y();p.position.set(.11,.75,0);const v=y();return v.position.set(-.11,.75,0),s.add(_,h,p,v),{npc:s,armL:_,armR:h,legL:p,legR:v,ao:d}}_spawnWalkingStudents(t){const e=["#d64541","#1e70bf","#279b5b","#e68a1e","#764ba2","#178e96","#f2f5f8","#3a539b"],n=["#2c3e50","#34495e","#1f2a36","#4a5568"],s=[[[660,-8.2],[380,-8.2],[80,-8.2]],[[80,8.2],[380,8.2],[640,8.2]],[[-390,-7.2],[-60,-7.2]],[[214,-260],[214,10],[222,190]],[[392,-280],[392,-90]],[[522,20],[522,260]],[[590,20],[590,220]]];let o=0;for(const r of s)for(let c=0;c<4;c++){const l=this._buildNpcPersonMesh(e[o%e.length],n[o%n.length],o);this.group.add(l.npc),this.npcs.push({mesh:l.npc,armL:l.armL,armR:l.armR,legL:l.legL,legR:l.legR,route:r,progress:(c/4+o%3*.09)%1,dir:c%2===0?1:-1,speed:2+o%4*.32,phase:o*1.7}),o++}}_spawnSeatedBenchStudents(){[[338.5,-228,-Math.PI/2,"#1e88e5"],[113.8,20,Math.PI/2,"#e67e22"],[-24,-75,-Math.PI/2,"#27ae60"],[-379.5,-46,-Math.PI/2,"#c0392b"]].forEach(([e,n,s,o],r)=>{const a=this._buildNpcPersonMesh(o,"#2c3e50",r+1);a.npc.position.set(e,-.26,n),a.npc.rotation.y=s,a.ao.visible=!1,a.legL.rotation.x=-1.35,a.legR.rotation.x=-1.35,a.armL.rotation.x=-.65,a.armR.rotation.x=-.65,this.group.add(a.npc)})}_spawnCampusShuttles(){const t=[[675,-3.5],[210,-3.5],[42,-3.5],[0,-32],[-42,-3.5],[-370,-3.5],[-370,-190],[-270,-280],[-20,-290],[88,-24],[210,3.5],[675,3.5]];for(let e=0;e<2;e++){const n=this._createShuttleMesh();this.group.add(n),this.shuttles.push({mesh:n,waypoints:t,wpIndex:e===0?0:6,pos:new k(t[e===0?0:6][0],0,t[e===0?0:6][1]),speed:8.8})}}_createShuttleMesh(){const t=new ee,e=new H({color:"#f4f7fa",roughness:.35}),n=new H({color:"#1565c0",roughness:.35}),s=new H({color:"#d4a373",roughness:.7}),o=new H({color:"#88c8f2",transparent:!0,opacity:.62,roughness:.12,metalness:.4}),r=new H({color:"#1e2228",roughness:.9}),a=new R(new ie(2.85,6.1),new ve({map:Jn(!0),transparent:!0,opacity:.74,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.08,t.add(a);const c=new R(new V(2.08,.62,5.25),n);c.position.y=.7,c.castShadow=!0;const l=new R(new V(2.1,.32,5.22),e);l.position.y=1.15,t.add(c,l);for(const y of[-1.6,-.5,.6,1.6]){const _=new R(new V(1.75,.28,.48),s);_.position.set(0,1.25,y),t.add(_)}const d=new R(new V(2.16,.2,5.18),e);d.position.y=2.55,d.castShadow=!0,t.add(d);const f=mi({text:"天商环校线",bg:"#0d47a1",fg:"#ffeb3b",width:256,height:64,fontSize:34}),u=new R(new ie(1.35,.28),new H({map:f,roughness:.3}));u.position.set(0,2.56,2.61),t.add(u);const m=new R(new V(1.96,1.22,.14),o);m.position.set(0,1.9,2.5),t.add(m);for(const y of[-.96,.96])for(const _ of[-2.3,-.7,.9,2.35]){const h=new R(new Tt(.045,.045,1.25,8),e);h.position.set(y,1.9,_),t.add(h)}const x=new Tt(.4,.4,.28,14);x.rotateZ(Math.PI/2);for(const y of[-1.02,1.02])for(const _ of[-1.65,1.65]){const h=new R(x,r);h.position.set(y,.4,_),t.add(h)}return t}update(t,e){for(const n of this.npcs){const s=n.route;let o=0;const r=[];for(let p=0;p<s.length-1;p++){const v=Math.hypot(s[p+1][0]-s[p][0],s[p+1][1]-s[p][1]);r.push(v),o+=v}if(o<1)continue;n.progress+=n.speed*e/o*n.dir,n.progress>=1?(n.progress=1,n.dir=-1):n.progress<=0&&(n.progress=0,n.dir=1);let a=n.progress*o,c=0;for(;c<r.length-1&&a>r[c];)a-=r[c],c++;const l=r[c]>0?a/r[c]:0,d=s[c][0],f=s[c][1],u=s[c+1][0],m=s[c+1][1],x=d+(u-d)*l,y=f+(m-f)*l;n.mesh.position.set(x,0,y);const _=Math.atan2((u-d)*n.dir,(m-f)*n.dir);n.mesh.rotation.y=_;const h=Math.sin(t*6.2+n.phase)*.46;n.legL.rotation.x=h,n.legR.rotation.x=-h,n.armL&&n.armR&&(n.armL.rotation.x=-h*.78,n.armR.rotation.x=h*.78)}for(const n of this.shuttles){const s=(n.wpIndex+1)%n.waypoints.length,[o,r]=n.waypoints[s],a=o-n.pos.x,c=r-n.pos.z,l=Math.hypot(a,c);if(l<1.5)n.wpIndex=s;else{const d=Math.min(l,n.speed*e);n.pos.x+=a/l*d,n.pos.z+=c/l*d,n.mesh.position.copy(n.pos);let u=Math.atan2(a,c)-n.mesh.rotation.y;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;n.mesh.rotation.y+=u*Math.min(1,e*5)}}}}const F2=`
  varying vec3 vWorldDirection;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDirection = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,z2=`
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uCloudColor;
  uniform float uTime;
  uniform float uNightFactor;
  uniform float uCloudDensity;
  varying vec3 vWorldDirection;

  // 轻量级 2D 价值噪声与 FBM 云层
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.03;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDirection);
    float h = clamp(dir.y, 0.0, 1.0);

    // 大气瑞利渐变
    vec3 sky = mix(uHorizonColor, uTopColor, pow(h, 0.58));

    // 太阳方向柔和米氏散射光晕
    float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
    sky += uSunColor * pow(sunAmt, 12.0) * 0.28 * (1.0 - uNightFactor * 0.75);
    sky += uSunColor * smoothstep(0.996, 0.9995, sunAmt) * (1.0 - uNightFactor * 0.85);

    // 高空流云层（仅在地平线以上自然舒展）
    if (dir.y > 0.03) {
      vec2 cloudUV = dir.xz / (dir.y + 0.18) * 1.35 + vec2(uTime * 0.008, uTime * 0.004);
      float n = fbm(cloudUV);
      float cloudMask = smoothstep(1.0 - uCloudDensity, 1.02, n) * smoothstep(0.03, 0.24, dir.y);
      sky = mix(sky, uCloudColor, cloudMask * 0.78);
    }

    // 夜晚星空闪烁微光
    if (uNightFactor > 0.45 && dir.y > 0.12) {
      float starVal = hash(floor(dir.xz / (dir.y + 0.2) * 240.0));
      if (starVal > 0.994) {
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.5 + starVal * 100.0);
        sky += vec3(0.85, 0.92, 1.0) * twinkle * (uNightFactor - 0.4) * 1.4;
      }
    }

    gl_FragColor = vec4(sky, 1.0);
  }
`;class B2{constructor(t,e,n,s=null){this.scene=t,this.campusBuilder=e,this.scooterManager=n,this.renderer=s,this.timeOfDay=14.5,this.weather="sunny",this.nightFactor=0,this.sunOffset=new k(320,460,220),this.focusPos=new k(730,0,0),this.envMapCache={},this.renderer&&this._buildPMREMEnvMaps(),this._initSkyDomeAndLights(),this._initWeatherParticles(),this.applyState()}_buildPMREMEnvMaps(){const t=new va(this.renderer);t.compileEquirectangularShader();const e=(n,s,o,r)=>{const a=new vh,c=new Ne(50,16,12),l=c.attributes.position,d=new Float32Array(l.count*3),f=new St(n),u=new St(s),m=new St(o),x=new St;for(let h=0;h<l.count;h++){const p=l.getY(h)/50;p>=0?x.copy(u).lerp(f,Math.pow(p,.6)):x.copy(u).lerp(m,Math.min(1,-p*1.8)),d[h*3]=x.r,d[h*3+1]=x.g,d[h*3+2]=x.b}c.setAttribute("color",new qe(d,3));const y=new R(c,new ve({vertexColors:!0,side:ke}));a.add(y);const _=new R(new Ne(4.5,10,10),new ve({color:r}));return _.position.set(22,28,18),a.add(_),t.fromScene(a,.03).texture};this.envMapCache.day=e("#3a8de0","#d8ecfc","#637a58","#ffffff"),this.envMapCache.dusk=e("#3b4e82","#f08c55","#4b4540","#ffb870"),this.envMapCache.night=e("#0a1526","#1b2d48","#111822","#82aee0"),t.dispose()}_initSkyDomeAndLights(){this.scene.background=new St("#84c4f4"),this.scene.fog=new Ya("#c6e2f7",52e-5),this.skyUniforms={uTopColor:{value:new St("#2b7de0")},uHorizonColor:{value:new St("#cce6fa")},uSunDir:{value:new k(.5,.7,.3).normalize()},uSunColor:{value:new St("#fff5e0")},uCloudColor:{value:new St("#ffffff")},uTime:{value:0},uNightFactor:{value:0},uCloudDensity:{value:.46}};const t=new Tn({vertexShader:F2,fragmentShader:z2,uniforms:this.skyUniforms,side:ke,depthWrite:!1,fog:!1});this.skyDome=new R(new Ne(1950,32,20),t),this.skyDome.frustumCulled=!1,this.scene.add(this.skyDome),this.hemiLight=new Zg("#e6f4ff","#788e6a",.92),this.scene.add(this.hemiLight),this.sunLight=new jg("#fff5e0",1.75),this.sunLight.position.copy(this.sunOffset),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048);const e=340;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.camera.near=30,this.sunLight.shadow.camera.far=1350,this.sunLight.shadow.bias=-45e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}_initWeatherParticles(){this.particleCount=2800;const t=new Float32Array(this.particleCount*3);this.particleSeeds=new Float32Array(this.particleCount*3);for(let n=0;n<this.particleCount;n++)t[n*3]=(Math.random()-.5)*320,t[n*3+1]=Math.random()*140,t[n*3+2]=(Math.random()-.5)*320,this.particleSeeds[n*3]=.7+Math.random()*.6,this.particleSeeds[n*3+1]=Math.random()*Math.PI*2,this.particleSeeds[n*3+2]=(Math.random()-.5)*2;const e=new Re;e.setAttribute("position",new qe(t,3)),this.snowParticleTex=Aa("snow"),this.rainParticleTex=Aa("rain"),this.particleMat=new qa({color:"#ffffff",map:this.snowParticleTex,size:1.35,transparent:!0,opacity:.85,alphaTest:.02,depthWrite:!1}),this.weatherPoints=new wh(e,this.particleMat),this.weatherPoints.visible=!1,this.weatherPoints.frustumCulled=!1,this.scene.add(this.weatherPoints)}setTimeOfDay(t){this.timeOfDay=(t%24+24)%24,this.applyState()}setWeather(t){this.weather=t,this.applyState()}applyState(){const e=(this.timeOfDay-6.2)/12.4*Math.PI,n=Math.sin(e);let s,o,r,a,c,l,d="day";if(n>.25)this.nightFactor=0,s=new St("#2878d8"),o=new St("#cde6fa"),r=new St("#ffffff"),a=new St("#fff7e6"),c=1.75,l=.92,d="day";else if(n>-.12){const x=(.25-n)/.37;this.nightFactor=x*.55,s=new St("#2878d8").lerp(new St("#3a3c6e"),x*.9),o=new St("#cde6fa").lerp(new St("#ec8554"),x*.92),r=new St("#ffffff").lerp(new St("#ffae80"),x*.88),a=new St("#fff7e6").lerp(new St("#ff8438"),x),c=Ke.lerp(1.7,.72,x),l=Ke.lerp(.92,.58,x),d=x>.35?"dusk":"day"}else{const x=Math.min(1,(-.12-n)/.35);this.nightFactor=.55+x*.45,s=new St("#242648").lerp(new St("#07101f"),x),o=new St("#3e3554").lerp(new St("#132238"),x),r=new St("#474563").lerp(new St("#19283d"),x),a=new St("#7da8db"),c=.42,l=.38,d="night"}this.weather==="rain"?(s.lerp(new St(this.nightFactor>.5?"#121b28":"#586b7d"),.72),o.lerp(new St(this.nightFactor>.5?"#182433":"#8999a8"),.72),r.lerp(new St("#748494"),.7),c*=.52,this.skyUniforms.uCloudDensity.value=.75,this.scene.fog.density=.00115,this.weatherPoints.visible=!0,this.particleMat.map!==this.rainParticleTex&&(this.particleMat.map=this.rainParticleTex,this.particleMat.needsUpdate=!0),this.particleMat.color.set("#cce6ff"),this.particleMat.size=1.45,this.particleMat.opacity=.74):this.weather==="snow"?(s.lerp(new St(this.nightFactor>.5?"#1c293b":"#9eb3c7"),.6),o.lerp(new St(this.nightFactor>.5?"#213044":"#dbe6f0"),.68),r.lerp(new St("#e8eff5"),.65),c*=.78,this.skyUniforms.uCloudDensity.value=.68,this.scene.fog.density=95e-5,this.weatherPoints.visible=!0,this.particleMat.map!==this.snowParticleTex&&(this.particleMat.map=this.snowParticleTex,this.particleMat.needsUpdate=!0),this.particleMat.color.set("#ffffff"),this.particleMat.size=1.55,this.particleMat.opacity=.9):(this.skyUniforms.uCloudDensity.value=.46,this.scene.fog.density=48e-5,this.weatherPoints.visible=!1),this.scene.background.copy(o),this.scene.fog.color.copy(o),this.sunLight.color.copy(a),this.sunLight.intensity=c,this.hemiLight.intensity=l,this.envMapCache[d]&&(this.scene.environment=this.envMapCache[d]);const f=520,u=Math.max(115,Math.abs(n)*500+85),m=Math.cos(e)*f;this.sunOffset.set(m,u,220),this.skyUniforms.uTopColor.value.copy(s),this.skyUniforms.uHorizonColor.value.copy(o),this.skyUniforms.uCloudColor.value.copy(r),this.skyUniforms.uSunColor.value.copy(a),this.skyUniforms.uSunDir.value.copy(this.sunOffset).normalize(),this.skyUniforms.uNightFactor.value=this.nightFactor,this._syncSunShadowPosition(),this.campusBuilder.applyAtmosphere({nightFactor:this.nightFactor,weather:this.weather,topColor:s,horizonColor:o,sunDir:this.sunOffset,sunColor:a,fogColor:o,fogDensity:this.scene.fog.density}),this.scooterManager.setNightHeadlights(this.nightFactor>.35)}_syncSunShadowPosition(){this.sunLight.position.set(this.focusPos.x+this.sunOffset.x,this.sunOffset.y,this.focusPos.z+this.sunOffset.z),this.sunLight.target.position.set(this.focusPos.x,0,this.focusPos.z),this.sunLight.target.updateMatrixWorld()}update(t,e,n){if(this.focusPos.copy(n),this.skyUniforms.uTime.value=t,this.skyDome.position.set(n.x,0,n.z),this._syncSunShadowPosition(),!this.weatherPoints.visible)return;this.weatherPoints.position.set(n.x,0,n.z);const s=this.weatherPoints.geometry.attributes.position.array,o=this.weather==="rain",r=o?78:12.5;for(let a=0;a<this.particleCount;a++){const c=this.particleSeeds[a*3],l=this.particleSeeds[a*3+1];s[a*3+1]-=r*c*e,o?s[a*3]-=11*e:(s[a*3]+=Math.sin(t*1.4+l)*3.8*e,s[a*3+2]+=Math.cos(t*1.2+l)*3.8*e),s[a*3+1]<0&&(s[a*3+1]=130+Math.random()*20,s[a*3]=(Math.random()-.5)*320,s[a*3+2]=(Math.random()-.5)*320)}this.weatherPoints.geometry.attributes.position.needsUpdate=!0}}class O2{constructor(t,e,n={}){this.scene=t,this.campusData=e,this.callbacks=n,this.navGroup=new ee,this.navGroup.name="GPS_Navigation_3D",this.scene.add(this.navGroup),this.activeTarget=null,this.activeRoutePoints=[],this.navTex=this._makeChevronTexture(),this.beaconMesh=null,this.isFullMapOpen=!1,this.filterCategory="ALL",this.hoveredBuilding=null,this.selectedMapBuilding=null,this.fullMapZoom=1,this.fullMapPan={x:0,y:0},this.rebuildRoadGraph(e)}_makeChevronTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="rgba(0, 210, 255, 0.25)",e.fillRect(0,0,128,128),e.fillStyle="#38f6ff",e.beginPath(),e.moveTo(20,92),e.lineTo(64,26),e.lineTo(108,92),e.lineTo(86,92),e.lineTo(64,56),e.lineTo(42,92),e.closePath(),e.fill();const n=new pe(t);return n.wrapS=Mn,n.wrapT=he,n.colorSpace=se,n}rebuildRoadGraph(t){this.campusData=t;const e=[],n=(o,r,a=11)=>{for(let c=0;c<e.length;c++)if(Math.hypot(e[c].x-o,e[c].z-r)<=a)return c;return e.push({x:o,z:r,adj:new Map}),e.length-1},s=(o,r)=>{if(o===r)return;const a=Math.hypot(e[o].x-e[r].x,e[o].z-e[r].z);e[o].adj.set(r,a),e[r].adj.set(o,a)};for(const o of t.roads){const r=o.points;for(let a=0;a<r.length-1;a++){const[c,l]=r[a],[d,f]=r[a+1],u=Math.hypot(d-c,f-l),m=Math.max(1,Math.ceil(u/24));let x=n(c,l);for(let y=1;y<=m;y++){const _=y/m,h=n(c+(d-c)*_,l+(f-l)*_);s(x,h),x=h}}}for(let o=0;o<e.length;o++)for(let r=o+1;r<e.length;r++){const a=Math.hypot(e[o].x-e[r].x,e[o].z-e[r].z);if(a<44){const c=Math.hypot(e[o].x,e[o].z)<52&&Math.hypot(e[r].x,e[r].z)<52;(a<22||c)&&s(o,r)}}this.graphNodes=e}_nearestNode(t,e){let n=0,s=1/0;for(let o=0;o<this.graphNodes.length;o++){const r=Math.hypot(this.graphNodes[o].x-t,this.graphNodes[o].z-e);r<s&&(s=r,n=o)}return n}setNavigationTarget(t,e){if(this.activeTarget=t,!t){this.clearNavigation();return}this.recomputeRoute(e)}clearNavigation(){for(this.activeTarget=null,this.activeRoutePoints=[];this.navGroup.children.length>0;)this.navGroup.remove(this.navGroup.children[0]);this.beaconMesh=null}getRemainingDistance(t){return this.activeTarget?Math.max(0,Math.round(Math.hypot(this.activeTarget.x-t.x,this.activeTarget.z-t.z))):0}recomputeRoute(t){if(!this.activeTarget||this.graphNodes.length===0)return;const e=this._nearestNode(t.x,t.z),n=this._nearestNode(this.activeTarget.x,this.activeTarget.z),s=this.graphNodes.length,o=new Float64Array(s).fill(1/0),r=new Int32Array(s).fill(-1),a=new Uint8Array(s);o[e]=0;for(let f=0;f<s;f++){let u=-1,m=1/0;for(let x=0;x<s;x++)!a[x]&&o[x]<m&&(m=o[x],u=x);if(u===-1||u===n)break;a[u]=1;for(const[x,y]of this.graphNodes[u].adj.entries())!a[x]&&o[u]+y<o[x]&&(o[x]=o[u]+y,r[x]=u)}const c=[];let l=n;for(;l!==-1&&(c.push([this.graphNodes[l].x,this.graphNodes[l].z]),l!==e);)l=r[l];c.reverse();const d=[[t.x,t.z],...c,[this.activeTarget.x,this.activeTarget.z]];this.activeRoutePoints=d,this._render3DRouteRibbon(d,this.activeTarget)}_render3DRouteRibbon(t,e){for(;this.navGroup.children.length>0;)this.navGroup.remove(this.navGroup.children[0]);for(let a=0;a<t.length-1;a++){const[c,l]=t[a],[d,f]=t[a+1],u=d-c,m=f-l,x=Math.hypot(u,m);if(x<1)continue;const y=this.navTex.clone();y.needsUpdate=!0,y.repeat.set(1,Math.max(1,x/4.5));const _=new ve({map:y,transparent:!0,opacity:.92,depthWrite:!1,side:Oe}),h=new R(new ie(3.4,x),_);h.rotation.order="YXZ",h.rotation.y=Math.atan2(u,m)+Math.PI,h.rotation.x=-Math.PI/2,h.position.set((c+d)/2,.32,(l+f)/2),h.userData.scrollTex=y,this.navGroup.add(h)}const n=t.length>=2?t[t.length-2]:[e.x,e.z],s=new ee;s.position.set(n[0],0,n[1]);const o=new R(new Tt(2.4,2.4,65,20,1,!0),new ve({color:"#00e5ff",transparent:!0,opacity:.36,side:Oe,depthWrite:!1}));o.position.y=32.5,s.add(o);const r=new R(new Ho(2.5,4,24),new ve({color:"#38f6ff",side:Oe}));r.rotation.x=-Math.PI/2,r.position.y=.36,s.add(r),this.beaconMesh=s,this.navGroup.add(s)}update(t,e,n,s,o,r){if(this.activeTarget){for(const m of this.navGroup.children)m.userData.scrollTex&&(m.userData.scrollTex.offset.y=-(t*1.8)%1);this.beaconMesh&&this.beaconMesh.scale.setScalar(.95+Math.sin(t*4)*.08);const a=n.x-this.activeTarget.x,c=n.z-this.activeTarget.z,l=-(this.activeTarget.rotY||0),d=a*Math.cos(l)-c*Math.sin(l),f=a*Math.sin(l)+c*Math.cos(l);if(Math.hypot(Math.max(0,Math.abs(d)-(this.activeTarget.w||20)*.5),Math.max(0,Math.abs(f)-(this.activeTarget.d||16)*.5))<28.5){const m=this.activeTarget.name;this.clearNavigation(),this.callbacks.onArriveDestination&&this.callbacks.onArriveDestination(m)}}o&&this._drawMinimap(o,n,s,t),this.isFullMapOpen&&r&&this._drawFullMap(r,n,s,t)}_drawMinimap(t,e,n,s=0){const o=t.getContext("2d"),r=t.width,a=t.height,c=r/2,l=a/2,d=.44;o.clearRect(0,0,r,a),o.save(),o.fillStyle="#0c1624",o.fillRect(0,0,r,a),o.save(),o.translate(c,l),o.rotate(n+Math.PI),o.fillStyle="rgba(42, 92, 62, 0.55)";for(const h of this.campusData.lawns||[])!h.polygon||h.polygon.length<3||(o.beginPath(),h.polygon.forEach((p,v)=>{const g=(p[0]-e.x)*d,S=(p[1]-e.z)*d;v===0?o.moveTo(g,S):o.lineTo(g,S)}),o.closePath(),o.fill());o.fillStyle="#1864a8",o.strokeStyle="rgba(86, 184, 255, 0.35)",o.lineWidth=1;for(const h of this.campusData.lakes||[])!h.polygon||h.polygon.length<3||(o.beginPath(),h.polygon.forEach((p,v)=>{const g=(p[0]-e.x)*d,S=(p[1]-e.z)*d;v===0?o.moveTo(g,S):o.lineTo(g,S)}),o.closePath(),o.fill(),o.stroke());for(const h of this.campusData.stadiums||[]){const p=(h.x-h.w/2-e.x)*d,v=(h.z-h.d/2-e.z)*d;o.fillStyle="#994236",o.fillRect(p,v,h.w*d,h.d*d),o.fillStyle="#2f6e44",o.fillRect(p+h.w*d*.2,v+h.d*d*.16,h.w*d*.6,h.d*d*.68)}o.lineCap="round",o.lineJoin="round";for(const h of this.campusData.roads||[])o.strokeStyle=h.width>=16?"#55667a":"#3b4a5c",o.lineWidth=Math.max(2.2,h.width*d*.88),o.beginPath(),h.points.forEach((p,v)=>{const g=(p[0]-e.x)*d,S=(p[1]-e.z)*d;v===0?o.moveTo(g,S):o.lineTo(g,S)}),o.stroke();for(const h of this.campusData.buildings){const p=this.activeTarget&&this.activeTarget.id===h.id,v=(h.x-e.x)*d,g=(h.z-e.z)*d;if(Math.abs(v)>r&&Math.abs(g)>a)continue;const S=Math.max(2.5,h.w*d),b=Math.max(2.5,h.d*d);o.save(),o.translate(v,g),h.rotY&&o.rotate(-h.rotY),o.fillStyle=p?"#22d3ee":h.tier===1?"#58a6ff":h.category==="食堂生活"?"#f59e0b":h.category==="学生公寓"?"#b88760":"#8ca2ba",o.fillRect(-S/2,-b/2,S,b),o.restore()}if(this.activeRoutePoints.length>=2){o.strokeStyle="rgba(34, 211, 238, 0.28)",o.lineWidth=8,o.beginPath(),this.activeRoutePoints.forEach((S,b)=>{const A=(S[0]-e.x)*d,L=(S[1]-e.z)*d;b===0?o.moveTo(A,L):o.lineTo(A,L)}),o.stroke(),o.strokeStyle="#22d3ee",o.lineWidth=3.2,o.stroke();const h=this.activeRoutePoints[this.activeRoutePoints.length-1],p=(h[0]-e.x)*d,v=(h[1]-e.z)*d,g=5+Math.sin(s*5)*2;o.strokeStyle="#67e8f9",o.lineWidth=1.8,o.beginPath(),o.arc(p,v,g,0,Math.PI*2),o.stroke()}o.restore(),o.strokeStyle="rgba(148, 200, 255, 0.10)",o.lineWidth=1,o.beginPath(),o.arc(c,l,56,0,Math.PI*2),o.stroke();const f=o.createRadialGradient(c,l,4,c,l,68);f.addColorStop(0,"rgba(56, 189, 248, 0.34)"),f.addColorStop(1,"rgba(56, 189, 248, 0.0)"),o.fillStyle=f,o.beginPath(),o.moveTo(c,l),o.arc(c,l,68,-Math.PI/2-.5,-Math.PI/2+.5),o.closePath(),o.fill();const u=o.createRadialGradient(c,l,r*.36,c,l,r*.72);u.addColorStop(0,"rgba(12, 22, 36, 0)"),u.addColorStop(1,"rgba(6, 12, 22, 0.52)"),o.fillStyle=u,o.fillRect(0,0,r,a),o.save(),o.translate(c,l),o.fillStyle="#38bdf8",o.strokeStyle="#ffffff",o.lineWidth=1.8,o.beginPath(),o.moveTo(0,-9),o.lineTo(6.5,7.5),o.lineTo(0,3.8),o.lineTo(-6.5,7.5),o.closePath(),o.fill(),o.stroke(),o.restore();const m=n+Math.PI-Math.PI/2,x=c-16,y=c+Math.cos(m)*x,_=l+Math.sin(m)*x;o.fillStyle="#ef4444",o.beginPath(),o.arc(y,_,9.5,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(255,255,255,0.75)",o.lineWidth=1.2,o.stroke(),o.fillStyle="#ffffff",o.font="bold 10px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("N",y,_+.5),o.restore()}_getFullMapTransform(t){const e=t.width,n=t.height,r=Math.min((e-72)/1420,(n-72)/1040)*this.fullMapZoom,a=125+this.fullMapPan.x,c=35+this.fullMapPan.y;return{scale:r,toScreen:(l,d)=>[e/2+(l-a)*r,n/2+(d-c)*r],toWorld:(l,d)=>[a+(l-e/2)/r,c+(d-n/2)/r]}}centerOnBuilding(t){t&&(this.selectedMapBuilding=t,this.fullMapZoom>1.35&&(this.fullMapPan.x=t.x-125,this.fullMapPan.y=t.z-35))}resetFullMapView(){this.fullMapZoom=1,this.fullMapPan={x:0,y:0}}pickBuildingOnFullMap(t,e,n){const s=t.getBoundingClientRect(),o=(e-s.left)/s.width*t.width,r=(n-s.top)/s.height*t.height,a=this._getFullMapTransform(t),[c,l]=a.toWorld(o,r);for(const d of this.campusData.buildings)if(!(this.filterCategory!=="ALL"&&d.category!==this.filterCategory)&&c>=d.x-d.w*.58&&c<=d.x+d.w*.58&&l>=d.z-d.d*.58&&l<=d.z+d.d*.58)return d;return null}_drawFullMap(t,e,n,s=0){const o=t.getBoundingClientRect();if(o.width>100&&o.height>100){const g=Math.round(o.width*Math.min(window.devicePixelRatio||1,2)),S=Math.round(o.height*Math.min(window.devicePixelRatio||1,2));(Math.abs(t.width-g)>4||Math.abs(t.height-S)>4)&&(t.width=g,t.height=S)}const r=t.getContext("2d"),a=t.width,c=t.height,l=t.width/Math.max(1,o.width||1200),d=this._getFullMapTransform(t);r.fillStyle="#0b1728",r.fillRect(0,0,a,c),r.strokeStyle="rgba(120, 175, 235, 0.06)",r.lineWidth=1*l;for(let g=-600;g<=900;g+=100){const[S]=d.toScreen(g,0);r.beginPath(),r.moveTo(S,0),r.lineTo(S,c),r.stroke()}for(let g=-500;g<=600;g+=100){const[,S]=d.toScreen(0,g);r.beginPath(),r.moveTo(0,S),r.lineTo(a,S),r.stroke()}r.fillStyle="rgba(46, 125, 78, 0.36)",r.strokeStyle="rgba(74, 185, 118, 0.25)",r.lineWidth=1*l;for(const g of this.campusData.lawns||[])!g.polygon||g.polygon.length<3||(r.beginPath(),g.polygon.forEach((S,b)=>{const[A,L]=d.toScreen(S[0],S[1]);b===0?r.moveTo(A,L):r.lineTo(A,L)}),r.closePath(),r.fill(),r.stroke());for(const g of this.campusData.lakes||[]){if(!g.polygon||g.polygon.length<3)continue;r.fillStyle="#155e9c",r.strokeStyle="rgba(96, 195, 255, 0.55)",r.lineWidth=1.5*l,r.beginPath(),g.polygon.forEach((A,L)=>{const[w,M]=d.toScreen(A[0],A[1]);L===0?r.moveTo(w,M):r.lineTo(w,M)}),r.closePath(),r.fill(),r.stroke();const[S,b]=d.toScreen(g.x,g.z);r.fillStyle="#bae6fd",r.font=`700 ${Math.round(12*l)}px "HarmonyOS Sans SC", "Microsoft YaHei", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(g.name.split("（")[0],S,b)}for(const g of this.campusData.stadiums||[]){const[S,b]=d.toScreen(g.x-g.w/2,g.z-g.d/2),A=g.w*d.scale,L=g.d*d.scale;r.fillStyle="#a8483a",r.beginPath(),r.roundRect(S,b,A,L,Math.min(A,L)*.35),r.fill(),r.fillStyle="#2d7a49",r.fillRect(S+A*.2,b+L*.18,A*.6,L*.64);const[w,M]=d.toScreen(g.x,g.z);r.fillStyle="rgba(255,255,255,0.88)",r.font=`700 ${Math.round(10.5*l)}px "Microsoft YaHei", sans-serif`,r.textAlign="center",r.fillText("田径场",w,M)}r.lineCap="round",r.lineJoin="round";for(const g of this.campusData.roads||[])r.strokeStyle=g.width>=16?"#33475e":"#263649",r.lineWidth=Math.max(2.8*l,g.width*d.scale),r.beginPath(),g.points.forEach((S,b)=>{const[A,L]=d.toScreen(S[0],S[1]);b===0?r.moveTo(A,L):r.lineTo(A,L)}),r.stroke();for(const g of this.campusData.plazas||[]){const[S,b]=d.toScreen(g.x,g.z);r.strokeStyle="#3c526b",r.lineWidth=4*l,r.beginPath(),r.arc(S,b,g.outerR*d.scale,0,Math.PI*2),r.stroke()}const f={图书地标:"#38bdf8",运动场馆:"#2dd4bf",教学科研:"#60a5fa",行政办公:"#94a3b8",食堂生活:"#fb923c",学生公寓:"#d99b66",教工培训:"#c084fc",后勤配套:"#64748b"};for(const g of this.campusData.buildings){const S=this.filterCategory!=="ALL"&&g.category!==this.filterCategory,b=this.hoveredBuilding&&this.hoveredBuilding.id===g.id,A=this.selectedMapBuilding&&this.selectedMapBuilding.id===g.id,L=this.activeTarget&&this.activeTarget.id===g.id,[w,M]=d.toScreen(g.x,g.z),C=Math.max(7*l,g.w*d.scale),z=Math.max(7*l,g.d*d.scale);if(r.save(),r.translate(w,M),g.rotY&&r.rotate(-g.rotY),r.globalAlpha=S?.16:.92,r.fillStyle=L?"#22d3ee":b||A?"#facc15":f[g.category]||"#60a5fa",r.beginPath(),r.roundRect(-C/2,-z/2,C,z,2.5*l),r.fill(),r.strokeStyle=b||A||L?"#ffffff":"rgba(255, 255, 255, 0.35)",r.lineWidth=(b||A||L?2.2:.9)*l,r.stroke(),r.restore(),!S&&g.num){const T=g.tier===1||this.fullMapZoom>=1.45,N=g.name.split("/")[0].split("（")[0].trim(),F=T?`${g.num} ${N}`:`${g.num}`;r.font=`700 ${Math.round((g.tier===1?10.5:9.5)*l)}px "HarmonyOS Sans SC", "Microsoft YaHei", sans-serif`;const P=r.measureText(F).width+8*l,O=14*l;r.fillStyle=A||b?"rgba(15, 23, 42, 0.94)":"rgba(8, 16, 28, 0.76)",r.beginPath(),r.roundRect(w-P/2,M-O/2,P,O,4*l),r.fill(),r.fillStyle=A||b?"#fde047":"#f8fafc",r.textAlign="center",r.textBaseline="middle",r.fillText(F,w,M+.5*l)}}r.globalAlpha=1;for(const g of this.campusData.gates||[]){const[S,b]=d.toScreen(g.x,g.z),A=g.name.split("（")[0];r.font=`700 ${Math.round(11.5*l)}px "Microsoft YaHei", sans-serif`;const L=r.measureText(A).width+14*l,w=19*l;r.fillStyle="rgba(185, 28, 28, 0.9)",r.beginPath(),r.roundRect(S-L/2,b-22*l,L,w,9*l),r.fill(),r.strokeStyle="rgba(254, 202, 202, 0.7)",r.lineWidth=1*l,r.stroke(),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.fillText(A,S,b-12.5*l)}this.activeRoutePoints.length>=2&&(r.strokeStyle="rgba(34, 211, 238, 0.26)",r.lineWidth=9*l,r.beginPath(),this.activeRoutePoints.forEach((g,S)=>{const[b,A]=d.toScreen(g[0],g[1]);S===0?r.moveTo(b,A):r.lineTo(b,A)}),r.stroke(),r.strokeStyle="#22d3ee",r.lineWidth=3.2*l,r.setLineDash([9*l,5*l]),r.lineDashOffset=-(s*24*l),r.stroke(),r.setLineDash([]));const[u,m]=d.toScreen(e.x,e.z),x=(13+Math.sin(s*4)*3)*l;r.fillStyle="rgba(255, 77, 45, 0.25)",r.beginPath(),r.arc(u,m,x,0,Math.PI*2),r.fill(),r.save(),r.translate(u,m),r.rotate(-n+Math.PI),r.fillStyle="#ff4d2d",r.strokeStyle="#ffffff",r.lineWidth=2*l,r.beginPath(),r.moveTo(0,-9*l),r.lineTo(6.5*l,7.5*l),r.lineTo(0,4*l),r.lineTo(-6.5*l,7.5*l),r.closePath(),r.fill(),r.stroke(),r.restore();const y=34*l,_=36*l;r.fillStyle="rgba(8, 18, 34, 0.8)",r.beginPath(),r.arc(y,_,18*l,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(148, 200, 255, 0.35)",r.lineWidth=1*l,r.stroke(),r.fillStyle="#ef4444",r.beginPath(),r.moveTo(y,_-12*l),r.lineTo(y+4.5*l,_+2*l),r.lineTo(y-4.5*l,_+2*l),r.closePath(),r.fill(),r.fillStyle="#e2e8f0",r.font=`700 ${Math.round(9.5*l)}px sans-serif`,r.textAlign="center",r.fillText("N",y,_+11*l);const h=100*d.scale,p=a-22*l-h,v=c-20*l;r.strokeStyle="rgba(226, 232, 240, 0.85)",r.lineWidth=2*l,r.beginPath(),r.moveTo(p,v-5*l),r.lineTo(p,v),r.lineTo(p+h,v),r.lineTo(p+h,v-5*l),r.stroke(),r.fillStyle="#cbd5e1",r.font=`600 ${Math.round(10.5*l)}px sans-serif`,r.textAlign="center",r.fillText("100 m",p+h/2,v-8*l)}}const Pr="tuc_3d_campus_custom_data_v2";class Uh{constructor(t,e,n,s={}){this.scene=t,this.campusBuilder=e,this.navSystem=n,this.callbacks=s,this.enabled=!1,this.selectedBuilding=null,this.selectionBox=new R(new V(1,1,1),new ve({color:"#00f0ff",wireframe:!0,transparent:!0,opacity:.9})),this.selectionBox.visible=!1,this.scene.add(this.selectionBox)}static loadDataset(t){try{const e=localStorage.getItem(Pr);if(e){const n=JSON.parse(e);if(n&&Array.isArray(n.buildings)&&n.buildings.length>50)return n}}catch{}return structuredClone(t)}saveDataset(t){try{localStorage.setItem(Pr,JSON.stringify(t))}catch{}}resetToDefault(t){localStorage.removeItem(Pr);const e=structuredClone(t);return this.campusBuilder.buildAll(e),this.navSystem.rebuildRoadGraph(e),this.selectBuilding(null),this.callbacks.onDataUpdated&&this.callbacks.onDataUpdated(e),this.callbacks.onToast&&this.callbacks.onToast("已恢复官方平面图默认校园数据"),e}exportJSON(t){const e=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),n=URL.createObjectURL(e),s=document.createElement("a");s.href=n,s.download="tuc_campusData.json",s.click(),URL.revokeObjectURL(n),this.callbacks.onToast&&this.callbacks.onToast("已导出最新校园配置文件 tuc_campusData.json")}setEnabled(t){this.enabled=t,t?this.selectedBuilding&&this._updateHighlightBox(this.selectedBuilding):this.selectionBox.visible=!1}selectBuilding(t){this.selectedBuilding=t,t?this._updateHighlightBox(t):this.selectionBox.visible=!1}_updateHighlightBox(t){if(!t){this.selectionBox.visible=!1;return}this.selectionBox.visible=!!this.enabled;const e=t.shape==="fiu_oval_96"?Math.max(66,t.h*3.1):t.h+2;this.selectionBox.scale.set(t.w+2.2,e,t.d+2.2),this.selectionBox.position.set(t.x,e/2,t.z),this.selectionBox.rotation.y=t.rotY||0}applyBuildingPatch(t,e,n){const s=t.buildings.find(o=>o.id===e);s&&(Object.assign(s,n),n.floors!==void 0&&n.h===void 0&&(s.h=Math.round((s.floors*3.6+(s.tier===1?2.5:1))*10)/10),this.campusBuilder.rebuildSingleBuilding(s),this._updateHighlightBox(s),this.saveDataset(t),this.callbacks.onDataUpdated&&this.callbacks.onDataUpdated(t))}addNewCustomMarker(t,e){const s={id:`custom_${Date.now().toString().slice(-5)}`,num:null,name:"自定义新地标/打卡点",category:"图书地标",x:Math.round(e.x),z:Math.round(e.z-14),w:22,d:18,floors:3,h:12.5,tier:2,shape:"rotunda",color:"#e8f1f8",rotY:0,desc:"通过可视化校准编辑模式在校园内新增的自定义建筑或活动打卡标记。"};return t.buildings.push(s),this.campusBuilder.rebuildSingleBuilding(s),this.selectBuilding(s),this.saveDataset(t),this.callbacks.onDataUpdated&&this.callbacks.onDataUpdated(t),this.callbacks.onToast&&this.callbacks.onToast("已在角色前方新增自定义地标，可在右侧面板修改属性"),s}}const k2=document.getElementById("canvas-container"),ni=new vh,as=new ln(55,window.innerWidth/window.innerHeight,.5,2400),on=new hg({antialias:!0,powerPreference:"high-performance"});on.setSize(window.innerWidth,window.innerHeight);on.setPixelRatio(Math.min(window.devicePixelRatio,2));on.shadowMap.enabled=!0;on.shadowMap.type=Hl;on.toneMapping=Wl;on.toneMappingExposure=1.05;k2.appendChild(on.domElement);const ks=document.getElementById("toast-container"),Il=document.querySelector(".hud-topbar");function Qa(){if(!Il||!ks)return;let i=0;for(const t of Il.children){const e=t.getBoundingClientRect();e.bottom>i&&(i=e.bottom)}ks.style.top=`${Math.max(116,Math.ceil(i+10))}px`}window.addEventListener("resize",()=>{as.aspect=window.innerWidth/window.innerHeight,as.updateProjectionMatrix(),on.setSize(window.innerWidth,window.innerHeight),Qa()});function He(i,t=2600){if(document.body.classList.contains("zen-mode"))return;Qa(),ks.innerHTML="";const e=document.createElement("div");e.className="toast-msg",e.textContent=i,ks.appendChild(e),setTimeout(()=>{e.parentNode&&e.remove()},t)}let Fe=Uh.loadDataset(Lh);const fs=new g2(ni);fs.buildAll(Fe);const tc=new x2(ni),Po=Fe.meta.spawnPoint;tc.initDefaultScooters(Po);const Wt=new U2(ni,as,on.domElement,fs,tc);Wt.camFocusHeight=3.2;Wt.camPitch=.06;Wt.spawnAt(Po.x,Po.z,Po.rotY??-Math.PI/2);const Nh=new N2(ni);Nh.init(Fe);const Vo=new B2(ni,fs,tc,on),$t=new O2(ni,Fe,{onArriveDestination:i=>{document.getElementById("nav-active-banner").classList.add("hidden"),He(`已抵达目的地：${i}`)}}),Ye=new Uh(ni,fs,$t,{onToast:i=>He(i),onDataUpdated:i=>{Fe=i,Vo.applyState(),Yo()}}),Lo=document.getElementById("welcome-overlay"),Fh=document.getElementById("zen-restore-btn");let cs=!0;Wt.inputEnabled=!1;function ec(){cs&&(cs=!1,Lo.classList.add("closing"),setTimeout(()=>{Lo.classList.add("hidden"),Lo.classList.remove("closing")},360),$t.isFullMapOpen||(Wt.inputEnabled=!0))}function G2(){cs=!0,Lo.classList.remove("hidden","closing"),Wt.inputEnabled=!1}document.getElementById("welcome-start-btn").addEventListener("click",()=>{ec(),He("按 F 键骑乘身旁小电驴，或点击上方地标巡礼一键直达")});document.getElementById("welcome-map-btn").addEventListener("click",()=>{ec(),An(!0)});document.getElementById("btn-open-welcome").addEventListener("click",()=>{$t.isFullMapOpen&&An(!1),G2()});function Ki(i=null){const t=i!==null?i:!document.body.classList.contains("zen-mode");document.body.classList.toggle("zen-mode",t),Fh.classList.toggle("hidden",!t),t&&(ks.innerHTML="")}document.getElementById("btn-zen").addEventListener("click",()=>Ki(!0));Fh.addEventListener("click",()=>Ki(!1));let Ee=null;const Dl=document.getElementById("building-card"),zh=document.getElementById("card-watermark"),Bh=document.getElementById("card-badge"),Oh=document.getElementById("card-title"),Ul=document.getElementById("card-kpi-height"),H2=document.getElementById("card-kpi-size"),V2=document.getElementById("card-kpi-dist"),kh=document.getElementById("card-desc"),W2=document.getElementById("editor-drawer"),Nl=document.getElementById("editor-form"),Fl=document.getElementById("editor-empty");function Wo(i,t,e){const n=t-i.x,s=e-i.z,o=-(i.rotY||0),r=Math.cos(o),a=Math.sin(o),c=n*r-s*a,l=n*a+s*r,d=Math.max(0,Math.abs(c)-(i.w||20)*.5),f=Math.max(0,Math.abs(l)-(i.d||16)*.5);return Math.hypot(d,f)}function nc(i){const t=Math.max(2,Math.round(Wo(i,Wt.position.x,Wt.position.z)));i.shape==="fiu_oval_96"?Ul.textContent="19F · 64m":Ul.textContent=`${i.floors||4}F · ${i.h}m`,H2.textContent=`${Math.round(i.w)} × ${Math.round(i.d)}m`,V2.textContent=`${t} m`}function nn(i){if(!i){Dl.classList.add("hidden"),Ee=null,Ye.enabled||Ye.selectBuilding(null);return}Ee=i,Ye.selectBuilding(i),zh.textContent=i.num?`#${i.num}`:"TUC",Bh.textContent=i.category||"校园建筑",Oh.textContent=i.num?`#${i.num} ${i.name}`:i.name,nc(i),kh.textContent=i.desc||"天津商业大学北辰主校区教学与校园生活楼宇。",Dl.classList.remove("hidden"),Ye.enabled&&ls(i)}function ls(i){if(!i){Nl.classList.add("hidden"),Fl.classList.remove("hidden");return}Fl.classList.add("hidden"),Nl.classList.remove("hidden"),document.getElementById("ed-num").value=i.num??"",document.getElementById("ed-category").value=i.category||"教学科研",document.getElementById("ed-name").value=i.name||"",document.getElementById("ed-color").value=i.color||"#dce4ec",document.getElementById("ed-floors").value=i.floors||5,document.getElementById("ed-w").value=i.w,document.getElementById("ed-d").value=i.d,document.getElementById("ed-h").value=i.h,document.getElementById("ed-x").value=i.x,document.getElementById("ed-z").value=i.z,document.getElementById("ed-desc").value=i.desc||""}document.getElementById("card-close").addEventListener("click",()=>nn(null));document.getElementById("card-btn-nav").addEventListener("click",()=>{Ee&&ic(Ee)});document.getElementById("card-btn-tp").addEventListener("click",()=>{Ee&&(Wt.teleportToBuilding(Ee),nn(Ee),ti(),He(`已直达「${Ee.name.split("/")[0]}」最佳观赏机位`))});document.getElementById("card-btn-edit").addEventListener("click",()=>{Ye.enabled||sc(!0),Ee&&ls(Ee)});function ic(i){$t.setNavigationTarget(i,Wt.position);const t=document.getElementById("nav-active-banner"),e=document.getElementById("nav-banner-text"),n=i.num?`#${i.num} ${i.name.split("/")[0]}`:i.name;e.textContent=`前往：${n}`,document.getElementById("nav-dist-text").textContent=`直线距离约 ${$t.getRemainingDistance(Wt.position)} m`,t.classList.remove("hidden"),He(`已规划前往「${n}」的地面流光导航路线`)}document.getElementById("btn-cancel-nav").addEventListener("click",()=>{$t.clearNavigation(),document.getElementById("nav-active-banner").classList.add("hidden")});const zl=new Qg,Fo={x:0,y:0};on.domElement.addEventListener("pointerdown",i=>{Fo.x=i.clientX,Fo.y=i.clientY});on.domElement.addEventListener("pointerup",i=>{var s,o;if(i.button!==0||cs||Math.hypot(i.clientX-Fo.x,i.clientY-Fo.y)>6)return;const e=new gt(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1);zl.setFromCamera(e,as);const n=zl.intersectObjects(fs.buildingsGroup.children,!0);if(n.length>0){let r=n[0].object;for(;r&&!((s=r.userData)!=null&&s.buildingId);)r=r.parent;if(r&&((o=r.userData)!=null&&o.buildingId)){const a=Fe.buildings.find(c=>c.id===r.userData.buildingId);if(a){nn(a);return}}}});const Qn=document.getElementById("search-input"),di=document.getElementById("search-results"),Ca=document.getElementById("search-clear"),Xo=document.getElementById("search-kbd-hint");Qn.addEventListener("focus",()=>Xo.classList.add("hidden"));Qn.addEventListener("blur",()=>{Qn.value||Xo.classList.remove("hidden")});Qn.addEventListener("input",()=>{const i=Qn.value.trim().toLowerCase();if(Ca.classList.toggle("hidden",i.length===0),Xo.classList.toggle("hidden",i.length>0||document.activeElement===Qn),!i){di.classList.add("hidden");return}const t=Fe.buildings.filter(e=>e.num&&String(e.num).includes(i)||e.name.toLowerCase().includes(i)||e.category&&e.category.toLowerCase().includes(i)||e.desc&&e.desc.toLowerCase().includes(i)).slice(0,12);di.innerHTML="",t.length===0?di.innerHTML='<div class="search-item"><span>未找到匹配建筑，可尝试搜索楼号如 91、95、50</span></div>':t.forEach(e=>{const n=document.createElement("div");n.className="search-item";const s=e.num?`<span class="search-num-pill">#${e.num}</span>`:"",o=Math.round(Wo(e,Wt.position.x,Wt.position.z));n.innerHTML=`<div class="search-item-left">${s}<span>${e.name}</span></div><small>${e.category} · ${o}m</small>`,n.addEventListener("click",()=>{di.classList.add("hidden"),nn(e),ic(e)}),di.appendChild(n)}),di.classList.remove("hidden")});Ca.addEventListener("click",()=>{Qn.value="",Ca.classList.add("hidden"),Xo.classList.remove("hidden"),di.classList.add("hidden")});document.querySelectorAll(".quick-chip").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll(".quick-chip").forEach(n=>n.classList.remove("active")),i.classList.add("active");const t=i.dataset.gotoId,e=i.dataset.gotoGate;if(e){const n=Fe.gates.find(s=>s.id===e);n&&(nn(null),Wt.camFocusHeight=3.2,Wt.camDistance=15,Wt.teleportTo(n.x+36,n.z-2.5,-Math.PI/2,.055),ti(),He(`已切换机位：${n.name}`))}else if(i.dataset.gotoSpot==="youth_lake"){nn(null),Wt.camFocusHeight=2.95,Wt.camDistance=14.2;const n=Math.atan2(295-335.5,-241.5- -235.5);Wt.teleportTo(335.5,-235.5,n,.048),ti(),He("已直达：青年湖 · 鸳鸯双亭假山亲水岸畔")}else if(t){const n=Fe.buildings.find(s=>s.id===t);n&&(Wt.teleportToBuilding(n),nn(n),ti(),He(`已直达：#${n.num} ${n.name.split("/")[0]}`))}})});const X2=document.getElementById("btn-scooter"),Y2=document.getElementById("btn-scooter-text"),Gh=document.getElementById("btn-view-mode"),q2=document.getElementById("btn-view-text"),Z2=document.getElementById("btn-fullmap"),Hh=document.getElementById("btn-editor");function Pa(){Y2.textContent=Wt.activeScooter?"下车步行 (F)":"骑小电驴 (F)"}X2.addEventListener("click",()=>{const i=Wt.toggleMountNearbyScooter();Pa(),He(i.message)});function Vh(){const i=Wt.toggleBirdsEye();Gh.classList.toggle("active",i),q2.textContent=i?"角色漫游 (V)":"鸟瞰沙盘 (V)",He(i?"已切换至高空鸟瞰沙盘视角（拖拽旋转缩放，WASD 平移）":"已返回第三人称角色漫游视角")}Gh.addEventListener("click",Vh);const La=document.getElementById("time-slider"),$2=document.getElementById("time-label");function Wh(i){const t=Math.floor(i),e=Math.floor((i-t)*60);$2.textContent=`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`,Vo.setTimeOfDay(i)}La.addEventListener("input",()=>{document.querySelectorAll("[data-time]").forEach(i=>i.classList.remove("active")),Wh(parseFloat(La.value))});document.querySelectorAll("[data-time]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-time]").forEach(e=>e.classList.remove("active")),i.classList.add("active");const t=parseFloat(i.dataset.time);La.value=t,Wh(t)})});document.querySelectorAll(".weather-btn").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll(".weather-btn").forEach(n=>n.classList.remove("active")),i.classList.add("active");const t=i.dataset.weather;Vo.setWeather(t),He(`天象已切换：${{sunny:"晴朗天商",rain:"烟雨校园",snow:"天津冬日瑞雪"}[t]}`)})});function sc(i=null){const t=i!==null?i:!Ye.enabled;Ye.setEnabled(t),Hh.classList.toggle("active",t),W2.classList.toggle("hidden",!t),t&&(ls(Ee||null),He("已开启空间建筑校准工作台：点选画面任意建筑即可编辑"))}Hh.addEventListener("click",()=>sc());document.getElementById("editor-close").addEventListener("click",()=>sc(!1));const K2=()=>{["ed-num","ed-category","ed-name","ed-color","ed-floors","ed-w","ed-d","ed-h","ed-x","ed-z","ed-desc"].forEach(t=>{document.getElementById(t).addEventListener("input",()=>{if(!Ye.selectedBuilding)return;const e=document.getElementById("ed-num").value.trim(),n={num:e?parseInt(e,10):null,category:document.getElementById("ed-category").value,name:document.getElementById("ed-name").value||"未命名建筑",color:document.getElementById("ed-color").value,floors:Math.max(1,parseInt(document.getElementById("ed-floors").value,10)||4),w:Math.max(6,parseFloat(document.getElementById("ed-w").value)||20),d:Math.max(6,parseFloat(document.getElementById("ed-d").value)||16),h:Math.max(4,parseFloat(document.getElementById("ed-h").value)||15),x:parseFloat(document.getElementById("ed-x").value)||0,z:parseFloat(document.getElementById("ed-z").value)||0,desc:document.getElementById("ed-desc").value};Ye.applyBuildingPatch(Fe,Ye.selectedBuilding.id,n),Ee&&Ee.id===Ye.selectedBuilding.id&&(zh.textContent=n.num?`#${n.num}`:"TUC",Oh.textContent=n.num?`#${n.num} ${n.name}`:n.name,Bh.textContent=n.category,nc(Ye.selectedBuilding),kh.textContent=n.desc)})})};K2();document.getElementById("btn-add-marker").addEventListener("click",()=>{const i=Ye.addNewCustomMarker(Fe,Wt.position);nn(i),ls(i)});document.getElementById("btn-export-json").addEventListener("click",()=>{Ye.exportJSON(Fe)});document.getElementById("btn-reset-data").addEventListener("click",()=>{Fe=Ye.resetToDefault(Lh),nn(null),ls(null)});const j2=document.getElementById("fullmap-modal"),sn=document.getElementById("fullmap-canvas"),Yi=document.getElementById("fullmap-tooltip"),J2=document.getElementById("minimap-canvas"),Xh=document.getElementById("fullmap-dir-search"),Ia=document.getElementById("fullmap-directory-list"),Q2=document.getElementById("fullmap-count-label"),Bl=document.getElementById("fullmap-selected-preview");function oc(i){if($t.centerOnBuilding(i),!i){Bl.classList.add("hidden");return}const t=Math.round(Wo(i,Wt.position.x,Wt.position.z));document.getElementById("sp-cat").textContent=i.category,document.getElementById("sp-dist").textContent=`距您 ${t} m`,document.getElementById("sp-title").textContent=i.num?`#${i.num} ${i.name}`:i.name,document.getElementById("sp-desc").textContent=i.desc||"",Bl.classList.remove("hidden"),Ia.querySelectorAll(".dir-item").forEach(e=>{e.classList.toggle("active",e.dataset.bid===i.id)})}function Yo(){const i=Xh.value.trim().toLowerCase(),t=$t.filterCategory,e=[...Fe.buildings].filter(s=>t!=="ALL"&&s.category!==t?!1:i?s.num&&String(s.num).includes(i)||s.name.toLowerCase().includes(i)||s.category&&s.category.toLowerCase().includes(i):!0).sort((s,o)=>s.num&&o.num?s.num-o.num:s.num?-1:o.num?1:s.name.localeCompare(o.name));Q2.textContent=`${e.length} 处`,Ia.innerHTML="";const n=document.createDocumentFragment();e.forEach(s=>{const o=document.createElement("div");o.className="dir-item",o.dataset.bid=s.id,$t.selectedMapBuilding&&$t.selectedMapBuilding.id===s.id&&o.classList.add("active");const r=s.num?`#${s.num} ${s.name}`:s.name;o.innerHTML=`<span class="dir-item-title">${r}</span><span class="dir-item-cat">${s.category}</span>`,o.addEventListener("mouseenter",()=>{$t.hoveredBuilding=s}),o.addEventListener("mouseleave",()=>{$t.hoveredBuilding===s&&($t.hoveredBuilding=null)}),o.addEventListener("click",()=>{oc(s)}),n.appendChild(o)}),Ia.appendChild(n)}Xh.addEventListener("input",Yo);document.getElementById("sp-btn-nav").addEventListener("click",()=>{const i=$t.selectedMapBuilding;i&&(An(!1),nn(i),ic(i))});document.getElementById("sp-btn-tp").addEventListener("click",()=>{const i=$t.selectedMapBuilding;i&&(An(!1),Wt.teleportToBuilding(i),nn(i),ti(),He(`已传送至「#${i.num||""} ${i.name.split("/")[0]}」`))});function An(i=null){const t=i!==null?i:!$t.isFullMapOpen;$t.isFullMapOpen=t,j2.classList.toggle("hidden",!t),Wt.inputEnabled=!t&&!cs,t&&(Yo(),Ee&&oc(Ee))}Z2.addEventListener("click",()=>An());document.getElementById("minimap-click-zone").addEventListener("click",()=>An(!0));document.getElementById("fullmap-close").addEventListener("click",()=>An(!1));document.querySelectorAll(".filter-tab").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll(".filter-tab").forEach(t=>t.classList.remove("active")),i.classList.add("active"),$t.filterCategory=i.dataset.cat,Yo()})});let Gs=!1,Hs={x:0,y:0},Da={x:0,y:0};sn.addEventListener("mousedown",i=>{i.button===0&&(Gs=!0,Hs={x:i.clientX,y:i.clientY},Da={...$t.fullMapPan})});window.addEventListener("mousemove",i=>{if($t.isFullMapOpen&&Gs){const t=sn.getBoundingClientRect(),e=$t._getFullMapTransform(sn),n=sn.width/Math.max(1,t.width),s=(i.clientX-Hs.x)*n/e.scale,o=(i.clientY-Hs.y)*n/e.scale;$t.fullMapPan.x=Ke.clamp(Da.x-s,-650,650),$t.fullMapPan.y=Ke.clamp(Da.y-o,-480,480),Yi.classList.add("hidden");return}});window.addEventListener("mouseup",i=>{if(!Gs)return;if(Gs=!1,Math.hypot(i.clientX-Hs.x,i.clientY-Hs.y)<5&&i.target===sn){const e=$t.pickBuildingOnFullMap(sn,i.clientX,i.clientY);e&&oc(e)}});sn.addEventListener("dblclick",i=>{const t=$t.pickBuildingOnFullMap(sn,i.clientX,i.clientY);t&&(An(!1),Wt.teleportToBuilding(t),nn(t),ti(),He(`已瞬移直达：${t.num?"#"+t.num+" ":""}${t.name.split("/")[0]}`))});sn.addEventListener("mousemove",i=>{if(Gs)return;const t=$t.pickBuildingOnFullMap(sn,i.clientX,i.clientY);if($t.hoveredBuilding=t,t){const e=sn.getBoundingClientRect();Yi.style.left=`${Math.min(e.width-220,i.clientX-e.left+14)}px`,Yi.style.top=`${Math.min(e.height-70,i.clientY-e.top+14)}px`,Yi.innerHTML=`<strong>${t.num?"#"+t.num+" ":""}${t.name}</strong><br/><span style="color:#7dd3fc">${t.category} · 单击预览 / 双击直达</span>`,Yi.classList.remove("hidden")}else Yi.classList.add("hidden")});sn.addEventListener("wheel",i=>{i.preventDefault(),$t.fullMapZoom=Ke.clamp($t.fullMapZoom-i.deltaY*.0014,.8,3.2)},{passive:!1});document.getElementById("map-zoom-in").addEventListener("click",()=>{$t.fullMapZoom=Ke.clamp($t.fullMapZoom+.35,.8,3.2)});document.getElementById("map-zoom-out").addEventListener("click",()=>{$t.fullMapZoom=Ke.clamp($t.fullMapZoom-.35,.8,3.2)});document.getElementById("map-zoom-reset").addEventListener("click",()=>{$t.resetFullMapView()});window.addEventListener("keydown",i=>{var t;if(["INPUT","TEXTAREA","SELECT"].includes((t=document.activeElement)==null?void 0:t.tagName)){i.code==="Escape"&&document.activeElement.blur();return}if(cs){["Enter","Space","Escape"].includes(i.code)&&(i.preventDefault(),ec());return}if(i.key==="/")i.preventDefault(),document.body.classList.contains("zen-mode")&&Ki(!1),Qn.focus();else if(i.code==="KeyH"&&!$t.isFullMapOpen)Ki();else if(i.code==="KeyM")document.body.classList.contains("zen-mode")&&Ki(!1),An();else if(i.code==="Escape")document.body.classList.contains("zen-mode")?Ki(!1):$t.isFullMapOpen?An(!1):Ee&&nn(null);else if(i.code==="KeyV"&&!$t.isFullMapOpen)Vh();else if(i.code==="KeyF"&&!$t.isFullMapOpen){const e=Wt.toggleMountNearbyScooter();Pa(),He(e.message)}else if(i.code==="KeyG"&&!$t.isFullMapOpen){const e=Wt.summonAndMountScooter();Pa(),He(e.message)}});const Ol=new Jg,Lr=document.getElementById("move-status-tag"),Ir=document.getElementById("mode-dot"),t1=document.getElementById("speed-value"),kl=document.getElementById("nearby-hint"),e1=document.getElementById("nav-dist-text");let Dr=0;function ti(){Ee&&nc(Ee),$t.activeTarget&&(e1.textContent=`距终点约 ${$t.getRemainingDistance(Wt.position)} m`);const i=Wt.position.x,t=Wt.position.z,e=Math.sin(Wt.camYaw),n=Math.cos(Wt.camYaw);let s=null,o=null,r=78;for(const a of Fe.buildings){const c=Wo(a,i,t);if(c>85)continue;const l=a.x-i,d=a.z-t,f=Math.hypot(l,d)||1,u=l/f*e+d/f*n;let m=c-u*16;a.category==="后勤配套"&&(m+=22),a.tier===1&&(m-=8),Ee&&Ee.id===a.id&&c<68&&(m-=18),m<r&&(r=m,s=a.num?`#${a.num} ${a.name.split("/")[0].trim()}`:a.name,o=a.category)}for(const a of Fe.lakes||[]){if(!a.polygon||a.polygon.length<3)continue;let c=1/0;for(const[l,d]of a.polygon){const f=Math.hypot(l-i,d-t);f<c&&(c=f)}if(c<24){const l=a.x-i,d=a.z-t,f=Math.hypot(l,d)||1,u=l/f*e+d/f*n,m=c-u*18-(a.id==="water_youth_lake"?4:0);m<r&&(r=m,s=a.id==="water_youth_lake"?"青年湖 · 鸳鸯双亭":a.name.split("（")[0],o="生态水景")}}for(const a of Fe.gates||[]){const c=Math.hypot(a.x-i,a.z-t);if(c<44){const l=a.x-i,d=a.z-t,f=Math.hypot(l,d)||1,u=l/f*e+d/f*n,m=c*.65-u*16;m<r&&(r=m,s=a.id==="gate_main"?"主校门 & #26 3号教学楼":a.name.split("（")[0],o="校园门户")}}s?kl.textContent=`${s} · ${o}`:kl.textContent="天津商业大学 · 北辰主校区"}ti();requestAnimationFrame(Qa);function Yh(){requestAnimationFrame(Yh);const i=Math.min(Ol.getDelta(),.05),t=Ol.getElapsedTime();Wt.update(i),Nh.update(t,i);const e=Wt.isBirdsEye?Wt.orbitControls.target:Wt.position;Vo.update(t,i,e),fs.update(t,i,as.position,Wt.isBirdsEye,Ee?Ee.id:null);const n=Wt.isBirdsEye?0:Wt.camYaw;$t.update(t,i,Wt.position,n,J2,sn);const s=Math.round(Wt.currentSpeed*1.8);t1.textContent=String(s),Wt.isBirdsEye?(Lr.textContent="高空鸟瞰",Ir.className="mode-indicator aerial"):Wt.activeScooter?(Lr.textContent="电驴疾驰",Ir.className="mode-indicator riding"):(Lr.textContent="步行漫游",Ir.className="mode-indicator"),Dr+=i,Dr>.4&&(Dr=0,ti()),on.render(ni,as)}Yh();
