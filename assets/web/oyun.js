(()=>{var Bn=2;var ac=1000;var Hs="srgb";class ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}}var Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,zs=180/Math.PI;function yn(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Et[255&e]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+"-"+Et[255&t]+Et[t>>8&255]+"-"+Et[t>>16&15|64]+Et[t>>24&255]+"-"+Et[63&n|128]+Et[n>>8&255]+"-"+Et[n>>16&255]+Et[n>>24&255]+Et[255&i]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function bt(e,t,n){return Math.max(t,Math.min(n,e))}function Uh(e,t){return(e%t+t)%t}function Qa(e,t,n){return(1-n)*e+n*t}function an(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function $e(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error("Invalid component type.")}}class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,n,i,r,a,s,o,l){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,s,o,l)}set(e,t,n,i,r,a,s,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=s,c[3]=t,c[4]=r,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],s=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],p=n[8],g=i[0],v=i[3],f=i[6],_=i[1],y=i[4],m=i[7],T=i[2],C=i[5],A=i[8];return r[0]=a*g+s*_+o*T,r[3]=a*v+s*y+o*C,r[6]=a*f+s*m+o*A,r[1]=l*g+c*_+h*T,r[4]=l*v+c*y+h*C,r[7]=l*f+c*m+h*A,r[2]=d*g+u*_+p*T,r[5]=d*v+u*y+p*C,r[8]=d*f+u*m+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8];return t*a*c-t*s*l-n*r*c+n*s*o+i*r*l-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=c*a-s*l,d=s*o-c*r,u=l*r-a*o,p=t*h+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(s*n-i*a)*g,e[3]=d*g,e[4]=(c*t-i*o)*g,e[5]=(i*r-s*t)*g,e[6]=u*g,e[7]=(n*o-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,s){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*s)+a+e,-i*l,i*o,-i*(-l*a+o*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(es.makeScale(e,t)),this}rotate(e){return this.premultiply(es.makeRotation(-e)),this}translate(e,t){return this.premultiply(es.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var es=new ze;function sc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function pa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Dh(){let e=pa("canvas");return e.style.display="block",e}var tl={};function lr(e){e in tl||(tl[e]=!0,console.warn(e))}var qe={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(e,t,n){return this.enabled!==!1&&t!==n&&t&&n?(this.spaces[t].transfer==="srgb"&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer==="srgb"&&(e.r=zi(e.r),e.g=zi(e.g),e.b=zi(e.b)),e):e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===""?"linear":this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function _n(e){return e<0.04045?0.0773993808*e:Math.pow(0.9478672986*e+0.0521327014,2.4)}function zi(e){return e<0.0031308?12.92*e:1.055*Math.pow(e,0.41666)-0.055}var nl=[0.64,0.33,0.3,0.6,0.15,0.06],il=[0.2126,0.7152,0.0722],rl=[0.3127,0.329],al=new ze().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),sl=new ze().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715),mi;qe.define({["srgb-linear"]:{primaries:nl,whitePoint:rl,transfer:"linear",toXYZ:al,fromXYZ:sl,luminanceCoefficients:il,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:nl,whitePoint:rl,transfer:"srgb",toXYZ:al,fromXYZ:sl,luminanceCoefficients:il,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});class oc{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mi===void 0&&(mi=pa("canvas")),mi.width=e.width,mi.height=e.height;let n=mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",0.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*_n(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*_n(t[n]/255)):t[n]=_n(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Nh=0;class Gs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?r.push(ts(i[a].image)):r.push(ts(i[a]))}else r=ts(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ts(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?oc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Oh=0;class Pt extends ri{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,s=1023,o=1009,l=Pt.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=yn(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null,Pt.DEFAULT_MAPPING=300,Pt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,i=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<0.0001?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,a=0.01,s=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],p=o[9],g=o[2],v=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-g)<0.01&&Math.abs(p-v)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+g)<0.1&&Math.abs(p+v)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,m=(u+1)/2,T=(f+1)/2,C=(c+d)/4,A=(h+g)/4,L=(p+v)/4;return y>m&&y>T?y<0.01?(n=0,i=0.707106781,r=0.707106781):(n=Math.sqrt(y),i=C/n,r=A/n):m>T?m<0.01?(n=0.707106781,i=0,r=0.707106781):(i=Math.sqrt(m),n=C/i,r=L/i):T<0.01?(n=0.707106781,i=0.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=L/r),this.set(n,i,r,t),this}let _=Math.sqrt((v-p)*(v-p)+(h-g)*(h-g)+(d-c)*(d-c));return Math.abs(_)<0.001&&(_=1),this.x=(v-p)/_,this.y=(h-g)/_,this.z=(d-c)/_,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lc extends ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=r.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Gs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vs extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cc extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,s){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a+0],u=r[a+1],p=r[a+2],g=r[a+3];if(s===0)return e[t+0]=o,e[t+1]=l,e[t+2]=c,void(e[t+3]=h);if(s===1)return e[t+0]=d,e[t+1]=u,e[t+2]=p,void(e[t+3]=g);if(h!==g||o!==d||l!==u||c!==p){let v=1-s,f=o*d+l*u+c*p+h*g,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let T=Math.sqrt(y),C=Math.atan2(T,f*_);v=Math.sin(v*C)/T,s=Math.sin(s*C)/T}let m=s*_;if(o=o*v+d*m,l=l*v+u*m,c=c*v+p*m,h=h*v+g*m,v===1-s){let T=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=T,l*=T,c*=T,h*=T}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let s=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=s*p+c*h+o*u-l*d,e[t+1]=o*p+c*d+l*h-s*u,e[t+2]=l*p+c*u+s*d-o*h,e[t+3]=c*p-s*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:r,_order:a}=e,{cos:s,sin:o}=Math,l=s(n/2),c=s(i/2),h=s(r/2),d=o(n/2),u=o(i/2),p=o(r/2);switch(a){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+s+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>s&&n>h){let u=2*Math.sqrt(1+n-s-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-n-h);this._w=(r-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-s);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:r,_w:a}=e,{_x:s,_y:o,_z:l,_w:c}=t;return this._x=n*c+a*s+i*l-r*o,this._y=i*c+a*o+r*s-n*l,this._z=r*c+a*l+n*o-i*s,this._w=a*c-n*s-i*o-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,s=a*e._w+n*e._x+i*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let o=1-s*s;if(o<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:r,y:a,z:s,w:o}=e,l=2*(a*i-s*n),c=2*(s*t-r*i),h=2*(r*n-a*t);return this.x=t+o*l+a*h-s*c,this.y=n+o*c+s*l-r*h,this.z=i+o*h+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:r}=e,{x:a,y:s,z:o}=t;return this.x=i*o-r*s,this.y=r*a-n*o,this.z=n*s-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ns.copy(this).projectOnVector(e),this.sub(ns)}reflect(e){return this.sub(ns.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ns=new E,ol=new Mn;class Sn{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zt.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=r.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(r,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),Lr.subVectors(this.max,Ji),gi.subVectors(e.a,Ji),vi.subVectors(e.b,Ji),yi.subVectors(e.c,Ji),Pn.subVectors(vi,gi),Ln.subVectors(yi,vi),Kn.subVectors(gi,yi);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-Kn.z,Kn.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,Kn.z,0,-Kn.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-Kn.y,Kn.x,0];return!!is(t,gi,vi,yi,Lr)&&(t=[1,0,0,0,1,0,0,0,1],!!is(t,gi,vi,yi,Lr)&&(kr.crossVectors(Pn,Ln),t=[kr.x,kr.y,kr.z],is(t,gi,vi,yi,Lr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=0.5*this.getSize(Zt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}var pn=[new E,new E,new E,new E,new E,new E,new E,new E],Zt=new E,Pr=new Sn,gi=new E,vi=new E,yi=new E,Pn=new E,Ln=new E,Kn=new E,Ji=new E,Lr=new E,kr=new E,$n=new E;function is(e,t,n,i,r){for(let a=0,s=e.length-3;a<=s;a+=3){$n.fromArray(e,a);let o=r.x*Math.abs($n.x)+r.y*Math.abs($n.y)+r.z*Math.abs($n.z),l=t.dot($n),c=n.dot($n),h=i.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fh=new Sn,Qi=new E,rs=new E;class bn{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fh.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);let t=Qi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=0.5*(n-this.radius);this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(rs)),this.expandByPoint(Qi.copy(e.center).sub(rs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}var fn=new E,as=new E,zr=new E,kn=new E,ss=new E,Ur=new E,os=new E;class mr{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.origin).addScaledVector(this.direction,t),fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){as.copy(e).add(t).multiplyScalar(0.5),zr.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(as);let r=0.5*e.distanceTo(t),a=-this.direction.dot(zr),s=kn.dot(this.direction),o=-kn.dot(zr),l=kn.lengthSq(),c=Math.abs(1-a*a),h,d,u,p;if(c>0)if(h=a*o-s,d=a*s-o,p=r*c,h>=0)if(d>=-p)if(d<=p){let g=1/c;h*=g,d*=g,u=h*(h+a*d+2*s)+d*(a*h+d+2*o)+l}else d=r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+l;else d=-r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-p?(h=Math.max(0,-(-a*r+s)),d=h>0?-r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+l):(h=Math.max(0,-(a*r+s)),d=h>0?r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(as).addScaledVector(zr,d),u}intersectSphere(e,t){fn.subVectors(e.center,this.origin);let n=fn.dot(this.direction),i=fn.dot(fn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),s=n-a,o=n+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;return e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||s>i?null:((s>n||n!=n)&&(n=s),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,n,i,r){ss.subVectors(t,e),Ur.subVectors(n,e),os.crossVectors(ss,Ur);let a,s=this.direction.dot(os);if(s>0){if(i)return null;a=1}else{if(!(s<0))return null;a=-1,s=-s}kn.subVectors(this.origin,e);let o=a*this.direction.dot(Ur.crossVectors(kn,Ur));if(o<0)return null;let l=a*this.direction.dot(ss.cross(kn));if(l<0)return null;if(o+l>s)return null;let c=-a*kn.dot(os);return c<0?null:this.at(c/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(e,t,n,i,r,a,s,o,l,c,h,d,u,p,g,v){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,s,o,l,c,h,d,u,p,g,v)}set(e,t,n,i,r,a,s,o,l,c,h,d,u,p,g,v){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=s,f[13]=o,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=u,f[7]=p,f[11]=g,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_i.setFromMatrixColumn(e,0).length(),r=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:r}=e,a=Math.cos(n),s=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*c,u=a*h,p=s*c,g=s*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+p*l,t[5]=d-g*l,t[9]=-s*o,t[2]=g-d*l,t[6]=p+u*l,t[10]=a*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,p=l*c,g=l*h;t[0]=d+g*s,t[4]=p*s-u,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-s,t[2]=u*s-p,t[6]=g+d*s,t[10]=a*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,p=l*c,g=l*h;t[0]=d-g*s,t[4]=-a*h,t[8]=p+u*s,t[1]=u+p*s,t[5]=a*c,t[9]=g-d*s,t[2]=-a*l,t[6]=s,t[10]=a*o}else if(e.order==="ZYX"){let d=a*c,u=a*h,p=s*c,g=s*h;t[0]=o*c,t[4]=p*l-u,t[8]=d*l+g,t[1]=o*h,t[5]=g*l+d,t[9]=u*l-p,t[2]=-l,t[6]=s*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,u=a*l,p=s*o,g=s*l;t[0]=o*c,t[4]=g-d*h,t[8]=p*h+u,t[1]=h,t[5]=a*c,t[9]=-s*c,t[2]=-l*c,t[6]=u*h+p,t[10]=d-g*h}else if(e.order==="XZY"){let d=a*o,u=a*l,p=s*o,g=s*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+g,t[5]=a*c,t[9]=u*h-p,t[2]=p*h-u,t[6]=s*c,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bh,e,Hh)}lookAt(e,t,n){let i=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),zn.crossVectors(n,Dt),zn.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=0.0001:Dt.z+=0.0001,Dt.normalize(),zn.crossVectors(n,Dt)),zn.normalize(),Dr.crossVectors(Dt,zn),i[0]=zn.x,i[4]=Dr.x,i[8]=Dt.x,i[1]=zn.y,i[5]=Dr.y,i[9]=Dt.y,i[2]=zn.z,i[6]=Dr.z,i[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],s=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],p=n[2],g=n[6],v=n[10],f=n[14],_=n[3],y=n[7],m=n[11],T=n[15],C=i[0],A=i[4],L=i[8],j=i[12],k=i[1],G=i[5],X=i[9],F=i[13],Q=i[2],B=i[6],J=i[10],Z=i[14],ne=i[3],ie=i[7],me=i[11],te=i[15];return r[0]=a*C+s*k+o*Q+l*ne,r[4]=a*A+s*G+o*B+l*ie,r[8]=a*L+s*X+o*J+l*me,r[12]=a*j+s*F+o*Z+l*te,r[1]=c*C+h*k+d*Q+u*ne,r[5]=c*A+h*G+d*B+u*ie,r[9]=c*L+h*X+d*J+u*me,r[13]=c*j+h*F+d*Z+u*te,r[2]=p*C+g*k+v*Q+f*ne,r[6]=p*A+g*G+v*B+f*ie,r[10]=p*L+g*X+v*J+f*me,r[14]=p*j+g*F+v*Z+f*te,r[3]=_*C+y*k+m*Q+T*ne,r[7]=_*A+y*G+m*B+T*ie,r[11]=_*L+y*X+m*J+T*me,r[15]=_*j+y*F+m*Z+T*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],s=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14];return e[3]*(+r*o*h-i*l*h-r*s*d+n*l*d+i*s*u-n*o*u)+e[7]*(+t*o*u-t*l*d+r*a*d-i*a*u+i*l*c-r*o*c)+e[11]*(+t*l*h-t*s*u-r*a*h+n*a*u+r*s*c-n*l*c)+e[15]*(-i*s*c-t*o*h+t*s*d+i*a*h-n*a*d+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],p=e[12],g=e[13],v=e[14],f=e[15],_=h*v*l-g*d*l+g*o*u-s*v*u-h*o*f+s*d*f,y=p*d*l-c*v*l-p*o*u+a*v*u+c*o*f-a*d*f,m=c*g*l-p*h*l+p*s*u-a*g*u-c*s*f+a*h*f,T=p*h*o-c*g*o-p*s*d+a*g*d+c*s*v-a*h*v,C=t*_+n*y+i*m+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=_*A,e[1]=(g*d*r-h*v*r-g*i*u+n*v*u+h*i*f-n*d*f)*A,e[2]=(s*v*r-g*o*r+g*i*l-n*v*l-s*i*f+n*o*f)*A,e[3]=(h*o*r-s*d*r-h*i*l+n*d*l+s*i*u-n*o*u)*A,e[4]=y*A,e[5]=(c*v*r-p*d*r+p*i*u-t*v*u-c*i*f+t*d*f)*A,e[6]=(p*o*r-a*v*r-p*i*l+t*v*l+a*i*f-t*o*f)*A,e[7]=(a*d*r-c*o*r+c*i*l-t*d*l-a*i*u+t*o*u)*A,e[8]=m*A,e[9]=(p*h*r-c*g*r-p*n*u+t*g*u+c*n*f-t*h*f)*A,e[10]=(a*g*r-p*s*r+p*n*l-t*g*l-a*n*f+t*s*f)*A,e[11]=(c*s*r-a*h*r-c*n*l+t*h*l+a*n*u-t*s*u)*A,e[12]=T*A,e[13]=(c*g*i-p*h*i+p*n*d-t*g*d-c*n*v+t*h*v)*A,e[14]=(p*s*i-a*g*i-p*n*o+t*g*o+a*n*v-t*s*v)*A,e[15]=(a*h*i-c*s*i+c*n*o-t*h*o-a*n*d+t*s*d)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:r}=e;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,{x:a,y:s,z:o}=e,l=r*a,c=r*s;return this.set(l*a+n,l*s-i*o,l*o+i*s,0,l*s+i*o,c*s+n,c*o-i*a,0,l*o-i*s,c*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:r,_y:a,_z:s,_w:o}=t,l=r+r,c=a+a,h=s+s,d=r*l,u=r*c,p=r*h,g=a*c,v=a*h,f=s*h,_=o*l,y=o*c,m=o*h,{x:T,y:C,z:A}=n;return i[0]=(1-(g+f))*T,i[1]=(u+m)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(u-m)*C,i[5]=(1-(d+f))*C,i[6]=(v+_)*C,i[7]=0,i[8]=(p+y)*A,i[9]=(v-_)*A,i[10]=(1-(d+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=_i.set(i[0],i[1],i[2]).length(),a=_i.set(i[4],i[5],i[6]).length(),s=_i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Kt.copy(this);let o=1/r,l=1/a,c=1/s;return Kt.elements[0]*=o,Kt.elements[1]*=o,Kt.elements[2]*=o,Kt.elements[4]*=l,Kt.elements[5]*=l,Kt.elements[6]*=l,Kt.elements[8]*=c,Kt.elements[9]*=c,Kt.elements[10]*=c,t.setFromRotationMatrix(Kt),n.x=r,n.y=a,n.z=s,this}makePerspective(e,t,n,i,r,a,s=2000){let o=this.elements,l=2*r/(t-e),c=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),u,p;if(s===2000)u=-(a+r)/(a-r),p=-2*a*r/(a-r);else{if(s!==2001)throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);u=-a/(a-r),p=-a*r/(a-r)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,r,a,s=2000){let o=this.elements,l=1/(t-e),c=1/(n-i),h=1/(a-r),d=(t+e)*l,u=(n+i)*c,p,g;if(s===2000)p=(a+r)*h,g=-2*h;else{if(s!==2001)throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);p=r*h,g=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=g,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var _i=new E,Kt=new Ue,Bh=new E(0,0,0),Hh=new E(1,1,1),zn=new E,Dr=new E,Dt=new E,ll=new Ue,cl=new Mn;class on{constructor(e=0,t=0,n=0,i=on.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],s=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(bt(s,-1,1)),Math.abs(s)<0.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(c,-1,1)),Math.abs(c)<0.9999999?(this._y=Math.atan2(s,u),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(d,-1,1)),Math.abs(d)<0.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<0.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(bt(o,-1,1)),Math.abs(o)<0.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(s,u));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<0.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class Ws{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}}var Gh=0,hl=new E,xi=new Mn,mn=new Ue,Nr=new E,er=new E,Vh=new E,Wh=new Mn,ul=new E(1,0,0),dl=new E(0,1,0),pl=new E(0,0,1),fl={type:"added"},Xh={type:"removed"},Mi={type:"childadded",child:null},ls={type:"childremoved",child:null};class pt extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();let e=new E,t=new on,n=new Mn,i=new E(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ze}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.multiply(xi),this}rotateOnWorldAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.premultiply(xi),this}rotateX(e){return this.rotateOnAxis(ul,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return hl.copy(e).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ul,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nr.copy(e):Nr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(er,Nr,this.up):mn.lookAt(Nr,er,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),xi.setFromRotationMatrix(mn),this.quaternion.premultiply(xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fl),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xh),ls.child=e,this.dispatchEvent(ls),ls.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fl),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Wh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(s,o){return s[o.uuid]===void 0&&(s[o.uuid]=o.toJSON(e)),o.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((s)=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let o=s.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let o=0,l=this.material.length;o<l;o++)s.push(r(e.materials,this.material[o]));i.material=s}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let o=this.animations[s];i.animations.push(r(e.animations,o))}}if(t){let s=a(e.geometries),o=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);s.length>0&&(n.geometries=s),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}pt.DEFAULT_UP=new E(0,1,0),pt.DEFAULT_MATRIX_AUTO_UPDATE=!0,pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=new E,gn=new E,cs=new E,vn=new E,Si=new E,bi=new E,ml=new E,hs=new E,us=new E,ds=new E,ps=new at,fs=new at,ms=new at;class Ot{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$t.subVectors(e,t),i.cross($t);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$t.subVectors(i,t),gn.subVectors(n,t),cs.subVectors(e,t);let a=$t.dot($t),s=$t.dot(gn),o=$t.dot(cs),l=gn.dot(gn),c=gn.dot(cs),h=a*l-s*s;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*o-s*c)*d,p=(a*c-s*o)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vn)!==null&&(vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1)}static getInterpolation(e,t,n,i,r,a,s,o){return this.getBarycoord(e,t,n,i,vn)===null?(o.x=0,o.y=0,("z"in o)&&(o.z=0),("w"in o)&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,vn.x),o.addScaledVector(a,vn.y),o.addScaledVector(s,vn.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return ps.setScalar(0),fs.setScalar(0),ms.setScalar(0),ps.fromBufferAttribute(e,t),fs.fromBufferAttribute(e,n),ms.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ps,r.x),a.addScaledVector(fs,r.y),a.addScaledVector(ms,r.z),a}static isFrontFacing(e,t,n,i){return $t.subVectors(n,t),gn.subVectors(e,t),$t.cross(gn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),0.5*$t.cross(gn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ot.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ot.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ot.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ot.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ot.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,s;Si.subVectors(i,n),bi.subVectors(r,n),hs.subVectors(e,n);let o=Si.dot(hs),l=bi.dot(hs);if(o<=0&&l<=0)return t.copy(n);us.subVectors(e,i);let c=Si.dot(us),h=bi.dot(us);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0)return a=o/(o-c),t.copy(n).addScaledVector(Si,a);ds.subVectors(e,r);let u=Si.dot(ds),p=bi.dot(ds);if(p>=0&&u<=p)return t.copy(r);let g=u*l-o*p;if(g<=0&&l>=0&&p<=0)return s=l/(l-p),t.copy(n).addScaledVector(bi,s);let v=c*p-u*h;if(v<=0&&h-c>=0&&u-p>=0)return ml.subVectors(r,i),s=(h-c)/(h-c+(u-p)),t.copy(i).addScaledVector(ml,s);let f=1/(v+g+d);return a=g*f,s=d*f,t.copy(n).addScaledVector(Si,a).addScaledVector(bi,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Or={h:0,s:0,l:0};function gs(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<0.16666666666666666?e+6*(t-e)*n:n<0.5?t:n<0.6666666666666666?e+6*(t-e)*(0.6666666666666666-n):e}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=Uh(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=0.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gs(a,r,e+0.3333333333333333),this.g=gs(a,r,e),this.b=gs(a,r,e-0.3333333333333333)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return qe.fromWorkingColorSpace(Tt.copy(this),e),65536*Math.round(bt(255*Tt.r,0,255))+256*Math.round(bt(255*Tt.g,0,255))+Math.round(bt(255*Tt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Tt.copy(this),t);let{r:n,g:i,b:r}=Tt,a=Math.max(n,i,r),s=Math.min(n,i,r),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=0.5?h/(a+s):h/(2-a-s),a){case n:o=(i-r)/h+(i<r?6:0);break;case i:o=(r-n)/h+2;break;case r:o=(n-i)/h+4}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e="srgb"){qe.fromWorkingColorSpace(Tt.copy(this),e);let{r:t,g:n,b:i}=Tt;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Or);let n=Qa(Un.h,Or.h,t),i=Qa(Un.s,Or.s,t),r=Qa(Un.l,Or.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Tt=new Pe;Pe.NAMES=hc;var jh=0;class En extends ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=yn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let s in r){let o=r[s];delete o.metadata,a.push(o)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends En{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Jp=qh();function qh(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var dt=new E,Fr=new ae;class wt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=an(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=an(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=an(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=an(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class Xs extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class js extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Le extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Yh=0,Ht=new Ue,vs=new pt,Ei=new E,Nt=new Sn,tr=new Sn,Mt=new E;class Qe extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new((sc(e))?js:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,n){return Ht.makeTranslation(e,t,n),this.applyMatrix4(Ht),this}scale(e,t,n){return Ht.makeScale(e,t,n),this.applyMatrix4(Ht),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Nt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new E,1/0);if(e){let n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let s=t[r];tr.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(Nt.min,tr.min),Nt.expandByPoint(Mt),Mt.addVectors(Nt.max,tr.max),Nt.expandByPoint(Mt)):(Nt.expandByPoint(tr.min),Nt.expandByPoint(tr.max))}Nt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Mt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Mt));if(t)for(let r=0,a=t.length;r<a;r++){let s=t[r],o=this.morphTargetsRelative;for(let l=0,c=s.count;l<c;l++)Mt.fromBufferAttribute(s,l),o&&(Ei.fromBufferAttribute(e,l),Mt.add(Ei)),i=Math.max(i,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let{position:n,normal:i,uv:r}=t;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),s=[],o=[];for(let L=0;L<n.count;L++)s[L]=new E,o[L]=new E;let l=new E,c=new E,h=new E,d=new ae,u=new ae,p=new ae,g=new E,v=new E;function f(L,j,k){l.fromBufferAttribute(n,L),c.fromBufferAttribute(n,j),h.fromBufferAttribute(n,k),d.fromBufferAttribute(r,L),u.fromBufferAttribute(r,j),p.fromBufferAttribute(r,k),c.sub(l),h.sub(l),u.sub(d),p.sub(d);let G=1/(u.x*p.y-p.x*u.y);isFinite(G)&&(g.copy(c).multiplyScalar(p.y).addScaledVector(h,-u.y).multiplyScalar(G),v.copy(h).multiplyScalar(u.x).addScaledVector(c,-p.x).multiplyScalar(G),s[L].add(g),s[j].add(g),s[k].add(g),o[L].add(v),o[j].add(v),o[k].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,j=_.length;L<j;++L){let k=_[L],G=k.start;for(let X=G,F=G+k.count;X<F;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let y=new E,m=new E,T=new E,C=new E;function A(L){T.fromBufferAttribute(i,L),C.copy(T);let j=s[L];y.copy(j),y.sub(T.multiplyScalar(T.dot(j))).normalize(),m.crossVectors(C,j);let k=m.dot(o[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,k)}for(let L=0,j=_.length;L<j;++L){let k=_[L],G=k.start;for(let X=G,F=G+k.count;X<F;X+=3)A(e.getX(X+0)),A(e.getX(X+1)),A(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new E,r=new E,a=new E,s=new E,o=new E,l=new E,c=new E,h=new E;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),g=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),s.fromBufferAttribute(n,p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),s.add(c),o.add(c),l.add(c),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(s,o){let{array:l,itemSize:c,normalized:h}=s,d=new l.constructor(o.length*c),u=0,p=0;for(let g=0,v=o.length;g<v;g++){u=s.isInterleavedBufferAttribute?o[g]*s.data.stride+s.offset:o[g]*c;for(let f=0;f<c;f++)d[p++]=l[u++]}return new wt(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Qe,n=this.index.array,i=this.attributes;for(let s in i){let o=e(i[s],n);t.setAttribute(s,o)}let r=this.morphAttributes;for(let s in r){let o=[],l=r[s];for(let c=0,h=l.length;c<h;c++){let d=e(l[c],n);o.push(d)}t.morphAttributes[s]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,o=a.length;s<o;s++){let l=a[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}c.length>0&&(i[o]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var gl=new Ue,Jn=new mr,Br=new bn,vl=new E,Hr=new E,Gr=new E,Vr=new E,ys=new E,Wr=new E,yl=new E,Xr=new E;class ye extends pt{constructor(e=new Qe,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(r&&s){Wr.set(0,0,0);for(let o=0,l=r.length;o<l;o++){let c=s[o],h=r[o];c!==0&&(ys.fromBufferAttribute(h,e),a?Wr.addScaledVector(ys,c):Wr.addScaledVector(ys.sub(t),c))}t.add(Wr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),Br.containsPoint(Jn.origin)===!1){if(Jn.intersectSphere(Br,vl)===null)return;if(Jn.origin.distanceToSquared(vl)>(e.far-e.near)**2)return}gl.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(gl),n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Jn)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,s=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,{groups:d,drawRange:u}=r;if(s!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=a[v.materialIndex];for(let _=Math.max(v.start,u.start),y=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));_<y;_+=3)i=jr(this,f,e,n,l,c,h,s.getX(_),s.getX(_+1),s.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let p=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);p<g;p+=3)i=jr(this,a,e,n,l,c,h,s.getX(p),s.getX(p+1),s.getX(p+2)),i&&(i.faceIndex=Math.floor(p/3),t.push(i));else if(o!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=a[v.materialIndex];for(let _=Math.max(v.start,u.start),y=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));_<y;_+=3)i=jr(this,f,e,n,l,c,h,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);p<g;p+=3)i=jr(this,a,e,n,l,c,h,p,p+1,p+2),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}function jr(e,t,n,i,r,a,s,o,l,c){e.getVertexPosition(o,Hr),e.getVertexPosition(l,Gr),e.getVertexPosition(c,Vr);let h=function(d,u,p,g,v,f,_,y){let m;if(m=u.side===1?g.intersectTriangle(_,f,v,!0,y):g.intersectTriangle(v,f,_,u.side===0,y),m===null)return null;Xr.copy(y),Xr.applyMatrix4(d.matrixWorld);let T=p.ray.origin.distanceTo(Xr);return T<p.near||T>p.far?null:{distance:T,point:Xr.clone(),object:d}}(e,t,n,i,Hr,Gr,Vr,yl);if(h){let d=new E;Ot.getBarycoord(yl,Hr,Gr,Vr,d),r&&(h.uv=Ot.getInterpolatedAttribute(r,o,l,c,d,new ae)),a&&(h.uv1=Ot.getInterpolatedAttribute(a,o,l,c,d,new ae)),s&&(h.normal=Ot.getInterpolatedAttribute(s,o,l,c,d,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new E,materialIndex:0};Ot.getNormal(Hr,Gr,Vr,u.normal),h.face=u,h.barycoord=d}return h}class et extends Qe{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let s=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],c=[],h=[],d=0,u=0;function p(g,v,f,_,y,m,T,C,A,L,j){let k=m/A,G=T/L,X=m/2,F=T/2,Q=C/2,B=A+1,J=L+1,Z=0,ne=0,ie=new E;for(let me=0;me<J;me++){let te=me*G-F;for(let le=0;le<B;le++){let pe=le*k-X;ie[g]=pe*_,ie[v]=te*y,ie[f]=Q,l.push(ie.x,ie.y,ie.z),ie[g]=0,ie[v]=0,ie[f]=C>0?1:-1,c.push(ie.x,ie.y,ie.z),h.push(le/A),h.push(1-me/L),Z+=1}}for(let me=0;me<L;me++)for(let te=0;te<A;te++){let le=d+te+B*me,pe=d+te+B*(me+1),ve=d+(te+1)+B*(me+1),Ee=d+(te+1)+B*me;o.push(le,pe,Ee),o.push(pe,ve,Ee),ne+=6}s.addGroup(u,ne,j),u+=ne,d+=Z}p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ui(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function It(e){let t={};for(let n=0;n<e.length;n++){let i=Ui(e[n]);for(let r in i)t[r]=i[r]}return t}function uc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var Zh={clone:Ui,merge:It};class xn extends En{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _a extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=2000}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Dn=new E,_l=new ae,xl=new ae;class zt extends _a{constructor(e=50,t=1,n=0.1,i=2000){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=2*zs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(0.5*ua*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*zs*Math.atan(Math.tan(0.5*ua*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z),Dn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z)}getViewSize(e,t){return this.getViewBounds(e,_l,xl),t.subVectors(xl,_l)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(0.5*ua*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;r+=a.offsetX*i/o,t-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Ti=-90;class dc extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(Ti,1,e,t);i.layers=this.layers,this.add(i);let r=new zt(Ti,1,e,t);r.layers=this.layers,this.add(r);let a=new zt(Ti,1,e,t);a.layers=this.layers,this.add(a);let s=new zt(Ti,1,e,t);s.layers=this.layers,this.add(s);let o=new zt(Ti,1,e,t);o.layers=this.layers,this.add(o);let l=new zt(Ti,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,s,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,s),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class qs extends Pt{constructor(e,t,n,i,r,a,s,o,l,c){super(e=e!==void 0?e:[],t=t!==void 0?t:301,n,i,r,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pc extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new et(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new ye(i,r),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new dc(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}var _s=new E,Kh=new E,$h=new ze;class Nn{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_s.subVectors(n,t).cross(Kh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_s),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$h.getNormalMatrix(e),i=this.coplanarPoint(_s).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Qn=new bn,qr=new E;class gr{constructor(e=new Nn,t=new Nn,n=new Nn,i=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(i),s[4].copy(r),s[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000){let n=this.planes,i=e.elements,r=i[0],a=i[1],s=i[2],o=i[3],l=i[4],c=i[5],h=i[6],d=i[7],u=i[8],p=i[9],g=i[10],v=i[11],f=i[12],_=i[13],y=i[14],m=i[15];if(n[0].setComponents(o-r,d-l,v-u,m-f).normalize(),n[1].setComponents(o+r,d+l,v+u,m+f).normalize(),n[2].setComponents(o+a,d+c,v+p,m+_).normalize(),n[3].setComponents(o-a,d-c,v-p,m-_).normalize(),n[4].setComponents(o-s,d-h,v-g,m-y).normalize(),t===2000)n[5].setComponents(o+s,d+h,v+g,m+y).normalize();else{if(t!==2001)throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(s,h,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=0.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qr.x=i.normal.x>0?e.max.x:e.min.x,qr.y=i.normal.y>0?e.max.y:e.min.y,qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fc(){let e=null,t=!1,n=null,i=null;function r(a,s){n(a,s),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function Jh(e){let t=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=t.get(n);i&&(e.deleteBuffer(i.buffer),t.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let a=t.get(n);return void((!a||a.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let r=t.get(n);if(r===void 0)t.set(n,function(a,s){let{array:o,usage:l}=a,c=o.byteLength,h=e.createBuffer(),d;if(e.bindBuffer(s,h),e.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)d=e.FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=e.SHORT;else if(o instanceof Uint32Array)d=e.UNSIGNED_INT;else if(o instanceof Int32Array)d=e.INT;else if(o instanceof Int8Array)d=e.BYTE;else if(o instanceof Uint8Array)d=e.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=e.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}}(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let{array:l,updateRanges:c}=s;if(e.bindBuffer(o,a),c.length===0)e.bufferSubData(o,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];e.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,n,i),r.version=n.version}}}}class vr extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,s=Math.floor(n),o=Math.floor(i),l=s+1,c=o+1,h=e/s,d=t/o,u=[],p=[],g=[],v=[];for(let f=0;f<c;f++){let _=f*d-a;for(let y=0;y<l;y++){let m=y*h-r;p.push(m,-_,0),g.push(0,0,1),v.push(y/s),v.push(1-f/o)}}for(let f=0;f<o;f++)for(let _=0;_<s;_++){let y=_+l*f,m=_+l*(f+1),T=_+1+l*(f+1),C=_+1+l*f;u.push(y,m,C),u.push(m,T,C)}this.setIndex(u),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(g,3)),this.setAttribute("uv",new Le(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},ue={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},rn={basic:{uniforms:It([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:It([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:It([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:It([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:It([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:It([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:It([ue.points,ue.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:It([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:It([ue.common,ue.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:It([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:It([ue.sprite,ue.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:It([ue.common,ue.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:It([ue.lights,ue.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};rn.physical={uniforms:It([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Yr={r:0,b:0,g:0},ei=new on,Qh=new Ue;function eu(e,t,n,i,r,a,s){let o=new Pe(0),l,c,h=a===!0?0:1,d=null,u=0,p=null;function g(f){let _=f.isScene===!0?f.background:null;if(_&&_.isTexture)_=(f.backgroundBlurriness>0?n:t).get(_);return _}function v(f,_){f.getRGB(Yr,uc(e)),i.buffers.color.setClear(Yr.r,Yr.g,Yr.b,_,s)}return{getClearColor:function(){return o},setClearColor:function(f,_=1){o.set(f),h=_,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let _=!1,y=g(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),_=!0);let m=e.xr.getEnvironmentBlendMode();m==="additive"?i.buffers.color.setClear(0,0,0,1,s):m==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(f,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===306)?(c===void 0&&(c=new ye(new et(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ui(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(m,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ei.copy(_.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qh.makeRotationFromEuler(ei)),c.material.toneMapped=qe.getTransfer(y.colorSpace)!=="srgb",d===y&&u===y.version&&p===e.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=e.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ye(new vr(2,2),new xn({name:"BackgroundMaterial",uniforms:Ui(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!=="srgb",y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===e.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=e.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}function tu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(_){return e.bindVertexArray(_)}function l(_){return e.deleteVertexArray(_)}function c(_){let y=[],m=[],T=[];for(let C=0;C<n;C++)y[C]=0,m[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:m,attributeDivisors:T,object:_,attributes:{},index:null}}function h(){let _=a.newAttributes;for(let y=0,m=_.length;y<m;y++)_[y]=0}function d(_){u(_,0)}function u(_,y){let m=a.newAttributes,T=a.enabledAttributes,C=a.attributeDivisors;m[_]=1,T[_]===0&&(e.enableVertexAttribArray(_),T[_]=1),C[_]!==y&&(e.vertexAttribDivisor(_,y),C[_]=y)}function p(){let _=a.newAttributes,y=a.enabledAttributes;for(let m=0,T=y.length;m<T;m++)y[m]!==_[m]&&(e.disableVertexAttribArray(m),y[m]=0)}function g(_,y,m,T,C,A,L){L===!0?e.vertexAttribIPointer(_,y,m,C,A):e.vertexAttribPointer(_,y,m,T,C,A)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(_,y,m,T,C){let A=!1,L=function(j,k,G){let X=G.wireframe===!0,F=i[j.id];F===void 0&&(F={},i[j.id]=F);let Q=F[k.id];Q===void 0&&(Q={},F[k.id]=Q);let B=Q[X];return B===void 0&&(B=c(e.createVertexArray()),Q[X]=B),B}(T,m,y);a!==L&&(a=L,o(a.object)),A=function(j,k,G,X){let F=a.attributes,Q=k.attributes,B=0,J=G.getAttributes();for(let Z in J)if(J[Z].location>=0){let ne=F[Z],ie=Q[Z];if(ie===void 0&&(Z==="instanceMatrix"&&j.instanceMatrix&&(ie=j.instanceMatrix),Z==="instanceColor"&&j.instanceColor&&(ie=j.instanceColor)),ne===void 0)return!0;if(ne.attribute!==ie)return!0;if(ie&&ne.data!==ie.data)return!0;B++}return a.attributesNum!==B||a.index!==X}(_,T,m,C),A&&function(j,k,G,X){let F={},Q=k.attributes,B=0,J=G.getAttributes();for(let Z in J)if(J[Z].location>=0){let ne=Q[Z];ne===void 0&&(Z==="instanceMatrix"&&j.instanceMatrix&&(ne=j.instanceMatrix),Z==="instanceColor"&&j.instanceColor&&(ne=j.instanceColor));let ie={};ie.attribute=ne,ne&&ne.data&&(ie.data=ne.data),F[Z]=ie,B++}a.attributes=F,a.attributesNum=B,a.index=X}(_,T,m,C),C!==null&&t.update(C,e.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,function(j,k,G,X){h();let F=X.attributes,Q=G.getAttributes(),B=k.defaultAttributeValues;for(let J in Q){let Z=Q[J];if(Z.location>=0){let ne=F[J];if(ne===void 0&&(J==="instanceMatrix"&&j.instanceMatrix&&(ne=j.instanceMatrix),J==="instanceColor"&&j.instanceColor&&(ne=j.instanceColor)),ne!==void 0){let ie=ne.normalized,me=ne.itemSize,te=t.get(ne);if(te===void 0)continue;let{buffer:le,type:pe,bytesPerElement:ve}=te,Ee=pe===e.INT||pe===e.UNSIGNED_INT||ne.gpuType===1013;if(ne.isInterleavedBufferAttribute){let ee=ne.data,R=ee.stride,b=ne.offset;if(ee.isInstancedInterleavedBuffer){for(let w=0;w<Z.locationSize;w++)u(Z.location+w,ee.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let w=0;w<Z.locationSize;w++)d(Z.location+w);e.bindBuffer(e.ARRAY_BUFFER,le);for(let w=0;w<Z.locationSize;w++)g(Z.location+w,me/Z.locationSize,pe,ie,R*ve,(b+me/Z.locationSize*w)*ve,Ee)}else{if(ne.isInstancedBufferAttribute){for(let ee=0;ee<Z.locationSize;ee++)u(Z.location+ee,ne.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ee=0;ee<Z.locationSize;ee++)d(Z.location+ee);e.bindBuffer(e.ARRAY_BUFFER,le);for(let ee=0;ee<Z.locationSize;ee++)g(Z.location+ee,me/Z.locationSize,pe,ie,me*ve,me/Z.locationSize*ee*ve,Ee)}}else if(B!==void 0){let ie=B[J];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(Z.location,ie);break;case 3:e.vertexAttrib3fv(Z.location,ie);break;case 4:e.vertexAttrib4fv(Z.location,ie);break;default:e.vertexAttrib1fv(Z.location,ie)}}}}p()}(_,y,m,T),C!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let _ in i){let y=i[_];for(let m in y){let T=y[m];for(let C in T)l(T[C].object),delete T[C];delete y[m]}delete i[_]}},releaseStatesOfGeometry:function(_){if(i[_.id]===void 0)return;let y=i[_.id];for(let m in y){let T=y[m];for(let C in T)l(T[C].object),delete T[C];delete y[m]}delete i[_.id]},releaseStatesOfProgram:function(_){for(let y in i){let m=i[y];if(m[_.id]===void 0)continue;let T=m[_.id];for(let C in T)l(T[C].object),delete T[C];delete m[_.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function nu(e,t,n){let i;function r(a,s,o){o!==0&&(e.drawArraysInstanced(i,a,s,o),n.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){e.drawArrays(i,a,s),n.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];n.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*l[d];n.update(h,i,1)}}}function iu(e,t,n,i){let r;function a(u){if(u==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=n.precision!==void 0?n.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=n.logarithmicDepthBuffer===!0,c=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===1023||i.convert(u)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==1009&&i.convert(u)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==1015&&!p)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function ru(e){let t=this,n=null,i=0,r=!1,a=!1,s=new Nn,o=new ze,l={value:null,needsUpdate:!1};function c(h,d,u,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=l.value,p!==!0||v===null){let f=u+4*g,_=d.matrixWorldInverse;o.getNormalMatrix(_),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,m=u;y!==g;++y,m+=4)s.copy(h[y]).applyMatrix4(_,o),s.normal.toArray(v,m),v[m+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){n=c(h,d,0)},this.setState=function(h,d,u){let{clippingPlanes:p,clipIntersection:g,clipShadows:v}=h,f=e.get(h);if(!r||p===null||p.length===0||a&&!v)a?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}();else{let _=a?0:i,y=4*_,m=f.clippingState||null;l.value=m,m=c(p,d,y,u);for(let T=0;T!==y;++T)m[T]=n[T];f.clippingState=m,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}}}function au(e){let t=new WeakMap;function n(r,a){return a===303?r.mapping=301:a===304&&(r.mapping=302),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new pc(s.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){t=new WeakMap}}}class Ys extends _a{constructor(e=-1,t=1,n=1,i=-1,r=0.1,a=2000){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}var Ml=[0.125,0.215,0.35,0.446,0.526,0.582],nr=20,xs=new Ys,Sl=new Pe,Ms=null,Ss=0,bs=0,Es=!1,ni=(1+Math.sqrt(5))/2,wi=1/ni,bl=[new E(-ni,wi,0),new E(ni,wi,0),new E(-wi,0,ni),new E(wi,0,ni),new E(0,ni,-wi),new E(0,ni,wi),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class Us{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100){Ms=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ms,Ss,bs),this._renderer.xr.enabled=Es,e.scissorTest=!1,Zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ms=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=El(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=El(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let s=[],o=[],l=[],c=a,h=a-4+1+Ml.length;for(let d=0;d<h;d++){let u=Math.pow(2,c);o.push(u);let p=1/u;d>a-4?p=Ml[d-a+4-1]:d===0&&(p=0),l.push(p);let g=1/(u-2),v=-g,f=1+g,_=[v,v,f,v,f,f,v,v,f,f,v,f],y=6,m=6,T=3,C=2,A=1,L=new Float32Array(T*m*y),j=new Float32Array(C*m*y),k=new Float32Array(A*m*y);for(let X=0;X<y;X++){let F=X%3*2/3-1,Q=X>2?0:-1,B=[F,Q,0,F+0.6666666666666666,Q,0,F+0.6666666666666666,Q+1,0,F,Q,0,F+0.6666666666666666,Q+1,0,F,Q+1,0];L.set(B,T*m*X),j.set(_,C*m*X);let J=[X,X,X,X,X,X];k.set(J,A*m*X)}let G=new Qe;G.setAttribute("position",new wt(L,T)),G.setAttribute("uv",new wt(j,C)),G.setAttribute("faceIndex",new wt(k,A)),s.push(G),c>4&&c--}return{lodPlanes:s,sizeLods:o,sigmas:l}}(r)),this._blurMaterial=function(a,s,o){let l=new Float32Array(nr),c=new E(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/s,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Zs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return i}_compileMaterial(e){let t=new ye(this._lodPlanes[0],e);this._renderer.compile(t,xs)}_sceneToCubeUV(e,t,n,i){let r=new zt(90,1,t,n),a=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,{autoClear:l,toneMapping:c}=o;o.getClearColor(Sl),o.toneMapping=0,o.autoClear=!1;let h=new Ut({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new ye(new et,h),u=!1,p=e.background;p?p.isColor&&(h.color.copy(p),e.background=null,u=!0):(h.color.copy(Sl),u=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(r.up.set(0,a[g],0),r.lookAt(s[g],0,0)):v===1?(r.up.set(0,0,a[g]),r.lookAt(0,s[g],0)):(r.up.set(0,a[g],0),r.lookAt(0,0,s[g]));let f=this._cubeSize;Zr(i,v*f,g>2?f:0,f,f),o.setRenderTarget(i),u&&o.render(d,r),o.render(e,r)}d.geometry.dispose(),d.material.dispose(),o.toneMapping=c,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ye(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let s=this._cubeSize;Zr(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,xs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=bl[(i-r-1)%bl.length];this._blur(e,r-1,r,a,s)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new ye(this._lodPlanes[i],l),h=l.uniforms,d=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,p=r/u,g=isFinite(r)?1+Math.floor(3*p):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let v=[],f=0;for(let m=0;m<nr;++m){let T=m/p,C=Math.exp(-T*T/2);v.push(C),m===0?f+=C:m<g&&(f+=2*C)}for(let m=0;m<v.length;m++)v[m]=v[m]/f;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=v,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:_}=this;h.dTheta.value=u,h.mipInt.value=_-n;let y=this._sizeLods[i];Zr(t,3*y*(i>_-4?i-_+4:0),4*(this._cubeSize-y),3*y,2*y),o.setRenderTarget(t),o.render(c,xs)}}function El(e,t,n){let i=new Fn(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zr(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function Tl(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function wl(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Zs(){return`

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
	`}function su(e){let t=new WeakMap,n=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===303||a===304,o=a===301||a===302;if(s||o){let l=t.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return n===null&&(n=new Us(e)),l=s?n.fromEquirectangular(r,l):n.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,t.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&function(d){let u=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&u++;return u===p}(h)?(n===null&&(n=new Us(e)),l=s?n.fromEquirectangular(r):n.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,t.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function ou(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&lr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function lu(e,t,n,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let d in c.attributes)t.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,g=u.length;p<g;p++)t.remove(u[p])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(t.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let f=0,_=v.length;f<_;f+=3){let y=v[f+0],m=v[f+1],T=v[f+2];c.push(y,m,m,T,T,y)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let f=0,_=v.length/3-1;f<_;f+=3){let y=f+0,m=f+1,T=f+2;c.push(y,m,m,T,T,y)}}}let p=new((sc(c))?js:Xs)(c,1);p.version=u;let g=a.get(l);g&&t.remove(g),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)t.update(c[d],e.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,g=u.length;p<g;p++)t.update(u[p],e.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function cu(e,t,n){let i,r,a;function s(o,l,c){c!==0&&(e.drawElementsInstanced(i,l,r,o*a,c),n.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){e.drawElements(i,l,r,o*a),n.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];n.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)s(o[u]/a,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];n.update(u,i,1)}}}function hu(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,i,r){switch(t.calls++,i){case e.TRIANGLES:t.triangles+=r*(n/3);break;case e.LINES:t.lines+=r*(n/2);break;case e.LINE_STRIP:t.lines+=r*(n-1);break;case e.LINE_LOOP:t.lines+=r*n;break;case e.POINTS:t.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function uu(e,t,n){let i=new WeakMap,r=new at;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(s);if(d===void 0||d.count!==h){let j=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",j)};d!==void 0&&d.texture.dispose();let u=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],_=s.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let m=s.attributes.position.count*y,T=1;m>t.maxTextureSize&&(T=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let C=new Float32Array(m*T*4*h),A=new Vs(C,m,T,h);A.type=1015,A.needsUpdate=!0;let L=4*y;for(let k=0;k<h;k++){let G=v[k],X=f[k],F=_[k],Q=m*T*4*k;for(let B=0;B<G.count;B++){let J=B*L;u===!0&&(r.fromBufferAttribute(G,B),C[Q+J+0]=r.x,C[Q+J+1]=r.y,C[Q+J+2]=r.z,C[Q+J+3]=0),p===!0&&(r.fromBufferAttribute(X,B),C[Q+J+4]=r.x,C[Q+J+5]=r.y,C[Q+J+6]=r.z,C[Q+J+7]=0),g===!0&&(r.fromBufferAttribute(F,B),C[Q+J+8]=r.x,C[Q+J+9]=r.y,C[Q+J+10]=r.z,C[Q+J+11]=F.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new ae(m,T)},i.set(s,d),s.addEventListener("dispose",j)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(e,"morphTargetBaseInfluence",p),o.getUniforms().setValue(e,"morphTargetInfluences",l)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}}}function du(e,t,n,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=t.get(s,l);if(r.get(c)!==o&&(t.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(n.update(s.instanceMatrix,e.ARRAY_BUFFER),s.instanceColor!==null&&n.update(s.instanceColor,e.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}class Ks extends Pt{constructor(e,t,n,i,r,a,s,o,l,c=1026){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===1026&&(n=1014),n===void 0&&c===1027&&(n=1020),super(null,i,r,a,s,o,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:1003,this.minFilter=o!==void 0?o:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}var mc=new Pt,Al=new Ks(1,1),gc=new Vs,vc=new cc,yc=new qs,Rl=[],Cl=[],Il=new Float32Array(16),Pl=new Float32Array(9),Ll=new Float32Array(4);function Di(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,a=Rl[r];if(a===void 0&&(a=new Float32Array(r),Rl[r]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=n,e[s].toArray(a,o)}return a}function gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function vt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function xa(e,t){let n=Cl[t];n===void 0&&(n=new Int32Array(t),Cl[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function pu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gt(n,t))return;e.uniform2fv(this.addr,t),vt(n,t)}}function mu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gt(n,t))return;e.uniform3fv(this.addr,t),vt(n,t)}}function gu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gt(n,t))return;e.uniform4fv(this.addr,t),vt(n,t)}}function vu(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vt(n,t)}else{if(gt(n,i))return;Ll.set(i),e.uniformMatrix2fv(this.addr,!1,Ll),vt(n,i)}}function yu(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vt(n,t)}else{if(gt(n,i))return;Pl.set(i),e.uniformMatrix3fv(this.addr,!1,Pl),vt(n,i)}}function _u(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vt(n,t)}else{if(gt(n,i))return;Il.set(i),e.uniformMatrix4fv(this.addr,!1,Il),vt(n,i)}}function xu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Mu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gt(n,t))return;e.uniform2iv(this.addr,t),vt(n,t)}}function Su(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gt(n,t))return;e.uniform3iv(this.addr,t),vt(n,t)}}function bu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gt(n,t))return;e.uniform4iv(this.addr,t),vt(n,t)}}function Eu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gt(n,t))return;e.uniform2uiv(this.addr,t),vt(n,t)}}function wu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gt(n,t))return;e.uniform3uiv(this.addr,t),vt(n,t)}}function Au(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gt(n,t))return;e.uniform4uiv(this.addr,t),vt(n,t)}}function Ru(e,t,n){let i=this.cache,r=n.allocateTextureUnit(),a;i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),this.type===e.SAMPLER_2D_SHADOW?(Al.compareFunction=515,a=Al):a=mc,n.setTexture2D(t||a,r)}function Cu(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||vc,r)}function Iu(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||yc,r)}function Pu(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||gc,r)}function Lu(e,t){e.uniform1fv(this.addr,t)}function ku(e,t){let n=Di(t,this.size,2);e.uniform2fv(this.addr,n)}function zu(e,t){let n=Di(t,this.size,3);e.uniform3fv(this.addr,n)}function Uu(e,t){let n=Di(t,this.size,4);e.uniform4fv(this.addr,n)}function Du(e,t){let n=Di(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nu(e,t){let n=Di(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ou(e,t){let n=Di(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fu(e,t){e.uniform1iv(this.addr,t)}function Bu(e,t){e.uniform2iv(this.addr,t)}function Hu(e,t){e.uniform3iv(this.addr,t)}function Gu(e,t){e.uniform4iv(this.addr,t)}function Vu(e,t){e.uniform1uiv(this.addr,t)}function Wu(e,t){e.uniform2uiv(this.addr,t)}function Xu(e,t){e.uniform3uiv(this.addr,t)}function ju(e,t){e.uniform4uiv(this.addr,t)}function qu(e,t,n){let i=this.cache,r=t.length,a=xa(n,r);gt(i,a)||(e.uniform1iv(this.addr,a),vt(i,a));for(let s=0;s!==r;++s)n.setTexture2D(t[s]||mc,a[s])}function Yu(e,t,n){let i=this.cache,r=t.length,a=xa(n,r);gt(i,a)||(e.uniform1iv(this.addr,a),vt(i,a));for(let s=0;s!==r;++s)n.setTexture3D(t[s]||vc,a[s])}function Zu(e,t,n){let i=this.cache,r=t.length,a=xa(n,r);gt(i,a)||(e.uniform1iv(this.addr,a),vt(i,a));for(let s=0;s!==r;++s)n.setTextureCube(t[s]||yc,a[s])}function Ku(e,t,n){let i=this.cache,r=t.length,a=xa(n,r);gt(i,a)||(e.uniform1iv(this.addr,a),vt(i,a));for(let s=0;s!==r;++s)n.setTexture2DArray(t[s]||gc,a[s])}class _c{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return pu;case 35664:return fu;case 35665:return mu;case 35666:return gu;case 35674:return vu;case 35675:return yu;case 35676:return _u;case 5124:case 35670:return xu;case 35667:case 35671:return Mu;case 35668:case 35672:return Su;case 35669:case 35673:return bu;case 5125:return Eu;case 36294:return Tu;case 36295:return wu;case 36296:return Au;case 35678:case 36198:case 36298:case 36306:case 35682:return Ru;case 35679:case 36299:case 36307:return Cu;case 35680:case 36300:case 36308:case 36293:return Iu;case 36289:case 36303:case 36311:case 36292:return Pu}}(t.type)}}class xc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return Lu;case 35664:return ku;case 35665:return zu;case 35666:return Uu;case 35674:return Du;case 35675:return Nu;case 35676:return Ou;case 5124:case 35670:return Fu;case 35667:case 35671:return Bu;case 35668:case 35672:return Hu;case 35669:case 35673:return Gu;case 5125:return Vu;case 36294:return Wu;case 36295:return Xu;case 36296:return ju;case 35678:case 36198:case 36298:case 36306:case 35682:return qu;case 35679:case 36299:case 36307:return Yu;case 35680:case 36300:case 36308:case 36293:return Zu;case 36289:case 36303:case 36311:case 36292:return Ku}}(t.type)}}class Mc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let s=i[r];s.setValue(e,t[s.id],n)}}}var Ts=/(\w+)(\])?(\[|\.)?/g;function kl(e,t){e.seq.push(t),e.map[t.id]=t}function $u(e,t,n){let i=e.name,r=i.length;for(Ts.lastIndex=0;;){let a=Ts.exec(i),s=Ts.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){kl(n,c===void 0?new _c(o,e,t):new xc(o,e,t));break}{let h=n.map[o];h===void 0&&(h=new Mc(o),kl(n,h)),n=h}}}class cr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);$u(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let s=t[r],o=n[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}}function zl(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Ju=0,Ul=new ze;function Dl(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=e.getShaderInfoLog(t).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)}(e.getShaderSource(t),s)}return r}function Qu(e,t){let n=function(i){qe._getMatrix(Ul,qe.workingColorSpace,i);let r=`mat3( ${Ul.elements.map((a)=>a.toFixed(4))} )`;switch(qe.getTransfer(i)){case"linear":return[r,"LinearTransferOETF"];case"srgb":return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function ed(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Kr=new E;function td(){return qe.getLuminanceCoefficients(Kr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Kr.x.toFixed(4)}, ${Kr.y.toFixed(4)}, ${Kr.z.toFixed(4)} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ir(e){return e!==""}function Nl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ol(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ds(e){return e.replace(nd,rd)}var id=new Map;function rd(e,t){let n=Oe[t];if(n===void 0){let i=id.get(t);if(i===void 0)throw Error("Can not resolve #include <"+t+">");n=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return Ds(n)}var ad=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fl(e){return e.replace(ad,sd)}function sd(e,t,n,i){let r="";for(let a=parseInt(t);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Bl(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function od(e,t,n,i){let r=e.getContext(),{defines:a,vertexShader:s,fragmentShader:o}=n,l=function(X){let F="SHADOWMAP_TYPE_BASIC";return X.shadowMapType===1?F="SHADOWMAP_TYPE_PCF":X.shadowMapType===2?F="SHADOWMAP_TYPE_PCF_SOFT":X.shadowMapType===3&&(F="SHADOWMAP_TYPE_VSM"),F}(n),c=function(X){let F="ENVMAP_TYPE_CUBE";if(X.envMap)switch(X.envMapMode){case 301:case 302:F="ENVMAP_TYPE_CUBE";break;case 306:F="ENVMAP_TYPE_CUBE_UV"}return F}(n),h=function(X){let F="ENVMAP_MODE_REFLECTION";return X.envMap&&X.envMapMode===302&&(F="ENVMAP_MODE_REFRACTION"),F}(n),d=function(X){let F="ENVMAP_BLENDING_NONE";if(X.envMap)switch(X.combine){case 0:F="ENVMAP_BLENDING_MULTIPLY";break;case 1:F="ENVMAP_BLENDING_MIX";break;case 2:F="ENVMAP_BLENDING_ADD"}return F}(n),u=function(X){let F=X.envMapCubeUVHeight;if(F===null)return null;let Q=Math.log2(F)-2,B=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:B,maxMip:Q}}(n),p=function(X){return[X.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",X.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}(n),g=function(X){let F=[];for(let Q in X){let B=X[Q];B!==!1&&F.push("#define "+Q+" "+B)}return F.join(`
`)}(a),v=r.createProgram(),f,_,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ir).join(`
`),f.length>0&&(f+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ir).join(`
`),_.length>0&&(_+=`
`)):(f=[Bl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),_=[Bl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?Oe.tonemapping_pars_fragment:"",n.toneMapping!==0?ed("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Qu("linearToOutputTexel",n.outputColorSpace),td(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ir).join(`
`)),s=Ds(s),s=Nl(s,n),s=Ol(s,n),o=Ds(o),o=Nl(o,n),o=Ol(o,n),s=Fl(s),o=Fl(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,_=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let m=y+f+s,T=y+_+o,C=zl(r,r.VERTEX_SHADER,m),A=zl(r,r.FRAGMENT_SHADER,T);function L(X){if(e.debug.checkShaderErrors){let F=r.getProgramInfoLog(v).trim(),Q=r.getShaderInfoLog(C).trim(),B=r.getShaderInfoLog(A).trim(),J=!0,Z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(J=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,v,C,A);else{let ne=Dl(r,C,"vertex"),ie=Dl(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+F+`
`+ne+`
`+ie)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):Q!==""&&B!==""||(Z=!1);Z&&(X.diagnostics={runnable:J,programLog:F,vertexShader:{log:Q,prefix:f},fragmentShader:{log:B,prefix:_}})}r.deleteShader(C),r.deleteShader(A),j=new cr(r,v),k=function(F,Q){let B={},J=F.getProgramParameter(Q,F.ACTIVE_ATTRIBUTES);for(let Z=0;Z<J;Z++){let ne=F.getActiveAttrib(Q,Z),ie=ne.name,me=1;ne.type===F.FLOAT_MAT2&&(me=2),ne.type===F.FLOAT_MAT3&&(me=3),ne.type===F.FLOAT_MAT4&&(me=4),B[ie]={type:ne.type,location:F.getAttribLocation(Q,ie),locationSize:me}}return B}(r,v)}let j,k;r.attachShader(v,C),r.attachShader(v,A),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return j===void 0&&L(this),j},this.getAttributes=function(){return k===void 0&&L(this),k};let G=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(v,37297)),G},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ju++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}var ld=0;class Sc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bc(e),t.set(e,n)),n}}class bc{constructor(e){this.id=ld++,this.code=e,this.usedTimes=0}}function cd(e,t,n,i,r,a,s){let o=new Ws,l=new Sc,c=new Set,h=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:p}=r,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,_,y,m,T){let C=m.fog,A=T.geometry,L=f.isMeshStandardMaterial?m.environment:null,j=(f.isMeshStandardMaterial?n:t).get(f.envMap||L),k=j&&j.mapping===306?j.image.height:null,G=g[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let X=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,F=X!==void 0?X.length:0,Q,B,J,Z,ne=0;if(A.morphAttributes.position!==void 0&&(ne=1),A.morphAttributes.normal!==void 0&&(ne=2),A.morphAttributes.color!==void 0&&(ne=3),G){let Zi=rn[G];Q=Zi.vertexShader,B=Zi.fragmentShader}else Q=f.vertexShader,B=f.fragmentShader,l.update(f),J=l.getVertexShaderID(f),Z=l.getFragmentShaderID(f);let ie=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),te=T.isInstancedMesh===!0,le=T.isBatchedMesh===!0,pe=!!f.map,ve=!!f.matcap,Ee=!!j,ee=!!f.aoMap,R=!!f.lightMap,b=!!f.bumpMap,w=!!f.normalMap,z=!!f.displacementMap,I=!!f.emissiveMap,U=!!f.metalnessMap,M=!!f.roughnessMap,P=f.anisotropy>0,D=f.clearcoat>0,Y=f.dispersion>0,V=f.iridescence>0,W=f.sheen>0,re=f.transmission>0,he=P&&!!f.anisotropyMap,de=D&&!!f.clearcoatMap,ge=D&&!!f.clearcoatNormalMap,Se=D&&!!f.clearcoatRoughnessMap,Ce=V&&!!f.iridescenceMap,Be=V&&!!f.iridescenceThicknessMap,Ye=W&&!!f.sheenColorMap,Me=W&&!!f.sheenRoughnessMap,Ze=!!f.specularMap,Xe=!!f.specularColorMap,lt=!!f.specularIntensityMap,_e=re&&!!f.transmissionMap,nt=re&&!!f.thicknessMap,Je=!!f.gradientMap,pi=!!f.alphaMap,Xt=f.alphaTest>0,dn=!!f.alphaHash,Xn=!!f.extensions,N=0;f.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||(N=e.toneMapping));let jn={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:Q,fragmentShader:B,defines:f.defines,customVertexShaderID:J,customFragmentShaderID:Z,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:le,batchingColor:le&&T._colorsTexture!==null,instancing:te,instancingColor:te&&T.instanceColor!==null,instancingMorph:te&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:"srgb-linear",alphaToCoverage:!!f.alphaToCoverage,map:pe,matcap:ve,envMap:Ee,envMapMode:Ee&&j.mapping,envMapCubeUVHeight:k,aoMap:ee,lightMap:R,bumpMap:b,normalMap:w,displacementMap:u&&z,emissiveMap:I,normalMapObjectSpace:w&&f.normalMapType===1,normalMapTangentSpace:w&&f.normalMapType===0,metalnessMap:U,roughnessMap:M,anisotropy:P,anisotropyMap:he,clearcoat:D,clearcoatMap:de,clearcoatNormalMap:ge,clearcoatRoughnessMap:Se,dispersion:Y,iridescence:V,iridescenceMap:Ce,iridescenceThicknessMap:Be,sheen:W,sheenColorMap:Ye,sheenRoughnessMap:Me,specularMap:Ze,specularColorMap:Xe,specularIntensityMap:lt,transmission:re,transmissionMap:_e,thicknessMap:nt,gradientMap:Je,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:pi,alphaTest:Xt,alphaHash:dn,combine:f.combine,mapUv:pe&&v(f.map.channel),aoMapUv:ee&&v(f.aoMap.channel),lightMapUv:R&&v(f.lightMap.channel),bumpMapUv:b&&v(f.bumpMap.channel),normalMapUv:w&&v(f.normalMap.channel),displacementMapUv:z&&v(f.displacementMap.channel),emissiveMapUv:I&&v(f.emissiveMap.channel),metalnessMapUv:U&&v(f.metalnessMap.channel),roughnessMapUv:M&&v(f.roughnessMap.channel),anisotropyMapUv:he&&v(f.anisotropyMap.channel),clearcoatMapUv:de&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(f.sheenRoughnessMap.channel),specularMapUv:Ze&&v(f.specularMap.channel),specularColorMapUv:Xe&&v(f.specularColorMap.channel),specularIntensityMapUv:lt&&v(f.specularIntensityMap.channel),transmissionMapUv:_e&&v(f.transmissionMap.channel),thicknessMapUv:nt&&v(f.thicknessMap.channel),alphaMapUv:pi&&v(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(w||P),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!A.attributes.uv&&(pe||pi),fog:!!C,useFog:f.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:me,skinning:T.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:N,decodeVideoTexture:pe&&f.map.isVideoTexture===!0&&qe.getTransfer(f.map.colorSpace)==="srgb",decodeVideoTextureEmissive:I&&f.emissiveMap.isVideoTexture===!0&&qe.getTransfer(f.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Xn&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xn&&f.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return jn.vertexUv1s=c.has(1),jn.vertexUv2s=c.has(2),jn.vertexUv3s=c.has(3),c.clear(),jn},getProgramCacheKey:function(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)_.push(y),_.push(f.defines[y]);return f.isRawShaderMaterial===!1&&(function(y,m){y.push(m.precision),y.push(m.outputColorSpace),y.push(m.envMapMode),y.push(m.envMapCubeUVHeight),y.push(m.mapUv),y.push(m.alphaMapUv),y.push(m.lightMapUv),y.push(m.aoMapUv),y.push(m.bumpMapUv),y.push(m.normalMapUv),y.push(m.displacementMapUv),y.push(m.emissiveMapUv),y.push(m.metalnessMapUv),y.push(m.roughnessMapUv),y.push(m.anisotropyMapUv),y.push(m.clearcoatMapUv),y.push(m.clearcoatNormalMapUv),y.push(m.clearcoatRoughnessMapUv),y.push(m.iridescenceMapUv),y.push(m.iridescenceThicknessMapUv),y.push(m.sheenColorMapUv),y.push(m.sheenRoughnessMapUv),y.push(m.specularMapUv),y.push(m.specularColorMapUv),y.push(m.specularIntensityMapUv),y.push(m.transmissionMapUv),y.push(m.thicknessMapUv),y.push(m.combine),y.push(m.fogExp2),y.push(m.sizeAttenuation),y.push(m.morphTargetsCount),y.push(m.morphAttributeCount),y.push(m.numDirLights),y.push(m.numPointLights),y.push(m.numSpotLights),y.push(m.numSpotLightMaps),y.push(m.numHemiLights),y.push(m.numRectAreaLights),y.push(m.numDirLightShadows),y.push(m.numPointLightShadows),y.push(m.numSpotLightShadows),y.push(m.numSpotLightShadowsWithMaps),y.push(m.numLightProbes),y.push(m.shadowMapType),y.push(m.toneMapping),y.push(m.numClippingPlanes),y.push(m.numClipIntersection),y.push(m.depthPacking)}(_,f),function(y,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reverseDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),y.push(o.mask)}(_,f),_.push(e.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()},getUniforms:function(f){let _=g[f.type],y;if(_){let m=rn[_];y=Zh.clone(m.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,_){let y;for(let m=0,T=h.length;m<T;m++){let C=h[m];if(C.cacheKey===_){y=C,++y.usedTimes;break}}return y===void 0&&(y=new od(e,_,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let _=h.indexOf(f);h[_]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function hd(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,i){e.get(t)[n]=i},dispose:function(){e=new WeakMap}}}function ud(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Hl(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Gl(){let e=[],t=0,n=[],i=[],r=[];function a(s,o,l,c,h,d){let u=e[t];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:d},e[t]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=d),t++,u}return{opaque:n,transmissive:i,transparent:r,init:function(){t=0,n.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):n.push(u)},unshift:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):n.unshift(u)},finish:function(){for(let s=t,o=e.length;s<o;s++){let l=e[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){n.length>1&&n.sort(s||ud),i.length>1&&i.sort(o||Hl),r.length>1&&r.sort(o||Hl)}}}function dd(){let e=new WeakMap;return{get:function(t,n){let i=e.get(t),r;return i===void 0?(r=new Gl,e.set(t,[r])):n>=i.length?(r=new Gl,i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}function pd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new E,color:new Pe};break;case"SpotLight":n={position:new E,direction:new E,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new E,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new E,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":n={color:new Pe,position:new E,halfWidth:new E,halfHeight:new E}}return e[t.id]=n,n}}}var fd=0;function md(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function gd(e){let t=new pd,n=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1000}}return o[l.id]=c,c}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new E);let r=new E,a=new Ue,s=new Ue;return{setup:function(o){let l=0,c=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,u=0,p=0,g=0,v=0,f=0,_=0,y=0,m=0,T=0,C=0;o.sort(md);for(let L=0,j=o.length;L<j;L++){let k=o[L],{color:G,intensity:X,distance:F}=k,Q=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)l+=G.r*X,c+=G.g*X,h+=G.b*X;else if(k.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(k.sh.coefficients[B],X);C++}else if(k.isDirectionalLight){let B=t.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let J=k.shadow,Z=n.get(k);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=k.shadow.matrix,f++}i.directional[d]=B,d++}else if(k.isSpotLight){let B=t.get(k);B.position.setFromMatrixPosition(k.matrixWorld),B.color.copy(G).multiplyScalar(X),B.distance=F,B.coneCos=Math.cos(k.angle),B.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),B.decay=k.decay,i.spot[p]=B;let J=k.shadow;if(k.map&&(i.spotLightMap[m]=k.map,m++,J.updateMatrices(k),k.castShadow&&T++),i.spotLightMatrix[p]=J.matrix,k.castShadow){let Z=n.get(k);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.spotShadow[p]=Z,i.spotShadowMap[p]=Q,y++}p++}else if(k.isRectAreaLight){let B=t.get(k);B.color.copy(G).multiplyScalar(X),B.halfWidth.set(0.5*k.width,0,0),B.halfHeight.set(0,0.5*k.height,0),i.rectArea[g]=B,g++}else if(k.isPointLight){let B=t.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),B.distance=k.distance,B.decay=k.decay,k.castShadow){let J=k.shadow,Z=n.get(k);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,Z.shadowCameraNear=J.camera.near,Z.shadowCameraFar=J.camera.far,i.pointShadow[u]=Z,i.pointShadowMap[u]=Q,i.pointShadowMatrix[u]=k.shadow.matrix,_++}i.point[u]=B,u++}else if(k.isHemisphereLight){let B=t.get(k);B.skyColor.copy(k.color).multiplyScalar(X),B.groundColor.copy(k.groundColor).multiplyScalar(X),i.hemi[v]=B,v++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let A=i.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===p&&A.rectAreaLength===g&&A.hemiLength===v&&A.numDirectionalShadows===f&&A.numPointShadows===_&&A.numSpotShadows===y&&A.numSpotMaps===m&&A.numLightProbes===C||(i.directional.length=d,i.spot.length=p,i.rectArea.length=g,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+m-T,i.spotLightMap.length=m,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,A.directionalLength=d,A.pointLength=u,A.spotLength=p,A.rectAreaLength=g,A.hemiLength=v,A.numDirectionalShadows=f,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=m,A.numLightProbes=C,i.version=fd++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,g=l.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let _=o[v];if(_.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),c++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=i.rectArea[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),s.identity(),a.copy(_.matrixWorld),a.premultiply(g),s.extractRotation(a),y.halfWidth.set(0.5*_.width,0,0),y.halfHeight.set(0,0.5*_.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),u++}else if(_.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),p++}}},state:i}}function Vl(e){let t=new gd(e),n=[],i=[],r={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,n.length=0,i.length=0},state:r,setupLights:function(){t.setup(n)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){i.push(a)}}}function vd(e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),a;return r===void 0?(a=new Vl(e),t.set(n,[a])):i>=r.length?(a=new Vl(e),r.push(a)):a=r[i],a},dispose:function(){t=new WeakMap}}}class Ec extends En{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tc extends En{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function yd(e,t,n){let i=new gr,r=new ae,a=new ae,s=new at,o=new Ec({depthPacking:3201}),l=new Tc,c={},h=n.maxTextureSize,d={[0]:1,[1]:0,[2]:2},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new wt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new ye(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function y(A,L){let j=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(L,null,j,u,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(L,null,j,p,v,null)}function m(A,L,j,k){let G=null,X=j.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)G=X;else if(G=j.isPointLight===!0?l:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let F=G.uuid,Q=L.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let J=B[Q];J===void 0&&(J=G.clone(),B[Q]=J,L.addEventListener("dispose",C)),G=J}if(G.visible=L.visible,G.wireframe=L.wireframe,G.side=k===3?L.shadowSide!==null?L.shadowSide:L.side:L.shadowSide!==null?L.shadowSide:d[L.side],G.alphaMap=L.alphaMap,G.alphaTest=L.alphaTest,G.map=L.map,G.clipShadows=L.clipShadows,G.clippingPlanes=L.clippingPlanes,G.clipIntersection=L.clipIntersection,G.displacementMap=L.displacementMap,G.displacementScale=L.displacementScale,G.displacementBias=L.displacementBias,G.wireframeLinewidth=L.wireframeLinewidth,G.linewidth=L.linewidth,j.isPointLight===!0&&G.isMeshDistanceMaterial===!0)e.properties.get(G).light=j;return G}function T(A,L,j,k,G){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===3)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld);let F=t.update(A),Q=A.material;if(Array.isArray(Q)){let B=F.groups;for(let J=0,Z=B.length;J<Z;J++){let ne=B[J],ie=Q[ne.materialIndex];if(ie&&ie.visible){let me=m(A,ie,k,G);A.onBeforeShadow(e,A,L,j,F,me,ne),e.renderBufferDirect(j,null,F,me,A,ne),A.onAfterShadow(e,A,L,j,F,me,ne)}}}else if(Q.visible){let B=m(A,Q,k,G);A.onBeforeShadow(e,A,L,j,F,B,null),e.renderBufferDirect(j,null,F,B,A,null),A.onAfterShadow(e,A,L,j,F,B,null)}}let X=A.children;for(let F=0,Q=X.length;F<Q;F++)T(X[F],L,j,k,G)}function C(A){A.target.removeEventListener("dispose",C);for(let L in c){let j=c[L],k=A.target.uuid;if(k in j)j[k].dispose(),delete j[k]}}this.render=function(A,L,j){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(A.length===0)return;let k=e.getRenderTarget(),G=e.getActiveCubeFace(),X=e.getActiveMipmapLevel(),F=e.state;F.setBlending(0),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Q=_!==3&&this.type===3,B=_===3&&this.type!==3;for(let J=0,Z=A.length;J<Z;J++){let ne=A[J],ie=ne.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let me=ie.getFrameExtents();if(r.multiply(me),a.copy(ie.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/me.x),r.x=a.x*me.x,ie.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/me.y),r.y=a.y*me.y,ie.mapSize.y=a.y)),ie.map===null||Q===!0||B===!0){let le=this.type!==3?{minFilter:1003,magFilter:1003}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Fn(r.x,r.y,le),ie.map.texture.name=ne.name+".shadowMap",ie.camera.updateProjectionMatrix()}e.setRenderTarget(ie.map),e.clear();let te=ie.getViewportCount();for(let le=0;le<te;le++){let pe=ie.getViewport(le);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),F.viewport(s),ie.updateMatrices(ne,le),i=ie.getFrustum(),T(L,j,ie.camera,ne,this.type)}ie.isPointLightShadow!==!0&&this.type===3&&y(ie,j),ie.needsUpdate=!1}_=this.type,f.needsUpdate=!1,e.setRenderTarget(k,G,X)}}var _d={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function xd(e,t){let n=new function(){let M=!1,P=new at,D=null,Y=new at(0,0,0,0);return{setMask:function(V){D===V||M||(e.colorMask(V,V,V,V),D=V)},setLocked:function(V){M=V},setClear:function(V,W,re,he,de){de===!0&&(V*=he,W*=he,re*=he),P.set(V,W,re,he),Y.equals(P)===!1&&(e.clearColor(V,W,re,he),Y.copy(P))},reset:function(){M=!1,D=null,Y.set(-1,0,0,0)}}},i=new function(){let M=!1,P=!1,D=null,Y=null,V=null;return{setReversed:function(W){if(P!==W){let re=t.get("EXT_clip_control");P?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let he=V;V=null,this.setClear(he)}P=W},getReversed:function(){return P},setTest:function(W){W?Ee(e.DEPTH_TEST):ee(e.DEPTH_TEST)},setMask:function(W){D===W||M||(e.depthMask(W),D=W)},setFunc:function(W){if(P&&(W=_d[W]),Y!==W){switch(W){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}Y=W}},setLocked:function(W){M=W},setClear:function(W){V!==W&&(P&&(W=1-W),e.clearDepth(W),V=W)},reset:function(){M=!1,D=null,Y=null,V=null,P=!1}}},r=new function(){let M=!1,P=null,D=null,Y=null,V=null,W=null,re=null,he=null,de=null;return{setTest:function(ge){M||(ge?Ee(e.STENCIL_TEST):ee(e.STENCIL_TEST))},setMask:function(ge){P===ge||M||(e.stencilMask(ge),P=ge)},setFunc:function(ge,Se,Ce){D===ge&&Y===Se&&V===Ce||(e.stencilFunc(ge,Se,Ce),D=ge,Y=Se,V=Ce)},setOp:function(ge,Se,Ce){W===ge&&re===Se&&he===Ce||(e.stencilOp(ge,Se,Ce),W=ge,re=Se,he=Ce)},setLocked:function(ge){M=ge},setClear:function(ge){de!==ge&&(e.clearStencil(ge),de=ge)},reset:function(){M=!1,P=null,D=null,Y=null,V=null,W=null,re=null,he=null,de=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,g=null,v=null,f=null,_=null,y=null,m=null,T=new Pe(0,0,0),C=0,A=!1,L=null,j=null,k=null,G=null,X=null,F=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,B=0,J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=B>=1):J.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=B>=2);let Z=null,ne={},ie=e.getParameter(e.SCISSOR_BOX),me=e.getParameter(e.VIEWPORT),te=new at().fromArray(ie),le=new at().fromArray(me);function pe(M,P,D,Y){let V=new Uint8Array(4),W=e.createTexture();e.bindTexture(M,W),e.texParameteri(M,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let re=0;re<D;re++)M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY?e.texImage3D(P,0,e.RGBA,1,1,Y,0,e.RGBA,e.UNSIGNED_BYTE,V):e.texImage2D(P+re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,V);return W}let ve={};function Ee(M){o[M]!==!0&&(e.enable(M),o[M]=!0)}function ee(M){o[M]!==!1&&(e.disable(M),o[M]=!1)}ve[e.TEXTURE_2D]=pe(e.TEXTURE_2D,e.TEXTURE_2D,1),ve[e.TEXTURE_CUBE_MAP]=pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[e.TEXTURE_2D_ARRAY]=pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ve[e.TEXTURE_3D]=pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),Ee(e.DEPTH_TEST),i.setFunc(3),z(!1),I(1),Ee(e.CULL_FACE),w(0);let R={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let b={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function w(M,P,D,Y,V,W,re,he,de,ge){if(M!==0){if(u===!1&&(Ee(e.BLEND),u=!0),M===5)V=V||P,W=W||D,re=re||Y,P===g&&V===_||(e.blendEquationSeparate(R[P],R[V]),g=P,_=V),D===v&&Y===f&&W===y&&re===m||(e.blendFuncSeparate(b[D],b[Y],b[W],b[re]),v=D,f=Y,y=W,m=re),he.equals(T)!==!1&&de===C||(e.blendColor(he.r,he.g,he.b,de),T.copy(he),C=de),p=M,A=!1;else if(M!==p||ge!==A){if(g===100&&_===100||(e.blendEquation(e.FUNC_ADD),g=100,_=100),ge)switch(M){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}v=null,f=null,y=null,m=null,T.set(0,0,0),C=0,p=M,A=ge}}else u===!0&&(ee(e.BLEND),u=!1)}function z(M){L!==M&&(M?e.frontFace(e.CW):e.frontFace(e.CCW),L=M)}function I(M){M!==0?(Ee(e.CULL_FACE),M!==j&&(M===1?e.cullFace(e.BACK):M===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ee(e.CULL_FACE),j=M}function U(M,P,D){M?(Ee(e.POLYGON_OFFSET_FILL),G===P&&X===D||(e.polygonOffset(P,D),G=P,X=D)):ee(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:Ee,disable:ee,bindFramebuffer:function(M,P){return l[M]!==P&&(e.bindFramebuffer(M,P),l[M]=P,M===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=P),M===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(M,P){let D=h,Y=!1;if(M){D=c.get(P),D===void 0&&(D=[],c.set(P,D));let V=M.textures;if(D.length!==V.length||D[0]!==e.COLOR_ATTACHMENT0){for(let W=0,re=V.length;W<re;W++)D[W]=e.COLOR_ATTACHMENT0+W;D.length=V.length,Y=!0}}else D[0]!==e.BACK&&(D[0]=e.BACK,Y=!0);Y&&e.drawBuffers(D)},useProgram:function(M){return d!==M&&(e.useProgram(M),d=M,!0)},setBlending:w,setMaterial:function(M,P){M.side===2?ee(e.CULL_FACE):Ee(e.CULL_FACE);let D=M.side===1;P&&(D=!D),z(D),M.blending===1&&M.transparent===!1?w(0):w(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),n.setMask(M.colorWrite);let Y=M.stencilWrite;r.setTest(Y),Y&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),U(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):ee(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:z,setCullFace:I,setLineWidth:function(M){M!==k&&(Q&&e.lineWidth(M),k=M)},setPolygonOffset:U,setScissorTest:function(M){M?Ee(e.SCISSOR_TEST):ee(e.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=e.TEXTURE0+F-1),Z!==M&&(e.activeTexture(M),Z=M)},bindTexture:function(M,P,D){D===void 0&&(D=Z===null?e.TEXTURE0+F-1:Z);let Y=ne[D];Y===void 0&&(Y={type:void 0,texture:void 0},ne[D]=Y),Y.type===M&&Y.texture===P||(Z!==D&&(e.activeTexture(D),Z=D),e.bindTexture(M,P||ve[M]),Y.type=M,Y.texture=P)},unbindTexture:function(){let M=ne[Z];M!==void 0&&M.type!==void 0&&(e.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,P){let D=s.get(P);D===void 0&&(D=new WeakMap,s.set(P,D));let Y=D.get(M);Y===void 0&&(Y=e.getUniformBlockIndex(P,M.name),D.set(M,Y))},uniformBlockBinding:function(M,P){let D=s.get(P).get(M);a.get(P)!==D&&(e.uniformBlockBinding(P,D,M.__bindingPointIndex),a.set(P,D))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){te.equals(M)===!1&&(e.scissor(M.x,M.y,M.z,M.w),te.copy(M))},viewport:function(M){le.equals(M)===!1&&(e.viewport(M.x,M.y,M.z,M.w),le.copy(M))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),o={},Z=null,ne={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,g=null,v=null,f=null,_=null,y=null,m=null,T=new Pe(0,0,0),C=0,A=!1,L=null,j=null,k=null,G=null,X=null,te.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),n.reset(),i.reset(),r.reset()}}}function Wl(e,t,n,i){let r=function(a){switch(a){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${a}.`)}(i);switch(n){case 1021:case 1024:return e*t;case 1025:return e*t*2;case 1028:case 1029:return e*t/r.components*r.byteLength;case 1030:case 1031:return e*t*2/r.components*r.byteLength;case 1022:return e*t*3/r.components*r.byteLength;case 1023:case 1033:return e*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Md(e,t,n,i,r,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function g(R,b){return p?new OffscreenCanvas(R,b):pa("canvas")}function v(R,b,w){let z=1,I=ee(R);if((I.width>w||I.height>w)&&(z=w/Math.max(I.width,I.height)),z<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let U=Math.floor(z*I.width),M=Math.floor(z*I.height);d===void 0&&(d=g(U,M));let P=b?g(U,M):d;return P.width=U,P.height=M,P.getContext("2d").drawImage(R,0,0,U,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+U+"x"+M+")."),P}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),R}return R}function f(R){return R.generateMipmaps}function _(R){e.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(R,b,w,z,I=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let U=b;if(b===e.RED&&(w===e.FLOAT&&(U=e.R32F),w===e.HALF_FLOAT&&(U=e.R16F),w===e.UNSIGNED_BYTE&&(U=e.R8)),b===e.RED_INTEGER&&(w===e.UNSIGNED_BYTE&&(U=e.R8UI),w===e.UNSIGNED_SHORT&&(U=e.R16UI),w===e.UNSIGNED_INT&&(U=e.R32UI),w===e.BYTE&&(U=e.R8I),w===e.SHORT&&(U=e.R16I),w===e.INT&&(U=e.R32I)),b===e.RG&&(w===e.FLOAT&&(U=e.RG32F),w===e.HALF_FLOAT&&(U=e.RG16F),w===e.UNSIGNED_BYTE&&(U=e.RG8)),b===e.RG_INTEGER&&(w===e.UNSIGNED_BYTE&&(U=e.RG8UI),w===e.UNSIGNED_SHORT&&(U=e.RG16UI),w===e.UNSIGNED_INT&&(U=e.RG32UI),w===e.BYTE&&(U=e.RG8I),w===e.SHORT&&(U=e.RG16I),w===e.INT&&(U=e.RG32I)),b===e.RGB_INTEGER&&(w===e.UNSIGNED_BYTE&&(U=e.RGB8UI),w===e.UNSIGNED_SHORT&&(U=e.RGB16UI),w===e.UNSIGNED_INT&&(U=e.RGB32UI),w===e.BYTE&&(U=e.RGB8I),w===e.SHORT&&(U=e.RGB16I),w===e.INT&&(U=e.RGB32I)),b===e.RGBA_INTEGER&&(w===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),w===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),w===e.UNSIGNED_INT&&(U=e.RGBA32UI),w===e.BYTE&&(U=e.RGBA8I),w===e.SHORT&&(U=e.RGBA16I),w===e.INT&&(U=e.RGBA32I)),b===e.RGB&&w===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),b===e.RGBA){let M=I?"linear":qe.getTransfer(z);w===e.FLOAT&&(U=e.RGBA32F),w===e.HALF_FLOAT&&(U=e.RGBA16F),w===e.UNSIGNED_BYTE&&(U=M==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),w===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),w===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return U!==e.R16F&&U!==e.R32F&&U!==e.RG16F&&U!==e.RG32F&&U!==e.RGBA16F&&U!==e.RGBA32F||t.get("EXT_color_buffer_float"),U}function T(R,b){let w;return R?b===null||b===1014||b===1020?w=e.DEPTH24_STENCIL8:b===1015?w=e.DEPTH32F_STENCIL8:b===1012&&(w=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===1014||b===1020?w=e.DEPTH_COMPONENT24:b===1015?w=e.DEPTH_COMPONENT32F:b===1012&&(w=e.DEPTH_COMPONENT16),w}function C(R,b){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=R.target;b.removeEventListener("dispose",A),function(w){let z=i.get(w);if(z.__webglInit===void 0)return;let I=w.source,U=u.get(I);if(U){let M=U[z.__cacheKey];M.usedTimes--,M.usedTimes===0&&j(w),Object.keys(U).length===0&&u.delete(I)}i.remove(w)}(b),b.isVideoTexture&&h.delete(b)}function L(R){let b=R.target;b.removeEventListener("dispose",L),function(w){let z=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(z.__webglFramebuffer[U]))for(let M=0;M<z.__webglFramebuffer[U].length;M++)e.deleteFramebuffer(z.__webglFramebuffer[U][M]);else e.deleteFramebuffer(z.__webglFramebuffer[U]);z.__webglDepthbuffer&&e.deleteRenderbuffer(z.__webglDepthbuffer[U])}else{if(Array.isArray(z.__webglFramebuffer))for(let U=0;U<z.__webglFramebuffer.length;U++)e.deleteFramebuffer(z.__webglFramebuffer[U]);else e.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&e.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&e.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let U=0;U<z.__webglColorRenderbuffer.length;U++)z.__webglColorRenderbuffer[U]&&e.deleteRenderbuffer(z.__webglColorRenderbuffer[U]);z.__webglDepthRenderbuffer&&e.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let I=w.textures;for(let U=0,M=I.length;U<M;U++){let P=i.get(I[U]);P.__webglTexture&&(e.deleteTexture(P.__webglTexture),s.memory.textures--),i.remove(I[U])}i.remove(w)}(b)}function j(R){let b=i.get(R);e.deleteTexture(b.__webglTexture);let w=R.source;delete u.get(w)[b.__cacheKey],s.memory.textures--}let k=0;function G(R,b){let w=i.get(R);if(R.isVideoTexture&&function(z){let I=s.render.frame;h.get(z)!==I&&(h.set(z,I),z.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&w.__version!==R.version){let z=R.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void Z(w,R,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(e.TEXTURE_2D,w.__webglTexture,e.TEXTURE0+b)}let X={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},F={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},Q={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function B(R,b){if(b.type!==1015||t.has("OES_texture_float_linear")!==!1||b.magFilter!==1006&&b.magFilter!==1007&&b.magFilter!==1005&&b.magFilter!==1008&&b.minFilter!==1006&&b.minFilter!==1007&&b.minFilter!==1005&&b.minFilter!==1008||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,X[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,X[b.wrapT]),R!==e.TEXTURE_3D&&R!==e.TEXTURE_2D_ARRAY||e.texParameteri(R,e.TEXTURE_WRAP_R,X[b.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,F[b.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,F[b.minFilter]),b.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003)return;if(b.minFilter!==1005&&b.minFilter!==1008)return;if(b.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let w=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function J(R,b){let w=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));let z=b.source,I=u.get(z);I===void 0&&(I={},u.set(z,I));let U=function(M){let P=[];return P.push(M.wrapS),P.push(M.wrapT),P.push(M.wrapR||0),P.push(M.magFilter),P.push(M.minFilter),P.push(M.anisotropy),P.push(M.internalFormat),P.push(M.format),P.push(M.type),P.push(M.generateMipmaps),P.push(M.premultiplyAlpha),P.push(M.flipY),P.push(M.unpackAlignment),P.push(M.colorSpace),P.join()}(b);if(U!==R.__cacheKey){I[U]===void 0&&(I[U]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,w=!0),I[U].usedTimes++;let M=I[R.__cacheKey];M!==void 0&&(I[R.__cacheKey].usedTimes--,M.usedTimes===0&&j(b)),R.__cacheKey=U,R.__webglTexture=I[U].texture}return w}function Z(R,b,w){let z=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(z=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(z=e.TEXTURE_3D);let I=J(R,b),U=b.source;n.bindTexture(z,R.__webglTexture,e.TEXTURE0+w);let M=i.get(U);if(U.version!==M.__version||I===!0){n.activeTexture(e.TEXTURE0+w);let P=qe.getPrimaries(qe.workingColorSpace),D=b.colorSpace===""?null:qe.getPrimaries(b.colorSpace),Y=b.colorSpace===""||P===D?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let V=v(b.image,!1,r.maxTextureSize);V=Ee(b,V);let W=a.convert(b.format,b.colorSpace),re=a.convert(b.type),he,de=m(b.internalFormat,W,re,b.colorSpace,b.isVideoTexture);B(z,b);let ge=b.mipmaps,Se=b.isVideoTexture!==!0,Ce=M.__version===void 0||I===!0,Be=U.dataReady,Ye=C(b,V);if(b.isDepthTexture)de=T(b.format===1027,b.type),Ce&&(Se?n.texStorage2D(e.TEXTURE_2D,1,de,V.width,V.height):n.texImage2D(e.TEXTURE_2D,0,de,V.width,V.height,0,W,re,null));else if(b.isDataTexture)if(ge.length>0){Se&&Ce&&n.texStorage2D(e.TEXTURE_2D,Ye,de,ge[0].width,ge[0].height);for(let Me=0,Ze=ge.length;Me<Ze;Me++)he=ge[Me],Se?Be&&n.texSubImage2D(e.TEXTURE_2D,Me,0,0,he.width,he.height,W,re,he.data):n.texImage2D(e.TEXTURE_2D,Me,de,he.width,he.height,0,W,re,he.data);b.generateMipmaps=!1}else Se?(Ce&&n.texStorage2D(e.TEXTURE_2D,Ye,de,V.width,V.height),Be&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,V.width,V.height,W,re,V.data)):n.texImage2D(e.TEXTURE_2D,0,de,V.width,V.height,0,W,re,V.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&Ce&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,de,ge[0].width,ge[0].height,V.depth);for(let Me=0,Ze=ge.length;Me<Ze;Me++)if(he=ge[Me],b.format!==1023)if(W!==null)if(Se){if(Be)if(b.layerUpdates.size>0){let Xe=Wl(he.width,he.height,b.format,b.type);for(let lt of b.layerUpdates){let _e=he.data.subarray(lt*Xe/he.data.BYTES_PER_ELEMENT,(lt+1)*Xe/he.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,lt,he.width,he.height,1,W,_e)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,V.depth,W,he.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Me,de,he.width,he.height,V.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Be&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,V.depth,W,re,he.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Me,de,he.width,he.height,V.depth,0,W,re,he.data)}else{Se&&Ce&&n.texStorage2D(e.TEXTURE_2D,Ye,de,ge[0].width,ge[0].height);for(let Me=0,Ze=ge.length;Me<Ze;Me++)he=ge[Me],b.format!==1023?W!==null?Se?Be&&n.compressedTexSubImage2D(e.TEXTURE_2D,Me,0,0,he.width,he.height,W,he.data):n.compressedTexImage2D(e.TEXTURE_2D,Me,de,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Be&&n.texSubImage2D(e.TEXTURE_2D,Me,0,0,he.width,he.height,W,re,he.data):n.texImage2D(e.TEXTURE_2D,Me,de,he.width,he.height,0,W,re,he.data)}else if(b.isDataArrayTexture)if(Se){if(Ce&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,de,V.width,V.height,V.depth),Be)if(b.layerUpdates.size>0){let Me=Wl(V.width,V.height,b.format,b.type);for(let Ze of b.layerUpdates){let Xe=V.data.subarray(Ze*Me/V.data.BYTES_PER_ELEMENT,(Ze+1)*Me/V.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ze,V.width,V.height,1,W,re,Xe)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,W,re,V.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,de,V.width,V.height,V.depth,0,W,re,V.data);else if(b.isData3DTexture)Se?(Ce&&n.texStorage3D(e.TEXTURE_3D,Ye,de,V.width,V.height,V.depth),Be&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,W,re,V.data)):n.texImage3D(e.TEXTURE_3D,0,de,V.width,V.height,V.depth,0,W,re,V.data);else if(b.isFramebufferTexture){if(Ce)if(Se)n.texStorage2D(e.TEXTURE_2D,Ye,de,V.width,V.height);else{let Me=V.width,Ze=V.height;for(let Xe=0;Xe<Ye;Xe++)n.texImage2D(e.TEXTURE_2D,Xe,de,Me,Ze,0,W,re,null),Me>>=1,Ze>>=1}}else if(ge.length>0){if(Se&&Ce){let Me=ee(ge[0]);n.texStorage2D(e.TEXTURE_2D,Ye,de,Me.width,Me.height)}for(let Me=0,Ze=ge.length;Me<Ze;Me++)he=ge[Me],Se?Be&&n.texSubImage2D(e.TEXTURE_2D,Me,0,0,W,re,he):n.texImage2D(e.TEXTURE_2D,Me,de,W,re,he);b.generateMipmaps=!1}else if(Se){if(Ce){let Me=ee(V);n.texStorage2D(e.TEXTURE_2D,Ye,de,Me.width,Me.height)}Be&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,W,re,V)}else n.texImage2D(e.TEXTURE_2D,0,de,W,re,V);f(b)&&_(z),M.__version=U.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ne(R,b,w,z,I,U){let M=a.convert(w.format,w.colorSpace),P=a.convert(w.type),D=m(w.internalFormat,M,P,w.colorSpace),Y=i.get(b),V=i.get(w);if(V.__renderTarget=b,!Y.__hasExternalTextures){let W=Math.max(1,b.width>>U),re=Math.max(1,b.height>>U);I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?n.texImage3D(I,U,D,W,re,b.depth,0,M,P,null):n.texImage2D(I,U,D,W,re,0,M,P,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),ve(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,I,V.__webglTexture,0,pe(b)):(I===e.TEXTURE_2D||I>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,z,I,V.__webglTexture,U),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(R,b,w){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){let z=b.depthTexture,I=z&&z.isDepthTexture?z.type:null,U=T(b.stencilBuffer,I),M=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,P=pe(b);ve(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P,U,b.width,b.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,P,U,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,U,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,M,e.RENDERBUFFER,R)}else{let z=b.textures;for(let I=0;I<z.length;I++){let U=z[I],M=a.convert(U.format,U.colorSpace),P=a.convert(U.type),D=m(U.internalFormat,M,P,U.colorSpace),Y=pe(b);w&&ve(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,D,b.width,b.height):ve(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Y,D,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,D,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(R){let b=i.get(R),w=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),z){let I=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,z.removeEventListener("dispose",I)};z.addEventListener("dispose",I),b.__depthDisposeCallback=I}b.__boundDepthTexture=z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(w)throw Error("target.depthTexture not supported in Cube render targets");(function(z,I){if(I&&I.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,z),!I.depthTexture||!I.depthTexture.isDepthTexture)throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=i.get(I.depthTexture);U.__renderTarget=I,U.__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),G(I.depthTexture,0);let M=U.__webglTexture,P=pe(I);if(I.depthTexture.format===1026)ve(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,M,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,M,0);else{if(I.depthTexture.format!==1027)throw Error("Unknown depthTexture format");ve(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,M,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,M,0)}})(b.__webglFramebuffer,R)}else if(w){b.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[z]),b.__webglDepthbuffer[z]===void 0)b.__webglDepthbuffer[z]=e.createRenderbuffer(),ie(b.__webglDepthbuffer[z],R,!1);else{let I=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,U),e.framebufferRenderbuffer(e.FRAMEBUFFER,I,e.RENDERBUFFER,U)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ie(b.__webglDepthbuffer,R,!1);else{let z=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,I=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,I),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,I)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let te=[],le=[];function pe(R){return Math.min(r.maxSamples,R.samples)}function ve(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(R,b){let{colorSpace:w,format:z,type:I}=R;return R.isCompressedTexture===!0||R.isVideoTexture===!0||w!=="srgb-linear"&&w!==""&&(qe.getTransfer(w)==="srgb"?z===1023&&I===1009||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",w)),b}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=k;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),k+=1,R},this.resetTextureUnits=function(){k=0},this.setTexture2D=G,this.setTexture2DArray=function(R,b){let w=i.get(R);R.version>0&&w.__version!==R.version?Z(w,R,b):n.bindTexture(e.TEXTURE_2D_ARRAY,w.__webglTexture,e.TEXTURE0+b)},this.setTexture3D=function(R,b){let w=i.get(R);R.version>0&&w.__version!==R.version?Z(w,R,b):n.bindTexture(e.TEXTURE_3D,w.__webglTexture,e.TEXTURE0+b)},this.setTextureCube=function(R,b){let w=i.get(R);R.version>0&&w.__version!==R.version?function(z,I,U){if(I.image.length!==6)return;let M=J(z,I),P=I.source;n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+U);let D=i.get(P);if(P.version!==D.__version||M===!0){n.activeTexture(e.TEXTURE0+U);let Y=qe.getPrimaries(qe.workingColorSpace),V=I.colorSpace===""?null:qe.getPrimaries(I.colorSpace),W=I.colorSpace===""||Y===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let re=I.isCompressedTexture||I.image[0].isCompressedTexture,he=I.image[0]&&I.image[0].isDataTexture,de=[];for(let _e=0;_e<6;_e++)de[_e]=re||he?he?I.image[_e].image:I.image[_e]:v(I.image[_e],!0,r.maxCubemapSize),de[_e]=Ee(I,de[_e]);let ge=de[0],Se=a.convert(I.format,I.colorSpace),Ce=a.convert(I.type),Be=m(I.internalFormat,Se,Ce,I.colorSpace),Ye=I.isVideoTexture!==!0,Me=D.__version===void 0||M===!0,Ze=P.dataReady,Xe,lt=C(I,ge);if(B(e.TEXTURE_CUBE_MAP,I),re){Ye&&Me&&n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Be,ge.width,ge.height);for(let _e=0;_e<6;_e++){Xe=de[_e].mipmaps;for(let nt=0;nt<Xe.length;nt++){let Je=Xe[nt];I.format!==1023?Se!==null?Ye?Ze&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Je.width,Je.height,Se,Je.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,Be,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Je.width,Je.height,Se,Ce,Je.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,Be,Je.width,Je.height,0,Se,Ce,Je.data)}}}else{if(Xe=I.mipmaps,Ye&&Me){Xe.length>0&&lt++;let _e=ee(de[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Be,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(he){Ye?Ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de[_e].width,de[_e].height,Se,Ce,de[_e].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Be,de[_e].width,de[_e].height,0,Se,Ce,de[_e].data);for(let nt=0;nt<Xe.length;nt++){let Je=Xe[nt].image[_e].image;Ye?Ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,Je.width,Je.height,Se,Ce,Je.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,Be,Je.width,Je.height,0,Se,Ce,Je.data)}}else{Ye?Ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Se,Ce,de[_e]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Be,Se,Ce,de[_e]);for(let nt=0;nt<Xe.length;nt++){let Je=Xe[nt];Ye?Ze&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,Se,Ce,Je.image[_e]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,Be,Se,Ce,Je.image[_e])}}}f(I)&&_(e.TEXTURE_CUBE_MAP),D.__version=P.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}(w,R,b):n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+b)},this.rebindTextures=function(R,b,w){let z=i.get(R);b!==void 0&&ne(z.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),w!==void 0&&me(R)},this.setupRenderTarget=function(R){let b=R.texture,w=i.get(R),z=i.get(b);R.addEventListener("dispose",L);let I=R.textures,U=R.isWebGLCubeRenderTarget===!0,M=I.length>1;if(M||(z.__webglTexture===void 0&&(z.__webglTexture=e.createTexture()),z.__version=b.version,s.memory.textures++),U){w.__webglFramebuffer=[];for(let P=0;P<6;P++)if(b.mipmaps&&b.mipmaps.length>0){w.__webglFramebuffer[P]=[];for(let D=0;D<b.mipmaps.length;D++)w.__webglFramebuffer[P][D]=e.createFramebuffer()}else w.__webglFramebuffer[P]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){w.__webglFramebuffer=[];for(let P=0;P<b.mipmaps.length;P++)w.__webglFramebuffer[P]=e.createFramebuffer()}else w.__webglFramebuffer=e.createFramebuffer();if(M)for(let P=0,D=I.length;P<D;P++){let Y=i.get(I[P]);Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&ve(R)===!1){w.__webglMultisampledFramebuffer=e.createFramebuffer(),w.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let P=0;P<I.length;P++){let D=I[P];w.__webglColorRenderbuffer[P]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w.__webglColorRenderbuffer[P]);let Y=a.convert(D.format,D.colorSpace),V=a.convert(D.type),W=m(D.internalFormat,Y,V,D.colorSpace,R.isXRRenderTarget===!0),re=pe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,re,W,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.RENDERBUFFER,w.__webglColorRenderbuffer[P])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(w.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(w.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(U){n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),B(e.TEXTURE_CUBE_MAP,b);for(let P=0;P<6;P++)if(b.mipmaps&&b.mipmaps.length>0)for(let D=0;D<b.mipmaps.length;D++)ne(w.__webglFramebuffer[P][D],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,D);else ne(w.__webglFramebuffer[P],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);f(b)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(M){for(let P=0,D=I.length;P<D;P++){let Y=I[P],V=i.get(Y);n.bindTexture(e.TEXTURE_2D,V.__webglTexture),B(e.TEXTURE_2D,Y),ne(w.__webglFramebuffer,R,Y,e.COLOR_ATTACHMENT0+P,e.TEXTURE_2D,0),f(Y)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let P=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(P,z.__webglTexture),B(P,b),b.mipmaps&&b.mipmaps.length>0)for(let D=0;D<b.mipmaps.length;D++)ne(w.__webglFramebuffer[D],R,b,e.COLOR_ATTACHMENT0,P,D);else ne(w.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,P,0);f(b)&&_(P),n.unbindTexture()}R.depthBuffer&&me(R)},this.updateRenderTargetMipmap=function(R){let b=R.textures;for(let w=0,z=b.length;w<z;w++){let I=b[w];if(f(I)){let U=y(R),M=i.get(I).__webglTexture;n.bindTexture(U,M),_(U),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(ve(R)===!1){let{textures:b,width:w,height:z}=R,I=e.COLOR_BUFFER_BIT,U=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,M=i.get(R),P=b.length>1;if(P)for(let D=0;D<b.length;D++)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let D=0;D<b.length;D++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=e.STENCIL_BUFFER_BIT)),P){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,M.__webglColorRenderbuffer[D]);let Y=i.get(b[D]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Y,0)}e.blitFramebuffer(0,0,w,z,0,0,w,z,I,e.NEAREST),l===!0&&(te.length=0,le.length=0,te.push(e.COLOR_ATTACHMENT0+D),R.depthBuffer&&R.resolveDepthBuffer===!1&&(te.push(U),le.push(U),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),P)for(let D=0;D<b.length;D++){n.bindFramebuffer(e.FRAMEBUFFER,M.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,M.__webglColorRenderbuffer[D]);let Y=i.get(b[D]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.TEXTURE_2D,Y,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ve}function Sd(e,t){return{convert:function(n,i=""){let r,a=qe.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a==="srgb"){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===35840||n===35841||n===35842||n===35843){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===36196||n===37492||n===37496){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(n===36196||n===37492)return a==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(n===37808)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===36492||n===36494||n===36495){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(n===36492)return a==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===36284||n===36285||n===36286){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===1020?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}}}class wc extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class mt extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var bd={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,n),f=this._getHandJoint(l,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,p=0.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ac{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Pt;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rc extends ri{constructor(e,t){super();let n=this,i=null,r=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,g=new Ac,v=t.getContextAttributes(),f=null,_=null,y=[],m=[],T=new ae,C=null,A=new zt;A.viewport=new at;let L=new zt;L.viewport=new at;let j=[A,L],k=new wc,G=null,X=null;function F(te){let le=m.indexOf(te.inputSource);if(le===-1)return;let pe=y[le];pe!==void 0&&(pe.update(te.inputSource,te.frame,l||a),pe.dispatchEvent({type:te.type,data:te.inputSource}))}function Q(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",B);for(let te=0;te<y.length;te++){let le=m[te];le!==null&&(m[te]=null,y[te].disconnect(le))}G=null,X=null,g.reset(),e.setRenderTarget(f),u=null,d=null,h=null,i=null,_=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function B(te){for(let le=0;le<te.removed.length;le++){let pe=te.removed[le],ve=m.indexOf(pe);ve>=0&&(m[ve]=null,y[ve].disconnect(pe))}for(let le=0;le<te.added.length;le++){let pe=te.added[le],ve=m.indexOf(pe);if(ve===-1){for(let ee=0;ee<y.length;ee++){if(ee>=m.length){m.push(pe),ve=ee;break}if(m[ee]===null){m[ee]=pe,ve=ee;break}}if(ve===-1)break}let Ee=y[ve];Ee&&Ee.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let le=y[te];return le===void 0&&(le=new da,y[te]=le),le.getTargetRaySpace()},this.getControllerGrip=function(te){let le=y[te];return le===void 0&&(le=new da,y[te]=le),le.getGripSpace()},this.getHand=function(te){let le=y[te];return le===void 0&&(le=new da,y[te]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){s=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Fn(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let le=null,pe=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?1027:1026,pe=v.stencil?1020:1014);let Ee={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(Ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Fn(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Ks(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(s),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let J=new E,Z=new E;function ne(te,le){le===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(le.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let{near:le,far:pe}=te;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),k.near=L.near=A.near=le,k.far=L.far=A.far=pe,G===k.near&&X===k.far||(i.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,X=k.far),A.layers.mask=2|te.layers.mask,L.layers.mask=4|te.layers.mask,k.layers.mask=A.layers.mask|L.layers.mask;let ve=te.parent,Ee=k.cameras;ne(k,ve);for(let ee=0;ee<Ee.length;ee++)ne(Ee[ee],ve);Ee.length===2?function(ee,R,b){J.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(b.matrixWorld);let w=J.distanceTo(Z),z=R.projectionMatrix.elements,I=b.projectionMatrix.elements,U=z[14]/(z[10]-1),M=z[14]/(z[10]+1),P=(z[9]+1)/z[5],D=(z[9]-1)/z[5],Y=(z[8]-1)/z[0],V=(I[8]+1)/I[0],W=U*Y,re=U*V,he=w/(-Y+V),de=he*-Y;if(R.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(de),ee.translateZ(he),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),z[10]===-1)ee.projectionMatrix.copy(R.projectionMatrix),ee.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let ge=U+he,Se=M+he,Ce=W-de,Be=re+(w-de),Ye=P*M/Se*ge,Me=D*M/Se*ge;ee.projectionMatrix.makePerspective(Ce,Be,Ye,Me,ge,Se),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}(k,A,L):k.projectionMatrix.copy(A.projectionMatrix),function(ee,R,b){b===null?ee.matrix.copy(R.matrixWorld):(ee.matrix.copy(b.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(R.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(R.projectionMatrix),ee.projectionMatrixInverse.copy(R.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=2*zs*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}(te,k,ve)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||u!==null)return o},this.setFoveation=function(te){o=te,d!==null&&(d.fixedFoveation=te),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)};let ie=null,me=new fc;me.setAnimationLoop(function(te,le){if(c=le.getViewerPose(l||a),p=le,c!==null){let pe=c.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let ve=!1;pe.length!==k.cameras.length&&(k.cameras.length=0,ve=!0);for(let ee=0;ee<pe.length;ee++){let R=pe[ee],b=null;if(u!==null)b=u.getViewport(R);else{let z=h.getViewSubImage(d,R);b=z.viewport,ee===0&&(e.setRenderTargetTextures(_,z.colorTexture,d.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(_))}let w=j[ee];w===void 0&&(w=new zt,w.layers.enable(ee),w.viewport=new at,j[ee]=w),w.matrix.fromArray(R.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(R.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(b.x,b.y,b.width,b.height),ee===0&&(k.matrix.copy(w.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ve===!0&&k.cameras.push(w)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){let ee=h.getDepthInformation(pe[0]);ee&&ee.isValid&&ee.texture&&g.init(e,ee,i.renderState)}}for(let pe=0;pe<y.length;pe++){let ve=m[pe],Ee=y[pe];ve!==null&&Ee!==void 0&&Ee.update(ve,le,l||a)}ie&&ie(te,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}),this.setAnimationLoop=function(te){ie=te},this.dispose=function(){}}}var ti=new on,Ed=new Ue;function Td(e,t){function n(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,n(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,n(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,n(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,n(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,n(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,n(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,n(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=t.get(a),{envMap:o,envMapRotation:l}=s;o&&(r.envMap.value=o,ti.copy(l),ti.x*=-1,ti.y*=-1,ti.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),r.envMapRotation.value.setFromMatrix4(Ed.makeRotationFromEuler(ti)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,n(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,n(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,uc(e)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(r,a)):a.isMeshPhongMaterial?(i(r,a),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,0.0001)}(r,a)):a.isMeshStandardMaterial?(i(r,a),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(r,a),a.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,c.specularIntensityMapTransform))}(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),function(c,h){let d=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,n(h.map,c.mapTransform))}(r,a),a.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(r,a)):a.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=0.5*u,h.map&&(c.map.value=h.map,n(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,n(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,a,s,o):a.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,n(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,n(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function wd(e,t,n,i){let r={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,g){let v=d.value,f=u+"_"+p;if(g[f]===void 0)return g[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let _=g[f];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return g[f]=v,!0}else if(_.equals(v)===!1)return _.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=s.indexOf(u.__bindingPointIndex);s.splice(p,1),e.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&(function(f){let _=f.uniforms,y=0,m=16;for(let C=0,A=_.length;C<A;C++){let L=Array.isArray(_[C])?_[C]:[_[C]];for(let j=0,k=L.length;j<k;j++){let G=L[j],X=Array.isArray(G.value)?G.value:[G.value];for(let F=0,Q=X.length;F<Q;F++){let B=c(X[F]),J=y%m,Z=J%B.boundary,ne=J+Z;y+=Z,ne!==0&&m-ne<B.storage&&(y+=m-ne),G.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=B.storage}}}let T=y%m;T>0&&(y+=m-T),f.__size=y,f.__cache={}}(d),p=function(f){let _=function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();f.__bindingPointIndex=_;let y=e.createBuffer(),{__size:m,usage:T}=f;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,m,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,y),y}(d),r[d.id]=p,d.addEventListener("dispose",h));let g=u.program;i.updateUBOMapping(d,g);let v=t.render.frame;a[d.id]!==v&&(function(f){let _=r[f.id],{uniforms:y,__cache:m}=f;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let T=0,C=y.length;T<C;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let L=0,j=A.length;L<j;L++){let k=A[L];if(l(k,T,L,m)===!0){let G=k.__offset,X=Array.isArray(k.value)?k.value:[k.value],F=0;for(let Q=0;Q<X.length;Q++){let B=X[Q],J=c(B);typeof B=="number"||typeof B=="boolean"?(k.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,G+F,k.__data)):B.isMatrix3?(k.__data[0]=B.elements[0],k.__data[1]=B.elements[1],k.__data[2]=B.elements[2],k.__data[3]=0,k.__data[4]=B.elements[3],k.__data[5]=B.elements[4],k.__data[6]=B.elements[5],k.__data[7]=0,k.__data[8]=B.elements[6],k.__data[9]=B.elements[7],k.__data[10]=B.elements[8],k.__data[11]=0):(B.toArray(k.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,G,k.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(d),a[d.id]=v)},dispose:function(){for(let d in r)e.deleteBuffer(r[d]);s=[],r={},a={}}}}class $s{constructor(e={}){let{canvas:t=Dh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e,u;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),g=new Int32Array(4),v=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let m=this,T=!1,C=0,A=0,L=null,j=-1,k=null,G=new at,X=new at,F=null,Q=new Pe(0),B=0,{width:J,height:Z}=t,ne=1,ie=null,me=null,te=new at(0,0,J,Z),le=new at(0,0,J,Z),pe=!1,ve=new gr,Ee=!1,ee=!1,R=new Ue,b=new Ue,w=new E,z=new at,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function M(){return L===null?ne:1}let P,D,Y,V,W,re,he,de,ge,Se,Ce,Be,Ye,Me,Ze,Xe,lt,_e,nt,Je,pi,Xt,dn,Xn,N=n;function jn(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:i,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Fo,!1),t.addEventListener("webglcontextrestored",Bo,!1),t.addEventListener("webglcontextcreationerror",Ho,!1),N===null){if(N=jn("webgl2",S),N===null)throw jn("webgl2")?Error("Error creating WebGL context with your selected attributes."):Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}function Zi(){P=new ou(N),P.init(),Xt=new Sd(N,P),D=new iu(N,P,e,Xt),Y=new xd(N,P),D.reverseDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),V=new hu(N),W=new hd,re=new Md(N,P,Y,W,D,Xt,V),he=new au(m),de=new su(m),ge=new Jh(N),dn=new tu(N,ge),Se=new lu(N,ge,V,dn),Ce=new du(N,Se,ge,V),nt=new uu(N,D,re),Xe=new ru(W),Be=new cd(m,he,de,P,D,dn,Xe),Ye=new Td(m,W),Me=new dd,Ze=new vd(P),_e=new eu(m,he,de,Y,Ce,u,o),lt=new yd(m,Ce,D),Xn=new wd(N,V,D,Y),Je=new nu(N,P,V),pi=new cu(N,P,V),V.programs=Be.programs,m.capabilities=D,m.extensions=P,m.properties=W,m.renderLists=Me,m.shadowMap=lt,m.state=Y,m.info=V}Zi();let xt=new Rc(m,N);function Fo(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Bo(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=V.autoReset,O=lt.enabled,q=lt.autoUpdate,K=lt.needsUpdate,H=lt.type;Zi(),V.autoReset=S,lt.enabled=O,lt.autoUpdate=q,lt.needsUpdate=K,lt.type=H}function Ho(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Go(S){let O=S.target;O.removeEventListener("dispose",Go),function(q){(function(K){let H=W.get(K).programs;H!==void 0&&(H.forEach(function(se){Be.releaseProgram(se)}),K.isShaderMaterial&&Be.releaseShaderCache(K))})(q),W.remove(q)}(O)}function Vo(S,O,q){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,Ir(S,O,q),S.side=0,S.needsUpdate=!0,Ir(S,O,q),S.side=2):Ir(S,O,q)}this.xr=xt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=P.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=P.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(S){S!==void 0&&(ne=S,this.setSize(J,Z,!1))},this.getSize=function(S){return S.set(J,Z)},this.setSize=function(S,O,q=!0){xt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(J=S,Z=O,t.width=Math.floor(S*ne),t.height=Math.floor(O*ne),q===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O))},this.getDrawingBufferSize=function(S){return S.set(J*ne,Z*ne).floor()},this.setDrawingBufferSize=function(S,O,q){J=S,Z=O,ne=q,t.width=Math.floor(S*q),t.height=Math.floor(O*q),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(G)},this.getViewport=function(S){return S.copy(te)},this.setViewport=function(S,O,q,K){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,O,q,K),Y.viewport(G.copy(te).multiplyScalar(ne).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,O,q,K){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,O,q,K),Y.scissor(X.copy(le).multiplyScalar(ne).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){Y.setScissorTest(pe=S)},this.setOpaqueSort=function(S){ie=S},this.setTransparentSort=function(S){me=S},this.getClearColor=function(S){return S.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(S=!0,O=!0,q=!0){let K=0;if(S){let H=!1;if(L!==null){let se=L.texture.format;H=se===1033||se===1031||se===1029}if(H){let se=L.texture.type,fe=se===1009||se===1014||se===1012||se===1020||se===1017||se===1018,xe=_e.getClearColor(),we=_e.getClearAlpha(),{r:ke,g:Ne,b:Re}=xe;fe?(p[0]=ke,p[1]=Ne,p[2]=Re,p[3]=we,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=ke,g[1]=Ne,g[2]=Re,g[3]=we,N.clearBufferiv(N.COLOR,0,g))}else K|=N.COLOR_BUFFER_BIT}O&&(K|=N.DEPTH_BUFFER_BIT),q&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fo,!1),t.removeEventListener("webglcontextrestored",Bo,!1),t.removeEventListener("webglcontextcreationerror",Ho,!1),Me.dispose(),Ze.dispose(),W.dispose(),he.dispose(),de.dispose(),Ce.dispose(),dn.dispose(),Xn.dispose(),Be.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Wo),xt.removeEventListener("sessionend",Xo),qn.stop()},this.renderBufferDirect=function(S,O,q,K,H,se){O===null&&(O=I);let fe=H.isMesh&&H.matrixWorld.determinant()<0,xe=function(We,Rt,St,Fe,Ie){Rt.isScene!==!0&&(Rt=I),re.resetTextureUnits();let jt=Rt.fog,qa=Fe.isMeshStandardMaterial?Rt.environment:null,Ki=L===null?m.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:"srgb-linear",fi=(Fe.isMeshStandardMaterial?de:he).get(Fe.envMap||qa),Ya=Fe.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,Za=!!St.attributes.tangent&&(!!Fe.normalMap||Fe.anisotropy>0),Ka=!!St.morphAttributes.position,Cn=!!St.morphAttributes.normal,Lh=!!St.morphAttributes.color,$o=0;Fe.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||($o=m.toneMapping));let Jo=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,kh=Jo!==void 0?Jo.length:0,Ge=W.get(Fe),zh=f.state.lights;if(Ee===!0&&(ee===!0||We!==k)){let Bt=We===k&&Fe.id===j;Xe.setState(Fe,We,Bt)}let qt=!1;Fe.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==zh.state.version||Ge.outputColorSpace!==Ki||Ie.isBatchedMesh&&Ge.batching===!1?qt=!0:Ie.isBatchedMesh||Ge.batching!==!0?Ie.isBatchedMesh&&Ge.batchingColor===!0&&Ie.colorTexture===null||Ie.isBatchedMesh&&Ge.batchingColor===!1&&Ie.colorTexture!==null||Ie.isInstancedMesh&&Ge.instancing===!1?qt=!0:Ie.isInstancedMesh||Ge.instancing!==!0?Ie.isSkinnedMesh&&Ge.skinning===!1?qt=!0:Ie.isSkinnedMesh||Ge.skinning!==!0?Ie.isInstancedMesh&&Ge.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&Ge.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&Ge.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&Ge.instancingMorph===!1&&Ie.morphTexture!==null||Ge.envMap!==fi||Fe.fog===!0&&Ge.fog!==jt?qt=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===Xe.numPlanes&&Ge.numIntersection===Xe.numIntersection?(Ge.vertexAlphas!==Ya||Ge.vertexTangents!==Za||Ge.morphTargets!==Ka||Ge.morphNormals!==Cn||Ge.morphColors!==Lh||Ge.toneMapping!==$o||Ge.morphTargetsCount!==kh)&&(qt=!0):qt=!0:qt=!0:qt=!0:qt=!0:(qt=!0,Ge.__version=Fe.version);let Yn=Ge.currentProgram;qt===!0&&(Yn=Ir(Fe,Rt,Ie));let Qo=!1,$i=!1,$a=!1,ut=Yn.getUniforms(),In=Ge.uniforms;if(Y.useProgram(Yn.program)&&(Qo=!0,$i=!0,$a=!0),Fe.id!==j&&(j=Fe.id,$i=!0),Qo||k!==We){Y.buffers.depth.getReversed()?(R.copy(We.projectionMatrix),function(Zn){let rt=Zn.elements;rt[2]=0.5*rt[2]+0.5*rt[3],rt[6]=0.5*rt[6]+0.5*rt[7],rt[10]=0.5*rt[10]+0.5*rt[11],rt[14]=0.5*rt[14]+0.5*rt[15]}(R),function(Zn){let rt=Zn.elements;rt[11]===-1?(rt[10]=-rt[10]-1,rt[14]=-rt[14]):(rt[10]=-rt[10],rt[14]=1-rt[14])}(R),ut.setValue(N,"projectionMatrix",R)):ut.setValue(N,"projectionMatrix",We.projectionMatrix),ut.setValue(N,"viewMatrix",We.matrixWorldInverse);let Bt=ut.map.cameraPosition;Bt!==void 0&&Bt.setValue(N,w.setFromMatrixPosition(We.matrixWorld)),D.logarithmicDepthBuffer&&ut.setValue(N,"logDepthBufFC",2/(Math.log(We.far+1)/Math.LN2)),(Fe.isMeshPhongMaterial||Fe.isMeshToonMaterial||Fe.isMeshLambertMaterial||Fe.isMeshBasicMaterial||Fe.isMeshStandardMaterial||Fe.isShaderMaterial)&&ut.setValue(N,"isOrthographic",We.isOrthographicCamera===!0),k!==We&&(k=We,$i=!0,$a=!0)}if(Ie.isSkinnedMesh){ut.setOptional(N,Ie,"bindMatrix"),ut.setOptional(N,Ie,"bindMatrixInverse");let Bt=Ie.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ut.setValue(N,"boneTexture",Bt.boneTexture,re))}Ie.isBatchedMesh&&(ut.setOptional(N,Ie,"batchingTexture"),ut.setValue(N,"batchingTexture",Ie._matricesTexture,re),ut.setOptional(N,Ie,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",Ie._indirectTexture,re),ut.setOptional(N,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&ut.setValue(N,"batchingColorTexture",Ie._colorsTexture,re));let Ja=St.morphAttributes;Ja.position===void 0&&Ja.normal===void 0&&Ja.color===void 0||nt.update(Ie,St,Yn),($i||Ge.receiveShadow!==Ie.receiveShadow)&&(Ge.receiveShadow=Ie.receiveShadow,ut.setValue(N,"receiveShadow",Ie.receiveShadow)),Fe.isMeshGouraudMaterial&&Fe.envMap!==null&&(In.envMap.value=fi,In.flipEnvMap.value=fi.isCubeTexture&&fi.isRenderTargetTexture===!1?-1:1),Fe.isMeshStandardMaterial&&Fe.envMap===null&&Rt.environment!==null&&(In.envMapIntensity.value=Rt.environmentIntensity),$i&&(ut.setValue(N,"toneMappingExposure",m.toneMappingExposure),Ge.needsLights&&(Yt=$a,(nn=In).ambientLightColor.needsUpdate=Yt,nn.lightProbe.needsUpdate=Yt,nn.directionalLights.needsUpdate=Yt,nn.directionalLightShadows.needsUpdate=Yt,nn.pointLights.needsUpdate=Yt,nn.pointLightShadows.needsUpdate=Yt,nn.spotLights.needsUpdate=Yt,nn.spotLightShadows.needsUpdate=Yt,nn.rectAreaLights.needsUpdate=Yt,nn.hemisphereLights.needsUpdate=Yt),jt&&Fe.fog===!0&&Ye.refreshFogUniforms(In,jt),Ye.refreshMaterialUniforms(In,Fe,ne,Z,f.state.transmissionRenderTarget[We.id]),cr.upload(N,Zo(Ge),In,re));var nn,Yt;if(Fe.isShaderMaterial&&Fe.uniformsNeedUpdate===!0&&(cr.upload(N,Zo(Ge),In,re),Fe.uniformsNeedUpdate=!1),Fe.isSpriteMaterial&&ut.setValue(N,"center",Ie.center),ut.setValue(N,"modelViewMatrix",Ie.modelViewMatrix),ut.setValue(N,"normalMatrix",Ie.normalMatrix),ut.setValue(N,"modelMatrix",Ie.matrixWorld),Fe.isShaderMaterial||Fe.isRawShaderMaterial){let Bt=Fe.uniformsGroups;for(let Zn=0,rt=Bt.length;Zn<rt;Zn++){let el=Bt[Zn];Xn.update(el,Yn),Xn.bind(el,Yn)}}return Yn}(S,O,q,K,H);Y.setMaterial(K,fe);let we=q.index,ke=1;if(K.wireframe===!0){if(we=Se.getWireframeAttribute(q),we===void 0)return;ke=2}let Ne=q.drawRange,Re=q.attributes.position,He=Ne.start*ke,ct=(Ne.start+Ne.count)*ke;se!==null&&(He=Math.max(He,se.start*ke),ct=Math.min(ct,(se.start+se.count)*ke)),we!==null?(He=Math.max(He,0),ct=Math.min(ct,we.count)):Re!=null&&(He=Math.max(He,0),ct=Math.min(ct,Re.count));let tt=ct-He;if(tt<0||tt===1/0)return;let ft;dn.setup(H,K,xe,q,we);let it=Je;if(we!==null&&(ft=ge.get(we),it=pi,it.setIndex(ft)),H.isMesh)K.wireframe===!0?(Y.setLineWidth(K.wireframeLinewidth*M()),it.setMode(N.LINES)):it.setMode(N.TRIANGLES);else if(H.isLine){let We=K.linewidth;We===void 0&&(We=1),Y.setLineWidth(We*M()),H.isLineSegments?it.setMode(N.LINES):H.isLineLoop?it.setMode(N.LINE_LOOP):it.setMode(N.LINE_STRIP)}else H.isPoints?it.setMode(N.POINTS):H.isSprite&&it.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)it.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))it.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let{_multiDrawStarts:We,_multiDrawCounts:Rt,_multiDrawCount:St}=H,Fe=we?ge.get(we).bytesPerElement:1,Ie=W.get(K).currentProgram.getUniforms();for(let jt=0;jt<St;jt++)Ie.setValue(N,"_gl_DrawID",jt),it.render(We[jt]/Fe,Rt[jt])}else if(H.isInstancedMesh)it.renderInstances(He,tt,H.count);else if(q.isInstancedBufferGeometry){let We=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,We);it.renderInstances(He,tt,Rt)}else it.render(He,tt)},this.compile=function(S,O,q=null){q===null&&(q=S),f=Ze.get(q),f.init(O),y.push(f),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),S!==q&&S.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let K=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let se=H.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let xe=se[fe];Vo(xe,q,H),K.add(xe)}else Vo(se,q,H),K.add(se)}),y.pop(),f=null,K},this.compileAsync=function(S,O,q=null){let K=this.compile(S,O,q);return new Promise((H)=>{function se(){K.forEach(function(fe){W.get(fe).currentProgram.isReady()&&K.delete(fe)}),K.size!==0?setTimeout(se,10):H(S)}P.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Xa=null;function Wo(){qn.stop()}function Xo(){qn.start()}let qn=new fc;function ja(S,O,q,K){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ve.intersectsSprite(S)){K&&z.setFromMatrixPosition(S.matrixWorld).applyMatrix4(b);let se=Ce.update(S),fe=S.material;fe.visible&&v.push(S,se,fe,q,z.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ve.intersectsObject(S))){let se=Ce.update(S),fe=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),z.copy(S.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),z.copy(se.boundingSphere.center)),z.applyMatrix4(S.matrixWorld).applyMatrix4(b)),Array.isArray(fe)){let xe=se.groups;for(let we=0,ke=xe.length;we<ke;we++){let Ne=xe[we],Re=fe[Ne.materialIndex];Re&&Re.visible&&v.push(S,se,Re,q,z.z,Ne)}}else fe.visible&&v.push(S,se,fe,q,z.z,null)}}let H=S.children;for(let se=0,fe=H.length;se<fe;se++)ja(H[se],O,q,K)}function jo(S,O,q,K){let{opaque:H,transmissive:se,transparent:fe}=S;f.setupLightsView(q),Ee===!0&&Xe.setGlobalState(m.clippingPlanes,q),K&&Y.viewport(G.copy(K)),H.length>0&&Cr(H,O,q),se.length>0&&Cr(se,O,q),fe.length>0&&Cr(fe,O,q),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function qo(S,O,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new Fn(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let H=f.state.transmissionRenderTarget[K.id],se=K.viewport||G;H.setSize(se.z,se.w);let fe=m.getRenderTarget();m.setRenderTarget(H),m.getClearColor(Q),B=m.getClearAlpha(),B<1&&m.setClearColor(16777215,0.5),m.clear(),U&&_e.render(q);let xe=m.toneMapping;m.toneMapping=0;let we=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),Ee===!0&&Xe.setGlobalState(m.clippingPlanes,K),Cr(S,q,K),re.updateMultisampleRenderTarget(H),re.updateRenderTargetMipmap(H),P.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ne=0,Re=O.length;Ne<Re;Ne++){let He=O[Ne],{object:ct,geometry:tt,material:ft,group:it}=He;if(ft.side===2&&ct.layers.test(K.layers)){let We=ft.side;ft.side=1,ft.needsUpdate=!0,Yo(ct,q,K,tt,ft,it),ft.side=We,ft.needsUpdate=!0,ke=!0}}ke===!0&&(re.updateMultisampleRenderTarget(H),re.updateRenderTargetMipmap(H))}m.setRenderTarget(fe),m.setClearColor(Q,B),we!==void 0&&(K.viewport=we),m.toneMapping=xe}function Cr(S,O,q){let K=O.isScene===!0?O.overrideMaterial:null;for(let H=0,se=S.length;H<se;H++){let fe=S[H],{object:xe,geometry:we}=fe,ke=K===null?fe.material:K,Ne=fe.group;xe.layers.test(q.layers)&&Yo(xe,O,q,we,ke,Ne)}}function Yo(S,O,q,K,H,se){S.onBeforeRender(m,O,q,K,H,se),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(m,O,q,K,S,se),H.transparent===!0&&H.side===2&&H.forceSinglePass===!1?(H.side=1,H.needsUpdate=!0,m.renderBufferDirect(q,O,K,H,S,se),H.side=0,H.needsUpdate=!0,m.renderBufferDirect(q,O,K,H,S,se),H.side=2):m.renderBufferDirect(q,O,K,H,S,se),S.onAfterRender(m,O,q,K,H,se)}function Ir(S,O,q){O.isScene!==!0&&(O=I);let K=W.get(S),H=f.state.lights,se=f.state.shadowsArray,fe=H.state.version,xe=Be.getParameters(S,H.state,se,O,q),we=Be.getProgramCacheKey(xe),ke=K.programs;K.environment=S.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(S.isMeshStandardMaterial?de:he).get(S.envMap||K.environment),K.envMapRotation=K.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",Go),ke=new Map,K.programs=ke);let Ne=ke.get(we);if(Ne!==void 0){if(K.currentProgram===Ne&&K.lightsStateVersion===fe)return Ko(S,xe),Ne}else xe.uniforms=Be.getUniforms(S),S.onBeforeCompile(xe,m),Ne=Be.acquireProgram(xe,we),ke.set(we,Ne),K.uniforms=xe.uniforms;let Re=K.uniforms;return(S.isShaderMaterial||S.isRawShaderMaterial)&&S.clipping!==!0||(Re.clippingPlanes=Xe.uniform),Ko(S,xe),K.needsLights=function(He){return He.isMeshLambertMaterial||He.isMeshToonMaterial||He.isMeshPhongMaterial||He.isMeshStandardMaterial||He.isShadowMaterial||He.isShaderMaterial&&He.lights===!0}(S),K.lightsStateVersion=fe,K.needsLights&&(Re.ambientLightColor.value=H.state.ambient,Re.lightProbe.value=H.state.probe,Re.directionalLights.value=H.state.directional,Re.directionalLightShadows.value=H.state.directionalShadow,Re.spotLights.value=H.state.spot,Re.spotLightShadows.value=H.state.spotShadow,Re.rectAreaLights.value=H.state.rectArea,Re.ltc_1.value=H.state.rectAreaLTC1,Re.ltc_2.value=H.state.rectAreaLTC2,Re.pointLights.value=H.state.point,Re.pointLightShadows.value=H.state.pointShadow,Re.hemisphereLights.value=H.state.hemi,Re.directionalShadowMap.value=H.state.directionalShadowMap,Re.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Re.spotShadowMap.value=H.state.spotShadowMap,Re.spotLightMatrix.value=H.state.spotLightMatrix,Re.spotLightMap.value=H.state.spotLightMap,Re.pointShadowMap.value=H.state.pointShadowMap,Re.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=Ne,K.uniformsList=null,Ne}function Zo(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=cr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Ko(S,O){let q=W.get(S);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}qn.setAnimationLoop(function(S){Xa&&Xa(S)}),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(S){Xa=S,xt.setAnimationLoop(S),S===null?qn.stop():qn.start()},xt.addEventListener("sessionstart",Wo),xt.addEventListener("sessionend",Xo),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(O),O=xt.getCamera()),S.isScene===!0&&S.onBeforeRender(m,S,O,L),f=Ze.get(S,y.length),f.init(O),y.push(f),b.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ve.setFromProjectionMatrix(b),ee=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,ee),v=Me.get(S,_.length),v.init(),_.push(v),xt.enabled===!0&&xt.isPresenting===!0){let se=m.xr.getDepthSensingMesh();se!==null&&ja(se,O,-1/0,m.sortObjects)}ja(S,O,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(ie,me),U=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,U&&_e.addToRenderList(v,S),this.info.render.frame++,Ee===!0&&Xe.beginShadows();let q=f.state.shadowsArray;lt.render(q,S,O),Ee===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=v.opaque,H=v.transmissive;if(f.setupLights(),O.isArrayCamera){let se=O.cameras;if(H.length>0)for(let fe=0,xe=se.length;fe<xe;fe++)qo(K,H,S,se[fe]);U&&_e.render(S);for(let fe=0,xe=se.length;fe<xe;fe++){let we=se[fe];jo(v,S,we,we.viewport)}}else H.length>0&&qo(K,H,S,O),U&&_e.render(S),jo(v,S,O);L!==null&&(re.updateMultisampleRenderTarget(L),re.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(m,S,O),dn.resetDefaultState(),j=-1,k=null,y.pop(),y.length>0?(f=y[y.length-1],Ee===!0&&Xe.setGlobalState(m.clippingPlanes,f.state.camera)):f=null,_.pop(),v=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,O,q){W.get(S.texture).__webglTexture=O,W.get(S.depthTexture).__webglTexture=q;let K=W.get(S);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||P.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let q=W.get(S);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,q=0){L=S,C=O,A=q;let K=!0,H=null,se=!1,fe=!1;if(S){let xe=W.get(S);if(xe.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(xe.__webglFramebuffer===void 0)re.setupRenderTarget(S);else if(xe.__hasExternalTextures)re.rebindTextures(S,W.get(S.texture).__webglTexture,W.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ne=S.depthTexture;if(xe.__boundDepthTexture!==Ne){if(Ne!==null&&W.has(Ne)&&(S.width!==Ne.image.width||S.height!==Ne.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(fe=!0);let ke=W.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(H=Array.isArray(ke[O])?ke[O][q]:ke[O],se=!0):H=S.samples>0&&re.useMultisampledRTT(S)===!1?W.get(S).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[q]:ke,G.copy(S.viewport),X.copy(S.scissor),F=S.scissorTest}else G.copy(te).multiplyScalar(ne).floor(),X.copy(le).multiplyScalar(ne).floor(),F=pe;if(Y.bindFramebuffer(N.FRAMEBUFFER,H)&&K&&Y.drawBuffers(S,H),Y.viewport(G),Y.scissor(X),Y.setScissorTest(F),se){let xe=W.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,q)}else if(fe){let xe=W.get(S.texture),we=O||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,q||0,we)}j=-1},this.readRenderTargetPixels=function(S,O,q,K,H,se,fe){if(!S||!S.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=W.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){Y.bindFramebuffer(N.FRAMEBUFFER,xe);try{let we=S.texture,{format:ke,type:Ne}=we;if(!D.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");O>=0&&O<=S.width-K&&q>=0&&q<=S.height-H&&N.readPixels(O,q,K,H,Xt.convert(ke),Xt.convert(Ne),se)}finally{let we=L!==null?W.get(L).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,O,q,K,H,se,fe){if(!S||!S.isWebGLRenderTarget)throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=W.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){let we=S.texture,{format:ke,type:Ne}=we;if(!D.textureFormatReadable(ke))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-K&&q>=0&&q<=S.height-H){Y.bindFramebuffer(N.FRAMEBUFFER,xe);let Re=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Re),N.bufferData(N.PIXEL_PACK_BUFFER,se.byteLength,N.STREAM_READ),N.readPixels(O,q,K,H,Xt.convert(ke),Xt.convert(Ne),0);let He=L!==null?W.get(L).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,He);let ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(tt,ft,it){return new Promise(function(We,Rt){setTimeout(function St(){switch(tt.clientWaitSync(ft,tt.SYNC_FLUSH_COMMANDS_BIT,0)){case tt.WAIT_FAILED:Rt();break;case tt.TIMEOUT_EXPIRED:setTimeout(St,it);break;default:We()}},it)})}(N,ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Re),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,se),N.deleteBuffer(Re),N.deleteSync(ct),se}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,q=0){S.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let K=Math.pow(2,-q),H=Math.floor(S.image.width*K),se=Math.floor(S.image.height*K),fe=O!==null?O.x:0,xe=O!==null?O.y:0;re.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,fe,xe,H,se),Y.unbindTexture()},this.copyTextureToTexture=function(S,O,q=null,K=null,H=0){let se,fe,xe,we,ke,Ne,Re,He,ct;S.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,S=arguments[1],O=arguments[2],H=arguments[3]||0,q=null);let tt=S.isCompressedTexture?S.mipmaps[H]:S.image;q!==null?(se=q.max.x-q.min.x,fe=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,we=q.min.x,ke=q.min.y,Ne=q.isBox3?q.min.z:0):(se=tt.width,fe=tt.height,xe=tt.depth||1,we=0,ke=0,Ne=0),K!==null?(Re=K.x,He=K.y,ct=K.z):(Re=0,He=0,ct=0);let ft=Xt.convert(O.format),it=Xt.convert(O.type),We;O.isData3DTexture?(re.setTexture3D(O,0),We=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(re.setTexture2DArray(O,0),We=N.TEXTURE_2D_ARRAY):(re.setTexture2D(O,0),We=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let Rt=N.getParameter(N.UNPACK_ROW_LENGTH),St=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Fe=N.getParameter(N.UNPACK_SKIP_PIXELS),Ie=N.getParameter(N.UNPACK_SKIP_ROWS),jt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,we),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ne);let qa=S.isDataArrayTexture||S.isData3DTexture,Ki=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let fi=W.get(S),Ya=W.get(O),Za=W.get(fi.__renderTarget),Ka=W.get(Ya.__renderTarget);Y.bindFramebuffer(N.READ_FRAMEBUFFER,Za.__webglFramebuffer),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Cn=0;Cn<xe;Cn++)qa&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,W.get(S).__webglTexture,H,Ne+Cn),S.isDepthTexture?(Ki&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,W.get(O).__webglTexture,H,ct+Cn),N.blitFramebuffer(we,ke,se,fe,Re,He,se,fe,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ki?N.copyTexSubImage3D(We,H,Re,He,ct+Cn,we,ke,se,fe):N.copyTexSubImage2D(We,H,Re,He,ct+Cn,we,ke,se,fe);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ki?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(We,H,Re,He,ct,se,fe,xe,ft,it,tt.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(We,H,Re,He,ct,se,fe,xe,ft,tt.data):N.texSubImage3D(We,H,Re,He,ct,se,fe,xe,ft,it,tt):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Re,He,se,fe,ft,it,tt.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Re,He,tt.width,tt.height,ft,tt.data):N.texSubImage2D(N.TEXTURE_2D,H,Re,He,se,fe,ft,it,tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),N.pixelStorei(N.UNPACK_SKIP_IMAGES,jt),H===0&&O.generateMipmaps&&N.generateMipmap(We),Y.unbindTexture()},this.copyTextureToTexture3D=function(S,O,q=null,K=null,H=0){return S.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,K=arguments[1]||null,S=arguments[2],O=arguments[3],H=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,q,K,H)},this.initRenderTarget=function(S){W.get(S).__webglFramebuffer===void 0&&re.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?re.setTextureCube(S,0):S.isData3DTexture?re.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?re.setTexture2DArray(S,0):re.setTexture2D(S,0),Y.unbindTexture()},this.resetState=function(){C=0,A=0,L=null,Y.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}class Ma{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new Ma(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Js extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cc{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ct=new E;class fa{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=an(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=an(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=an(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=an(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ni extends En{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ai,rr=new E,Ri=new E,Ci=new E,Ii=new ae,ar=new ae,Ic=new Ue,$r=new E,sr=new E,Jr=new E,Xl=new ae,ws=new ae,jl=new ae;class yr extends pt{constructor(e=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",Ai===void 0){Ai=new Qe;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new Cc(t,5);Ai.setIndex([0,1,2,0,2,3]),Ai.setAttribute("position",new fa(n,3,0,!1)),Ai.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=Ai,this.material=e,this.center=new ae(0.5,0.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ri.setFromMatrixScale(this.matrixWorld),Ic.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ci.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ri.multiplyScalar(-Ci.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Qr($r.set(-0.5,-0.5,0),Ci,a,Ri,i,r),Qr(sr.set(0.5,-0.5,0),Ci,a,Ri,i,r),Qr(Jr.set(0.5,0.5,0),Ci,a,Ri,i,r),Xl.set(0,0),ws.set(1,0),jl.set(1,1);let s=e.ray.intersectTriangle($r,sr,Jr,!1,rr);if(s===null&&(Qr(sr.set(-0.5,0.5,0),Ci,a,Ri,i,r),ws.set(0,1),s=e.ray.intersectTriangle($r,Jr,sr,!1,rr),s===null))return;let o=e.ray.origin.distanceTo(rr);o<e.near||o>e.far||t.push({distance:o,point:rr.clone(),uv:Ot.getInterpolation(rr,$r,sr,Jr,Xl,ws,jl,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Qr(e,t,n,i,r,a){Ii.subVectors(e,n).addScalar(0.5).multiply(i),r!==void 0?(ar.x=a*Ii.x-r*Ii.y,ar.y=r*Ii.x+a*Ii.y):ar.copy(Ii),e.copy(t),e.x+=ar.x,e.y+=ar.y,e.applyMatrix4(Ic)}var Qp=new E,ef=new E;var tf=new E,nf=new at,rf=new at,af=new E,sf=new Ue,of=new E,lf=new bn,cf=new Ue,hf=new mr;var uf=new Ue,df=new Ue;var pf=new Ue,ff=new Ue;var mf=new Sn,gf=new Ue,vf=new ye,yf=new bn;class Pc{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let s=r[this.index];a.push(s),this.index++,s.start=e,s.count=t,s.z=n,s.index=i}reset(){this.list.length=0,this.index=0}}var _f=new Ue,xf=new Pe(1,1,1),Mf=new gr,Sf=new Sn,bf=new bn,Ef=new E,Tf=new E,wf=new E,Af=new Pc,Rf=new ye;class Sa extends En{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var ma=new E,ga=new E,ql=new Ue,or=new mr,ea=new bn,As=new E,Yl=new E;class Qs extends pt{constructor(e=new Qe,t=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ma.fromBufferAttribute(t,i-1),ga.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ma.distanceTo(ga);e.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;ql.copy(i).invert(),or.copy(e.ray).applyMatrix4(ql);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,g=u-1;p<g;p+=l){let v=c.getX(p),f=c.getX(p+1),_=ta(this,e,or,o,v,f);_&&t.push(_)}if(this.isLineLoop){let p=c.getX(u-1),g=c.getX(d),v=ta(this,e,or,o,p,g);v&&t.push(v)}}else{let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=d,g=u-1;p<g;p+=l){let v=ta(this,e,or,o,p,p+1);v&&t.push(v)}if(this.isLineLoop){let p=ta(this,e,or,o,u-1,d);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}}function ta(e,t,n,i,r,a){let s=e.geometry.attributes.position;if(ma.fromBufferAttribute(s,r),ga.fromBufferAttribute(s,a),n.distanceSqToSegment(ma,ga,As,Yl)>i)return;As.applyMatrix4(e.matrixWorld);let o=t.ray.origin.distanceTo(As);return o<t.near||o>t.far?void 0:{distance:o,point:Yl.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}var Cf=new E,If=new E;class _r extends En{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Zl=new Ue,Ns=new mr,na=new bn,ia=new E;class ba extends pt{constructor(e=new Qe,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;Zl.copy(i).invert(),Ns.copy(e.ray).applyMatrix4(Zl);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=n.index,c=n.attributes.position;if(l!==null)for(let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);h<d;h++){let u=l.getX(h);ia.fromBufferAttribute(c,u),Kl(ia,u,o,i,e,t,this)}else for(let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);h<d;h++)ia.fromBufferAttribute(c,h),Kl(ia,h,o,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}}function Kl(e,t,n,i,r,a,s){let o=Ns.distanceSqToPoint(e);if(o<n){let l=new E;Ns.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}class eo extends Pt{constructor(e,t,n,i,r,a,s,o,l){super(e,t,n,i,r,a,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let s,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),s=n[i]-a,s<0)o=i+1;else{if(!(s>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(r-1);let c=n[i];return(i+(a-c)/(n[i+1]-c))/(r-1)}getTangent(e,t){let i=e-0.0001,r=e+0.0001;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),o=t||(a.isVector2?new ae:new E);return o.copy(s).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new E,i=[],r=[],a=[],s=new E,o=new Ue;for(let u=0;u<=e;u++){let p=u/e;i[u]=this.getTangentAt(p,new E)}r[0]=new E,a[0]=new E;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),s.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],s),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),s.crossVectors(i[u-1],i[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(bt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(s,p))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(bt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(s.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(i[p],u*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ea extends Jt{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let s=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Lc extends Ea{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function to(){let e=0,t=0,n=0,i=0;function r(a,s,o,l){e=a,t=o,n=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,d){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,p*=h,r(s,o,u,p)},calc:function(a){let s=a*a;return e+t*a+n*s+i*(s*a)}}}var ra=new E,Rs=new to,Cs=new to,Is=new to;class kc extends Jt{constructor(e=[],t=!1,n="centripetal",i=0.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,s,o,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1),this.closed||l>0?s=i[(l-1)%r]:(ra.subVectors(i[0],i[1]).add(i[0]),s=ra);let h=i[l%r],d=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(ra.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,p=Math.pow(s.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(o),u);g<0.0001&&(g=1),p<0.0001&&(p=g),v<0.0001&&(v=g),Rs.initNonuniformCatmullRom(s.x,h.x,d.x,o.x,p,g,v),Cs.initNonuniformCatmullRom(s.y,h.y,d.y,o.y,p,g,v),Is.initNonuniformCatmullRom(s.z,h.z,d.z,o.z,p,g,v)}else this.curveType==="catmullrom"&&(Rs.initCatmullRom(s.x,h.x,d.x,o.x,this.tension),Cs.initCatmullRom(s.y,h.y,d.y,o.y,this.tension),Is.initCatmullRom(s.z,h.z,d.z,o.z,this.tension));return n.set(Rs.calc(c),Cs.calc(c),Is.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $l(e,t,n,i,r){let a=0.5*(i-t),s=0.5*(r-n),o=e*e;return(2*n-2*i+a+s)*(e*o)+(-3*n+3*i-2*a-s)*o+a*e+n}function hr(e,t,n,i){return function(r,a){let s=1-r;return s*s*a}(e,t)+function(r,a){return 2*(1-r)*r*a}(e,n)+function(r,a){return r*r*a}(e,i)}function ur(e,t,n,i,r){return function(a,s){let o=1-a;return o*o*o*s}(e,t)+function(a,s){let o=1-a;return 3*o*o*a*s}(e,n)+function(a,s){return 3*(1-a)*a*a*s}(e,i)+function(a,s){return a*a*a*s}(e,r)}class no extends Jt{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2,s=this.v3;return n.set(ur(e,i.x,r.x,a.x,s.x),ur(e,i.y,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zc extends Jt{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,r=this.v1,a=this.v2,s=this.v3;return n.set(ur(e,i.x,r.x,a.x,s.x),ur(e,i.y,r.y,a.y,s.y),ur(e,i.z,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class io extends Jt{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uc extends Jt{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ro extends Jt{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,i.x,r.x,a.x),hr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ao extends Jt{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(hr(e,i.x,r.x,a.x),hr(e,i.y,r.y,a.y),hr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class so extends Jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),s=r-a,o=i[a===0?a:a-1],l=i[a],c=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set($l(s,o.x,l.x,c.x,h.x),$l(s,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var va=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:kc,CubicBezierCurve:no,CubicBezierCurve3:zc,EllipseCurve:Ea,LineCurve:io,LineCurve3:Uc,QuadraticBezierCurve:ro,QuadraticBezierCurve3:ao,SplineCurve:so});class Dc extends Jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new va[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,s=this.curves[r],o=s.getLength(),l=o===0?0:1-a/o;return s.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],s=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new va[i.type]().fromJSON(i))}return this}}class ya extends Dc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ro(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let s=new no(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(s),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new so(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,r,a,s,o),this}absellipse(e,t,n,i,r,a,s,o){let l=new Ea(e,t,n,i,r,a,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ta extends Qe{constructor(e=[new ae(0,-0.5),new ae(0.5,0),new ae(0,0.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=bt(i,0,2*Math.PI);let r=[],a=[],s=[],o=[],l=[],c=1/t,h=new E,d=new ae,u=new E,p=new E,g=new E,v=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:v=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,u.x=1*f,u.y=-v,u.z=0*f,g.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:o.push(g.x,g.y,g.z);break;default:v=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,u.x=1*f,u.y=-v,u.z=0*f,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),o.push(u.x,u.y,u.z),g.copy(p)}for(let _=0;_<=t;_++){let y=n+_*c*i,m=Math.sin(y),T=Math.cos(y);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*m,h.y=e[C].y,h.z=e[C].x*T,a.push(h.x,h.y,h.z),d.x=_/t,d.y=C/(e.length-1),s.push(d.x,d.y);let A=o[3*C+0]*m,L=o[3*C+1],j=o[3*C+0]*T;l.push(A,L,j)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let m=y+_*e.length,T=m,C=m+e.length,A=m+e.length+1,L=m+1;r.push(T,C,L),r.push(A,L,C)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(s,2)),this.setAttribute("normal",new Le(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.points,e.segments,e.phiStart,e.phiLength)}}class oo extends Ta{constructor(e=1,t=1,n=4,i=8){let r=new ya;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,0.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new oo(e.radius,e.length,e.capSegments,e.radialSegments)}}class Oi extends Qe{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],s=[],o=[],l=new E,c=new ae;a.push(0,0,0),s.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),s.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(s,3)),this.setAttribute("uv",new Le(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Lt extends Qe{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o};let l=this;i=Math.floor(i),r=Math.floor(r);let c=[],h=[],d=[],u=[],p=0,g=[],v=n/2,f=0;function _(y){let m=p,T=new ae,C=new E,A=0,L=y===!0?e:t,j=y===!0?1:-1;for(let G=1;G<=i;G++)h.push(0,v*j,0),d.push(0,j,0),u.push(0.5,0.5),p++;let k=p;for(let G=0;G<=i;G++){let X=G/i*o+s,F=Math.cos(X),Q=Math.sin(X);C.x=L*Q,C.y=v*j,C.z=L*F,h.push(C.x,C.y,C.z),d.push(0,j,0),T.x=0.5*F+0.5,T.y=0.5*Q*j+0.5,u.push(T.x,T.y),p++}for(let G=0;G<i;G++){let X=m+G,F=k+G;y===!0?c.push(F,F+1,X):c.push(F+1,F,X),A+=3}l.addGroup(f,A,y===!0?1:2),f+=A}(function(){let y=new E,m=new E,T=0,C=(t-e)/n;for(let A=0;A<=r;A++){let L=[],j=A/r,k=j*(t-e)+e;for(let G=0;G<=i;G++){let X=G/i,F=X*o+s,Q=Math.sin(F),B=Math.cos(F);m.x=k*Q,m.y=-j*n+v,m.z=k*B,h.push(m.x,m.y,m.z),y.set(Q,C,B).normalize(),d.push(y.x,y.y,y.z),u.push(X,1-j),L.push(p++)}g.push(L)}for(let A=0;A<i;A++)for(let L=0;L<r;L++){let j=g[L][A],k=g[L+1][A],G=g[L+1][A+1],X=g[L][A+1];(e>0||L!==0)&&(c.push(j,k,X),T+=3),(t>0||L!==r-1)&&(c.push(k,G,X),T+=3)}l.addGroup(f,T,0),f+=T})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qt extends Lt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,s=2*Math.PI){super(0,e,t,n,i,r,a,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:s}}static fromJSON(e){return new Qt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ai extends Qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function s(d,u,p,g){let v=g+1,f=[];for(let _=0;_<=v;_++){f[_]=[];let y=d.clone().lerp(p,_/v),m=u.clone().lerp(p,_/v),T=v-_;for(let C=0;C<=T;C++)f[_][C]=C===0&&_===v?y:y.clone().lerp(m,C/T)}for(let _=0;_<v;_++)for(let y=0;y<2*(v-_)-1;y++){let m=Math.floor(y/2);y%2==0?(o(f[_][m+1]),o(f[_+1][m]),o(f[_][m])):(o(f[_][m+1]),o(f[_+1][m+1]),o(f[_+1][m]))}}function o(d){r.push(d.x,d.y,d.z)}function l(d,u){let p=3*d;u.x=e[p+0],u.y=e[p+1],u.z=e[p+2]}function c(d,u,p,g){g<0&&d.x===1&&(a[u]=d.x-1),p.x===0&&p.z===0&&(a[u]=g/2/Math.PI+0.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let u=new E,p=new E,g=new E;for(let v=0;v<t.length;v+=3)l(t[v+0],u),l(t[v+1],p),l(t[v+2],g),s(u,p,g,d)})(i),function(d){let u=new E;for(let p=0;p<r.length;p+=3)u.x=r[p+0],u.y=r[p+1],u.z=r[p+2],u.normalize().multiplyScalar(d),r[p+0]=u.x,r[p+1]=u.y,r[p+2]=u.z}(n),function(){let d=new E;for(let p=0;p<r.length;p+=3){d.x=r[p+0],d.y=r[p+1],d.z=r[p+2];let g=h(d)/2/Math.PI+0.5,v=(u=d,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+0.5);a.push(g,1-v)}var u;(function(){let p=new E,g=new E,v=new E,f=new E,_=new ae,y=new ae,m=new ae;for(let T=0,C=0;T<r.length;T+=9,C+=6){p.set(r[T+0],r[T+1],r[T+2]),g.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),_.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),m.set(a[C+4],a[C+5]),f.copy(p).add(g).add(v).divideScalar(3);let A=h(f);c(_,C+0,p,A),c(y,C+2,g,A),c(m,C+4,v,A)}})(),function(){for(let p=0;p<a.length;p+=6){let g=a[p+0],v=a[p+2],f=a[p+4],_=Math.max(g,v,f),y=Math.min(g,v,f);_>0.9&&y<0.1&&(g<0.2&&(a[p+0]+=1),v<0.2&&(a[p+2]+=1),f<0.2&&(a[p+4]+=1))}}()}(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.vertices,e.indices,e.radius,e.details)}}class si extends ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new si(e.radius,e.detail)}}var aa=new E,sa=new E,Ps=new E,oa=new Ot;class Nc extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(ua*t),a=e.getIndex(),s=e.getAttribute("position"),o=a?a.count:s.count,l=[0,0,0],c=["a","b","c"],h=[,,,],d={},u=[];for(let p=0;p<o;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:g,b:v,c:f}=oa;if(g.fromBufferAttribute(s,l[0]),v.fromBufferAttribute(s,l[1]),f.fromBufferAttribute(s,l[2]),oa.getNormal(Ps),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let _=0;_<3;_++){let y=(_+1)%3,m=h[_],T=h[y],C=oa[c[_]],A=oa[c[y]],L=`${m}_${T}`,j=`${T}_${m}`;j in d&&d[j]?(Ps.dot(d[j].normal)<=r&&(u.push(C.x,C.y,C.z),u.push(A.x,A.y,A.z)),d[j]=null):(L in d)||(d[L]={index0:l[_],index1:l[y],normal:Ps.clone()})}}for(let p in d)if(d[p]){let{index0:g,index1:v}=d[p];aa.fromBufferAttribute(s,g),sa.fromBufferAttribute(s,v),u.push(aa.x,aa.y,aa.z),u.push(sa.x,sa.y,sa.z)}this.setAttribute("position",new Le(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class lo extends ya{constructor(e){super(e),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ya().fromJSON(i))}return this}}var Ad=function(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,a=Jl(e,0,r,n,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,d,u,p;if(i&&(a=function(g,v,f,_){let y=[],m,T,C,A,L;for(m=0,T=v.length;m<T;m++)C=v[m]*_,A=m<T-1?v[m+1]*_:g.length,L=Jl(g,C,A,_,!1),L===L.next&&(L.steiner=!0),y.push(Ud(L));for(y.sort(Ld),m=0;m<y.length;m++)f=kd(y[m],f);return f}(e,t,a,n)),e.length>80*n){o=c=e[0],l=h=e[1];for(let g=n;g<r;g+=n)d=e[g],u=e[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return dr(a,s,n,o,l,p,0),s};function Jl(e,t,n,i,r){let a,s;if(r===function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d}(e,t,n,i)>0)for(a=t;a<n;a+=i)s=Ql(a,e[a],e[a+1],s);else for(a=n-i;a>=t;a-=i)s=Ql(a,e[a],e[a+1],s);return s&&wa(s,s.next)&&(fr(s),s=s.next),s}function ii(e,t){if(!e)return e;t||(t=e);let n,i=e;do if(n=!1,i.steiner||!wa(i,i.next)&&st(i.prev,i,i.next)!==0)i=i.next;else{if(fr(i),i=t=i.prev,i===i.next)break;n=!0}while(n||i!==t);return t}function dr(e,t,n,i,r,a,s){if(!e)return;!s&&a&&function(h,d,u,p){let g=h;do g.z===0&&(g.z=Os(g.x,g.y,d,u,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,function(v){let f,_,y,m,T,C,A,L,j=1;do{for(_=v,v=null,T=null,C=0;_;){for(C++,y=_,A=0,f=0;f<j&&(A++,y=y.nextZ,y);f++);for(L=j;A>0||L>0&&y;)A!==0&&(L===0||!y||_.z<=y.z)?(m=_,_=_.nextZ,A--):(m=y,y=y.nextZ,L--),T?T.nextZ=m:v=m,m.prevZ=T,T=m;_=y}T.nextZ=null,j*=2}while(C>1)}(g)}(e,i,r,a);let o,l,c=e;for(;e.prev!==e.next;)if(o=e.prev,l=e.next,a?Cd(e,i,r,a):Rd(e))t.push(o.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),fr(e),e=l.next,c=l.next;else if((e=l)===c){s?s===1?dr(e=Id(ii(e),t,n),t,n,i,r,a,2):s===2&&Pd(e,t,n,i,r,a):dr(ii(e),t,n,i,r,a,1);break}}function Rd(e){let t=e.prev,n=e,i=e.next;if(st(t,n,i)>=0)return!1;let r=t.x,a=n.x,s=i.x,o=t.y,l=n.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,d=o<l?o<c?o:c:l<c?l:c,u=r>a?r>s?r:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&ki(r,o,a,l,s,c,g.x,g.y)&&st(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cd(e,t,n,i){let r=e.prev,a=e,s=e.next;if(st(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,d=a.y,u=s.y,p=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,_=Os(p,g,t,n,i),y=Os(v,f,t,n,i),{prevZ:m,nextZ:T}=e;for(;m&&m.z>=_&&T&&T.z<=y;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==r&&m!==s&&ki(o,h,l,d,c,u,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;if(m=m.prevZ,T.x>=p&&T.x<=v&&T.y>=g&&T.y<=f&&T!==r&&T!==s&&ki(o,h,l,d,c,u,T.x,T.y)&&st(T.prev,T,T.next)>=0)return!1;T=T.nextZ}for(;m&&m.z>=_;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==r&&m!==s&&ki(o,h,l,d,c,u,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;T&&T.z<=y;){if(T.x>=p&&T.x<=v&&T.y>=g&&T.y<=f&&T!==r&&T!==s&&ki(o,h,l,d,c,u,T.x,T.y)&&st(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Id(e,t,n){let i=e;do{let r=i.prev,a=i.next.next;!wa(r,a)&&Oc(r,i,i.next,a)&&pr(r,a)&&pr(a,r)&&(t.push(r.i/n|0),t.push(i.i/n|0),t.push(a.i/n|0),fr(i),fr(i.next),i=e=a),i=i.next}while(i!==e);return ii(i)}function Pd(e,t,n,i,r,a){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Dd(s,o)){let l=Fc(s,o);return s=ii(s,s.next),l=ii(l,l.next),dr(s,t,n,i,r,a,0),void dr(l,t,n,i,r,a,0)}o=o.next}s=s.next}while(s!==e)}function Ld(e,t){return e.x-t.x}function kd(e,t){let n=function(r,a){let s,o=a,l=-1/0,{x:c,y:h}=r;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let d=s,u=s.x,p=s.y,g,v=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&ki(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),pr(o,r)&&(g<v||g===v&&(o.x>s.x||o.x===s.x&&zd(s,o)))&&(s=o,v=g)),o=o.next;while(o!==d);return s}(e,t);if(!n)return t;let i=Fc(n,e);return ii(i,i.next),ii(n,n.next)}function zd(e,t){return st(e.prev,e,t.prev)<0&&st(t.next,e,e.next)<0}function Os(e,t,n,i,r){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Ud(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ki(e,t,n,i,r,a,s,o){return(r-s)*(t-o)>=(e-s)*(a-o)&&(e-s)*(i-o)>=(n-s)*(t-o)&&(n-s)*(a-o)>=(r-s)*(i-o)}function Dd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&Oc(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1}(e,t)&&(pr(e,t)&&pr(t,e)&&function(n,i){let r=n,a=!1,s=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==n);return a}(e,t)&&(st(e.prev,e,t.prev)||st(e,t.prev,t))||wa(e,t)&&st(e.prev,e,e.next)>0&&st(t.prev,t,t.next)>0)}function st(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wa(e,t){return e.x===t.x&&e.y===t.y}function Oc(e,t,n,i){let r=ca(st(e,t,n)),a=ca(st(e,t,i)),s=ca(st(n,i,e)),o=ca(st(n,i,t));return r!==a&&s!==o||(!(r!==0||!la(e,n,t))||(!(a!==0||!la(e,i,t))||(!(s!==0||!la(n,e,i))||!(o!==0||!la(n,t,i)))))}function la(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ca(e){return e>0?1:e<0?-1:0}function pr(e,t){return st(e.prev,e,e.next)<0?st(e,t,e.next)>=0&&st(e,e.prev,t)>=0:st(e,t,e.prev)<0||st(e,e.next,t)<0}function Fc(e,t){let n=new Fs(e.i,e.x,e.y),i=new Fs(t.i,t.x,t.y),r=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Ql(e,t,n,i){let r=new Fs(e,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function fr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Fs(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class On{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return 0.5*n}static isClockWise(e){return On.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ec(e),tc(n,e);let a=e.length;t.forEach(ec);for(let o=0;o<t.length;o++)i.push(a),a+=t[o].length,tc(n,t[o]);let s=Ad(n,i);for(let o=0;o<s.length;o+=3)r.push(s.slice(o,o+3));return r}}function ec(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function tc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class co extends Qe{constructor(e=new lo([new ae(0.5,0.5),new ae(-0.5,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let s=0,o=e.length;s<o;s++)a(e[s]);function a(s){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,p=t.bevelSize!==void 0?t.bevelSize:u-0.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Nd,y,m,T,C,A,L=!1;f&&(y=f.getSpacedPoints(c),L=!0,d=!1,m=f.computeFrenetFrames(c,!1),T=new E,C=new E,A=new E),d||(v=0,u=0,p=0,g=0);let j=s.extractPoints(l),{shape:k,holes:G}=j;if(!On.isClockWise(k)){k=k.reverse();for(let w=0,z=G.length;w<z;w++){let I=G[w];On.isClockWise(I)&&(G[w]=I.reverse())}}let X=On.triangulateShape(k,G),F=k;for(let w=0,z=G.length;w<z;w++){let I=G[w];k=k.concat(I)}function Q(w,z,I){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(z,I)}let B=k.length,J=X.length;function Z(w,z,I){let U,M,P,D=w.x-z.x,Y=w.y-z.y,V=I.x-w.x,W=I.y-w.y,re=D*D+Y*Y,he=D*W-Y*V;if(Math.abs(he)>Number.EPSILON){let de=Math.sqrt(re),ge=Math.sqrt(V*V+W*W),Se=z.x-Y/de,Ce=z.y+D/de,Be=((I.x-W/ge-Se)*W-(I.y+V/ge-Ce)*V)/(D*W-Y*V);U=Se+D*Be-w.x,M=Ce+Y*Be-w.y;let Ye=U*U+M*M;if(Ye<=2)return new ae(U,M);P=Math.sqrt(Ye/2)}else{let de=!1;D>Number.EPSILON?V>Number.EPSILON&&(de=!0):D<-Number.EPSILON?V<-Number.EPSILON&&(de=!0):Math.sign(Y)===Math.sign(W)&&(de=!0),de?(U=-Y,M=D,P=Math.sqrt(re)):(U=D,M=Y,P=Math.sqrt(re/2))}return new ae(U/P,M/P)}let ne=[];for(let w=0,z=F.length,I=z-1,U=w+1;w<z;w++,I++,U++)I===z&&(I=0),U===z&&(U=0),ne[w]=Z(F[w],F[I],F[U]);let ie=[],me,te=ne.concat();for(let w=0,z=G.length;w<z;w++){let I=G[w];me=[];for(let U=0,M=I.length,P=M-1,D=U+1;U<M;U++,P++,D++)P===M&&(P=0),D===M&&(D=0),me[U]=Z(I[U],I[P],I[D]);ie.push(me),te=te.concat(me)}for(let w=0;w<v;w++){let z=w/v,I=u*Math.cos(z*Math.PI/2),U=p*Math.sin(z*Math.PI/2)+g;for(let M=0,P=F.length;M<P;M++){let D=Q(F[M],ne[M],U);ve(D.x,D.y,-I)}for(let M=0,P=G.length;M<P;M++){let D=G[M];me=ie[M];for(let Y=0,V=D.length;Y<V;Y++){let W=Q(D[Y],me[Y],U);ve(W.x,W.y,-I)}}}let le=p+g;for(let w=0;w<B;w++){let z=d?Q(k[w],te[w],le):k[w];L?(C.copy(m.normals[0]).multiplyScalar(z.x),T.copy(m.binormals[0]).multiplyScalar(z.y),A.copy(y[0]).add(C).add(T),ve(A.x,A.y,A.z)):ve(z.x,z.y,0)}for(let w=1;w<=c;w++)for(let z=0;z<B;z++){let I=d?Q(k[z],te[z],le):k[z];L?(C.copy(m.normals[w]).multiplyScalar(I.x),T.copy(m.binormals[w]).multiplyScalar(I.y),A.copy(y[w]).add(C).add(T),ve(A.x,A.y,A.z)):ve(I.x,I.y,h/c*w)}for(let w=v-1;w>=0;w--){let z=w/v,I=u*Math.cos(z*Math.PI/2),U=p*Math.sin(z*Math.PI/2)+g;for(let M=0,P=F.length;M<P;M++){let D=Q(F[M],ne[M],U);ve(D.x,D.y,h+I)}for(let M=0,P=G.length;M<P;M++){let D=G[M];me=ie[M];for(let Y=0,V=D.length;Y<V;Y++){let W=Q(D[Y],me[Y],U);L?ve(W.x,W.y+y[c-1].y,y[c-1].x+I):ve(W.x,W.y,h+I)}}}function pe(w,z){let I=w.length;for(;--I>=0;){let U=I,M=I-1;M<0&&(M=w.length-1);for(let P=0,D=c+2*v;P<D;P++){let Y=B*P,V=B*(P+1);ee(z+U+Y,z+M+Y,z+M+V,z+U+V)}}}function ve(w,z,I){o.push(w),o.push(z),o.push(I)}function Ee(w,z,I){R(w),R(z),R(I);let U=i.length/3,M=_.generateTopUV(n,i,U-3,U-2,U-1);b(M[0]),b(M[1]),b(M[2])}function ee(w,z,I,U){R(w),R(z),R(U),R(z),R(I),R(U);let M=i.length/3,P=_.generateSideWallUV(n,i,M-6,M-3,M-2,M-1);b(P[0]),b(P[1]),b(P[3]),b(P[1]),b(P[2]),b(P[3])}function R(w){i.push(o[3*w+0]),i.push(o[3*w+1]),i.push(o[3*w+2])}function b(w){r.push(w.x),r.push(w.y)}(function(){let w=i.length/3;if(d){let z=0,I=B*z;for(let U=0;U<J;U++){let M=X[U];Ee(M[2]+I,M[1]+I,M[0]+I)}z=c+2*v,I=B*z;for(let U=0;U<J;U++){let M=X[U];Ee(M[0]+I,M[1]+I,M[2]+I)}}else{for(let z=0;z<J;z++){let I=X[z];Ee(I[2],I[1],I[0])}for(let z=0;z<J;z++){let I=X[z];Ee(I[0]+B*c,I[1]+B*c,I[2]+B*c)}}n.addGroup(w,i.length/3-w,0)})(),function(){let w=i.length/3,z=0;pe(F,z),z+=F.length;for(let I=0,U=G.length;I<U;I++){let M=G[I];pe(M,z),z+=M.length}n.addGroup(w,i.length/3-w,1)}()}this.setAttribute("position",new Le(i,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new va[i.type]().fromJSON(i)),new co(n,e.options)}}var Nd={generateTopUV:function(e,t,n,i,r){let a=t[3*n],s=t[3*n+1],o=t[3*i],l=t[3*i+1],c=t[3*r],h=t[3*r+1];return[new ae(a,s),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(e,t,n,i,r,a){let s=t[3*n],o=t[3*n+1],l=t[3*n+2],c=t[3*i],h=t[3*i+1],d=t[3*i+2],u=t[3*r],p=t[3*r+1],g=t[3*r+2],v=t[3*a],f=t[3*a+1],_=t[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-d),new ae(u,1-g),new ae(v,1-_)]:[new ae(o,1-l),new ae(h,1-d),new ae(p,1-g),new ae(f,1-_)]}};class Hn extends ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hn(e.radius,e.detail)}}class en extends ai{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new en(e.radius,e.detail)}}class ho extends Qe{constructor(e=0.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let s=[],o=[],l=[],c=[],h=e,d=(t-e)/(i=Math.max(1,i)),u=new E,p=new ae;for(let g=0;g<=i;g++){for(let v=0;v<=n;v++){let f=r+v/n*a;u.x=h*Math.cos(f),u.y=h*Math.sin(f),o.push(u.x,u.y,u.z),l.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,c.push(p.x,p.y)}h+=d}for(let g=0;g<i;g++){let v=g*(n+1);for(let f=0;f<n;f++){let _=f+v,y=_,m=_+n+1,T=_+n+2,C=_+1;s.push(y,m,C),s.push(m,T,C)}}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class uo extends Qe{constructor(e=new lo([new ae(0,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],s=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(s,o,c),s+=o,o=0;function l(c){let h=i.length/3,d=c.extractPoints(t),{shape:u,holes:p}=d;On.isClockWise(u)===!1&&(u=u.reverse());for(let v=0,f=p.length;v<f;v++){let _=p[v];On.isClockWise(_)===!0&&(p[v]=_.reverse())}let g=On.triangulateShape(u,p);for(let v=0,f=p.length;v<f;v++){let _=p[v];u=u.concat(_)}for(let v=0,f=u.length;v<f;v++){let _=u[v];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let v=0,f=g.length;v<f;v++){let _=g[v],y=_[0]+h,m=_[1]+h,T=_[2]+h;n.push(y,m,T),o+=3}}this.setIndex(n),this.setAttribute("position",new Le(i,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new uo(n,e.curveSegments)}}class At extends Qe{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+s,Math.PI),l=0,c=[],h=new E,d=new E,u=[],p=[],g=[],v=[];for(let f=0;f<=n;f++){let _=[],y=f/n,m=0;f===0&&a===0?m=0.5/t:f===n&&o===Math.PI&&(m=-0.5/t);for(let T=0;T<=t;T++){let C=T/t;h.x=-e*Math.cos(i+C*r)*Math.sin(a+y*s),h.y=e*Math.cos(a+y*s),h.z=e*Math.sin(i+C*r)*Math.sin(a+y*s),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),v.push(C+m,1-y),_.push(l++)}c.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let y=c[f][_+1],m=c[f][_],T=c[f+1][_],C=c[f+1][_+1];(f!==0||a>0)&&u.push(y,m,C),(f!==n-1||o<Math.PI)&&u.push(m,T,C)}this.setIndex(u),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(g,3)),this.setAttribute("uv",new Le(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xr extends ai{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xr(e.radius,e.detail)}}class Gn extends Qe{constructor(e=1,t=0.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],s=[],o=[],l=[],c=new E,h=new E,d=new E;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){let g=p/i*r,v=u/n*Math.PI*2;h.x=(e+t*Math.cos(v))*Math.cos(g),h.y=(e+t*Math.cos(v))*Math.sin(g),h.z=t*Math.sin(v),s.push(h.x,h.y,h.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),d.subVectors(h,c).normalize(),o.push(d.x,d.y,d.z),l.push(p/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){let g=(i+1)*u+p-1,v=(i+1)*(u-1)+p-1,f=(i+1)*(u-1)+p,_=(i+1)*u+p;a.push(g,v,_),a.push(v,f,_)}this.setIndex(a),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Fi extends Qe{constructor(e=1,t=0.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],l=[],c=[],h=new E,d=new E,u=new E,p=new E,g=new E,v=new E,f=new E;for(let y=0;y<=n;++y){let m=y/n*r*Math.PI*2;_(m,r,a,e,u),_(m+0.01,r,a,e,p),v.subVectors(p,u),f.addVectors(p,u),g.crossVectors(v,f),f.crossVectors(g,v),g.normalize(),f.normalize();for(let T=0;T<=i;++T){let C=T/i*Math.PI*2,A=-t*Math.cos(C),L=t*Math.sin(C);h.x=u.x+(A*f.x+L*g.x),h.y=u.y+(A*f.y+L*g.y),h.z=u.z+(A*f.z+L*g.z),o.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(y/n),c.push(T/i)}}for(let y=1;y<=n;y++)for(let m=1;m<=i;m++){let T=(i+1)*(y-1)+(m-1),C=(i+1)*y+(m-1),A=(i+1)*y+m,L=(i+1)*(y-1)+m;s.push(T,C,L),s.push(C,A,L)}function _(y,m,T,C,A){let L=Math.cos(y),j=Math.sin(y),k=T/m*y,G=Math.cos(k);A.x=C*(2+G)*0.5*L,A.y=C*(2+G)*j*0.5,A.z=C*Math.sin(k)*0.5}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class po extends Qe{constructor(e=new ao(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let s=new E,o=new E,l=new ae,c=new E,h=[],d=[],u=[],p=[];function g(v){c=e.getPointAt(v/t,c);let f=a.normals[v],_=a.binormals[v];for(let y=0;y<=i;y++){let m=y/i*Math.PI*2,T=Math.sin(m),C=-Math.cos(m);o.x=C*f.x+T*_.x,o.y=C*f.y+T*_.y,o.z=C*f.z+T*_.z,o.normalize(),d.push(o.x,o.y,o.z),s.x=c.x+n*o.x,s.y=c.y+n*o.y,s.z=c.z+n*o.z,h.push(s.x,s.y,s.z)}}(function(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),function(){for(let v=0;v<=t;v++)for(let f=0;f<=i;f++)l.x=v/t,l.y=f/i,u.push(l.x,l.y)}(),function(){for(let v=1;v<=t;v++)for(let f=1;f<=i;f++){let _=(i+1)*(v-1)+(f-1),y=(i+1)*v+(f-1),m=(i+1)*v+f,T=(i+1)*(v-1)+f;p.push(_,y,T),p.push(y,m,T)}}()})(),this.setIndex(p),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new po(new va[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Bc extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new E,r=new E;if(e.index!==null){let a=e.attributes.position,{index:s,groups:o}=e;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],d=h.start;for(let u=d,p=d+h.count;u<p;u+=3)for(let g=0;g<3;g++){let v=s.getX(u+g),f=s.getX(u+(g+1)%3);i.fromBufferAttribute(a,v),r.fromBufferAttribute(a,f),nc(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let s=0,o=a.count/3;s<o;s++)for(let l=0;l<3;l++){let c=3*s+l,h=3*s+(l+1)%3;i.fromBufferAttribute(a,c),r.fromBufferAttribute(a,h),nc(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function nc(e,t,n){let i=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}var Pf=Object.freeze({__proto__:null,BoxGeometry:et,CapsuleGeometry:oo,CircleGeometry:Oi,ConeGeometry:Qt,CylinderGeometry:Lt,DodecahedronGeometry:si,EdgesGeometry:Nc,ExtrudeGeometry:co,IcosahedronGeometry:Hn,LatheGeometry:Ta,OctahedronGeometry:en,PlaneGeometry:vr,PolyhedronGeometry:ai,RingGeometry:ho,ShapeGeometry:uo,SphereGeometry:At,TetrahedronGeometry:xr,TorusGeometry:Gn,TorusKnotGeometry:Fi,TubeGeometry:po,WireframeGeometry:Bc});class Bi extends En{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function ha(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Od(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Mr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let s=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=r)break t;{let s=t[1];e<s&&(n=2,r=s);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let s=n+a>>>1;e<t[s]?a=s:n=s+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Hc extends Mr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,s=i[r],o=i[a];if(s===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,s=2*t-n;break;case 2402:r=i.length-2,s=t+i[r]-i[r+1];break;default:r=e,s=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,o=2*n-t;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let l=0.5*(n-t),c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),g=p*p,v=g*p,f=-d*v+2*d*g-d*p,_=(1+d)*v+(-1.5-2*d)*g+(-0.5+d)*p+1,y=(-1-u)*v+(1.5+u)*g+0.5*p,m=u*v-u*g;for(let T=0;T!==s;++T)r[T]=f*a[c+T]+_*a[l+T]+y*a[o+T]+m*a[h+T];return r}}class Gc extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==s;++d)r[d]=a[l+d]*h+a[o+d]*c;return r}}class Vc extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class sn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let s=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==r;s++){let o=n[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(i!==void 0&&Od(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1,a=1;for(let s=1;s<r;++s){let o=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(i)o=!0;else{let c=s*n,h=c-n,d=c+n;for(let u=0;u!==n;++u){let p=t[c+u];if(p!==t[h+u]||p!==t[d+u]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let c=s*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[c+d]}++a}}if(r>0){e[a]=e[r];for(let s=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}}sn.prototype.TimeBufferType=Float32Array,sn.prototype.ValueBufferType=Float32Array,sn.prototype.DefaultInterpolation=2301;class Pi extends sn{constructor(e,t,n){super(e,t,n)}}Pi.prototype.ValueTypeName="bool",Pi.prototype.ValueBufferType=Array,Pi.prototype.DefaultInterpolation=2300,Pi.prototype.InterpolantFactoryMethodLinear=void 0,Pi.prototype.InterpolantFactoryMethodSmooth=void 0;class Wc extends sn{}Wc.prototype.ValueTypeName="color";class Xc extends sn{}Xc.prototype.ValueTypeName="number";class jc extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(n-t)/(i-t),l=e*s;for(let c=l+s;l!==c;l+=4)Mn.slerpFlat(r,0,a,l-s,a,l,o);return r}}class Bs extends sn{InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}}Bs.prototype.ValueTypeName="quaternion",Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Li extends sn{constructor(e,t,n){super(e,t,n)}}Li.prototype.ValueTypeName="string",Li.prototype.ValueBufferType=Array,Li.prototype.DefaultInterpolation=2300,Li.prototype.InterpolantFactoryMethodLinear=void 0,Li.prototype.InterpolantFactoryMethodSmooth=void 0;class qc extends sn{}qc.prototype.ValueTypeName="vector";class Yc{constructor(e,t,n){let i=this,r,a=!1,s=0,o=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,a===!1&&i.onStart!==void 0&&i.onStart(c,s,o),a=!0},this.itemEnd=function(c){s++,i.onProgress!==void 0&&i.onProgress(c,s,o),s===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null}}}var Fd=new Yc;class Zc{constructor(e){this.manager=e!==void 0?e:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";class fo extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class mo extends fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}var Ls=new Ue,ic=new E,rc=new E;class Kc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ic.setFromMatrixPosition(e.matrixWorld),t.position.copy(ic),rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rc),t.updateMatrixWorld(),Ls.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ls),n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),n.multiply(Ls)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Lf=new Ue,kf=new E,zf=new E;class $c extends Kc{constructor(){super(new Ys(-5,5,5,-5,0.5,500)),this.isDirectionalLightShadow=!0}}class go extends fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new $c}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}var Uf=new Ue,Df=new Ue,Nf=new Ue;var Of=new E,Ff=new Mn,Bf=new E,Hf=new E;var Gf=new E,Vf=new Mn,Wf=new E,Xf=new E;var vo="\\[\\]\\.:\\/",Bd=new RegExp("["+vo+"]","g"),ks="[^"+vo+"]",Hd="[^"+vo.replace("\\.","")+"]",Gd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ks)+/(WCOD+)?/.source.replace("WCOD",Hd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ks)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ks)+"$"),Vd=["material","materials","bones","map"];class Ke{constructor(e,t,n){this.path=t,this.parsedPath=n||Ke.parseTrackName(t),this.node=Ke.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ke.Composite(e,t,n):new Ke(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(e){let t=Gd.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let s=r[a];if(s.name===t||s.uuid===t)return s;let o=n(s.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:r}=t;if(e||(e=Ke.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ke.Composite=class{constructor(e,t,n){let i=n||Ke.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray],Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jf=new Float32Array(1);var qf=new Ue;var Yf=new ae;var Zf=new E,Kf=new E;var $f=new E;var Jf=new E,Qf=new Ue,em=new Ue;var tm=new E,nm=new Pe,im=new Pe;var rm=new E,am=new E,sm=new E;var om=new E,lm=new _a;var cm=new Sn;var hm=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var hh="yildizAkincisi.v1",wn=10;function La(){return{acik:1,rekor:0,altin:0,yildiz:{},gelisim:{lazer:0,atis:0,zirh:0,bomba:0,kalkan:0,miknatis:0,fuze:0},gemiler:["akinci"],gemi:"akinci"}}var Ae={kucuk:La(),buyuk:La(),sonsuzRekor:0,efekt:!0,muzik:!0,anlatim:!0};try{let e=JSON.parse(localStorage.getItem(hh)||"null");if(e&&e.kucuk&&e.buyuk){for(let t of["kucuk","buyuk"]){let n=La();e[t]=Object.assign(n,e[t]),e[t].gelisim=Object.assign(La().gelisim,e[t].gelisim||{})}Ae=Object.assign(Ae,e)}}catch(e){}var Wn={akinci:{ad:"Akıncı",fiyat:0,can:0,hiz:1,atesHiz:1,silah:"tek",kalkan:0,renk:5205503,uc:16729190,aciklama:"Dengeli başlangıç gemisi."},simsek:{ad:"Şimşek",fiyat:1500,can:-1,hiz:1.3,atesHiz:1.25,silah:"tek",kalkan:0,renk:16761370,uc:16777215,aciklama:"Çok hızlı uçar ve hızlı ateş eder, ama bir canı eksiktir."},kale:{ad:"Kale",fiyat:2500,can:2,hiz:0.85,atesHiz:0.9,silah:"cift",kalkan:8,renk:3458934,uc:10289096,aciklama:"Ağır zırhlı. İki can fazladır, çift atış ve kalkanla başlar, ama yavaştır."},yildiz:{ad:"Yıldız",fiyat:4000,can:1,hiz:1.15,atesHiz:1.15,silah:"yayilim",kalkan:4,renk:16736200,uc:16769126,aciklama:"Efsane gemi. Yayılan atışla başlar, hızlıdır, bir can fazladır."}},Xd=["akinci","simsek","kale","yildiz"],jd=[{id:"lazer",ad:"Lazer gücü",fiyat:[200,400,700,1100,1600],aciklama:"Her seviye lazerleri yüzde 20 güçlendirir."},{id:"atis",ad:"Atış hızı",fiyat:[200,400,700,1100,1600],aciklama:"Her seviye daha sık ateş eder."},{id:"zirh",ad:"Zırh",fiyat:[500,1000,1800],aciklama:"Her seviye bir ek canla başlarsın."},{id:"bomba",ad:"Bomba deposu",fiyat:[300,600,1000],aciklama:"Her seviye bir bomba fazla taşırsın."},{id:"kalkan",ad:"Kalkan üreteci",fiyat:[400,800,1400],aciklama:"Kalkanlar 4 saniye daha uzun sürer. Son seviyede her bölüme kalkanla başlarsın."},{id:"miknatis",ad:"Mıknatıs",fiyat:[250,500,900],aciklama:"Altınları ve kutuları daha uzaktan çeker."},{id:"fuze",ad:"Füze rampası",fiyat:[600,1200,2000],aciklama:"Füzeler uzun sürer ve sık atılır. Son seviyede gemin her zaman füze atar."}];function Co(e,t){return Ae[e].gelisim[t]||0}function Vn(){try{localStorage.setItem(hh,JSON.stringify(Ae))}catch(e){}}window.onerror=(e)=>{try{document.body.setAttribute("data-hata",(document.body.getAttribute("data-hata")||"")+e+" | ")}catch(t){}};var Ve=(e)=>document.getElementById(e),oe=(e,t)=>e+Math.random()*(t-e),qd=(e,t)=>Math.floor(oe(e,t+1)),Hi=(e,t,n)=>Math.max(t,Math.min(n,e));function uh(e){let t=0;for(let i in e)t+=e[i];let n=Math.random()*t;for(let i in e)if(n-=e[i],n<=0)return i;return Object.keys(e)[0]}var Jc=0;function je(e,t=!0,n=!1){if(!Ae.anlatim||!e)return;let i=performance.now();if(!n&&!t&&i-Jc<900)return;Jc=i;try{if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify({soyle:e,kes:t}));else if(window.speechSynthesis){if(t)speechSynthesis.cancel();let r=new SpeechSynthesisUtterance(e);r.lang="tr-TR",speechSynthesis.speak(r)}}catch(r){}}function Yd(e){try{window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify(e))}catch(t){}}var Zd=["lazer","lazer_guclu","fuze","patlama_kucuk","patlama_buyuk","patlama_boss","isabet","vuruldu","kalkan","kalkan_vurus","guc","can","bomba","dusman_ates","siren","boss_kukreme","gelis","kaya_kirilma","menu_sec","menu_tamam","bolum_bitti","oyun_bitti","motor","lazer_uyari","lazer_isin","altin","satin_al","yetersiz","duvar_uyari","duvar_gecti","isinlanma","simsek","bolunme","keskin_sarj","sinek","yildiz","halka_yenilenme"],Kd=["muzik_menu","muzik_hangar","muzik_1","muzik_2","muzik_3","muzik_4","muzik_5","muzik_6","muzik_7","muzik_8","muzik_9","muzik_10","muzik_boss","muzik_son_boss"],ce={ac:null,ana:null,efekt:null,muzik:null,tampon:{},aktif:0,muzikAd:null,muzikKaynak:null,muzikKazanc:null,motor:null};function dh(){if(ce.ac){if(ce.ac.state==="suspended")ce.ac.resume().catch(()=>{});return}try{let e=window.AudioContext||window.webkitAudioContext;ce.ac=new e,ce.ana=ce.ac.createGain(),ce.ana.gain.value=0.9;let t=ce.ac.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,ce.ana.connect(t),t.connect(ce.ac.destination),ce.efekt=ce.ac.createGain(),ce.efekt.gain.value=Ae.efekt?1:0,ce.efekt.connect(ce.ana),ce.muzik=ce.ac.createGain(),ce.muzik.gain.value=Ae.muzik?0.55:0,ce.muzik.connect(ce.ana);for(let n of Zd.concat(Kd))$d(n)}catch(e){ce.ac=null}}function $d(e){try{let t=new XMLHttpRequest;t.open("GET","ses/"+e+".mp3"),t.responseType="arraybuffer",t.onload=()=>{if((t.status===200||t.status===0)&&t.response&&t.response.byteLength>100)ce.ac.decodeAudioData(t.response,(n)=>{if(ce.tampon[e]=n,e===ce.bekleyenMuzik)di(e,!0);if(e==="motor"&&ce.motorIstek)Po()},()=>{})},t.onerror=()=>{},t.send()}catch(t){}}function Qc(){if(!ce.ac)return;ce.efekt.gain.value=Ae.efekt?1:0,ce.muzik.gain.value=Ae.muzik?0.55:0}function Io(e){let t=ce.ac.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=6,t.rolloffFactor=0.9,t.maxDistance=200;let n=e.x-(x?x.gemi.x:0),i=e.y-(x?x.gemi.y:0),r=e.z;if(t.positionX)t.positionX.value=n,t.positionY.value=i,t.positionZ.value=r;else t.setPosition(n,i,r);return t.connect(ce.efekt),t}function be(e,t={}){if(!ce.ac||!Ae.efekt)return;if(ce.aktif>28)return;let n=t.vol===void 0?1:t.vol,i=t.konum?Io(t.konum):ce.efekt,r=ce.tampon[e];if(r){let a=ce.ac.createBufferSource();a.buffer=r,a.playbackRate.value=t.oran||1;let s=ce.ac.createGain();s.gain.value=n,a.connect(s),s.connect(i),ce.aktif++,a.onended=()=>{ce.aktif--},a.start()}else if(eh[e])eh[e](i,n)}var Aa=null;function De(e,t,n,i,r,a=0,s=0){let o=ce.ac,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();if(c.type=i,c.frequency.setValueAtTime(t,l),s)c.frequency.exponentialRampToValueAtTime(s,l+n);h.gain.setValueAtTime(0.0001,l),h.gain.exponentialRampToValueAtTime(r,l+0.01),h.gain.exponentialRampToValueAtTime(0.0001,l+n),c.connect(h),h.connect(e),c.start(l),c.stop(l+n+0.05)}function kt(e,t,n,i,r="lowpass",a=0,s=0){let o=ce.ac;if(!Aa){Aa=o.createBuffer(1,o.sampleRate*2,o.sampleRate);let u=Aa.getChannelData(0);for(let p=0;p<u.length;p++)u[p]=Math.random()*2-1}let l=o.currentTime+a,c=o.createBufferSource();c.buffer=Aa;let h=o.createBiquadFilter();if(h.type=r,h.frequency.setValueAtTime(i,l),s)h.frequency.exponentialRampToValueAtTime(s,l+t);let d=o.createGain();d.gain.setValueAtTime(0.0001,l),d.gain.exponentialRampToValueAtTime(n,l+0.01),d.gain.exponentialRampToValueAtTime(0.0001,l+t),c.connect(h),h.connect(d),d.connect(e),c.start(l,Math.random()),c.stop(l+t+0.05)}var eh={lazer:(e,t)=>De(e,1400,0.09,"square",0.05*t,0,500),lazer_guclu:(e,t)=>{De(e,900,0.14,"sawtooth",0.07*t,0,300)},fuze:(e,t)=>kt(e,0.5,0.15*t,400,"bandpass",0,2400),patlama_kucuk:(e,t)=>{kt(e,0.45,0.4*t,1800,"lowpass",0,200),De(e,120,0.3,"sine",0.3*t,0,40)},patlama_buyuk:(e,t)=>{kt(e,1,0.55*t,1200,"lowpass",0,90),De(e,80,0.8,"sine",0.5*t,0,30)},patlama_boss:(e,t)=>{kt(e,2.2,0.6*t,1500,"lowpass",0,60),De(e,60,2,"sine",0.6*t,0,25)},isabet:(e,t)=>De(e,700,0.06,"triangle",0.12*t,0,350),vuruldu:(e,t)=>{kt(e,0.6,0.5*t,900),De(e,300,0.5,"sawtooth",0.2*t,0,60)},kalkan:(e,t)=>{De(e,300,0.5,"sine",0.2*t,0,900),De(e,600,0.6,"sine",0.1*t,0.1,1500)},kalkan_vurus:(e,t)=>De(e,500,0.2,"sine",0.25*t,0,250),guc:(e,t)=>[660,880,1320].forEach((n,i)=>De(e,n,0.18,"triangle",0.15*t,i*0.07)),can:(e,t)=>[523,659,784,1047].forEach((n,i)=>De(e,n,0.25,"sine",0.18*t,i*0.08)),bomba:(e,t)=>{kt(e,1.6,0.7*t,3000,"lowpass",0,80),De(e,50,1.5,"sine",0.6*t,0,20)},dusman_ates:(e,t)=>De(e,500,0.15,"sawtooth",0.06*t,0,180),siren:(e,t)=>{for(let n=0;n<3;n++)De(e,440,0.4,"square",0.1*t,n*0.8,880),De(e,880,0.4,"square",0.1*t,n*0.8+0.4,440)},boss_kukreme:(e,t)=>{De(e,90,1.4,"sawtooth",0.35*t,0,45),kt(e,1.2,0.3*t,500)},gelis:(e,t)=>kt(e,0.35,0.12*t,300,"bandpass",0,3000),kaya_kirilma:(e,t)=>{kt(e,0.35,0.35*t,900),De(e,160,0.2,"triangle",0.15*t,0,70)},menu_sec:(e,t)=>De(e,880,0.06,"triangle",0.15*t),menu_tamam:(e,t)=>{De(e,660,0.08,"triangle",0.18*t),De(e,990,0.14,"triangle",0.18*t,0.07)},bolum_bitti:(e,t)=>[523,659,784,1047,1319].forEach((n,i)=>De(e,n,0.35,"triangle",0.2*t,i*0.13)),oyun_bitti:(e,t)=>[392,330,262,196].forEach((n,i)=>De(e,n,0.45,"triangle",0.2*t,i*0.25)),lazer_uyari:(e,t)=>De(e,1200,0.9,"sine",0.12*t,0,2400),lazer_isin:(e,t)=>{De(e,110,1,"sawtooth",0.25*t),kt(e,1,0.2*t,2000,"bandpass")},altin:(e,t)=>{De(e,1568,0.08,"square",0.06*t),De(e,2093,0.18,"square",0.06*t,0.06)},satin_al:(e,t)=>[784,988,1175,1568].forEach((n,i)=>De(e,n,0.2,"triangle",0.18*t,i*0.06)),yetersiz:(e,t)=>{De(e,180,0.15,"square",0.12*t),De(e,150,0.2,"square",0.12*t,0.18)},duvar_uyari:(e,t)=>{kt(e,1,0.3*t,200),[0,0.25].forEach((n)=>De(e,660,0.12,"square",0.1*t,n))},duvar_gecti:(e,t)=>kt(e,0.5,0.3*t,600,"bandpass",0,3000),isinlanma:(e,t)=>De(e,300,0.25,"sine",0.15*t,0,1800),simsek:(e,t)=>{kt(e,0.15,0.6*t,6000,"highpass"),kt(e,1.2,0.5*t,400,"lowpass",0.05,60)},bolunme:(e,t)=>{De(e,400,0.12,"sine",0.2*t,0,120),De(e,600,0.1,"sine",0.15*t,0.08,200)},keskin_sarj:(e,t)=>De(e,400,1.2,"sawtooth",0.06*t,0,2400),sinek:(e,t)=>De(e,900,0.4,"sawtooth",0.04*t,0,1100),yildiz:(e,t)=>[1319,1760,2637].forEach((n,i)=>De(e,n,0.3,"sine",0.15*t,i*0.09)),halka_yenilenme:(e,t)=>{De(e,100,1.8,"sawtooth",0.15*t,0,600),kt(e,1.8,0.15*t,300,"bandpass",0,2000)}};function di(e,t){if(!ce.ac)return;if(ce.muzikAd===e&&ce.muzikKaynak)return;ce.bekleyenMuzik=e;let{muzikKaynak:n,muzikKazanc:i}=ce,r=ce.ac.currentTime;if(n)i.gain.setValueAtTime(i.gain.value,r),i.gain.linearRampToValueAtTime(0,r+1.2),setTimeout(()=>{try{n.stop()}catch(l){}},1400),ce.muzikKaynak=null;ce.muzikAd=e;let a=ce.tampon[e];if(!a)return;let s=ce.ac.createBufferSource();s.buffer=a,s.loop=!0;let o=ce.ac.createGain();o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(1,r+(t?0.3:1.5)),s.connect(o),o.connect(ce.muzik),s.start(),ce.muzikKaynak=s,ce.muzikKazanc=o}function ph(){if(!ce.ac||!ce.muzikKaynak){ce.muzikAd=null;return}let{muzikKaynak:e,muzikKazanc:t}=ce,n=ce.ac.currentTime;t.gain.setValueAtTime(t.gain.value,n),t.gain.linearRampToValueAtTime(0,n+0.8),setTimeout(()=>{try{e.stop()}catch(i){}},900),ce.muzikKaynak=null,ce.muzikAd=null}function Po(){if(ce.motorIstek=!0,!ce.ac||ce.motor)return;let e=ce.ac.createGain();e.gain.value=0.18,e.connect(ce.efekt);let t;if(ce.tampon.motor)t=ce.ac.createBufferSource(),t.buffer=ce.tampon.motor,t.loop=!0,t.connect(e),t.start();else{let n=ce.ac.createOscillator(),i=ce.ac.createOscillator(),r=ce.ac.createBiquadFilter();n.type="sawtooth",n.frequency.value=55,i.type="sawtooth",i.frequency.value=55.8,r.type="lowpass",r.frequency.value=260,n.connect(r),i.connect(r),r.connect(e),n.start(),i.start(),t={stop:()=>{n.stop(),i.stop()},playbackRate:null}}ce.motor={kaynak:t,g:e}}function Na(){if(ce.motorIstek=!1,!ce.motor)return;try{ce.motor.kaynak.stop()}catch(e){}ce.motor=null}var Jd=Ve("sahne"),Wi=new $s({canvas:Jd,antialias:!1,powerPreference:"high-performance"});Wi.outputColorSpace=Hs;var ht=new Js,Gt=new zt(62,1.7777777777777777,0.1,600),Ia=1;function Lo(){let e=window.innerWidth||960,t=window.innerHeight||540;Wi.setPixelRatio(Math.min(window.devicePixelRatio||1,1)*Ia),Wi.setSize(e,t,!1),Gt.aspect=e/t,Gt.updateProjectionMatrix()}window.addEventListener("resize",Lo);Lo();var So=new mo(8952319,2232627,1.1);ht.add(So);var fh=new go(16777215,2.2);fh.position.set(4,6,5);ht.add(fh);ht.fog=new Ma(8,90,230);function Oa(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let r=new eo(i);return r.colorSpace=Hs,r}var Fa=Oa(64,64,(e)=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(0.25,"rgba(255,255,255,0.8)"),t.addColorStop(0.6,"rgba(255,255,255,0.15)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});function Qd(e,t){return Oa(256,128,(n,i,r)=>{let a=n.createLinearGradient(0,0,0,r);e.forEach((s,o)=>a.addColorStop(o/(e.length-1),s)),n.fillStyle=a,n.fillRect(0,0,i,r);for(let s=0;s<(t?40:160);s++)if(n.fillStyle="rgba("+(Math.random()>0.5?"255,255,255":"0,0,0")+","+oe(0.03,0.12)+")",t)n.fillRect(0,oe(0,r),i,oe(2,9));else n.beginPath(),n.arc(oe(0,i),oe(0,r),oe(2,14),0,Math.PI*2),n.fill()})}function ep(e){return Oa(128,128,(t)=>{for(let i=0;i<26;i++){let r=oe(44,84),a=oe(44,84),s=oe(10,30),o=t.createRadialGradient(r,a,0,r,a,s);o.addColorStop(0,e.replace("A","0.22")),o.addColorStop(1,e.replace("A","0")),t.fillStyle=o,t.fillRect(0,0,128,128)}let n=t.createRadialGradient(64,64,20,64,64,64);n.addColorStop(0,"rgba(0,0,0,1)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.globalCompositeOperation="destination-in",t.fillStyle=n,t.fillRect(0,0,128,128),t.globalCompositeOperation="source-over"})}var ko=700,zo=new Qe,Tn=new Float32Array(ko*3);for(let e=0;e<ko;e++)Tn[e*3]=oe(-70,70),Tn[e*3+1]=oe(-45,45),Tn[e*3+2]=oe(-220,10);zo.setAttribute("position",new wt(Tn,3));var tp=new ba(zo,new _r({size:0.55,map:Fa,transparent:!0,depthWrite:!1,blending:Bn,color:13625087,fog:!1}));ht.add(tp);var Gi=new mt;ht.add(Gi);function Uo(e){while(Gi.children.length){let n=Gi.children.pop();if(n.material){if(n.material.map)n.material.map.dispose();n.material.dispose()}if(n.geometry)n.geometry.dispose()}let t=new ye(new At(e.gezegen.boy,32,20),new Bi({map:Qd(e.gezegen.renk,e.gezegen.serit),fog:!1,emissive:new Pe(e.gezegen.isik||0),emissiveIntensity:0.25}));t.position.set(e.gezegen.x,e.gezegen.y,-380),Gi.add(t);for(let n=0;n<6;n++){let i=new yr(new Ni({map:ep(e.bulut[n%e.bulut.length]),transparent:!0,depthWrite:!1,blending:Bn,fog:!1,opacity:0.9}));i.position.set(oe(-220,220),oe(-110,110),oe(-420,-330));let r=oe(140,260);i.scale.set(r,r,1),Gi.add(i)}ht.fog.color.set(e.sis),Wi.setClearColor(e.sis),So.color.set(e.isik1),So.groundColor.set(e.isik2)}function Te(e,t=0,n=0,i=!0){return new Bi({color:e,emissive:t,emissiveIntensity:n,flatShading:i})}function yt(e,t){let n=new yr(new Ni({map:Fa,color:e,transparent:!0,depthWrite:!1,blending:Bn}));return n.scale.set(t,t,1),n}function mh(e="akinci"){let t=Wn[e]||Wn.akinci,n=new mt,i=e==="simsek"?2.9:e==="kale"?2.2:2.4,r=e==="kale"?0.6:e==="simsek"?0.34:0.42,a=new ye(new Qt(r,i,6),Te(15265535,t.renk,0.2));a.rotation.x=-Math.PI/2,n.add(a);let s=new ye(new et(r*1.2,0.35,1.3),Te(10466303));s.position.set(0,0.12,0.35),n.add(s);let o=new ye(new At(0.26,12,8),Te(6742271,2271999,0.9,!1));o.scale.set(1,0.7,1.6),o.position.set(0,0.28,-0.25),n.add(o);let l=Te(t.renk,t.renk,0.3),c=Te(t.uc,t.uc,0.8),h=[0.55];if(e==="simsek")[-1,1].forEach((u)=>{let p=new ye(new et(1.7,0.06,0.5),l);p.position.set(0.75*u,-0.05,0.7),p.rotation.y=-0.55*u,n.add(p);let g=new ye(new et(0.1,0.35,0.7),c);g.position.set(1.45*u,0.05,1.1),n.add(g)});else if(e==="kale"){let u=new ye(new et(3,0.22,1.3),l);u.position.set(0,-0.05,0.4),n.add(u),[-1,1].forEach((p)=>{let g=new ye(new et(0.45,0.5,1.6),Te(5925754));g.position.set(1.5*p,0.05,0.2),n.add(g);let v=new ye(new Lt(0.09,0.09,0.9,6),c);v.rotation.x=Math.PI/2,v.position.set(1.5*p,0.1,-0.9),n.add(v)}),h=[0.45,1]}else if(e==="yildiz")for(let u=0;u<4;u++){let p=Math.PI/4+u*Math.PI/2,g=new ye(new et(1.5,0.07,0.55),l);g.position.set(Math.cos(p)*0.75,Math.sin(p)*0.75,0.5),g.rotation.z=p,n.add(g);let v=new ye(new en(0.2,0),c);v.position.set(Math.cos(p)*1.5,Math.sin(p)*1.5,0.5),n.add(v)}else{let u=new ye(new et(2.8,0.08,0.9),l);u.position.set(0,-0.05,0.45),n.add(u),[-1,1].forEach((p)=>{let g=new ye(new et(0.14,0.45,0.9),c);g.position.set(1.4*p,0.12,0.5),n.add(g)})}n.userData.alevler=[];for(let u of h)[-1,1].forEach((p)=>{let g=new ye(new Lt(0.16,0.2,0.7,8),Te(8952268));g.rotation.x=Math.PI/2,g.position.set(u*p,-0.05,0.95),n.add(g);let v=yt(e==="simsek"?16768341:5623039,0.55);v.position.set(u*p,-0.05,1.4),n.add(v),n.userData.alevler.push(v)});let d=new ye(new Hn(1.9,1),new Ut({color:5614335,transparent:!0,opacity:0.25,wireframe:!0,blending:Bn,depthWrite:!1}));return d.visible=!1,n.add(d),n.userData.kalkan=d,n}function np(e,t){let n=new mt,{ana:i,isik:r}=t;if(e==="avci"){let a=new ye(new en(0.8,0),Te(i,r,0.25));a.scale.set(1,0.45,1.4),n.add(a),[-1,1].forEach((o)=>{let l=new ye(new et(1.1,0.06,0.5),Te(i));l.position.set(0.75*o,0,0.1),l.rotation.z=0.35*o,n.add(l)});let s=yt(r,0.9);s.position.set(0,0.15,0.6),n.add(s)}else if(e==="dalga"){let a=new ye(new Gn(0.6,0.18,6,12),Te(i,r,0.35));n.add(a);let s=new ye(new At(0.32,10,8),Te(16777215,r,1,!1));n.add(s)}else if(e==="tank"){let a=new ye(new et(2.2,1,2),Te(i,r,0.15));n.add(a);let s=new ye(new Lt(0.35,0.35,1.6,8),Te(5592422));s.rotation.x=Math.PI/2,s.position.set(0,0.2,1.1),n.add(s),[-1,1].forEach((l)=>{let c=new ye(new et(0.4,1.4,2.4),Te(i));c.position.x=1.3*l,n.add(c)});let o=yt(r,1.4);o.position.set(0,0.6,0.9),n.add(o)}else if(e==="kamikaze"){let a=new ye(new Qt(0.55,1.8,5),Te(i,r,0.5));a.rotation.x=Math.PI/2,n.add(a);let s=yt(16755251,1.2);s.position.z=-1,n.add(s)}else if(e==="mayin"){let a=new ye(new Hn(0.7,0),Te(4473941,r,0.2));n.add(a);for(let o=0;o<8;o++){let l=new ye(new Qt(0.14,0.6,4),Te(8947865)),c=new E(oe(-1,1),oe(-1,1),oe(-1,1)).normalize();l.position.copy(c.clone().multiplyScalar(0.8)),l.quaternion.setFromUnitVectors(new E(0,1,0),c),n.add(l)}let s=yt(16724787,1.3);n.add(s),n.userData.yanip=s}else if(e==="kaya"){let a=new Hn(1,1),s=a.attributes.position;for(let o=0;o<s.count;o++){let l=new E().fromBufferAttribute(s,o);l.multiplyScalar(oe(0.75,1.2)),s.setXYZ(o,l.x,l.y,l.z)}a.computeVertexNormals(),n.add(new ye(a,Te(t.kaya||8022618,t.kayaIsik||0,0.2)))}else if(e==="bolucu"){let a=new ye(new si(0.9,0),Te(11558143,13667583,0.45));n.add(a);for(let s=0;s<3;s++){let o=s/3*Math.PI*2,l=new ye(new At(0.35,8,6),Te(16777215,13667583,0.9,!1));l.position.set(Math.cos(o)*0.75,Math.sin(o)*0.75,0.2),n.add(l)}}else if(e==="sinek"){let a=new ye(new xr(0.45,0),Te(16772693,16755200,0.7));n.add(a);let s=yt(16763955,0.9);n.add(s)}else if(e==="yuva"){let a=new ye(new Lt(2.2,2.6,0.9,10),Te(5595246,r,0.15));a.rotation.x=Math.PI/2,n.add(a);for(let o=0;o<6;o++){let l=o/6*Math.PI*2,c=yt(16759603,0.9);c.position.set(Math.cos(l)*1.7,Math.sin(l)*1.7,0.6),n.add(c)}let s=new ye(new At(0.6,12,8),Te(16777215,r,1,!1));s.position.z=0.6,n.add(s)}else if(e==="keskin"){let a=new ye(new en(0.7,0),Te(3159100,16720452,0.3));a.scale.set(0.8,0.8,1.6),n.add(a);let s=new ye(new Lt(0.08,0.12,2.2,6),Te(8947865));s.rotation.x=Math.PI/2,s.position.z=1.4,n.add(s);let o=yt(16720435,1.1);o.position.z=2.5,n.add(o),n.userData.goz=o}else if(e==="isinlanan"){let a=new ye(new Fi(0.5,0.16,40,6),Te(3399167,2271999,0.6));n.add(a);let s=yt(6745855,1.6);n.add(s)}return n}var ip=(()=>{let e=Oa(128,128,(t)=>{t.fillStyle="#6a6a72",t.fillRect(0,0,128,128),t.fillStyle="#4a4a52",t.fillRect(4,4,56,56),t.fillRect(68,4,56,56),t.fillRect(4,68,56,56),t.fillRect(68,68,56,56),t.fillStyle="#9a9aa2";for(let[n,i]of[[10,10],[54,10],[10,54],[54,54],[74,74],[118,74],[74,118],[118,118]])t.fillRect(n-2,i-2,4,4);t.fillStyle="rgba(255,200,60,0.5)",t.fillRect(68,30,56,4),t.fillRect(4,94,56,4)});return e.wrapS=e.wrapT=ac,e})();function rp(e,t,n,i,r){let a=new mt,s=22,o=14,l=0.8,c=(u,p,g,v)=>{if(p-u<0.05||v-g<0.05)return;let f=ip.clone();f.needsUpdate=!0,f.repeat.set((p-u)/6,(v-g)/6);let _=new Bi({map:f,color:r.duvar||3818064,emissive:r.isik,emissiveIntensity:0.05}),y=new ye(new et(p-u,v-g,0.8),_);y.position.set((u+p)/2,(g+v)/2,0),a.add(y)};c(-22,e-n/2,-14,14),c(e+n/2,22,-14,14),c(e-n/2,e+n/2,t+i/2,14),c(e-n/2,e+n/2,-14,t-i/2);let h=new Ut({color:6750156});[[n+0.4,0.2,0,i/2],[n+0.4,0.2,0,-i/2],[0.2,i,-n/2,0],[0.2,i,n/2,0]].forEach(([u,p,g,v])=>{let f=new ye(new et(u,p,0.9),h);f.position.set(e+g,t+v,0),a.add(f)});let d=yt(6750156,Math.max(n,i)*1.4);return d.position.set(e,t,0.6),d.material.opacity=0.35,a.add(d),a}function ap(e){let t=new mt,n=br[e].renk,i=new ye(new en(0.75,0),Te(n,n,0.9));t.add(i);let r=new ye(new Gn(1,0.07,6,20),new Ut({color:16777215}));t.add(r),t.userData.halka=r;let a=yt(n,3.2);return t.add(a),t}var br={cift:{ad:"Çift atış",renk:16765498},yayilim:{ad:"Yayılan atış",renk:4521847},fuze:{ad:"Güdümlü füze",renk:16730698},kalkan:{ad:"Kalkan",renk:4892927},can:{ad:"Ek can",renk:16737996},bomba:{ad:"Bomba",renk:16777215}},Er={avci:{can:2,hiz:18,r:1.1,puan:100,ates:2.4},dalga:{can:1,hiz:22,r:1,puan:80},tank:{can:9,hiz:10,r:1.9,puan:300,ates:1.7,yayilim:3},kamikaze:{can:2,hiz:30,r:1,puan:150},mayin:{can:3,hiz:13,r:1.2,puan:120},kaya:{can:4,hiz:15,r:1.5,puan:50},bolucu:{can:5,hiz:14,r:1.2,puan:160},sinek:{can:1,hiz:20,r:0.75,puan:40},yuva:{can:16,hiz:6,r:2.5,puan:450,ates:2.6},keskin:{can:4,hiz:16,r:1.1,puan:250},isinlanan:{can:3,hiz:15,r:1,puan:200,ates:2.2}},hi=[{ad:"Göktaşı Kuşağı",muzik:"muzik_1",sure:105,sis:460050,isik1:10070783,isik2:3351057,gezegen:{renk:["#c98a4a","#8a5a33","#5a3a22"],boy:90,x:150,y:40,serit:!0},bulut:["rgba(255,160,90,A)","rgba(140,90,255,A)"],renk:{ana:13647936,isik:16737860,kaya:9074016},turler:{kaya:6,avci:3,dalga:2},siklik:1.25,boss:"tas"},{ad:"Buz Gezegeni Yörüngesi",muzik:"muzik_2",sure:115,sis:266268,isik1:11462911,isik2:1127253,gezegen:{renk:["#e8fbff","#8fd3ff","#3a7fbf"],boy:110,x:-160,y:30,serit:!1,isik:1127253},bulut:["rgba(120,220,255,A)","rgba(180,200,255,A)"],renk:{ana:3837920,isik:6745855,kaya:12577023,kayaIsik:2254506},turler:{avci:3,dalga:3,mayin:2,kaya:2},siklik:1.15,boss:"buz"},{ad:"Uzaylı Kovanı",muzik:"muzik_3",sure:120,sis:397832,isik1:11992986,isik2:2241297,gezegen:{renk:["#a6ff5a","#4a9a2a","#1a3a12"],boy:100,x:120,y:-50,serit:!1,isik:1127168},bulut:["rgba(140,255,90,A)","rgba(255,230,80,A)"],renk:{ana:6998826,isik:16772676,kaya:5925434},turler:{dalga:4,kamikaze:3,avci:2},siklik:1.05,boss:"kovan"},{ad:"Ateş Bulutsusu",muzik:"muzik_4",sure:125,sis:1443332,isik1:16756858,isik2:4460800,gezegen:{renk:["#fff2a0","#ff8a2a","#a01a0a"],boy:120,x:-140,y:-30,serit:!0,isik:6689024},bulut:["rgba(255,120,40,A)","rgba(255,60,90,A)"],renk:{ana:16738842,isik:16768307,kaya:6957594,kayaIsik:16724736},turler:{tank:2,avci:3,kamikaze:2,mayin:2,kaya:1},siklik:1,boss:"alev"},{ad:"Kara Delik",muzik:"muzik_5",sure:130,sis:524820,isik1:13672703,isik2:2228275,gezegen:{renk:["#000000","#2a0a4a","#000000"],boy:95,x:0,y:55,serit:!0,isik:6689194},bulut:["rgba(180,80,255,A)","rgba(80,120,255,A)","rgba(255,80,200,A)"],renk:{ana:10107647,isik:16738047,kaya:3811914,kayaIsik:7807692},turler:{avci:3,dalga:3,tank:2,kamikaze:3,mayin:2,kaya:1},siklik:0.9,boss:"goz"},{ad:"Gemi Mezarlığı",muzik:"muzik_6",sure:125,sis:789000,isik1:16765600,isik2:2759184,gezegen:{renk:["#8a8a8a","#4a4440","#1a1816"],boy:105,x:140,y:45,serit:!1,isik:2232576},bulut:["rgba(255,170,90,A)","rgba(120,120,140,A)"],renk:{ana:9071178,isik:16755268,kaya:5920096,kayaIsik:3348992,duvar:11577496},turler:{avci:3,tank:2,bolucu:3,kaya:2,mayin:1},siklik:1,duvar:15,boss:"hurda",ipucu:"Bu bölümde dev duvarlar var. Duvardaki boşluğu bul ve içinden geç. Boşluğun yeri sesli söylenir ve oradan zil sesi gelir."},{ad:"Elektrik Fırtınası",muzik:"muzik_7",sure:125,sis:264216,isik1:10143999,isik2:1055300,gezegen:{renk:["#c8e0ff","#4a6aff","#101a55"],boy:115,x:-150,y:40,serit:!0,isik:1122918},bulut:["rgba(90,150,255,A)","rgba(200,220,255,A)"],renk:{ana:3828479,isik:8969727,kaya:3818598,kayaIsik:2245802},turler:{dalga:3,isinlanan:3,avci:2,sinek:2},siklik:0.95,simsek:6,boss:"firtina",ipucu:"Fırtınada şimşekler çakar. İnce mavi çizgiyi ve uyarı sesini duyunca hemen yer değiştir."},{ad:"Kristal Kuşağı",muzik:"muzik_8",sure:130,sis:787480,isik1:14727423,isik2:2756676,gezegen:{renk:["#ffd8ff","#b05cff","#3a1060"],boy:100,x:130,y:-45,serit:!1,isik:4460902},bulut:["rgba(220,120,255,A)","rgba(120,220,255,A)"],renk:{ana:11558143,isik:16746751,kaya:13148415,kayaIsik:7812044,duvar:12098272},turler:{keskin:2,kaya:3,bolucu:2,avci:2,mayin:1},siklik:0.95,duvar:13,boss:"kristal",ipucu:"Keskin nişancılar seni hedef alır. Kırmızı çizgi ve yükselen ses gelince yerinden çekil."},{ad:"Robot Fabrikası",muzik:"muzik_9",sure:130,sis:658446,isik1:13162728,isik2:1712168,gezegen:{renk:["#d0d8e0","#6a7a8a","#202830"],boy:110,x:-120,y:-40,serit:!0,isik:2239027},bulut:["rgba(255,80,80,A)","rgba(150,170,190,A)"],renk:{ana:8030873,isik:16724804,kaya:5595242,kayaIsik:2228224,duvar:11056320},turler:{yuva:1.5,tank:2,keskin:2,kamikaze:2,avci:2,sinek:1},siklik:0.9,duvar:17,boss:"robot",ipucu:"Büyük yuva gemileri sürekli küçük sinek robotlar çıkarır. Önce yuvayı vur."},{ad:"Galaksi Merkezi",muzik:"muzik_10",sure:140,sis:919558,isik1:16770720,isik2:3349000,gezegen:{renk:["#fff8d0","#ffb040","#401000"],boy:140,x:0,y:60,serit:!0,isik:6697728},bulut:["rgba(255,200,90,A)","rgba(255,90,160,A)","rgba(120,90,255,A)"],renk:{ana:16756800,isik:16772744,kaya:6965802,kayaIsik:16737792,duvar:12626056},turler:{avci:2,dalga:2,tank:2,kamikaze:2,mayin:1,bolucu:2,keskin:1.5,isinlanan:1.5,yuva:0.8},siklik:0.85,duvar:16,simsek:10,boss:"imparator",bossMuzik:"muzik_son_boss",ipucu:"Son bölüm! Bütün düşmanlar, duvarlar ve şimşekler burada. Karanlık İmparator seni bekliyor."}],gh={tas:{ad:"Taş Muhafız",can:60,renk:9075306,isik:16742195,parca:2,saldirilar:["yayilim","kaya","yayilim"],hiz:1,govde:"kaya"},buz:{ad:"Buz Ejderi",can:80,renk:10476799,isik:3394815,parca:3,saldirilar:["halka","nisan","yayilim"],hiz:1.1,govde:"buz"},kovan:{ad:"Kovan Kraliçesi",can:95,renk:6988330,isik:16772659,parca:4,saldirilar:["cagir","yayilim","halka"],hiz:1,govde:"kovan"},alev:{ad:"Alev Çekirdeği",can:110,renk:13386769,isik:16763938,parca:4,saldirilar:["lazer","halka","nisan"],hiz:1.2,govde:"alev"},goz:{ad:"Karanlık Göz",can:140,renk:3807834,isik:16729343,parca:6,saldirilar:["lazer","cagir","halka","nisan","yayilim"],hiz:1.3,govde:"goz"},hurda:{ad:"Hurda Devi",can:165,renk:7035464,isik:16750899,parca:4,saldirilar:["kaya","yayilim","cagir","nisan"],hiz:1,govde:"hurda"},firtina:{ad:"Fırtına Kuşu",can:180,renk:2767498,isik:6737151,parca:4,saldirilar:["lazer","halka","nisan","lazer","yayilim"],hiz:1.4,govde:"firtina"},kristal:{ad:"Kristal Örümcek",can:200,renk:10116351,isik:16746751,parca:6,saldirilar:["halka","yayilim","nisan","kaya"],hiz:1.2,govde:"kristal"},robot:{ad:"Robot Komutan",can:220,renk:8030873,isik:16724804,parca:4,saldirilar:["cagir","lazer","yayilim","nisan","halka"],hiz:1.15,govde:"robot"},imparator:{ad:"Karanlık İmparator",can:280,renk:1707818,isik:16765498,parca:6,ikinciHalka:!0,saldirilar:["lazer","cagir","halka","nisan","yayilim","kaya","lazer"],hiz:1.35,govde:"imparator"}},oi=1.7;function sp(e,t){let{renk:n,isik:i}=e,r=(a,s,o=0,l=0,c=0)=>{let h=new ye(a,s);return h.position.set(o,l,c),t.add(h),h};switch(e.govde){case"buz":{r(new en(3,0),Te(n,i,0.25));for(let a=0;a<8;a++){let s=a/8*Math.PI*2,o=r(new Qt(0.45,2.6,4),Te(15268863,i,0.4),Math.cos(s)*2.8,Math.sin(s)*2.8,-0.4);o.rotation.z=s-Math.PI/2}return}case"kovan":{r(new At(3,14,10),Te(n,i,0.15)).scale.set(1,0.85,1);for(let s=0;s<14;s++){let o=new E(oe(-1,1),oe(-1,1),oe(0,1)).normalize().multiplyScalar(2.7);r(new Lt(0.45,0.45,0.5,6),Te(16768307,i,0.6),o.x,o.y*0.85,o.z)}return}case"alev":{r(new At(3,18,12),Te(16742178,16733440,0.8,!1));for(let s=0;s<10;s++){let o=s/10*Math.PI*2,l=r(new Qt(0.6,2.2,6),Te(16763955,16755200,1),Math.cos(o)*3.2,Math.sin(o)*3.2,0);l.rotation.z=o-Math.PI/2}let a=yt(16746547,14);t.add(a);return}case"goz":{r(new At(3,20,14),Te(15919359,4465254,0.2,!1));let a=r(new Oi(1.7,24),new Ut({color:i}),0,0,2.95);r(new Oi(0.8,20),new Ut({color:0}),0,0,3);return}case"hurda":{for(let a=0;a<12;a++)r(new et(oe(1,2.4),oe(1,2.4),oe(1,2.4)),Te([7035464,5595238,8014384][a%3],i,0.08),oe(-2,2),oe(-2,2),oe(-1.2,1.2)).rotation.set(oe(0,3),oe(0,3),oe(0,3));return}case"firtina":{r(new Fi(2.2,0.55,80,10),Te(n,i,0.5)),[-1,1].forEach((a)=>{let s=r(new et(5.5,0.15,1.8),Te(4877055,i,0.5),a*4.2,0.6,0);s.rotation.z=-0.3*a});return}case"kristal":{r(new en(2.2,0),Te(n,i,0.5));for(let a=0;a<8;a++){let s=a/8*Math.PI*2,o=r(new Lt(0.18,0.08,4.2,5),Te(14268671,i,0.3),Math.cos(s)*2.6,Math.sin(s)*2.6,-0.8);o.rotation.z=s-Math.PI/2,o.rotation.x=0.4}return}case"robot":{r(new et(4.6,3.6,2.6),Te(n,i,0.1)),r(new et(2,1.4,1.6),Te(10135734),0,2.6,0),[-0.5,0.5].forEach((a)=>{let s=yt(i,1.2);s.position.set(a,2.6,0.9),t.add(s)}),[-1,1].forEach((a)=>r(new et(1.2,3.4,1.2),Te(5924464),a*3,-0.2,0));return}case"imparator":{r(new si(3,0),Te(n,i,0.2));let a=r(new Gn(2.4,0.3,6,24),Te(16765498,16755200,0.7),0,2.6,0);a.rotation.x=Math.PI/2;for(let s=0;s<7;s++){let o=s/7*Math.PI*2;r(new Qt(0.3,1.2,4),Te(16765498,16755200,0.7),Math.cos(o)*2.4,3.2,Math.sin(o)*2.4)}return}default:{let a=new Hn(3.2,1),s=a.attributes.position;for(let o=0;o<s.count;o++){let l=new E().fromBufferAttribute(s,o);l.multiplyScalar(oe(0.85,1.12)),s.setXYZ(o,l.x,l.y,l.z)}a.computeVertexNormals(),r(a,Te(n,i,0.15))}}}function op(e){let t=new mt,n=e.govde,i=n==="buz"||n==="kristal"?new en(1,0):n==="robot"||n==="hurda"?new et(1.5,1.5,1.5):n==="kovan"?new At(0.95,10,8):n==="goz"||n==="imparator"?new At(0.9,14,10):new si(1,0);t.add(new ye(i,Te(n==="goz"?16777215:e.renk,e.isik,0.4)));let r=new ye(new Lt(0.22,0.3,1.4,6),Te(4473941));r.rotation.x=Math.PI/2,r.position.z=0.9,t.add(r);let a=yt(e.isik,1.8);return a.position.z=1.4,t.add(a),t}function vh(e,t,n,i){let r=[];for(let a=0;a<t.parca;a++){let s=a/t.parca*Math.PI*2+Math.PI/t.parca+i,o=op(t);o.position.set(Math.cos(s)*n,Math.sin(s)*n,0.8),e.add(o),r.push({grup:o,a:s})}return r}function lp(e){let t=new mt,n=new mt;t.add(n),sp(e,n);let i=new ye(new Gn(3.9,0.3,8,28),Te(5592422,e.isik,0.3));n.add(i),t.userData.halka=i;let r=new ye(new At(1.1,16,12),Te(16777215,e.isik,1.2,!1));r.position.z=3.2,t.add(r);let a=yt(e.isik,5);return a.position.z=3.4,t.add(a),t.userData.cekirdek=r,t.userData.cekirdekParilti=a,{grup:t,parcalar:vh(t,e,3.9,0)}}var cp=new et(0.12,0.12,2.2),yh=new Ut({color:9434367}),hp=new Ut({color:16773754}),up=new Qt(0.15,0.8,6),dp=new Ut({color:16742229});function Ba(e,t){let n=[];for(let i=0;i<t;i++){let r=e();r.aktif=!1,r.nesne.visible=!1,ht.add(r.nesne),n.push(r)}return{liste:n,al(){for(let i of n)if(!i.aktif)return i.aktif=!0,i.nesne.visible=!0,i;return null},birak(i){i.aktif=!1,i.nesne.visible=!1},hepsiniBirak(){for(let i of n)i.aktif=!1,i.nesne.visible=!1}}}var Vi=Ba(()=>{let e=new mt,t=new ye(cp,yh);e.add(t);let n=yt(5627391,0.9);return e.add(n),{nesne:e,govde:t,par:n}},90),ka=Ba(()=>{let e=new mt,t=new ye(up,dp);t.rotation.x=-Math.PI/2,e.add(t);let n=yt(16746564,1.3);return n.position.z=0.5,e.add(n),{nesne:e}},16),tn=Ba(()=>{let e=new mt,t=new ye(new At(0.28,8,6),new Ut({color:16777215}));e.add(t);let n=yt(16733559,1.6);return e.add(n),{nesne:e,par:n}},140),Xi=900,Tr=new Qe,ln=new Float32Array(Xi*3),Pa=new Float32Array(Xi*3);Tr.setAttribute("position",new wt(ln,3));Tr.setAttribute("color",new wt(Pa,3));var _h=new ba(Tr,new _r({size:0.9,map:Fa,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Bn}));_h.frustumCulled=!1;ht.add(_h);var Ha=[];for(let e=0;e<Xi;e++)Ha.push({omur:0,ilk:1,vx:0,vy:0,vz:0,r:0,g:0,b:0}),ln[e*3+2]=9999;var yo=0,bo=1;function Ft(e,t,n,i,r,a,s=0.8,o=1){let l=new Pe(r);i=Math.round(i*bo);for(let c=0;c<i;c++){let h=yo;yo=(yo+1)%Xi;let d=Ha[h],u=new E(oe(-1,1),oe(-1,1),oe(-1,1)*o).normalize().multiplyScalar(a*oe(0.3,1));d.vx=u.x,d.vy=u.y,d.vz=u.z,d.omur=d.ilk=s*oe(0.6,1.2),d.r=l.r,d.g=l.g,d.b=l.b,ln[h*3]=e,ln[h*3+1]=t,ln[h*3+2]=n}}function pp(e){for(let t=0;t<Xi;t++){let n=Ha[t];if(n.omur<=0)continue;n.omur-=e;let i=Math.max(0,n.omur/n.ilk);if(ln[t*3]+=n.vx*e,ln[t*3+1]+=n.vy*e,ln[t*3+2]+=n.vz*e,n.vx*=0.97,n.vy*=0.97,n.vz*=0.97,Pa[t*3]=n.r*i,Pa[t*3+1]=n.g*i,Pa[t*3+2]=n.b*i,n.omur<=0)ln[t*3+2]=9999}Tr.attributes.position.needsUpdate=!0,Tr.attributes.color.needsUpdate=!0}var za=Ba(()=>({nesne:new yr(new Ni({map:Fa,transparent:!0,depthWrite:!1,blending:Bn})),t:0,sure:0.5,boy:4}),20);function ji(e,t,n,i,r,a=40){let s=za.al();if(s)s.nesne.position.set(e,t,n),s.t=0,s.sure=0.35+i*0.06,s.boy=i,s.nesne.material.color.set(r),s.nesne.material.opacity=1,s.nesne.scale.set(0.1,0.1,1);Ft(e,t,n,a,r,6+i*2.5,0.7+i*0.06),Ft(e,t,n,a*0.5,16777215,3+i,0.4)}var qi="menu",x=null,_t=mh();_t.scale.setScalar(0.62);_t.visible=!1;ht.add(_t);function fp(e){ht.remove(_t),_t.traverse((t)=>{if(t.geometry)t.geometry.dispose()}),_t=mh(e),_t.scale.setScalar(0.62),ht.add(_t)}var ot=new mt;ht.add(ot);function mp(e){return e==="kucuk"?{can:7,bomba:4,mermiHiz:15,atesCarpan:0.55,dusmanCan:0.7,siklik:1.45,kutuIhtimal:0.2,nisan:!0,bossCan:0.6,saldiriBekle:1.5,cekim:9,yaricapEk:0.5,dokunulmaz:3}:{can:4,bomba:3,mermiHiz:24,atesCarpan:1,dusmanCan:1,siklik:1,kutuIhtimal:0.12,nisan:!1,bossCan:1,saldiriBekle:1,cekim:5,yaricapEk:0.15,dokunulmaz:2.2}}function hn(e,t,n=!1){xh();let i=mp(e),r=Ae[e],a=Wn[r.gemi]?r.gemi:"akinci",s=Wn[a],o=(d)=>Co(e,d),l=n?1:t;x={profil:e,z:i,sonsuz:n,gemiTip:a,bolumNo:l,b:hi[l-1],can:Math.max(1,i.can+s.can+o("zirh")),bomba:i.bomba+o("bomba"),puan:0,vurulma:0,gemi:{x:0,y:-0.5,vx:0,vy:0,dokunulmaz:2,kalkan:Math.max(s.kalkan,o("kalkan")>=3?6:0)},silah:s.silah,silahSeviye:1,fuze:0,baslangicSilah:s.silah,hasar:1+0.2*o("lazer"),atesAraligi:(e==="kucuk"?0.15:0.17)/(s.atesHiz*(1+0.12*o("atis"))),gemiHiz:s.hiz,kalkanSure:12+4*o("kalkan"),fuzeSure:o("fuze")>=1?24:14,fuzeAralik:o("fuze")>=2?0.6:0.9,kaliciFuze:o("fuze")>=3,cekim:i.cekim+3*o("miknatis"),atesSayac:0,fuzeSayac:0,t:0,dogmaSayac:2.5,dizilisSayac:9,kutuSayac:18,duvarSayac:10,simsekSayac:8,dusmanlar:[],kutular:[],altinlar:[],duvarlar:[],boss:null,bossGeldi:!1,lazerler:[],bitti:!1,durdu:!1,sarsinti:0,hiz:1,sonsuzSeviye:1,sonsuzBossSayac:95,yakinUyari:0,durumSayac:0,kazanilan:0,oldurulen:0,altinSesSayac:0},fp(a),Uo(x.b),_t.visible=!0,_t.position.set(0,-0.5,0),qi="oyun",wh(),Ve("hud").style.display="flex",Ve("ilerleme").style.display=n?"none":"block",un(),di(x.b.muzik),Po();let c=n?"Sonsuz mod":"Bölüm "+x.bolumNo+": "+x.b.ad;ui(n?"SONSUZ MOD":"BÖLÜM "+x.bolumNo,n?"Ne kadar dayanabilirsin?":x.b.ad,3);let h=c+". "+s.ad+" gemisiyle. "+x.can+" canın, "+x.bomba+" bomban var.";if(!n&&x.b.ipucu)h+=" "+x.b.ipucu;else if(!n&&l===1)h+=" Yön tuşlarıyla gemiyi yönet, ateş kendiliğinden. Tamam tuşu bomba atar. Düşmanlardan düşen altınları topla, hangarda gemini geliştir.";je(h,!0,!0)}function xh(){for(let e of x?x.dusmanlar:[])if(ot.remove(e.grup),e.nisanCizgi)ht.remove(e.nisanCizgi);for(let e of x?x.kutular:[])ot.remove(e.grup);for(let e of x?x.altinlar:[])ot.remove(e.grup);for(let e of x?x.duvarlar:[])ot.remove(e.grup),e.grup.traverse((t)=>{if(t.geometry)t.geometry.dispose()});if(x&&x.boss)ot.remove(x.boss.grup);if(x)for(let e of x.lazerler)ht.remove(e.mesh);while(ot.children.length)ot.remove(ot.children[0]);Vi.hepsiniBirak(),tn.hepsiniBirak(),ka.hepsiniBirak(),za.hepsiniBirak();for(let e=0;e<Xi;e++)Ha[e].omur=0,ln[e*3+2]=9999;Ve("bossBar").style.display="none"}function cn(e,t,n,i,r={}){let a=Er[e],s=x.b,o=np(e,s.renk);if(e==="kaya"){let d=r.boy||oe(0.9,1.7);o.scale.setScalar(d),r.boy=d}o.position.set(t,n,i),ot.add(o);let l=x.sonsuz?1+x.sonsuzSeviye*0.15:1+(x.bolumNo-1)*0.1,c=Math.max(1,Math.round(a.can*x.z.dusmanCan*(r.boy?r.boy:1)*l)),h={tur:e,grup:o,x:t,y:n,z:i,can:c,maxCan:c,r:a.r*(r.boy||1),hiz:a.hiz*(r.hizCarpan||1)*x.hiz,t:oe(0,6),atesSayac:a.ates?oe(1,a.ates/x.z.atesCarpan):0,ox:t,oy:n,dalgaGenlik:r.genlik||0,dalgaHiz:r.dalgaHiz||2,donus:new E(oe(-1,1),oe(-1,1),oe(-1,1)),hedefKilit:!1,vurulduSayac:0,durum:"gel",durumT:0,isinSayac:oe(1,2),yavruSayac:2};if(x.dusmanlar.push(h),x.dusmanlar.length<6||Math.random()<0.3)be("gelis",{vol:0.6,konum:{x:t,y:n,z:Math.max(i,-60)}});return h}function gp(){let e=uh(x.b.turler),t=oe(-7,7),n=oe(-4,4);cn(e,t,n,-170)}function vp(){let e=Math.random()<0.6?"dalga":"avci",t=qd(0,3),n=-170;if(t===0)for(let i=0;i<5;i++)cn(e,-6+i*3,oe(-2,2),-170-i*4);else if(t===1)for(let i=0;i<5;i++)cn(e,(i-2)*2.6,Math.abs(i-2)*1.4-1,-170-Math.abs(i-2)*5);else if(t===2){let i=oe(-2,2);for(let r=0;r<6;r++)cn("dalga",0,i,-170-r*6,{genlik:5,dalgaHiz:1.6})}else for(let i=0;i<6;i++){let r=i/6*Math.PI*2;cn(e,Math.cos(r)*4,Math.sin(r)*2.6,-170)}}function Mh(e,t,n,i){if(!i){let a={cift:3,yayilim:2,fuze:2,kalkan:2,bomba:1.5,can:x.can<3?2:0.8};if(x.silah==="yayilim")a.yayilim=0.6;i=uh(a)}let r=ap(i);r.position.set(e,t,n),ot.add(r),x.kutular.push({tur:i,grup:r,x:e,y:t,z:n})}function yp(e){let t=x.gemi;if(x.atesSayac-=e,x.atesSayac<=0){x.atesSayac=x.atesAraligi;let n=x.silah==="tek"?[[0,0]]:x.silah==="cift"?[[-0.55,0],[0.55,0]]:x.silahSeviye>=2?[[0,0],[-0.3,-0.12],[0.3,0.12],[-0.6,-0.24],[0.6,0.24]]:[[0,0],[-0.3,-0.12],[0.3,0.12]];for(let[i,r]of n){let a=Vi.al();if(!a)break;a.x=t.x+i,a.y=t.y,a.z=-1.4,a.vx=r*30,a.vy=0,a.guclu=x.silah!=="tek",a.govde.material=a.guclu?hp:yh,a.par.material.color.set(a.guclu?16769126:5627391),a.nesne.position.set(a.x,a.y,a.z)}be(x.silah==="tek"?"lazer":"lazer_guclu",{vol:0.35,oran:oe(0.95,1.05)})}if(x.fuze>0||x.kaliciFuze){let n=x.fuze>0;if(n)x.fuze-=e;if(x.fuzeSayac-=e,x.fuzeSayac<=0){x.fuzeSayac=n?x.fuzeAralik:1.6;for(let i of[-1,1]){let r=ka.al();if(!r)break;r.x=t.x+i*1.3,r.y=t.y,r.z=-0.5,r.vx=i*6,r.vy=4,r.vz=-20,r.hedef=null,r.omur=4,r.nesne.position.set(r.x,r.y,r.z)}be("fuze",{vol:0.5})}if(n&&x.fuze<=0)je("Füze takviyesi bitti.",!1),un()}}function th(e,t,n,i){let r=null,a=1/0;for(let s of x.dusmanlar){if(s.z>n||s.z<-150)continue;let o=s.x-e,l=s.y-t,c=o*o+l*l;if(i&&c>i*i)continue;let h=c+(n-s.z)*0.2;if(h<a)a=h,r=s}if(x.boss&&x.boss.hazir){let s=Ip();if(s){let o=s.x-e,l=s.y-t,c=o*o+l*l;if(!i||c<i*i*4){if(c+4<a)r=s}}}return r}function _p(e){for(let n of Vi.liste){if(!n.aktif)continue;let i=n.z;if(n.z-=95*e,x.z.nisan){let a=th(n.x,n.y,n.z,3.2);if(a)n.x+=Hi(a.x-n.x,-1,1)*9*e,n.y+=Hi(a.y-n.y,-1,1)*9*e}if(n.x+=n.vx*e,n.y+=n.vy*e,n.nesne.position.set(n.x,n.y,n.z),n.z<-175){Vi.birak(n);continue}if(x.duvarlar.length&&wp(n.x,n.y,n.z,i)){Ft(n.x,n.y,n.z,4,16755302,4,0.2),Vi.birak(n);continue}let r=!1;for(let a of x.dusmanlar){if(a.z>i+1||a.z<n.z-1.5)continue;let s=a.x-n.x,o=a.y-n.y,l=a.r+0.25+x.z.yaricapEk;if(s*s+o*o<l*l){Eo(a,n.guclu?1.4:1),r=!0;break}}if(!r&&x.boss)r=ih(n.x,n.y,n.z,i,n.guclu?1.4:1);if(r)Ft(n.x,n.y,n.z,5,11206655,5,0.25),Vi.birak(n)}for(let n of ka.liste){if(!n.aktif)continue;if(n.omur-=e,!n.hedef||n.hedef.can!==void 0&&n.hedef.can<=0)n.hedef=th(n.x,n.y,n.z,0);if(n.hedef){let r=n.hedef.x,a=n.hedef.y,s=n.hedef.z,o=new E(r-n.x,a-n.y,s-n.z).normalize().multiplyScalar(48);n.vx+=(o.x-n.vx)*4*e,n.vy+=(o.y-n.vy)*4*e,n.vz+=(o.z-n.vz)*4*e}else n.vz-=30*e;if(n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.nesne.position.set(n.x,n.y,n.z),n.nesne.lookAt(n.x+n.vx,n.y+n.vy,n.z+n.vz),Math.random()<0.6)Ft(n.x,n.y,n.z,1,16750933,1,0.35);let i=!1;for(let r of x.dusmanlar){let a=r.x-n.x,s=r.y-n.y,o=r.z-n.z,l=r.r+0.6;if(a*a+s*s+o*o<l*l){Eo(r,3),i=!0;break}}if(!i&&x.boss)i=ih(n.x,n.y,n.z,n.z+1,3);if(i)ji(n.x,n.y,n.z,2,16746564,18),be("patlama_kucuk",{vol:0.6,konum:n});if(i||n.omur<=0||n.z<-180)ka.birak(n)}let t=x.gemi;for(let n of tn.liste){if(!n.aktif)continue;let i=n.z;if(n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.nesne.position.set(n.x,n.y,n.z),n.z>8||Math.abs(n.x)>40||Math.abs(n.y)>30){tn.birak(n);continue}if(i<0.6&&n.z>=-0.6||i<=0&&n.z>=0){let r=n.x-t.x,a=n.y-t.y;if(r*r+a*a<0.5625){tn.birak(n),Ga();continue}if(r*r+a*a<4.840000000000001&&!n.yakinSes)n.yakinSes=!0}}}function Ua(e,t,n,i,r=16733559,a=1,s=0){let o=x.gemi;for(let l=0;l<a;l++){let c=tn.al();if(!c)return;c.x=e.x,c.y=e.y,c.z=e.z+1;let h=a>1?(l-(a-1)/2)*s:0,d=new E((t===void 0?o.x:t)+h-c.x,(n===void 0?o.y:n)-c.y,-c.z).normalize().multiplyScalar(i);c.vx=d.x,c.vy=d.y,c.vz=d.z,c.yakinSes=!1,c.par.material.color.set(r),c.nesne.position.set(c.x,c.y,c.z)}}function Eo(e,t){if(e.can-=t*x.hasar,e.vurulduSayac=0.08,e.can<=0)To(e,!0);else be("isabet",{vol:0.35,konum:e})}function To(e,t){let n=x.dusmanlar.indexOf(e);if(n<0)return;x.dusmanlar.splice(n,1),ot.remove(e.grup);let i=e.tur==="kaya"?x.b.renk.kaya||11176038:x.b.renk.isik,r=e.tur==="tank"||e.tur==="yuva"||e.tur==="kaya"&&e.r>2;if(e.nisanCizgi)ht.remove(e.nisanCizgi),e.nisanCizgi.geometry.dispose(),e.nisanCizgi=null;if(ji(e.x,e.y,e.z,r?5:3,i,r?70:40),be(e.tur==="kaya"?"kaya_kirilma":r?"patlama_buyuk":"patlama_kucuk",{vol:0.8,konum:e,oran:oe(0.9,1.1)}),!t)return;if(x.puan+=Er[e.tur].puan,x.oldurulen++,No(e.x,e.y,e.z,Math.max(5,Math.round(Er[e.tur].puan/10))),e.tur==="bolucu"){be("bolunme",{vol:0.9,konum:e});for(let a=0;a<3;a++){let s=a/3*Math.PI*2;cn("sinek",e.x+Math.cos(s)*1.2,e.y+Math.sin(s)*1.2,e.z-1)}}if(e.tur==="mayin")for(let a=0;a<6;a++){let s=a/6*Math.PI*2;Do(e,Math.cos(s)*6,Math.sin(s)*6,10)}if(e.tur==="kaya"&&e.r>1.9)for(let a=0;a<2;a++)cn("kaya",e.x+(a?1:-1),e.y+oe(-0.5,0.5),e.z,{boy:0.8});if(Math.random()<x.z.kutuIhtimal*(e.tur==="tank"?3:1))Mh(e.x,e.y,e.z);un()}function Do(e,t,n,i){let r=tn.al();if(!r)return;r.x=e.x,r.y=e.y,r.z=e.z,r.vx=t,r.vy=n,r.vz=i,r.par.material.color.set(16724787),r.nesne.position.set(r.x,r.y,r.z)}function xp(e){let t=x.gemi;for(let n=x.dusmanlar.length-1;n>=0;n--){let i=x.dusmanlar[n];if(i.t+=e,i.z+=i.hiz*e,i.tur==="dalga"){let a=i.dalgaGenlik||2.5;i.x=i.ox+Math.sin(i.t*i.dalgaHiz)*a,i.y=i.oy+Math.cos(i.t*i.dalgaHiz*0.7)*1.2,i.grup.rotation.z+=e*4}else if(i.tur==="avci")i.x=i.ox+Math.sin(i.t*1.3)*1.5,i.grup.rotation.z=Math.sin(i.t*1.3)*0.5;else if(i.tur==="kamikaze"){if(i.z>-70&&!i.hedefKilit)i.hedefKilit=!0,i.hx=t.x,i.hy=t.y,be("gelis",{vol:0.9,konum:i,oran:1.4});if(i.hedefKilit)i.x+=(i.hx-i.x)*1.6*e,i.y+=(i.hy-i.y)*1.6*e,i.hiz=Math.min(i.hiz+30*e,55*x.hiz);i.grup.rotation.z+=e*6}else if(i.tur==="mayin"){if(i.grup.rotation.y+=e,i.grup.rotation.x+=e*0.6,i.grup.userData.yanip)i.grup.userData.yanip.material.opacity=0.4+0.6*(Math.sin(i.t*8)>0?1:0);if(i.z>-3&&i.z<3){let a=i.x-t.x,s=i.y-t.y;if(a*a+s*s<9){To(i,!1);for(let o=0;o<8;o++){let l=o/8*Math.PI*2;Do(i,Math.cos(l)*5,Math.sin(l)*5,6)}continue}}}else if(i.tur==="kaya")i.grup.rotation.x+=i.donus.x*e,i.grup.rotation.y+=i.donus.y*e;else if(i.tur==="tank")i.x+=(t.x-i.x)*0.15*e;else if(i.tur==="bolucu")i.x=i.ox+Math.sin(i.t*0.9)*2,i.grup.rotation.z+=e*1.5,i.grup.rotation.y+=e;else if(i.tur==="sinek"){if(i.z>-80){let a=x.profil==="kucuk"?0.4:0.6;i.x+=(t.x-i.x)*a*e+Math.sin(i.t*9)*3*e,i.y+=(t.y-i.y)*a*e+Math.cos(i.t*7)*3*e}if(i.grup.rotation.y+=e*10,!i.sesli&&i.z>-40){if(i.sesli=!0,Math.random()<0.4)be("sinek",{vol:0.5,konum:i})}}else if(i.tur==="yuva"){if(i.grup.rotation.z+=e*0.4,i.x+=(t.x*0.5-i.x)*0.1*e,i.z>-150&&i.z<-25){if(i.yavruSayac-=e,i.yavruSayac<=0){if(i.yavruSayac=x.profil==="kucuk"?4.2:3,x.dusmanlar.filter((a)=>a.tur==="sinek").length<8){let a=oe(0,Math.PI*2);cn("sinek",i.x+Math.cos(a)*2,i.y+Math.sin(a)*2,i.z+1)}}}}else if(i.tur==="keskin"){let a=x.profil==="kucuk"?2.2:1.5;if(i.durum==="gel"&&i.z>-65){i.durum="nisan",i.durumT=0,i.hiz=0,i.hx=t.x,i.hy=t.y,be("keskin_sarj",{vol:0.9,konum:i});let s=new Qe().setFromPoints([new E,new E]);i.nisanCizgi=new Qs(s,new Sa({color:16720435,transparent:!0,opacity:0.8})),i.nisanCizgi.frustumCulled=!1,ht.add(i.nisanCizgi)}else if(i.durum==="nisan"){if(i.durumT+=e,i.durumT<a*0.7)i.hx+=(t.x-i.hx)*4*e,i.hy+=(t.y-i.hy)*4*e;let s=i.nisanCizgi.geometry.attributes.position;if(s.setXYZ(0,i.x,i.y,i.z+2.5),s.setXYZ(1,i.hx,i.hy,6),s.needsUpdate=!0,i.nisanCizgi.material.opacity=0.3+0.6*Math.abs(Math.sin(i.durumT*(i.durumT>a*0.7?30:8))),i.grup.userData.goz){let o=1+i.durumT*1.2;i.grup.userData.goz.scale.set(o,o,1)}if(i.durumT>=a)Ua({x:i.x,y:i.y,z:i.z+2},i.hx,i.hy,x.z.mermiHiz*2.2,16720435),be("lazer_guclu",{vol:0.9,konum:i,oran:0.7}),ht.remove(i.nisanCizgi),i.nisanCizgi.geometry.dispose(),i.nisanCizgi=null,i.durum="git",i.hiz=32*x.hiz}}else if(i.tur==="isinlanan"){if(i.grup.rotation.x+=e*2,i.grup.rotation.y+=e*3,i.z>-120&&i.z<-15){if(i.isinSayac-=e,i.isinSayac<=0)i.isinSayac=oe(1.3,2),Ft(i.x,i.y,i.z,20,6745855,5,0.4),i.x=oe(-7,7),i.y=oe(-4,4),Ft(i.x,i.y,i.z,20,6745855,5,0.4),be("isinlanma",{vol:0.6,konum:i})}}if(i.grup.position.set(i.x,i.y,i.z),i.vurulduSayac>0)i.vurulduSayac-=e,i.grup.scale.setScalar((i.tur==="kaya"?1:1)*(1+i.vurulduSayac*1.5)*(i.tur==="kaya"?i.r/Er.kaya.r:1));else if(i.tur!=="kaya")i.grup.scale.setScalar(1);let r=Er[i.tur];if(r.ates&&i.z>-110&&i.z<-18){if(i.atesSayac-=e,i.atesSayac<=0)i.atesSayac=r.ates/x.z.atesCarpan*oe(0.8,1.3),Ua(i,void 0,void 0,x.z.mermiHiz*(x.sonsuz?1+x.sonsuzSeviye*0.05:1),x.b.renk.isik,r.yayilim||1,1.6),be("dusman_ates",{vol:0.5,konum:i})}if(i.z>-1.2&&i.z<1.2){let a=i.x-t.x,s=i.y-t.y,o=i.r*0.8+0.7;if(a*a+s*s<o*o){To(i,!1),Ga();continue}}if(i.z>8){if(x.dusmanlar.splice(n,1),ot.remove(i.grup),i.nisanCizgi)ht.remove(i.nisanCizgi),i.nisanCizgi.geometry.dispose(),i.nisanCizgi=null}}}var Mp=new Lt(0.45,0.45,0.12,14),Sp=new Bi({color:16763955,emissive:11171584,emissiveIntensity:0.6});function No(e,t,n,i){if(!x||x.altinlar.length>40)return;let r=new mt,a=new ye(Mp,Sp);a.rotation.x=Math.PI/2,r.add(a);let s=yt(16763955,1.4);r.add(s),r.position.set(e,t,n),ot.add(r),x.altinlar.push({grup:r,x:e,y:t,z:n,deger:Math.round(i*(x.profil==="kucuk"?1.25:1))})}function bp(e){let t=x.gemi;x.altinSesSayac-=e;for(let n=x.altinlar.length-1;n>=0;n--){let i=x.altinlar[n];i.z+=16*e*x.hiz;let r=t.x-i.x,a=t.y-i.y;if(i.z>-35&&Math.sqrt(r*r+a*a)<x.cekim+2){if(i.x+=r*3.5*e,i.y+=a*3.5*e,i.z>-8)i.z+=30*e}if(i.grup.position.set(i.x,i.y,i.z),i.grup.rotation.y+=e*5,i.z>-1.5&&i.z<1.5&&r*r+a*a<6.760000000000001){if(x.kazanilan+=i.deger,x.altinSesSayac<=0)be("altin",{vol:0.45,oran:oe(0.95,1.1)}),x.altinSesSayac=0.07;x.altinlar.splice(n,1),ot.remove(i.grup),un();continue}if(i.z>8)x.altinlar.splice(n,1),ot.remove(i.grup)}}function Sh(e,t){let n=e>1.2?"sağda":e<-1.2?"solda":"",i=t>1?"yukarıda":t<-1?"aşağıda":"";if(!n&&!i)return"tam önünde";return[n,i].filter(Boolean).join(" ")}function Ep(){let e=x.profil==="kucuk",t=e?6.2:4.8,n=e?4.8:3.8,i=oe(-5.5,5.5),r=oe(-2.6,2.6),a=rp(i,r,t,n,x.b.renk),s=-175;a.position.z=-175,ot.add(a),x.duvarlar.push({grup:a,z:-175,hx:i,hy:r,w:t,h:n,ping:0,gecildi:!1,soylendi:!1}),be("duvar_uyari",{vol:0.9}),ui("DUVAR!","Boşluktan geç",2,!0)}function wo(e,t,n,i=0){return Math.abs(t-e.hx)<e.w/2-i&&Math.abs(n-e.hy)<e.h/2-i}function Tp(e){let t=x.gemi;for(let n=x.duvarlar.length-1;n>=0;n--){let i=x.duvarlar[n],r=i.z;if(i.z+=20*e*x.hiz,i.grup.position.z=i.z,!i.soylendi&&i.z>-150)i.soylendi=!0,je("Duvar geliyor! Boşluk "+Sh(i.hx-t.x,i.hy-t.y)+".",!0,!0);if(i.ping-=e,i.z<-2&&i.ping<=0&&ce.ac&&Ae.efekt){let a=wo(i,t.x,t.y,0.6),s=i.z>-60;i.ping=a?0.55:s?0.28:0.45;let o=Io({x:i.hx,y:i.hy,z:Math.max(i.z,-30)});if(De(o,a?1760:1046,0.07,"sine",0.22),a)De(o,2349,0.07,"sine",0.18,0.08)}if(!i.gecildi&&r<0&&i.z>=0)if(i.gecildi=!0,wo(i,t.x,t.y,0.55))be("duvar_gecti",{vol:0.9}),x.duvarGecis=(x.duvarGecis||0)+1,x.puan+=200,No(t.x,t.y,-3,20),je("Harika geçtin!",!0);else x.duvarCarpma=(x.duvarCarpma||0)+1,Ga(),x.sarsinti=Math.max(x.sarsinti,0.8),t.x=i.hx,t.y=i.hy,t.vx=0,t.vy=0;if(i.z>10)x.duvarlar.splice(n,1),ot.remove(i.grup),i.grup.traverse((a)=>{if(a.geometry)a.geometry.dispose()})}}function wp(e,t,n,i){for(let r of x.duvarlar)if(i>=r.z&&n<=r.z&&!wo(r,e,t))return!0;return!1}function Ap(e){let t=x.gemi;for(let n=x.kutular.length-1;n>=0;n--){let i=x.kutular[n];if(i.z+=14*e*x.hiz,i.z>-25){let r=t.x-i.x,a=t.y-i.y;if(Math.sqrt(r*r+a*a)<x.cekim)i.x+=r*2.5*e,i.y+=a*2.5*e}if(i.grup.position.set(i.x,i.y,i.z),i.grup.rotation.y+=e*2,i.grup.userData.halka)i.grup.userData.halka.rotation.x+=e*3;if(i.z>-1.5&&i.z<1.5){let r=i.x-t.x,a=i.y-t.y;if(r*r+a*a<5.76){Rp(i.tur),x.kutular.splice(n,1),ot.remove(i.grup);continue}}if(i.z>8)x.kutular.splice(n,1),ot.remove(i.grup)}}function Rp(e){let t=br[e].ad;if(e==="cift"){if(x.silah==="cift"||x.silah==="yayilim")x.silahSeviye=2;if(x.silah!=="yayilim")x.silah="cift"}else if(e==="yayilim"){if(x.silah==="yayilim")x.silahSeviye=2;x.silah="yayilim"}else if(e==="fuze")x.fuze=Math.max(x.fuze,0)+x.fuzeSure;else if(e==="kalkan")x.gemi.kalkan=x.kalkanSure,be("kalkan",{vol:0.8});else if(e==="can")x.can++,be("can",{vol:0.9});else if(e==="bomba")x.bomba++;if(e!=="can"&&e!=="kalkan")be("guc",{vol:0.9});x.puan+=50,Ft(x.gemi.x,x.gemi.y,0,30,br[e].renk,6,0.6),ui(t.toUpperCase()+"!","",1.3,!0),je(t+(e==="can"?". "+x.can+" canın var.":"!"),!0),un()}function Ga(){let e=x.gemi;if(e.dokunulmaz>0)return;if(e.kalkan>0){if(e.kalkan=Math.max(0,e.kalkan-4),be("kalkan_vurus",{vol:0.9}),Ft(e.x,e.y,0,25,6732799,7,0.5),e.dokunulmaz=0.6,e.kalkan<=0)je("Kalkan kırıldı!",!0);return}if(x.can--,x.vurulma++,x.sarsinti=0.6,Yi("#ff3355",0.55),ji(e.x,e.y,0,4,16737860,60),be("vuruldu",{vol:1}),e.dokunulmaz=x.z.dokunulmaz,x.silahSeviye>1)x.silahSeviye=1;else x.silah=x.baslangicSilah;if(x.can<=0){un(),Op();return}je("Vuruldun! "+(x.can===1?"Son canın kaldı, dikkat!":x.can+" can kaldı."),!0),un()}function Cp(){if(!x||x.bomba<=0){if(x)je("Bomba kalmadı.",!0);be("menu_sec");return}x.bomba--,Yi("#ffffff",0.8),x.sarsinti=0.8,be("bomba",{vol:1});for(let e of tn.liste)if(e.aktif)Ft(e.x,e.y,e.z,3,16777130,3,0.4),tn.birak(e);for(let e of x.dusmanlar.slice())if(e.z>-150)Eo(e,12);if(x.boss&&x.boss.hazir)Da(x.z.nisan?10:6,null);for(let e of x.lazerler)e.t=99;je("Bomba! "+x.bomba+" bomba kaldı.",!0),un()}function nh(e){let t=gh[e],n=lp(t),i=Math.round(t.can*x.z.bossCan*(x.sonsuz?1+x.sonsuzSeviye*0.25:1)),r=Math.max(3,Math.round(i*0.12)),a={anahtar:e,tanim:t,grup:n.grup,x:0,y:1.5,z:-190,hazir:!1,cekirdekCan:i-r*t.parca,cekirdekMax:i-r*t.parca,parcalar:n.parcalar.map((s)=>({...s,can:r,max:r,olu:!1})),toplamMax:i+(t.ikinciHalka?r*t.parca:0),parcaCan:r,ikinciKuruldu:!1,t:0,saldiriSayac:3,saldiriNo:0,faz:1,vurulduSayac:0,soyleSayac:0};if(n.grup.position.set(a.x,a.y,a.z),n.grup.scale.setScalar(oi),ot.add(n.grup),x.boss=a,Ve("bossBar").style.display="block",Ve("bossAd").textContent=t.ad,Ve("ilerleme").style.display="none",be("siren",{vol:0.9}),setTimeout(()=>be("boss_kukreme",{vol:1}),1800),!x.sonsuz)di(x.b.bossMuzik||"muzik_boss");ui("DİKKAT!",t.ad+" geliyor!",3),je("Dikkat! "+t.ad+" geliyor! Önce çevresindeki "+t.parca+" topu vur, sonra ortadaki parlayan çekirdeği.",!0,!0),Oo()}function bh(e){return Math.max(0,e.cekirdekCan)+e.parcalar.reduce((t,n)=>t+Math.max(0,n.can),0)}function Oo(){let e=x.boss;if(!e)return;Ve("bossDolu").style.width=(100*bh(e)/e.toplamMax).toFixed(1)+"%"}function Va(e,t){let n=new E;return t.grup.getWorldPosition(n),n}function Ip(){let e=x.boss;if(!e||!e.hazir)return null;let t=e.parcalar.filter((i)=>!i.olu);if(t.length){let i=null,r=1/0;for(let a of t){let s=Va(e,a),o=(s.x-x.gemi.x)**2+(s.y-x.gemi.y)**2;if(o<r)r=o,i=s}return i?{x:i.x,y:i.y,z:i.z}:null}let n=new E;return e.grup.userData.cekirdek.getWorldPosition(n),{x:n.x,y:n.y,z:n.z}}function ih(e,t,n,i,r){let a=x.boss;if(!a||!a.hazir)return!1;r*=x.hasar;let s=a.z;if(n>s+4||i<s-4)return!1;let o=!1;for(let l of a.parcalar){if(l.olu)continue;let c=Va(a,l),h=1.6*oi+x.z.yaricapEk;if((c.x-e)**2+(c.y-t)**2<h*h){Da(r,l),o=!0;break}}if(!o){let l=new E;a.grup.userData.cekirdek.getWorldPosition(l);let c=a.parcalar.every((d)=>d.olu)&&!a.yenileniyor,h=1.8*oi+x.z.yaricapEk;if((l.x-e)**2+(l.y-t)**2<h*h){if(c)Da(r,null);else be("kalkan_vurus",{vol:0.25,konum:l,oran:1.5});o=!0}else if((a.x-e)**2+(a.y-t)**2<16*oi*oi)be("isabet",{vol:0.15,konum:a,oran:0.6}),o=!0}return o}function Da(e,t){let n=x.boss;if(t){if(t.can-=e,be("isabet",{vol:0.4,konum:n}),t.can<=0&&!t.olu){t.olu=!0;let i=Va(n,t);ji(i.x,i.y,i.z,6,n.tanim.isik,80),be("patlama_buyuk",{vol:1,konum:i}),t.grup.visible=!1,x.puan+=500,x.sarsinti=0.4;let r=n.parcalar.filter((a)=>!a.olu).length;if(r===0&&n.tanim.ikinciHalka&&!n.ikinciKuruldu)n.ikinciKuruldu=!0,n.yenileniyor=!0,be("halka_yenilenme",{vol:1}),je("Dikkat! "+n.tanim.ad+" yeni bir zırh halkası kuruyor! Yeni topları da vur!",!0,!0),ui("YENİ ZIRH!","",2),n.yenilenmeSayac=1.8;else if(r===0)n.faz=2,be("boss_kukreme",{vol:1,oran:1.2}),je("Bütün toplar yok! Şimdi ortadaki parlayan çekirdeği vur!",!0,!0),ui("ÇEKİRDEK AÇIK!","",2);else je(r+" top kaldı.",!0)}}else{if(n.yenileniyor)return;if(!n.parcalar.every((r)=>r.olu)){for(let r of n.parcalar)if(!r.olu)Da(e/2,r);return}if(n.cekirdekCan-=e,n.vurulduSayac=0.08,be("isabet",{vol:0.5,konum:n,oran:0.8}),n.cekirdekCan<=0)Pp()}Oo(),un()}function Pp(){let e=x.boss;x.puan+=5000;let t=150+50*(x.sonsuz?x.sonsuzSeviye:x.bolumNo);for(let n=0;n<10;n++)No(e.x*0.3+oe(-3,3),e.y*0.3+oe(-2,2),-20-n*3,t/10);for(let n=0;n<8;n++)setTimeout(()=>{if(!x)return;ji(e.x+oe(-5,5),e.y+oe(-4,4),e.z+oe(-2,2),7,n%2?e.tanim.isik:16777215,90),be("patlama_buyuk",{vol:0.8,konum:e})},n*180);setTimeout(()=>{if(!x)return;Yi("#ffffff",1),be("patlama_boss",{vol:1}),x.sarsinti=1.2,ot.remove(e.grup)},1500);for(let n of tn.liste)if(n.aktif)tn.birak(n);for(let n of x.lazerler)n.t=99;if(x.boss=null,Ve("bossBar").style.display="none",je(e.tanim.ad+" yok edildi!",!0,!0),x.sonsuz)setTimeout(()=>{if(!x)return;x.sonsuzSeviye++,x.hiz=Math.min(1.8,1+x.sonsuzSeviye*0.08),x.sonsuzBossSayac=95,Dp(),ui("SEVİYE "+x.sonsuzSeviye,"Daha hızlı!",2.5),je("Sonsuz mod seviye "+x.sonsuzSeviye+". Daha hızlı!",!0)},3200);else setTimeout(()=>Np(),3600)}function Lp(e){let t=x.boss;if(!t)return;if(t.t+=e,t.yenileniyor){if(t.yenilenmeSayac-=e,t.yenilenmeSayac<=0){for(let r of t.parcalar)t.grup.remove(r.grup);t.parcalar=vh(t.grup,t.tanim,5,Math.PI/t.tanim.parca).map((r)=>({...r,can:t.parcaCan,max:t.parcaCan,olu:!1})),t.tanim=Object.assign({},t.tanim,{hiz:t.tanim.hiz*1.15}),t.yenileniyor=!1,ji(t.x,t.y,t.z+3,6,t.tanim.isik,50),Oo()}}let n=t.grup;if(!t.hazir){if(t.z+=28*e,t.z>=-42)t.z=-42,t.hazir=!0}else{let r=t.tanim.hiz*(t.faz===2?1.4:1);t.x=Math.sin(t.t*0.45*r)*4.5,t.y=1+Math.sin(t.t*0.7*r)*2}if(n.position.set(t.x,t.y,t.z),n.rotation.z+=e*(t.faz===2?0.9:0.35),n.userData.halka)n.userData.halka.rotation.x=Math.sin(t.t)*0.4;let i=n.userData.cekirdekParilti;if(i){let a=t.parcalar.every((s)=>s.olu)?6+Math.sin(t.t*10)*1.5:3;i.scale.set(a,a,1)}if(t.vurulduSayac>0)t.vurulduSayac-=e,n.scale.setScalar(oi*(1+t.vurulduSayac*0.4));else n.scale.setScalar(oi);if(!t.hazir)return;if(t.saldiriSayac-=e,t.saldiriSayac<=0){let r=t.tanim.saldirilar,a=r[t.saldiriNo%r.length];t.saldiriNo++,kp(t,a),t.saldiriSayac=(t.faz===2?2.2:3)*x.z.saldiriBekle}}function kp(e,t){let n=x.z.mermiHiz*0.9,i=e.tanim.isik,r=e.parcalar.filter((s)=>!s.olu).map((s)=>Va(e,s));if(!r.length){let s=new E;e.grup.userData.cekirdek.getWorldPosition(s),r.push(s)}let a=x.profil==="kucuk";if(t==="yayilim"){for(let s of r.slice(0,a?2:4))Ua({x:s.x,y:s.y,z:s.z},void 0,void 0,n,i,a?3:5,1.8);be("dusman_ates",{vol:0.9,konum:e,oran:0.7})}else if(t==="nisan")for(let s=0;s<(a?2:4);s++)setTimeout(()=>{if(x&&x.boss===e)Ua({x:e.x,y:e.y,z:e.z+3},void 0,void 0,n*1.3,16777215),be("dusman_ates",{vol:0.8,konum:e,oran:1.3})},s*260);else if(t==="halka"){let s=a?10:16;for(let o=0;o<s;o++){let l=o/s*Math.PI*2+e.t;Do({x:e.x,y:e.y,z:e.z+2},Math.cos(l)*4,Math.sin(l)*4,n*0.75)}be("dusman_ates",{vol:1,konum:e,oran:0.5})}else if(t==="kaya")for(let s=0;s<(a?3:5);s++)cn("kaya",e.x+oe(-6,6),e.y+oe(-3,3),e.z+3,{boy:oe(0.8,1.3),hizCarpan:1.5});else if(t==="cagir"){for(let s=0;s<(a?3:5);s++)cn(s%2?"dalga":"avci",e.x+oe(-5,5),e.y+oe(-3,3),e.z+3);be("boss_kukreme",{vol:0.6,oran:1.4})}else if(t==="lazer")Eh(e)}function Eh(e,t=!1){let n=x.gemi.x,i=x.gemi.y,r=Math.abs(e.z)+10,a=new Lt(0.15,0.15,r,8,1,!0),s=new ye(a,new Ut({color:t?5614335:16720452,transparent:!0,opacity:0.35,blending:Bn,depthWrite:!1}));s.rotation.x=Math.PI/2,s.position.set(n,i,e.z/2+5),ht.add(s);let o=(x.profil==="kucuk"?1.8:1.2)+(t?0.2:0);x.lazerler.push({mesh:s,x:n,y:i,t:0,uyari:o,sure:t?0.35:1,ses:!1,simsek:t}),be("lazer_uyari",{vol:0.9,konum:{x:n,y:i,z:-10},oran:t?1.3:1}),je(t?"Şimşek! Kaç!":"Lazer! Kaç!",!0)}function zp(e){for(let t=x.lazerler.length-1;t>=0;t--){let n=x.lazerler[t];if(n.t+=e,n.t<n.uyari)n.mesh.material.opacity=0.25+0.25*Math.sin(n.t*30);else if(n.t<n.uyari+n.sure){if(!n.ses){if(n.ses=!0,be(n.simsek?"simsek":"lazer_isin",{vol:1,konum:{x:n.x,y:n.y,z:-10}}),n.mesh.scale.set(7,1,7),n.mesh.material.opacity=0.85,n.mesh.material.color.set(n.simsek?14544639:16746666),n.simsek)Yi("#aaccff",0.35)}let i=n.x-x.gemi.x,r=n.y-x.gemi.y;if(i*i+r*r<1.5625)Ga();if(Math.random()<0.5)Ft(n.x+oe(-0.5,0.5),n.y+oe(-0.5,0.5),oe(-40,0),2,16737928,4,0.3)}else ht.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),x.lazerler.splice(t,1)}}function Up(e){let t=x;if(t.t+=e,t.sonsuz){if(t.sonsuzBossSayac-=e,!t.boss&&t.sonsuzBossSayac<=0){let r=Object.keys(gh);nh(r[(t.sonsuzSeviye-1)%r.length])}}else if(Ve("ilerlemeDolu").style.width=Math.min(100,100*t.t/t.b.sure).toFixed(1)+"%",!t.bossGeldi&&t.t>=t.b.sure)t.bossGeldi=!0,nh(t.b.boss);let n=!!t.boss,i=t.b.siklik*t.z.siklik*(t.sonsuz?Math.max(0.45,1-t.sonsuzSeviye*0.07):1);if(!n){if(t.dogmaSayac-=e,t.dogmaSayac<=0)t.dogmaSayac=i*oe(0.7,1.3),gp();if(t.dizilisSayac-=e,t.dizilisSayac<=0)t.dizilisSayac=oe(11,16)*t.z.siklik,vp();if(t.kutuSayac-=e,t.kutuSayac<=0)t.kutuSayac=oe(20,28),Mh(oe(-5,5),oe(-3,3),-170);let r=!t.sonsuz&&t.t>t.b.sure-9;if(t.b.duvar&&!r){if(t.duvarSayac-=e,t.duvarSayac<=0)t.duvarSayac=t.b.duvar*oe(0.85,1.2)*(t.profil==="kucuk"?1.3:1),Ep()}if(t.b.simsek&&!r){if(t.simsekSayac-=e,t.simsekSayac<=0)t.simsekSayac=t.b.simsek*oe(0.8,1.3)*(t.profil==="kucuk"?1.4:1),Eh({z:-120},!0)}}}function Dp(){let e=hi[(x.sonsuzSeviye-1)%hi.length],t=x.sonsuzSeviye,n={avci:3,dalga:3,tank:1+t*0.3,kamikaze:2,mayin:2,kaya:2};if(t>=2)Object.assign(n,{bolucu:2,isinlanan:1.5});if(t>=3)Object.assign(n,{keskin:1.5,yuva:0.8});x.b=Object.assign({},e,{turler:n,duvar:t>=2?18:0,simsek:t>=3?11:0,ipucu:""}),Uo(x.b),di(e.muzik),un()}function Th(){for(let e of x.altinlar)x.kazanilan+=e.deger,ot.remove(e.grup);x.altinlar=[]}function Np(){if(!x||x.bitti)return;x.bitti=!0,Na(),ph(),be("bolum_bitti",{vol:1}),Th();let e=Ae[x.profil],t=x.bolumNo,n=t+1;if(n>e.acik)e.acik=Math.min(n,wn+1);if(x.puan>e.rekor)e.rekor=x.puan;let i=x.vurulma===0?3:x.vurulma<=2?2:1,r=e.yildiz[t]||0;if(i>r)e.yildiz[t]=i;let a=100*t+50*i,s=x.kazanilan+a;e.altin+=s,Vn(),setTimeout(()=>be("yildiz",{vol:0.9}),1200);let o="★".repeat(i)+"☆".repeat(3-i),l=t>=wn,c=x.puan,h=x.profil,d="Puan "+c+" · Düşman "+x.oldurulen+" · Altın +"+s+" (toplam "+e.altin+")",u="Bu bölümde "+x.kazanilan+" altın topladın, "+a+" altın da ödül kazandın. Toplam "+e.altin+" altının var.";if(l)je("Tebrikler! On bölümün hepsini bitirdin ve Karanlık İmparator'u yendin! Galaksi kurtuldu! "+i+" yıldız. "+u+" Sonsuz mod açıldı.",!0,!0),Rn("GALAKSİ KURTULDU! "+o,d,[{ad:"Sonsuz moda başla",yap:()=>hn(h,1,!0)},{ad:()=>"Hangar · "+Ae[h].altin+" altın",yap:()=>Ar(h)},{ad:"Ana menü",yap:Vt}],Vt,!0);else{let p=t===5?" Yolun yarısına geldin! Şimdi galaksinin derinliklerine gidiyoruz.":"";je("Bölüm tamamlandı! "+i+" yıldız."+p+" "+u,!0,!0),Rn("BÖLÜM TAMAM! "+o,x.b.ad+" · "+d,[{ad:"Sonraki bölüm: "+hi[n-1].ad,yap:()=>hn(h,n)},{ad:()=>"Hangar · "+Ae[h].altin+" altın",yap:()=>Ar(h,()=>hn(h,n),"Sonraki bölüme başla")},{ad:"Ana menü",yap:Vt}],Vt,!0)}}function Op(){if(x.bitti=!0,Na(),ph(),_t.visible=!1,x.sarsinti=1,setTimeout(()=>be("oyun_bitti",{vol:1}),700),Th(),x.sonsuz&&x.puan>Ae.sonsuzRekor)Ae.sonsuzRekor=x.puan;let e=Ae[x.profil];if(x.puan>e.rekor)e.rekor=x.puan;e.altin+=x.kazanilan,Vn();let t=x.profil,n=x.bolumNo,i=x.sonsuz,r=x.puan,a=x.kazanilan;setTimeout(()=>{je("Oyun bitti. Puanın "+r+". Topladığın "+a+" altın kasana kondu, toplam "+Ae[t].altin+" altının var. Hangarda gemini güçlendirip tekrar deneyebilirsin!",!0,!0),Rn("OYUN BİTTİ","Puan: "+r+" · Altın +"+a+(i?" · Rekor: "+Ae.sonsuzRekor:""),[{ad:"Tekrar dene",yap:()=>hn(t,n,i)},{ad:()=>"Hangar · "+Ae[t].altin+" altın",yap:()=>Ar(t,()=>hn(t,n,i),"Tekrar dene")},{ad:"Ana menü",yap:Vt}],Vt,!0)},1800)}var Ra=8,Ca=4.6;function Fp(e){let t=x.gemi,n=70*x.gemiHiz,i=(x.profil==="kucuk"?11:13)*x.gemiHiz,r=8,a=0,s=0;if(Wt.sol)a-=1;if(Wt.sag)a+=1;if(Wt.yukari)s+=1;if(Wt.asagi)s-=1;if(t.vx+=a*n*e,t.vy+=s*n*e,!a)t.vx-=t.vx*Math.min(1,8*e);if(!s)t.vy-=t.vy*Math.min(1,8*e);if(t.vx=Hi(t.vx,-i,i),t.vy=Hi(t.vy,-i,i),t.x+=t.vx*e,t.y+=t.vy*e,t.x<-Ra||t.x>Ra)t.x=Hi(t.x,-Ra,Ra),t.vx=0;if(t.y<-Ca||t.y>Ca)t.y=Hi(t.y,-Ca,Ca),t.vy=0;if(_t.position.set(t.x,t.y,0),_t.rotation.z=-t.vx*0.045,_t.rotation.x=t.vy*0.03,t.dokunulmaz>0)t.dokunulmaz-=e,_t.visible=Math.floor(t.dokunulmaz*12)%2===0;else _t.visible=!0;if(t.kalkan>0){if(t.kalkan-=e,t.kalkan<=0)je("Kalkan bitti.",!1)}let o=_t.userData.kalkan;if(o.visible=t.kalkan>0,o.visible)o.rotation.y+=e*1.5,o.material.opacity=0.2+0.12*Math.sin(performance.now()/120)+(t.kalkan<3?0.15*Math.sin(performance.now()/50):0);let l=0.45+Math.random()*0.25;for(let c of _t.userData.alevler)c.scale.set(l,l,1);if(Math.random()<0.8)Ft(t.x+0.55,t.y-0.05,1.5,1,4175615,1,0.35,0.2),Ft(t.x-0.55,t.y-0.05,1.5,1,4175615,1,0.35,0.2);if(ce.motor&&ce.motor.kaynak.playbackRate)ce.motor.kaynak.playbackRate.value=1+Math.hypot(t.vx,t.vy)*0.015}function Bp(e){let t=x?x.gemi:{x:0,y:0},n=t.x*0.6,i=t.y*0.5+2.2;Gt.position.x+=(n-Gt.position.x)*Math.min(1,4*e),Gt.position.y+=(i-Gt.position.y)*Math.min(1,4*e),Gt.position.z=9.5;let r=0,a=0;if(x&&x.sarsinti>0){x.sarsinti-=e;let s=x.sarsinti*0.6;r=oe(-s,s),a=oe(-s,s)}Gt.position.x+=r,Gt.position.y+=a,Gt.lookAt(t.x*0.35,t.y*0.3,-30)}function rh(e,t){for(let n=0;n<ko;n++)if(Tn[n*3+2]+=t*e,Tn[n*3+2]>10)Tn[n*3+2]-=230,Tn[n*3]=oe(-70,70),Tn[n*3+1]=oe(-45,45);zo.attributes.position.needsUpdate=!0,Gi.rotation.z+=e*0.005}function Hp(e){if(x.yakinUyari-=e,x.yakinUyari>0)return;let t=x.gemi;for(let n of tn.liste){if(!n.aktif||n.z<-14||n.z>-2)continue;let i=n.x-t.x,r=n.y-t.y;if(i*i+r*r<2){if(x.yakinUyari=0.35,!ce.ac||!Ae.efekt)return;let a=Io({x:n.x,y:n.y,z:-3});De(a,1800,0.05,"square",0.12);return}}}function Gp(){if(!x)return;let e=x.can+" can, "+x.bomba+" bomba, puan "+x.puan+", "+x.kazanilan+" altın. ",t=x.duvarlar.find((n)=>n.z<0);if(t)e+="Duvar boşluğu "+Sh(t.hx-x.gemi.x,t.hy-x.gemi.y)+". ";if(e+="Silah: "+(x.silah==="tek"?"tek atış":br[x.silah].ad)+(x.silahSeviye>1?", güçlü":"")+". ",x.fuze>0)e+="Füze "+Math.ceil(x.fuze)+" saniye. ";if(x.gemi.kalkan>0)e+="Kalkan "+Math.ceil(x.gemi.kalkan)+" saniye. ";if(x.boss)e+=x.boss.tanim.ad+" canı yüzde "+Math.round(100*bh(x.boss)/x.boss.toplamMax)+".";else if(!x.sonsuz)e+="Bölümün yüzde "+Math.min(100,Math.round(100*x.t/x.b.sure))+" kadarı geçildi.";je(e,!0,!0)}var ah=null;function ui(e,t,n=2,i=!1){let r=Ve("mesaj"),a=Ve("altMesaj");r.textContent=e,r.style.display="block",r.style.fontSize=i?"6vh":"8vh",a.textContent=t||"",a.style.display=t?"block":"none",clearTimeout(ah),ah=setTimeout(()=>{r.style.display="none",a.style.display="none"},n*1000)}var Sr=0;function Yi(e,t){let n=Ve("flas");n.style.background=e,Sr=t,n.style.opacity=t}function un(){if(!x)return;Ve("canlar").textContent="♥".repeat(Math.max(0,Math.min(x.can,10)))+(x.can>10?" ×"+x.can:""),Ve("bombalar").textContent="Bomba "+"●".repeat(Math.min(x.bomba,9));let e=x.silah==="tek"?"Tek atış":br[x.silah].ad+(x.silahSeviye>1?" +":"");if(x.fuze>0)e+=" · Füze";if(x.gemi.kalkan>0)e+=" · Kalkan";Ve("silah").textContent=e,Ve("puan").textContent=x.puan.toLocaleString("tr-TR")+" · "+x.kazanilan+" altın",Ve("bolumAd").textContent=x.sonsuz?"Sonsuz · Seviye "+x.sonsuzSeviye:"Bölüm "+x.bolumNo+" · "+x.b.ad}var An=[],li=0,Ao=null;function Rr(){return Ve("menu").classList.contains("goster")}function wr(e){return typeof e.ad==="function"?e.ad():e.ad}function Rn(e,t,n,i,r){if(An=n,li=0,Ao=i||null,Ve("menuBaslik").textContent=e,Ve("menuAlt").textContent=t||"",ci(),Ve("menu").classList.add("goster"),Ve("hud").style.display="none",Ve("ilerleme").style.display="none",Ve("bossBar").style.display="none",!r)je(e+". "+(t?t+". ":"")+wr(An[0]),!0,!0);else setTimeout(()=>je(wr(An[0]),!1,!0),2600)}function ci(){let e=Ve("menuListe");e.innerHTML="",An.forEach((t,n)=>{let i=document.createElement("div");i.className="secenek"+(n===li?" secili":""),i.textContent=wr(t),e.appendChild(i)})}function wh(){Ve("menu").classList.remove("goster")}function sh(e){li=(li+e+An.length)%An.length,be("menu_sec",{vol:0.6}),ci();let t=An[li];je(wr(t)+(t.aciklama?". "+t.aciklama:""),!0,!0)}function Vp(){let e=An[li];if(!e)return;be("menu_tamam",{vol:0.7}),e.yap()}function Vt(){xh(),Na(),x=null,qi="menu",_t.visible=!1,Uo(hi[4]),di("muzik_menu");let e=Ae.kucuk.acik>wn||Ae.buyuk.acik>wn,t=[{ad:()=>"Küçük pilot · 5 yaş · "+oh("kucuk"),yap:()=>Ro("kucuk")},{ad:()=>"Büyük pilot · 8 yaş · "+oh("buyuk"),yap:()=>Ro("buyuk")}];if(e)t.push({ad:()=>"Sonsuz mod · Rekor "+Ae.sonsuzRekor,yap:()=>hn(Ae.buyuk.acik>wn?"buyuk":"kucuk",1,!0)});t.push({ad:"Nasıl oynanır?",yap:Zp},{ad:()=>"Sesli anlatım: "+(Ae.anlatim?"Açık":"Kapalı"),yap:()=>{Ae.anlatim=!Ae.anlatim,Vn(),ci(),je("Sesli anlatım "+(Ae.anlatim?"açık":"kapalı"),!0,!0)}},{ad:()=>"Ses efektleri: "+(Ae.efekt?"Açık":"Kapalı"),yap:()=>{Ae.efekt=!Ae.efekt,Vn(),Qc(),ci(),je("Ses efektleri "+(Ae.efekt?"açık":"kapalı"),!0,!0)}},{ad:()=>"Müzik: "+(Ae.muzik?"Açık":"Kapalı"),yap:()=>{Ae.muzik=!Ae.muzik,Vn(),Qc(),ci(),je("Müzik "+(Ae.muzik?"açık":"kapalı"),!0,!0)}}),Rn("YILDIZ AKINCISI","Galaksiyi istilacılardan kurtar!",t,()=>Yd({cik:!0}))}function oh(e){let t=Ae[e].acik;return(t>wn?"Hepsi bitti":"Bölüm "+t)+" · "+Ae[e].altin+" altın"}function Wp(e){return e?"★".repeat(e)+"☆".repeat(3-e):"yıldız yok"}function Xp(e){return Object.values(Ae[e].yildiz).reduce((t,n)=>t+n,0)}function Ro(e){di("muzik_menu");let t=Ae[e],n=Math.min(t.acik,wn),i=[];i.push({ad:"Devam: Bölüm "+n+" · "+hi[n-1].ad,yap:()=>hn(e,n)}),i.push({ad:()=>"Hangar · "+Ae[e].altin+" altın",aciklama:"Altınlarla gemini geliştir ve yeni gemiler al.",yap:()=>Ar(e)});for(let r=n;r>=1;r--){if(r===n&&t.acik<=wn)continue;i.push({ad:"Bölüm "+r+" · "+hi[r-1].ad+" · "+Wp(t.yildiz[r]||0),yap:()=>hn(e,r)})}i.push({ad:"Geri",yap:Vt}),Rn(e==="kucuk"?"KÜÇÜK PİLOT":"BÜYÜK PİLOT","Gemi: "+Wn[t.gemi].ad+" · Yıldız "+Xp(e)+"/"+wn*3+" · Rekor "+t.rekor,i,Vt)}function Wa(e){return"Kasada "+Ae[e].altin+" altın · Gemi: "+Wn[Ae[e].gemi].ad}function Ar(e,t,n){di("muzik_hangar");let i=()=>Ro(e),r=[];if(t)r.push({ad:n,yap:t});for(let a of jd)r.push({ad:()=>{let s=Co(e,a.id),o=a.fiyat.length;return a.ad+" · seviye "+s+"/"+o+" · "+(s>=o?"en üst seviye":a.fiyat[s]+" altın")},aciklama:a.aciklama,yap:()=>jp(e,a)});r.push({ad:"Gemiler",aciklama:"Yeni gemi satın al ya da sahip olduğun gemiyi seç.",yap:()=>qp(e,t,n)}),r.push({ad:"Geri",yap:i}),Rn("HANGAR · "+(e==="kucuk"?"KÜÇÜK PİLOT":"BÜYÜK PİLOT"),Wa(e),r,i)}function jp(e,t){let n=Ae[e],i=Co(e,t.id),r=t.fiyat.length;if(i>=r){be("yetersiz",{vol:0.7}),je(t.ad+" zaten en üst seviyede.",!0,!0);return}let a=t.fiyat[i];if(n.altin<a){be("yetersiz",{vol:0.8}),je("Yeterli altın yok. "+(a-n.altin)+" altın daha gerekli.",!0,!0);return}n.altin-=a,n.gelisim[t.id]=i+1,Vn(),be("satin_al",{vol:0.9}),Yi("#ffd23a",0.3),Ve("menuAlt").textContent=Wa(e),ci(),je(t.ad+" seviye "+(i+1)+" oldu! Kalan altın "+n.altin+".",!0,!0)}function qp(e,t,n){let i=()=>Ar(e,t,n),r=Xd.map((a)=>{let s=Wn[a];return{ad:()=>{let o=Ae[e],l=o.gemi===a?"seçili":o.gemiler.includes(a)?"sende var, seçmek için Tamam":s.fiyat+" altın";return s.ad+" · "+l},aciklama:s.aciklama,yap:()=>Yp(e,a)}});r.push({ad:"Geri",yap:i}),Rn("GEMİLER",Wa(e),r,i)}function Yp(e,t){let n=Ae[e],i=Wn[t];if(!n.gemiler.includes(t)){if(n.altin<i.fiyat){be("yetersiz",{vol:0.8}),je("Yeterli altın yok. "+(i.fiyat-n.altin)+" altın daha gerekli.",!0,!0);return}n.altin-=i.fiyat,n.gemiler.push(t),be("satin_al",{vol:0.9}),Yi("#ffd23a",0.3),n.gemi=t,Vn(),je(i.ad+" gemisini aldın ve seçtin! Kalan altın "+n.altin+".",!0,!0)}else n.gemi=t,Vn(),be("menu_tamam",{vol:0.7}),je(i.ad+" seçildi.",!0,!0);Ve("menuAlt").textContent=Wa(e),ci()}function Zp(){Rn("NASIL OYNANIR?","Yön tuşlarıyla gemini yukarı, aşağı, sağa ve sola sür. Ateş kendiliğinden yapılır. "+"Renkli kutuları topla: sarı çift atış, yeşil yayılan atış, kırmızı güdümlü füze, mavi kalkan, pembe ek can, beyaz bomba. "+"Düşmanlardan altın düşer; altınlarla hangarda gemini geliştir ve yeni gemiler al. Ölsen bile topladığın altınlar kaybolmaz. "+"Ortadaki Tamam tuşu bomba atar ve ekranı temizler. 1 tuşu durumunu söyler. Geri tuşu oyunu durdurur. "+"Bazı bölümlerde dev duvarlar gelir: boşluğun yeri söylenir, boşluktan zil sesi gelir; boşluğun içindeyken zil inceleşir. "+"Her bölümün sonunda dev bir düşman gelir: önce çevresindeki topları, sonra ortadaki parlayan çekirdeği vur. On bölüm var.",[{ad:"Anladım",yap:Vt}],Vt)}function Ah(){if(!x||x.bitti)return;x.durdu=!0,Na(),Rn("DURAKLATILDI",(x.sonsuz?"Sonsuz mod":"Bölüm "+x.bolumNo)+" · Puan "+x.puan,[{ad:"Devam et",yap:lh},{ad:"Bölümü baştan başlat",yap:()=>hn(x.profil,x.bolumNo,x.sonsuz)},{ad:"Ana menü",yap:Vt}],lh)}function lh(){if(!x)return;if(wh(),x.durdu=!1,Ve("hud").style.display="flex",x.boss)Ve("bossBar").style.display="block";else if(!x.sonsuz)Ve("ilerleme").style.display="block";Po(),je("Devam",!0,!0)}window.geri=()=>{if(dh(),Rr()){if(Ao)be("menu_sec"),Ao();return}if(qi==="oyun")Ah()};document.addEventListener("visibilitychange",()=>{if(document.hidden&&x&&!x.bitti&&!x.durdu&&!Rr())Ah()});var Wt={sol:!1,sag:!1,yukari:!1,asagi:!1},Rh={sol:0,sag:0,yukari:0,asagi:0};function Ch(e){let{key:t,keyCode:n}=e;if(t==="ArrowUp"||n===38||n===19)return"yukari";if(t==="ArrowDown"||n===40||n===20)return"asagi";if(t==="ArrowLeft"||n===37||n===21)return"sol";if(t==="ArrowRight"||n===39||n===22)return"sag";if(t==="Enter"||t===" "||n===13||n===23||n===66)return"tamam";if(t==="Escape"||t==="Backspace"||t==="GoBack"||n===27||n===8)return"geri";if(/^[0-9]$/.test(t))return"r"+t;if(n>=48&&n<=57)return"r"+(n-48);if(n>=96&&n<=105)return"r"+(n-96);return null}document.addEventListener("keydown",(e)=>{let t=Ch(e);if(!t)return;if(e.preventDefault(),dh(),t==="geri"){if(!e.repeat)window.geri();return}if(Rr()){if(e.repeat&&t==="tamam")return;if(t==="yukari"||t==="sol")sh(-1);else if(t==="asagi"||t==="sag")sh(1);else if(t==="tamam")Vp();return}if(qi!=="oyun"||!x||x.bitti)return;if(t in Wt){Wt[t]=!0,Rh[t]=performance.now();return}if(t==="tamam"){if(!e.repeat)Cp();return}if(t==="r1")Gp()},!0);document.addEventListener("keyup",(e)=>{let t=Ch(e);if(t&&t in Wt)Wt[t]=!1},!0);function Kp(){let e=performance.now();for(let t in Wt)if(Wt[t]&&e-Rh[t]>900)Wt[t]=!1}var ch=performance.now(),_o=0,xo=0,Mo=0;function Ih(e){if(x&&qi==="oyun"&&!x.durdu&&!Rr()){if(!x.bitti)Kp(),Fp(e),yp(e),Up(e),xp(e),Ap(e),bp(e),Tp(e),Lp(e),zp(e),Hp(e);if(x)_p(e);rh(e,x?60*x.hiz:30)}else rh(e,18);pp(e);for(let t of za.liste){if(!t.aktif)continue;t.t+=e;let n=t.t/t.sure,i=t.boy*(0.3+n*1.4);if(t.nesne.scale.set(i,i,1),t.nesne.material.opacity=Math.max(0,1-n),n>=1)za.birak(t)}if(Sr>0)Sr=Math.max(0,Sr-e*2.5),Ve("flas").style.opacity=Sr;Bp(e)}function $p(e){if(!x)return;if(_o+=e,xo++,Mo+=e,Mo<4)return;let t=xo/_o;if(_o=0,xo=0,Mo=0,t<38&&Ia>0.55)Ia=Math.max(0.55,Ia-0.15),bo=Math.max(0.4,bo-0.2),Lo()}function Ph(e){let t=Math.min(0.05,Math.max(0,(e-ch)/1000));ch=e,Ih(t),$p(t),Wi.render(ht,Gt),requestAnimationFrame(Ph)}window.__oyun=()=>x;window.__ekran=()=>qi;window.__ilerle=(e,t)=>{if(Ih(e),t)Wi.render(ht,Gt)};window.__tus=Wt;window.__baslat=(e,t,n)=>hn(e,t,n);window.__kayit=()=>Ae;window.__menu=()=>({baslik:Ve("menuBaslik").textContent,alt:Ve("menuAlt").textContent,ogeler:An.map(wr),no:li,acik:Rr()});Ve("yukleniyor").style.display="none";Vt();requestAnimationFrame(Ph);})();
