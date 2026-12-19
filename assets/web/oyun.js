(()=>{var Ln=2;var bs="srgb";class $n{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}}var yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jr=Math.PI/180,gs=180/Math.PI;function un(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(yt[255&e]+yt[e>>8&255]+yt[e>>16&255]+yt[e>>24&255]+"-"+yt[255&t]+yt[t>>8&255]+"-"+yt[t>>16&15|64]+yt[t>>24&255]+"-"+yt[63&n|128]+yt[n>>8&255]+"-"+yt[n>>16&255]+yt[n>>24&255]+yt[255&i]+yt[i>>8&255]+yt[i>>16&255]+yt[i>>24&255]).toLowerCase()}function vt(e,t,n){return Math.max(t,Math.min(n,e))}function dh(e,t){return(e%t+t)%t}function ka(e,t,n){return(1-n)*e+n*t}function Jt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Ye(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error("Invalid component type.")}}class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pe{constructor(e,t,n,i,r,a,s,o,l){Pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,s,o,l)}set(e,t,n,i,r,a,s,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=s,c[3]=t,c[4]=r,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],s=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],f=n[8],_=i[0],v=i[3],p=i[6],y=i[1],g=i[4],m=i[7],T=i[2],C=i[5],A=i[8];return r[0]=a*_+s*y+o*T,r[3]=a*v+s*g+o*C,r[6]=a*p+s*m+o*A,r[1]=l*_+c*y+h*T,r[4]=l*v+c*g+h*C,r[7]=l*p+c*m+h*A,r[2]=d*_+u*y+f*T,r[5]=d*v+u*g+f*C,r[8]=d*p+u*m+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8];return t*a*c-t*s*l-n*r*c+n*s*o+i*r*l-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=c*a-s*l,d=s*o-c*r,u=l*r-a*o,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(s*n-i*a)*_,e[3]=d*_,e[4]=(c*t-i*o)*_,e[5]=(i*r-s*t)*_,e[6]=u*_,e[7]=(n*o-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,s){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*s)+a+e,-i*l,i*o,-i*(-l*a+o*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var za=new Pe;function Fl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ea(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ph(){let e=ea("canvas");return e.style.display="block",e}var zo={};function Ki(e){e in zo||(zo[e]=!0,console.warn(e))}var Ge={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(e,t,n){return this.enabled!==!1&&t!==n&&t&&n?(this.spaces[t].transfer==="srgb"&&(e.r=dn(e.r),e.g=dn(e.g),e.b=dn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer==="srgb"&&(e.r=wi(e.r),e.g=wi(e.g),e.b=wi(e.b)),e):e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===""?"linear":this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function dn(e){return e<0.04045?0.0773993808*e:Math.pow(0.9478672986*e+0.0521327014,2.4)}function wi(e){return e<0.0031308?12.92*e:1.055*Math.pow(e,0.41666)-0.055}var Oo=[0.64,0.33,0.3,0.6,0.15,0.06],Fo=[0.2126,0.7152,0.0722],Bo=[0.3127,0.329],Ho=new Pe().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Vo=new Pe().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715),oi;Ge.define({["srgb-linear"]:{primaries:Oo,whitePoint:Bo,transfer:"linear",toXYZ:Ho,fromXYZ:Vo,luminanceCoefficients:Fo,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Oo,whitePoint:Bo,transfer:"srgb",toXYZ:Ho,fromXYZ:Vo,luminanceCoefficients:Fo,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});class Bl{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{oi===void 0&&(oi=ea("canvas")),oi.width=e.width,oi.height=e.height;let n=oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=oi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",0.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*dn(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*dn(t[n]/255)):t[n]=dn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var fh=0;class Ts{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?r.push(Oa(i[a].image)):r.push(Oa(i[a]))}else r=Oa(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Oa(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Bl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mh=0;class Et extends $n{constructor(e=Et.DEFAULT_IMAGE,t=Et.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,s=1023,o=1009,l=Et.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=un(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Et.DEFAULT_IMAGE=null,Et.DEFAULT_MAPPING=300,Et.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,i=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<0.0001?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,a=0.01,s=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],f=o[9],_=o[2],v=o[6],p=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-_)<0.01&&Math.abs(f-v)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+_)<0.1&&Math.abs(f+v)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,m=(u+1)/2,T=(p+1)/2,C=(c+d)/4,A=(h+_)/4,L=(f+v)/4;return g>m&&g>T?g<0.01?(n=0,i=0.707106781,r=0.707106781):(n=Math.sqrt(g),i=C/n,r=A/n):m>T?m<0.01?(n=0.707106781,i=0,r=0.707106781):(i=Math.sqrt(m),n=C/i,r=L/i):T<0.01?(n=0.707106781,i=0.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=L/r),this.set(n,i,r,t),this}let y=Math.sqrt((v-f)*(v-f)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(y)<0.001&&(y=1),this.x=(v-f)/y,this.y=(h-_)/y,this.z=(d-c)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hl extends $n{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Et(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=r.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ts(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Es extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vl extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,s){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a+0],u=r[a+1],f=r[a+2],_=r[a+3];if(s===0)return e[t+0]=o,e[t+1]=l,e[t+2]=c,void(e[t+3]=h);if(s===1)return e[t+0]=d,e[t+1]=u,e[t+2]=f,void(e[t+3]=_);if(h!==_||o!==d||l!==u||c!==f){let v=1-s,p=o*d+l*u+c*f+h*_,y=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){let T=Math.sqrt(g),C=Math.atan2(T,p*y);v=Math.sin(v*C)/T,s=Math.sin(s*C)/T}let m=s*y;if(o=o*v+d*m,l=l*v+u*m,c=c*v+f*m,h=h*v+_*m,v===1-s){let T=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=T,l*=T,c*=T,h*=T}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let s=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[a],d=r[a+1],u=r[a+2],f=r[a+3];return e[t]=s*f+c*h+o*u-l*d,e[t+1]=o*f+c*d+l*h-s*u,e[t+2]=l*f+c*u+s*d-o*h,e[t+3]=c*f-s*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:r,_order:a}=e,{cos:s,sin:o}=Math,l=s(n/2),c=s(i/2),h=s(r/2),d=o(n/2),u=o(i/2),f=o(r/2);switch(a){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+s+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>s&&n>h){let u=2*Math.sqrt(1+n-s-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-n-h);this._w=(r-l)/u,this._x=(i+a)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-s);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:r,_w:a}=e,{_x:s,_y:o,_z:l,_w:c}=t;return this._x=n*c+a*s+i*l-r*o,this._y=i*c+a*o+r*s-n*l,this._z=r*c+a*l+n*o-i*s,this._w=a*c-n*s-i*o-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,s=a*e._w+n*e._x+i*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let o=1-s*s;if(o<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Go.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Go.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:r,y:a,z:s,w:o}=e,l=2*(a*i-s*n),c=2*(s*t-r*i),h=2*(r*n-a*t);return this.x=t+o*l+a*h-s*c,this.y=n+o*c+s*l-r*h,this.z=i+o*h+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:r}=e,{x:a,y:s,z:o}=t;return this.x=i*o-r*s,this.y=r*a-n*o,this.z=n*s-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Fa=new E,Go=new fn;class mn{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gt.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=r.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Gt):Gt.fromBufferAttribute(r,a),Gt.applyMatrix4(e.matrixWorld),this.expandByPoint(Gt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gt),Gt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hi),Mr.subVectors(this.max,Hi),li.subVectors(e.a,Hi),ci.subVectors(e.b,Hi),hi.subVectors(e.c,Hi),bn.subVectors(ci,li),Tn.subVectors(hi,ci),Gn.subVectors(li,hi);let t=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-Gn.z,Gn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,Gn.z,0,-Gn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-Gn.y,Gn.x,0];return!!Ba(t,li,ci,hi,Mr)&&(t=[1,0,0,0,1,0,0,0,1],!!Ba(t,li,ci,hi,Mr)&&(Sr.crossVectors(bn,Tn),t=[Sr.x,Sr.y,Sr.z],Ba(t,li,ci,hi,Mr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=0.5*this.getSize(Gt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}var sn=[new E,new E,new E,new E,new E,new E,new E,new E],Gt=new E,xr=new mn,li=new E,ci=new E,hi=new E,bn=new E,Tn=new E,Gn=new E,Hi=new E,Mr=new E,Sr=new E,Wn=new E;function Ba(e,t,n,i,r){for(let a=0,s=e.length-3;a<=s;a+=3){Wn.fromArray(e,a);let o=r.x*Math.abs(Wn.x)+r.y*Math.abs(Wn.y)+r.z*Math.abs(Wn.z),l=t.dot(Wn),c=n.dot(Wn),h=i.dot(Wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gh=new mn,Vi=new E,Ha=new E;class gn{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gh.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vi.subVectors(e,this.center);let t=Vi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=0.5*(n-this.radius);this.center.addScaledVector(Vi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vi.copy(e.center).add(Ha)),this.expandByPoint(Vi.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}var on=new E,Va=new E,br=new E,En=new E,Ga=new E,Tr=new E,Wa=new E;class ir{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Va.copy(e).add(t).multiplyScalar(0.5),br.copy(t).sub(e).normalize(),En.copy(this.origin).sub(Va);let r=0.5*e.distanceTo(t),a=-this.direction.dot(br),s=En.dot(this.direction),o=-En.dot(br),l=En.lengthSq(),c=Math.abs(1-a*a),h,d,u,f;if(c>0)if(h=a*o-s,d=a*s-o,f=r*c,h>=0)if(d>=-f)if(d<=f){let _=1/c;h*=_,d*=_,u=h*(h+a*d+2*s)+d*(a*h+d+2*o)+l}else d=r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+l;else d=-r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-f?(h=Math.max(0,-(-a*r+s)),d=h>0?-r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l):d<=f?(h=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+l):(h=Math.max(0,-(a*r+s)),d=h>0?r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Va).addScaledVector(br,d),u}intersectSphere(e,t){on.subVectors(e.center,this.origin);let n=on.dot(this.direction),i=on.dot(on)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),s=n-a,o=n+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;return e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||s>i?null:((s>n||n!=n)&&(n=s),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,n,i,r){Ga.subVectors(t,e),Tr.subVectors(n,e),Wa.crossVectors(Ga,Tr);let a,s=this.direction.dot(Wa);if(s>0){if(i)return null;a=1}else{if(!(s<0))return null;a=-1,s=-s}En.subVectors(this.origin,e);let o=a*this.direction.dot(Tr.crossVectors(En,Tr));if(o<0)return null;let l=a*this.direction.dot(Ga.cross(En));if(l<0)return null;if(o+l>s)return null;let c=-a*En.dot(Wa);return c<0?null:this.at(c/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le{constructor(e,t,n,i,r,a,s,o,l,c,h,d,u,f,_,v){Le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,s,o,l,c,h,d,u,f,_,v)}set(e,t,n,i,r,a,s,o,l,c,h,d,u,f,_,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=s,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=f,p[11]=_,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ui.setFromMatrixColumn(e,0).length(),r=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:r}=e,a=Math.cos(n),s=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*c,u=a*h,f=s*c,_=s*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+f*l,t[5]=d-_*l,t[9]=-s*o,t[2]=_-d*l,t[6]=f+u*l,t[10]=a*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,f=l*c,_=l*h;t[0]=d+_*s,t[4]=f*s-u,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-s,t[2]=u*s-f,t[6]=_+d*s,t[10]=a*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,f=l*c,_=l*h;t[0]=d-_*s,t[4]=-a*h,t[8]=f+u*s,t[1]=u+f*s,t[5]=a*c,t[9]=_-d*s,t[2]=-a*l,t[6]=s,t[10]=a*o}else if(e.order==="ZYX"){let d=a*c,u=a*h,f=s*c,_=s*h;t[0]=o*c,t[4]=f*l-u,t[8]=d*l+_,t[1]=o*h,t[5]=_*l+d,t[9]=u*l-f,t[2]=-l,t[6]=s*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,u=a*l,f=s*o,_=s*l;t[0]=o*c,t[4]=_-d*h,t[8]=f*h+u,t[1]=h,t[5]=a*c,t[9]=-s*c,t[2]=-l*c,t[6]=u*h+f,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*o,u=a*l,f=s*o,_=s*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+_,t[5]=a*c,t[9]=u*h-f,t[2]=f*h-u,t[6]=s*c,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vh,e,_h)}lookAt(e,t,n){let i=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),wn.crossVectors(n,Pt),wn.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=0.0001:Pt.z+=0.0001,Pt.normalize(),wn.crossVectors(n,Pt)),wn.normalize(),Er.crossVectors(Pt,wn),i[0]=wn.x,i[4]=Er.x,i[8]=Pt.x,i[1]=wn.y,i[5]=Er.y,i[9]=Pt.y,i[2]=wn.z,i[6]=Er.z,i[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],s=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],f=n[2],_=n[6],v=n[10],p=n[14],y=n[3],g=n[7],m=n[11],T=n[15],C=i[0],A=i[4],L=i[8],j=i[12],U=i[1],V=i[5],X=i[9],F=i[13],Q=i[2],B=i[6],J=i[10],Z=i[14],ne=i[3],ie=i[7],fe=i[11],te=i[15];return r[0]=a*C+s*U+o*Q+l*ne,r[4]=a*A+s*V+o*B+l*ie,r[8]=a*L+s*X+o*J+l*fe,r[12]=a*j+s*F+o*Z+l*te,r[1]=c*C+h*U+d*Q+u*ne,r[5]=c*A+h*V+d*B+u*ie,r[9]=c*L+h*X+d*J+u*fe,r[13]=c*j+h*F+d*Z+u*te,r[2]=f*C+_*U+v*Q+p*ne,r[6]=f*A+_*V+v*B+p*ie,r[10]=f*L+_*X+v*J+p*fe,r[14]=f*j+_*F+v*Z+p*te,r[3]=y*C+g*U+m*Q+T*ne,r[7]=y*A+g*V+m*B+T*ie,r[11]=y*L+g*X+m*J+T*fe,r[15]=y*j+g*F+m*Z+T*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],s=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14];return e[3]*(+r*o*h-i*l*h-r*s*d+n*l*d+i*s*u-n*o*u)+e[7]*(+t*o*u-t*l*d+r*a*d-i*a*u+i*l*c-r*o*c)+e[11]*(+t*l*h-t*s*u-r*a*h+n*a*u+r*s*c-n*l*c)+e[15]*(-i*s*c-t*o*h+t*s*d+i*a*h-n*a*d+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],f=e[12],_=e[13],v=e[14],p=e[15],y=h*v*l-_*d*l+_*o*u-s*v*u-h*o*p+s*d*p,g=f*d*l-c*v*l-f*o*u+a*v*u+c*o*p-a*d*p,m=c*_*l-f*h*l+f*s*u-a*_*u-c*s*p+a*h*p,T=f*h*o-c*_*o-f*s*d+a*_*d+c*s*v-a*h*v,C=t*y+n*g+i*m+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=y*A,e[1]=(_*d*r-h*v*r-_*i*u+n*v*u+h*i*p-n*d*p)*A,e[2]=(s*v*r-_*o*r+_*i*l-n*v*l-s*i*p+n*o*p)*A,e[3]=(h*o*r-s*d*r-h*i*l+n*d*l+s*i*u-n*o*u)*A,e[4]=g*A,e[5]=(c*v*r-f*d*r+f*i*u-t*v*u-c*i*p+t*d*p)*A,e[6]=(f*o*r-a*v*r-f*i*l+t*v*l+a*i*p-t*o*p)*A,e[7]=(a*d*r-c*o*r+c*i*l-t*d*l-a*i*u+t*o*u)*A,e[8]=m*A,e[9]=(f*h*r-c*_*r-f*n*u+t*_*u+c*n*p-t*h*p)*A,e[10]=(a*_*r-f*s*r+f*n*l-t*_*l-a*n*p+t*s*p)*A,e[11]=(c*s*r-a*h*r-c*n*l+t*h*l+a*n*u-t*s*u)*A,e[12]=T*A,e[13]=(c*_*i-f*h*i+f*n*d-t*_*d-c*n*v+t*h*v)*A,e[14]=(f*s*i-a*_*i-f*n*o+t*_*o+a*n*v-t*s*v)*A,e[15]=(a*h*i-c*s*i+c*n*o-t*h*o-a*n*d+t*s*d)*A,this}scale(e){let t=this.elements,{x:n,y:i,z:r}=e;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,{x:a,y:s,z:o}=e,l=r*a,c=r*s;return this.set(l*a+n,l*s-i*o,l*o+i*s,0,l*s+i*o,c*s+n,c*o-i*a,0,l*o-i*s,c*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:r,_y:a,_z:s,_w:o}=t,l=r+r,c=a+a,h=s+s,d=r*l,u=r*c,f=r*h,_=a*c,v=a*h,p=s*h,y=o*l,g=o*c,m=o*h,{x:T,y:C,z:A}=n;return i[0]=(1-(_+p))*T,i[1]=(u+m)*T,i[2]=(f-g)*T,i[3]=0,i[4]=(u-m)*C,i[5]=(1-(d+p))*C,i[6]=(v+y)*C,i[7]=0,i[8]=(f+g)*A,i[9]=(v-y)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ui.set(i[0],i[1],i[2]).length(),a=ui.set(i[4],i[5],i[6]).length(),s=ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Wt.copy(this);let o=1/r,l=1/a,c=1/s;return Wt.elements[0]*=o,Wt.elements[1]*=o,Wt.elements[2]*=o,Wt.elements[4]*=l,Wt.elements[5]*=l,Wt.elements[6]*=l,Wt.elements[8]*=c,Wt.elements[9]*=c,Wt.elements[10]*=c,t.setFromRotationMatrix(Wt),n.x=r,n.y=a,n.z=s,this}makePerspective(e,t,n,i,r,a,s=2000){let o=this.elements,l=2*r/(t-e),c=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),u,f;if(s===2000)u=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(s!==2001)throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);u=-a/(a-r),f=-a*r/(a-r)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=f,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,r,a,s=2000){let o=this.elements,l=1/(t-e),c=1/(n-i),h=1/(a-r),d=(t+e)*l,u=(n+i)*c,f,_;if(s===2000)f=(a+r)*h,_=-2*h;else{if(s!==2001)throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);f=r*h,_=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=_,o[14]=-f,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ui=new E,Wt=new Le,vh=new E(0,0,0),_h=new E(1,1,1),wn=new E,Er=new E,Pt=new E,Wo=new Le,Xo=new fn;class en{constructor(e=0,t=0,n=0,i=en.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],s=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(vt(s,-1,1)),Math.abs(s)<0.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(c,-1,1)),Math.abs(c)<0.9999999?(this._y=Math.atan2(s,u),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<0.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<0.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(vt(o,-1,1)),Math.abs(o)<0.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(s,u));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<0.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xo.setFromEuler(this),this.setFromQuaternion(Xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class ws{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}}var yh=0,jo=new E,di=new fn,ln=new Le,wr=new E,Gi=new E,xh=new E,Mh=new fn,qo=new E(1,0,0),Yo=new E(0,1,0),Zo=new E(0,0,1),Ko={type:"added"},Sh={type:"removed"},pi={type:"childadded",child:null},Xa={type:"childremoved",child:null};class ut extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ut.DEFAULT_UP.clone();let e=new E,t=new en,n=new fn,i=new E(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new Pe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.multiply(di),this}rotateOnWorldAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.premultiply(di),this}rotateX(e){return this.rotateOnAxis(qo,e)}rotateY(e){return this.rotateOnAxis(Yo,e)}rotateZ(e){return this.rotateOnAxis(Zo,e)}translateOnAxis(e,t){return jo.copy(e).applyQuaternion(this.quaternion),this.position.add(jo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qo,e)}translateY(e){return this.translateOnAxis(Yo,e)}translateZ(e){return this.translateOnAxis(Zo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Gi,wr,this.up):ln.lookAt(wr,Gi,this.up),this.quaternion.setFromRotationMatrix(ln),i&&(ln.extractRotation(i.matrixWorld),di.setFromRotationMatrix(ln),this.quaternion.premultiply(di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ko),pi.child=e,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sh),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ko),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,e,xh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,Mh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(s,o){return s[o.uuid]===void 0&&(s[o.uuid]=o.toJSON(e)),o.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((s)=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let o=s.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let o=0,l=this.material.length;o<l;o++)s.push(r(e.materials,this.material[o]));i.material=s}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let o=this.animations[s];i.animations.push(r(e.animations,o))}}if(t){let s=a(e.geometries),o=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),d=a(e.skeletons),u=a(e.animations),f=a(e.nodes);s.length>0&&(n.geometries=s),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}ut.DEFAULT_UP=new E(0,1,0),ut.DEFAULT_MATRIX_AUTO_UPDATE=!0,ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=new E,cn=new E,ja=new E,hn=new E,fi=new E,mi=new E,$o=new E,qa=new E,Ya=new E,Za=new E,Ka=new it,$a=new it,Ja=new it;class Ut{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xt.subVectors(e,t),i.cross(Xt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Xt.subVectors(i,t),cn.subVectors(n,t),ja.subVectors(e,t);let a=Xt.dot(Xt),s=Xt.dot(cn),o=Xt.dot(ja),l=cn.dot(cn),c=cn.dot(ja),h=a*l-s*s;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*o-s*c)*d,f=(a*c-s*o)*d;return r.set(1-u-f,f,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hn)!==null&&(hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1)}static getInterpolation(e,t,n,i,r,a,s,o){return this.getBarycoord(e,t,n,i,hn)===null?(o.x=0,o.y=0,("z"in o)&&(o.z=0),("w"in o)&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,hn.x),o.addScaledVector(a,hn.y),o.addScaledVector(s,hn.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ka.setScalar(0),$a.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,n),Ja.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ka,r.x),a.addScaledVector($a,r.y),a.addScaledVector(Ja,r.z),a}static isFrontFacing(e,t,n,i){return Xt.subVectors(n,t),cn.subVectors(e,t),Xt.cross(cn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xt.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),0.5*Xt.cross(cn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ut.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ut.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ut.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ut.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ut.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,s;fi.subVectors(i,n),mi.subVectors(r,n),qa.subVectors(e,n);let o=fi.dot(qa),l=mi.dot(qa);if(o<=0&&l<=0)return t.copy(n);Ya.subVectors(e,i);let c=fi.dot(Ya),h=mi.dot(Ya);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0)return a=o/(o-c),t.copy(n).addScaledVector(fi,a);Za.subVectors(e,r);let u=fi.dot(Za),f=mi.dot(Za);if(f>=0&&u<=f)return t.copy(r);let _=u*l-o*f;if(_<=0&&l>=0&&f<=0)return s=l/(l-f),t.copy(n).addScaledVector(mi,s);let v=c*f-u*h;if(v<=0&&h-c>=0&&u-f>=0)return $o.subVectors(r,i),s=(h-c)/(h-c+(u-f)),t.copy(i).addScaledVector($o,s);let p=1/(v+_+d);return a=_*p,s=d*p,t.copy(n).addScaledVector(fi,a).addScaledVector(mi,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Qa(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<0.16666666666666666?e+6*(t-e)*n:n<0.5?t:n<0.6666666666666666?e+6*(t-e)*(0.6666666666666666-n):e}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ge.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ge.workingColorSpace){if(e=dh(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=0.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qa(a,r,e+0.3333333333333333),this.g=Qa(a,r,e),this.b=Qa(a,r,e-0.3333333333333333)}return Ge.toWorkingColorSpace(this,i),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Gl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ge.fromWorkingColorSpace(xt.copy(this),e),65536*Math.round(vt(255*xt.r,0,255))+256*Math.round(vt(255*xt.g,0,255))+Math.round(vt(255*xt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.fromWorkingColorSpace(xt.copy(this),t);let{r:n,g:i,b:r}=xt,a=Math.max(n,i,r),s=Math.min(n,i,r),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=0.5?h/(a+s):h/(2-a-s),a){case n:o=(i-r)/h+(i<r?6:0);break;case i:o=(r-n)/h+2;break;case r:o=(n-i)/h+4}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e="srgb"){Ge.fromWorkingColorSpace(xt.copy(this),e);let{r:t,g:n,b:i}=xt;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(Ar);let n=ka(An.h,Ar.h,t),i=ka(An.s,Ar.s,t),r=ka(An.l,Ar.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var xt=new Re;Re.NAMES=Gl;var bh=0;class Un extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=un(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let s in r){let o=r[s];delete o.metadata,a.push(o)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jt extends Un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var pp=Th();function Th(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var ct=new E,Rr=new ae;class Mt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ye(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array),r=Ye(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class As extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rs extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ce extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Eh=0,Nt=new Le,es=new ut,gi=new E,Lt=new mn,Wi=new mn,mt=new E;class et extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new((Fl(e))?Rs:As)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nt.makeRotationFromQuaternion(e),this.applyMatrix4(Nt),this}rotateX(e){return Nt.makeRotationX(e),this.applyMatrix4(Nt),this}rotateY(e){return Nt.makeRotationY(e),this.applyMatrix4(Nt),this}rotateZ(e){return Nt.makeRotationZ(e),this.applyMatrix4(Nt),this}translate(e,t,n){return Nt.makeTranslation(e,t,n),this.applyMatrix4(Nt),this}scale(e,t,n){return Nt.makeScale(e,t,n),this.applyMatrix4(Nt),this}lookAt(e){return es.lookAt(e),es.updateMatrix(),this.applyMatrix4(es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Lt.setFromBufferAttribute(r),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new E,1/0);if(e){let n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let s=t[r];Wi.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(Lt.min,Wi.min),Lt.expandByPoint(mt),mt.addVectors(Lt.max,Wi.max),Lt.expandByPoint(mt)):(Lt.expandByPoint(Wi.min),Lt.expandByPoint(Wi.max))}Lt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)mt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mt));if(t)for(let r=0,a=t.length;r<a;r++){let s=t[r],o=this.morphTargetsRelative;for(let l=0,c=s.count;l<c;l++)mt.fromBufferAttribute(s,l),o&&(gi.fromBufferAttribute(e,l),mt.add(gi)),i=Math.max(i,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let{position:n,normal:i,uv:r}=t;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),s=[],o=[];for(let L=0;L<n.count;L++)s[L]=new E,o[L]=new E;let l=new E,c=new E,h=new E,d=new ae,u=new ae,f=new ae,_=new E,v=new E;function p(L,j,U){l.fromBufferAttribute(n,L),c.fromBufferAttribute(n,j),h.fromBufferAttribute(n,U),d.fromBufferAttribute(r,L),u.fromBufferAttribute(r,j),f.fromBufferAttribute(r,U),c.sub(l),h.sub(l),u.sub(d),f.sub(d);let V=1/(u.x*f.y-f.x*u.y);isFinite(V)&&(_.copy(c).multiplyScalar(f.y).addScaledVector(h,-u.y).multiplyScalar(V),v.copy(h).multiplyScalar(u.x).addScaledVector(c,-f.x).multiplyScalar(V),s[L].add(_),s[j].add(_),s[U].add(_),o[L].add(v),o[j].add(v),o[U].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,j=y.length;L<j;++L){let U=y[L],V=U.start;for(let X=V,F=V+U.count;X<F;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let g=new E,m=new E,T=new E,C=new E;function A(L){T.fromBufferAttribute(i,L),C.copy(T);let j=s[L];g.copy(j),g.sub(T.multiplyScalar(T.dot(j))).normalize(),m.crossVectors(C,j);let U=m.dot(o[L])<0?-1:1;a.setXYZW(L,g.x,g.y,g.z,U)}for(let L=0,j=y.length;L<j;++L){let U=y[L],V=U.start;for(let X=V,F=V+U.count;X<F;X+=3)A(e.getX(X+0)),A(e.getX(X+1)),A(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new E,r=new E,a=new E,s=new E,o=new E,l=new E,c=new E,h=new E;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),s.fromBufferAttribute(n,f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),s.add(c),o.add(c),l.add(c),n.setXYZ(f,s.x,s.y,s.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(s,o){let{array:l,itemSize:c,normalized:h}=s,d=new l.constructor(o.length*c),u=0,f=0;for(let _=0,v=o.length;_<v;_++){u=s.isInterleavedBufferAttribute?o[_]*s.data.stride+s.offset:o[_]*c;for(let p=0;p<c;p++)d[f++]=l[u++]}return new Mt(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new et,n=this.index.array,i=this.attributes;for(let s in i){let o=e(i[s],n);t.setAttribute(s,o)}let r=this.morphAttributes;for(let s in r){let o=[],l=r[s];for(let c=0,h=l.length;c<h;c++){let d=e(l[c],n);o.push(d)}t.morphAttributes[s]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,o=a.length;s<o;s++){let l=a[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}c.length>0&&(i[o]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Jo=new Le,Xn=new ir,Cr=new gn,Qo=new E,Ir=new E,Pr=new E,Lr=new E,ts=new E,Ur=new E,el=new E,Dr=new E;class Ae extends ut{constructor(e=new et,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(r&&s){Ur.set(0,0,0);for(let o=0,l=r.length;o<l;o++){let c=s[o],h=r[o];c!==0&&(ts.fromBufferAttribute(h,e),a?Ur.addScaledVector(ts,c):Ur.addScaledVector(ts.sub(t),c))}t.add(Ur)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Xn.copy(e.ray).recast(e.near),Cr.containsPoint(Xn.origin)===!1){if(Xn.intersectSphere(Cr,Qo)===null)return;if(Xn.origin.distanceToSquared(Qo)>(e.far-e.near)**2)return}Jo.copy(r).invert(),Xn.copy(e.ray).applyMatrix4(Jo),n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Xn)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,s=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,{groups:d,drawRange:u}=r;if(s!==null)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let v=d[f],p=a[v.materialIndex];for(let y=Math.max(v.start,u.start),g=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));y<g;y+=3)i=Nr(this,p,e,n,l,c,h,s.getX(y),s.getX(y+1),s.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),_=Math.min(s.count,u.start+u.count);f<_;f+=3)i=Nr(this,a,e,n,l,c,h,s.getX(f),s.getX(f+1),s.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(o!==void 0)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let v=d[f],p=a[v.materialIndex];for(let y=Math.max(v.start,u.start),g=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));y<g;y+=3)i=Nr(this,p,e,n,l,c,h,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let f=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);f<_;f+=3)i=Nr(this,a,e,n,l,c,h,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}function Nr(e,t,n,i,r,a,s,o,l,c){e.getVertexPosition(o,Ir),e.getVertexPosition(l,Pr),e.getVertexPosition(c,Lr);let h=function(d,u,f,_,v,p,y,g){let m;if(m=u.side===1?_.intersectTriangle(y,p,v,!0,g):_.intersectTriangle(v,p,y,u.side===0,g),m===null)return null;Dr.copy(g),Dr.applyMatrix4(d.matrixWorld);let T=f.ray.origin.distanceTo(Dr);return T<f.near||T>f.far?null:{distance:T,point:Dr.clone(),object:d}}(e,t,n,i,Ir,Pr,Lr,el);if(h){let d=new E;Ut.getBarycoord(el,Ir,Pr,Lr,d),r&&(h.uv=Ut.getInterpolatedAttribute(r,o,l,c,d,new ae)),a&&(h.uv1=Ut.getInterpolatedAttribute(a,o,l,c,d,new ae)),s&&(h.normal=Ut.getInterpolatedAttribute(s,o,l,c,d,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new E,materialIndex:0};Ut.getNormal(Ir,Pr,Lr,u.normal),h.face=u,h.barycoord=d}return h}class It extends et{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let s=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],c=[],h=[],d=0,u=0;function f(_,v,p,y,g,m,T,C,A,L,j){let U=m/A,V=T/L,X=m/2,F=T/2,Q=C/2,B=A+1,J=L+1,Z=0,ne=0,ie=new E;for(let fe=0;fe<J;fe++){let te=fe*V-F;for(let oe=0;oe<B;oe++){let de=oe*U-X;ie[_]=de*y,ie[v]=te*g,ie[p]=Q,l.push(ie.x,ie.y,ie.z),ie[_]=0,ie[v]=0,ie[p]=C>0?1:-1,c.push(ie.x,ie.y,ie.z),h.push(oe/A),h.push(1-fe/L),Z+=1}}for(let fe=0;fe<L;fe++)for(let te=0;te<A;te++){let oe=d+te+B*fe,de=d+te+B*(fe+1),ge=d+(te+1)+B*(fe+1),Se=d+(te+1)+B*fe;o.push(oe,de,Se),o.push(de,ge,Se),ne+=6}s.addGroup(u,ne,j),u+=ne,d+=Z}f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function Tt(e){let t={};for(let n=0;n<e.length;n++){let i=Ai(e[n]);for(let r in i)t[r]=i[r]}return t}function Wl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var wh={clone:Ai,merge:Tt};class pn extends Un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ra extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=2000}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Rn=new E,tl=new ae,nl=new ae;class Ct extends ra{constructor(e=50,t=1,n=0.1,i=2000){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=2*gs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(0.5*Jr*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*gs*Math.atan(Math.tan(0.5*Jr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z),Rn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z)}getViewSize(e,t){return this.getViewBounds(e,tl,nl),t.subVectors(nl,tl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(0.5*Jr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;r+=a.offsetX*i/o,t-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var vi=-90;class Xl extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ct(vi,1,e,t);i.layers=this.layers,this.add(i);let r=new Ct(vi,1,e,t);r.layers=this.layers,this.add(r);let a=new Ct(vi,1,e,t);a.layers=this.layers,this.add(a);let s=new Ct(vi,1,e,t);s.layers=this.layers,this.add(s);let o=new Ct(vi,1,e,t);o.layers=this.layers,this.add(o);let l=new Ct(vi,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,s,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,s),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Cs extends Et{constructor(e,t,n,i,r,a,s,o,l,c){super(e=e!==void 0?e:[],t=t!==void 0?t:301,n,i,r,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jl extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Cs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new It(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new Ae(i,r),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Xl(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}var ns=new E,Ah=new E,Rh=new Pe;class Cn{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ns.subVectors(n,t).cross(Ah.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ns),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rh.getNormalMatrix(e),i=this.coplanarPoint(ns).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var jn=new gn,kr=new E;class rr{constructor(e=new Cn,t=new Cn,n=new Cn,i=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(i),s[4].copy(r),s[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000){let n=this.planes,i=e.elements,r=i[0],a=i[1],s=i[2],o=i[3],l=i[4],c=i[5],h=i[6],d=i[7],u=i[8],f=i[9],_=i[10],v=i[11],p=i[12],y=i[13],g=i[14],m=i[15];if(n[0].setComponents(o-r,d-l,v-u,m-p).normalize(),n[1].setComponents(o+r,d+l,v+u,m+p).normalize(),n[2].setComponents(o+a,d+c,v+f,m+y).normalize(),n[3].setComponents(o-a,d-c,v-f,m-y).normalize(),n[4].setComponents(o-s,d-h,v-_,m-g).normalize(),t===2000)n[5].setComponents(o+s,d+h,v+_,m+g).normalize();else{if(t!==2001)throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(s,h,_,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(e){return jn.center.set(0,0,0),jn.radius=0.7071067811865476,jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(kr.x=i.normal.x>0?e.max.x:e.min.x,kr.y=i.normal.y>0?e.max.y:e.min.y,kr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ql(){let e=null,t=!1,n=null,i=null;function r(a,s){n(a,s),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function Ch(e){let t=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=t.get(n);i&&(e.deleteBuffer(i.buffer),t.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let a=t.get(n);return void((!a||a.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let r=t.get(n);if(r===void 0)t.set(n,function(a,s){let{array:o,usage:l}=a,c=o.byteLength,h=e.createBuffer(),d;if(e.bindBuffer(s,h),e.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)d=e.FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=e.SHORT;else if(o instanceof Uint32Array)d=e.UNSIGNED_INT;else if(o instanceof Int32Array)d=e.INT;else if(o instanceof Int8Array)d=e.BYTE;else if(o instanceof Uint8Array)d=e.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=e.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}}(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let{array:l,updateRanges:c}=s;if(e.bindBuffer(o,a),c.length===0)e.bufferSubData(o,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],f=c[d];f.start<=u.start+u.count+1?u.count=Math.max(u.count,f.start+f.count-u.start):(++h,c[h]=f)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let f=c[d];e.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,n,i),r.version=n.version}}}}class ar extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,s=Math.floor(n),o=Math.floor(i),l=s+1,c=o+1,h=e/s,d=t/o,u=[],f=[],_=[],v=[];for(let p=0;p<c;p++){let y=p*d-a;for(let g=0;g<l;g++){let m=g*h-r;f.push(m,-y,0),_.push(0,0,1),v.push(g/s),v.push(1-p/o)}}for(let p=0;p<o;p++)for(let y=0;y<s;y++){let g=y+l*p,m=y+l*(p+1),T=y+1+l*(p+1),C=y+1+l*p;u.push(g,m,C),u.push(m,T,C)}this.setIndex(u),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.widthSegments,e.heightSegments)}}var De={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},he={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},$t={basic:{uniforms:Tt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Tt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Re(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Tt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Tt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Tt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Re(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Tt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Tt([he.points,he.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Tt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Tt([he.common,he.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Tt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Tt([he.sprite,he.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Tt([he.common,he.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Tt([he.lights,he.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};$t.physical={uniforms:Tt([$t.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var zr={r:0,b:0,g:0},qn=new en,Ih=new Le;function Ph(e,t,n,i,r,a,s){let o=new Re(0),l,c,h=a===!0?0:1,d=null,u=0,f=null;function _(p){let y=p.isScene===!0?p.background:null;if(y&&y.isTexture)y=(p.backgroundBlurriness>0?n:t).get(y);return y}function v(p,y){p.getRGB(zr,Wl(e)),i.buffers.color.setClear(zr.r,zr.g,zr.b,y,s)}return{getClearColor:function(){return o},setClearColor:function(p,y=1){o.set(p),h=y,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,v(o,h)},render:function(p){let y=!1,g=_(p);g===null?v(o,h):g&&g.isColor&&(v(g,1),y=!0);let m=e.xr.getEnvironmentBlendMode();m==="additive"?i.buffers.color.setClear(0,0,0,1,s):m==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(p,y){let g=_(y);g&&(g.isCubeTexture||g.mapping===306)?(c===void 0&&(c=new Ae(new It(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ai($t.backgroundCube.uniforms),vertexShader:$t.backgroundCube.vertexShader,fragmentShader:$t.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(m,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),qn.copy(y.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ih.makeRotationFromEuler(qn)),c.material.toneMapped=Ge.getTransfer(g.colorSpace)!=="srgb",d===g&&u===g.version&&f===e.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,f=e.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ae(new ar(2,2),new pn({name:"BackgroundMaterial",uniforms:Ai($t.background.uniforms),vertexShader:$t.background.vertexShader,fragmentShader:$t.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(g.colorSpace)!=="srgb",g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&f===e.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,f=e.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}}}function Lh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(y){return e.bindVertexArray(y)}function l(y){return e.deleteVertexArray(y)}function c(y){let g=[],m=[],T=[];for(let C=0;C<n;C++)g[C]=0,m[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:m,attributeDivisors:T,object:y,attributes:{},index:null}}function h(){let y=a.newAttributes;for(let g=0,m=y.length;g<m;g++)y[g]=0}function d(y){u(y,0)}function u(y,g){let m=a.newAttributes,T=a.enabledAttributes,C=a.attributeDivisors;m[y]=1,T[y]===0&&(e.enableVertexAttribArray(y),T[y]=1),C[y]!==g&&(e.vertexAttribDivisor(y,g),C[y]=g)}function f(){let y=a.newAttributes,g=a.enabledAttributes;for(let m=0,T=g.length;m<T;m++)g[m]!==y[m]&&(e.disableVertexAttribArray(m),g[m]=0)}function _(y,g,m,T,C,A,L){L===!0?e.vertexAttribIPointer(y,g,m,C,A):e.vertexAttribPointer(y,g,m,T,C,A)}function v(){p(),s=!0,a!==r&&(a=r,o(a.object))}function p(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(y,g,m,T,C){let A=!1,L=function(j,U,V){let X=V.wireframe===!0,F=i[j.id];F===void 0&&(F={},i[j.id]=F);let Q=F[U.id];Q===void 0&&(Q={},F[U.id]=Q);let B=Q[X];return B===void 0&&(B=c(e.createVertexArray()),Q[X]=B),B}(T,m,g);a!==L&&(a=L,o(a.object)),A=function(j,U,V,X){let F=a.attributes,Q=U.attributes,B=0,J=V.getAttributes();for(let Z in J)if(J[Z].location>=0){let ne=F[Z],ie=Q[Z];if(ie===void 0&&(Z==="instanceMatrix"&&j.instanceMatrix&&(ie=j.instanceMatrix),Z==="instanceColor"&&j.instanceColor&&(ie=j.instanceColor)),ne===void 0)return!0;if(ne.attribute!==ie)return!0;if(ie&&ne.data!==ie.data)return!0;B++}return a.attributesNum!==B||a.index!==X}(y,T,m,C),A&&function(j,U,V,X){let F={},Q=U.attributes,B=0,J=V.getAttributes();for(let Z in J)if(J[Z].location>=0){let ne=Q[Z];ne===void 0&&(Z==="instanceMatrix"&&j.instanceMatrix&&(ne=j.instanceMatrix),Z==="instanceColor"&&j.instanceColor&&(ne=j.instanceColor));let ie={};ie.attribute=ne,ne&&ne.data&&(ie.data=ne.data),F[Z]=ie,B++}a.attributes=F,a.attributesNum=B,a.index=X}(y,T,m,C),C!==null&&t.update(C,e.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,function(j,U,V,X){h();let F=X.attributes,Q=V.getAttributes(),B=U.defaultAttributeValues;for(let J in Q){let Z=Q[J];if(Z.location>=0){let ne=F[J];if(ne===void 0&&(J==="instanceMatrix"&&j.instanceMatrix&&(ne=j.instanceMatrix),J==="instanceColor"&&j.instanceColor&&(ne=j.instanceColor)),ne!==void 0){let ie=ne.normalized,fe=ne.itemSize,te=t.get(ne);if(te===void 0)continue;let{buffer:oe,type:de,bytesPerElement:ge}=te,Se=de===e.INT||de===e.UNSIGNED_INT||ne.gpuType===1013;if(ne.isInterleavedBufferAttribute){let ee=ne.data,R=ee.stride,b=ne.offset;if(ee.isInstancedInterleavedBuffer){for(let w=0;w<Z.locationSize;w++)u(Z.location+w,ee.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let w=0;w<Z.locationSize;w++)d(Z.location+w);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let w=0;w<Z.locationSize;w++)_(Z.location+w,fe/Z.locationSize,de,ie,R*ge,(b+fe/Z.locationSize*w)*ge,Se)}else{if(ne.isInstancedBufferAttribute){for(let ee=0;ee<Z.locationSize;ee++)u(Z.location+ee,ne.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ee=0;ee<Z.locationSize;ee++)d(Z.location+ee);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let ee=0;ee<Z.locationSize;ee++)_(Z.location+ee,fe/Z.locationSize,de,ie,fe*ge,fe/Z.locationSize*ee*ge,Se)}}else if(B!==void 0){let ie=B[J];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(Z.location,ie);break;case 3:e.vertexAttrib3fv(Z.location,ie);break;case 4:e.vertexAttrib4fv(Z.location,ie);break;default:e.vertexAttrib1fv(Z.location,ie)}}}}f()}(y,g,m,T),C!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))},reset:v,resetDefaultState:p,dispose:function(){v();for(let y in i){let g=i[y];for(let m in g){let T=g[m];for(let C in T)l(T[C].object),delete T[C];delete g[m]}delete i[y]}},releaseStatesOfGeometry:function(y){if(i[y.id]===void 0)return;let g=i[y.id];for(let m in g){let T=g[m];for(let C in T)l(T[C].object),delete T[C];delete g[m]}delete i[y.id]},releaseStatesOfProgram:function(y){for(let g in i){let m=i[g];if(m[y.id]===void 0)continue;let T=m[y.id];for(let C in T)l(T[C].object),delete T[C];delete m[y.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:f}}function Uh(e,t,n){let i;function r(a,s,o){o!==0&&(e.drawArraysInstanced(i,a,s,o),n.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){e.drawArrays(i,a,s),n.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];n.update(l,i,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)r(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,a,0,s,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*l[d];n.update(h,i,1)}}}function Dh(e,t,n,i){let r;function a(u){if(u==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=n.precision!==void 0?n.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=n.logarithmicDepthBuffer===!0,c=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===1023||i.convert(u)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let f=u===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==1009&&i.convert(u)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==1015&&!f)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function Nh(e){let t=this,n=null,i=0,r=!1,a=!1,s=new Cn,o=new Pe,l={value:null,needsUpdate:!1};function c(h,d,u,f){let _=h!==null?h.length:0,v=null;if(_!==0){if(v=l.value,f!==!0||v===null){let p=u+4*_,y=d.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<p)&&(v=new Float32Array(p));for(let g=0,m=u;g!==_;++g,m+=4)s.copy(h[g]).applyMatrix4(y,o),s.normal.toArray(v,m),v[m+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){n=c(h,d,0)},this.setState=function(h,d,u){let{clippingPlanes:f,clipIntersection:_,clipShadows:v}=h,p=e.get(h);if(!r||f===null||f.length===0||a&&!v)a?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}();else{let y=a?0:i,g=4*y,m=p.clippingState||null;l.value=m,m=c(f,d,g,u);for(let T=0;T!==g;++T)m[T]=n[T];p.clippingState=m,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}}}function kh(e){let t=new WeakMap;function n(r,a){return a===303?r.mapping=301:a===304&&(r.mapping=302),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new jl(s.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){t=new WeakMap}}}class Is extends ra{constructor(e=-1,t=1,n=1,i=-1,r=0.1,a=2000){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}var il=[0.125,0.215,0.35,0.446,0.526,0.582],Xi=20,is=new Is,rl=new Re,rs=null,as=0,ss=0,os=!1,Zn=(1+Math.sqrt(5))/2,_i=1/Zn,al=[new E(-Zn,_i,0),new E(Zn,_i,0),new E(-_i,0,Zn),new E(_i,0,Zn),new E(0,Zn,-_i),new E(0,Zn,_i),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class vs{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100){rs=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),ss=this._renderer.getActiveMipmapLevel(),os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rs,as,ss),this._renderer.xr.enabled=os,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rs=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),ss=this._renderer.getActiveMipmapLevel(),os=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let s=[],o=[],l=[],c=a,h=a-4+1+il.length;for(let d=0;d<h;d++){let u=Math.pow(2,c);o.push(u);let f=1/u;d>a-4?f=il[d-a+4-1]:d===0&&(f=0),l.push(f);let _=1/(u-2),v=-_,p=1+_,y=[v,v,p,v,p,p,v,v,p,p,v,p],g=6,m=6,T=3,C=2,A=1,L=new Float32Array(T*m*g),j=new Float32Array(C*m*g),U=new Float32Array(A*m*g);for(let X=0;X<g;X++){let F=X%3*2/3-1,Q=X>2?0:-1,B=[F,Q,0,F+0.6666666666666666,Q,0,F+0.6666666666666666,Q+1,0,F,Q,0,F+0.6666666666666666,Q+1,0,F,Q+1,0];L.set(B,T*m*X),j.set(y,C*m*X);let J=[X,X,X,X,X,X];U.set(J,A*m*X)}let V=new et;V.setAttribute("position",new Mt(L,T)),V.setAttribute("uv",new Mt(j,C)),V.setAttribute("faceIndex",new Mt(U,A)),s.push(V),c>4&&c--}return{lodPlanes:s,sizeLods:o,sigmas:l}}(r)),this._blurMaterial=function(a,s,o){let l=new Float32Array(Xi),c=new E(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/s,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Ps(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return i}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,is)}_sceneToCubeUV(e,t,n,i){let r=new Ct(90,1,t,n),a=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,{autoClear:l,toneMapping:c}=o;o.getClearColor(rl),o.toneMapping=0,o.autoClear=!1;let h=new jt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ae(new It,h),u=!1,f=e.background;f?f.isColor&&(h.color.copy(f),e.background=null,u=!0):(h.color.copy(rl),u=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(r.up.set(0,a[_],0),r.lookAt(s[_],0,0)):v===1?(r.up.set(0,0,a[_]),r.lookAt(0,s[_],0)):(r.up.set(0,a[_],0),r.lookAt(0,0,s[_]));let p=this._cubeSize;Or(i,v*p,_>2?p:0,p,p),o.setRenderTarget(i),u&&o.render(d,r),o.render(e,r)}d.geometry.dispose(),d.material.dispose(),o.toneMapping=c,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ol());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let s=this._cubeSize;Or(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,is)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=al[(i-r-1)%al.length];this._blur(e,r-1,r,a,s)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new Ae(this._lodPlanes[i],l),h=l.uniforms,d=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/u,_=isFinite(r)?1+Math.floor(3*f):Xi;_>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let v=[],p=0;for(let m=0;m<Xi;++m){let T=m/f,C=Math.exp(-T*T/2);v.push(C),m===0?p+=C:m<_&&(p+=2*C)}for(let m=0;m<v.length;m++)v[m]=v[m]/p;h.envMap.value=e.texture,h.samples.value=_,h.weights.value=v,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:y}=this;h.dTheta.value=u,h.mipInt.value=y-n;let g=this._sizeLods[i];Or(t,3*g*(i>y-4?i-y+4:0),4*(this._cubeSize-g),3*g,2*g),o.setRenderTarget(t),o.render(c,is)}}function sl(e,t,n){let i=new Pn(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Or(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function ol(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ps(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ll(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ps(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ps(){return`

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
	`}function zh(e){let t=new WeakMap,n=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===303||a===304,o=a===301||a===302;if(s||o){let l=t.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return n===null&&(n=new vs(e)),l=s?n.fromEquirectangular(r,l):n.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,t.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&function(d){let u=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&u++;return u===f}(h)?(n===null&&(n=new vs(e)),l=s?n.fromEquirectangular(r):n.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,t.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Oh(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ki("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Fh(e,t,n,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let d in c.attributes)t.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let f=0,_=u.length;f<_;f++)t.remove(u[f])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(t.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let p=0,y=v.length;p<y;p+=3){let g=v[p+0],m=v[p+1],T=v[p+2];c.push(g,m,m,T,T,g)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let p=0,y=v.length/3-1;p<y;p+=3){let g=p+0,m=p+1,T=p+2;c.push(g,m,m,T,T,g)}}}let f=new((Fl(c))?Rs:As)(c,1);f.version=u;let _=a.get(l);_&&t.remove(_),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)t.update(c[d],e.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let f=0,_=u.length;f<_;f++)t.update(u[f],e.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Bh(e,t,n){let i,r,a;function s(o,l,c){c!==0&&(e.drawElementsInstanced(i,l,r,o*a,c),n.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){e.drawElements(i,l,r,o*a),n.update(l,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];n.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)s(o[u]/a,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=l[f]*h[f];n.update(u,i,1)}}}function Hh(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,i,r){switch(t.calls++,i){case e.TRIANGLES:t.triangles+=r*(n/3);break;case e.LINES:t.lines+=r*(n/2);break;case e.LINE_STRIP:t.lines+=r*(n-1);break;case e.LINE_LOOP:t.lines+=r*n;break;case e.POINTS:t.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Vh(e,t,n){let i=new WeakMap,r=new it;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(s);if(d===void 0||d.count!==h){let j=function(){A.dispose(),i.delete(s),s.removeEventListener("dispose",j)};d!==void 0&&d.texture.dispose();let u=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,_=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],y=s.morphAttributes.color||[],g=0;u===!0&&(g=1),f===!0&&(g=2),_===!0&&(g=3);let m=s.attributes.position.count*g,T=1;m>t.maxTextureSize&&(T=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let C=new Float32Array(m*T*4*h),A=new Es(C,m,T,h);A.type=1015,A.needsUpdate=!0;let L=4*g;for(let U=0;U<h;U++){let V=v[U],X=p[U],F=y[U],Q=m*T*4*U;for(let B=0;B<V.count;B++){let J=B*L;u===!0&&(r.fromBufferAttribute(V,B),C[Q+J+0]=r.x,C[Q+J+1]=r.y,C[Q+J+2]=r.z,C[Q+J+3]=0),f===!0&&(r.fromBufferAttribute(X,B),C[Q+J+4]=r.x,C[Q+J+5]=r.y,C[Q+J+6]=r.z,C[Q+J+7]=0),_===!0&&(r.fromBufferAttribute(F,B),C[Q+J+8]=r.x,C[Q+J+9]=r.y,C[Q+J+10]=r.z,C[Q+J+11]=F.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new ae(m,T)},i.set(s,d),s.addEventListener("dispose",j)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let f=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(e,"morphTargetBaseInfluence",f),o.getUniforms().setValue(e,"morphTargetInfluences",l)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}}}function Gh(e,t,n,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=t.get(s,l);if(r.get(c)!==o&&(t.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(n.update(s.instanceMatrix,e.ARRAY_BUFFER),s.instanceColor!==null&&n.update(s.instanceColor,e.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}class Ls extends Et{constructor(e,t,n,i,r,a,s,o,l,c=1026){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===1026&&(n=1014),n===void 0&&c===1027&&(n=1020),super(null,i,r,a,s,o,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:1003,this.minFilter=o!==void 0?o:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}var Yl=new Et,cl=new Ls(1,1),Zl=new Es,Kl=new Vl,$l=new Cs,hl=[],ul=[],dl=new Float32Array(16),pl=new Float32Array(9),fl=new Float32Array(4);function Ri(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,a=hl[r];if(a===void 0&&(a=new Float32Array(r),hl[r]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=n,e[s].toArray(a,o)}return a}function dt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function pt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function aa(e,t){let n=ul[t];n===void 0&&(n=new Int32Array(t),ul[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Wh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Xh(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2fv(this.addr,t),pt(n,t)}}function jh(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dt(n,t))return;e.uniform3fv(this.addr,t),pt(n,t)}}function qh(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4fv(this.addr,t),pt(n,t)}}function Yh(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;fl.set(i),e.uniformMatrix2fv(this.addr,!1,fl),pt(n,i)}}function Zh(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;pl.set(i),e.uniformMatrix3fv(this.addr,!1,pl),pt(n,i)}}function Kh(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(dt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pt(n,t)}else{if(dt(n,i))return;dl.set(i),e.uniformMatrix4fv(this.addr,!1,dl),pt(n,i)}}function $h(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jh(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2iv(this.addr,t),pt(n,t)}}function Qh(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dt(n,t))return;e.uniform3iv(this.addr,t),pt(n,t)}}function eu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4iv(this.addr,t),pt(n,t)}}function tu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dt(n,t))return;e.uniform2uiv(this.addr,t),pt(n,t)}}function iu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dt(n,t))return;e.uniform3uiv(this.addr,t),pt(n,t)}}function ru(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dt(n,t))return;e.uniform4uiv(this.addr,t),pt(n,t)}}function au(e,t,n){let i=this.cache,r=n.allocateTextureUnit(),a;i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),this.type===e.SAMPLER_2D_SHADOW?(cl.compareFunction=515,a=cl):a=Yl,n.setTexture2D(t||a,r)}function su(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Kl,r)}function ou(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||$l,r)}function lu(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Zl,r)}function cu(e,t){e.uniform1fv(this.addr,t)}function hu(e,t){let n=Ri(t,this.size,2);e.uniform2fv(this.addr,n)}function uu(e,t){let n=Ri(t,this.size,3);e.uniform3fv(this.addr,n)}function du(e,t){let n=Ri(t,this.size,4);e.uniform4fv(this.addr,n)}function pu(e,t){let n=Ri(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fu(e,t){let n=Ri(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mu(e,t){let n=Ri(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gu(e,t){e.uniform1iv(this.addr,t)}function vu(e,t){e.uniform2iv(this.addr,t)}function _u(e,t){e.uniform3iv(this.addr,t)}function yu(e,t){e.uniform4iv(this.addr,t)}function xu(e,t){e.uniform1uiv(this.addr,t)}function Mu(e,t){e.uniform2uiv(this.addr,t)}function Su(e,t){e.uniform3uiv(this.addr,t)}function bu(e,t){e.uniform4uiv(this.addr,t)}function Tu(e,t,n){let i=this.cache,r=t.length,a=aa(n,r);dt(i,a)||(e.uniform1iv(this.addr,a),pt(i,a));for(let s=0;s!==r;++s)n.setTexture2D(t[s]||Yl,a[s])}function Eu(e,t,n){let i=this.cache,r=t.length,a=aa(n,r);dt(i,a)||(e.uniform1iv(this.addr,a),pt(i,a));for(let s=0;s!==r;++s)n.setTexture3D(t[s]||Kl,a[s])}function wu(e,t,n){let i=this.cache,r=t.length,a=aa(n,r);dt(i,a)||(e.uniform1iv(this.addr,a),pt(i,a));for(let s=0;s!==r;++s)n.setTextureCube(t[s]||$l,a[s])}function Au(e,t,n){let i=this.cache,r=t.length,a=aa(n,r);dt(i,a)||(e.uniform1iv(this.addr,a),pt(i,a));for(let s=0;s!==r;++s)n.setTexture2DArray(t[s]||Zl,a[s])}class Jl{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return Wh;case 35664:return Xh;case 35665:return jh;case 35666:return qh;case 35674:return Yh;case 35675:return Zh;case 35676:return Kh;case 5124:case 35670:return $h;case 35667:case 35671:return Jh;case 35668:case 35672:return Qh;case 35669:case 35673:return eu;case 5125:return tu;case 36294:return nu;case 36295:return iu;case 36296:return ru;case 35678:case 36198:case 36298:case 36306:case 35682:return au;case 35679:case 36299:case 36307:return su;case 35680:case 36300:case 36308:case 36293:return ou;case 36289:case 36303:case 36311:case 36292:return lu}}(t.type)}}class Ql{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return cu;case 35664:return hu;case 35665:return uu;case 35666:return du;case 35674:return pu;case 35675:return fu;case 35676:return mu;case 5124:case 35670:return gu;case 35667:case 35671:return vu;case 35668:case 35672:return _u;case 35669:case 35673:return yu;case 5125:return xu;case 36294:return Mu;case 36295:return Su;case 36296:return bu;case 35678:case 36198:case 36298:case 36306:case 35682:return Tu;case 35679:case 36299:case 36307:return Eu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Au}}(t.type)}}class ec{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let s=i[r];s.setValue(e,t[s.id],n)}}}var ls=/(\w+)(\])?(\[|\.)?/g;function ml(e,t){e.seq.push(t),e.map[t.id]=t}function Ru(e,t,n){let i=e.name,r=i.length;for(ls.lastIndex=0;;){let a=ls.exec(i),s=ls.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){ml(n,c===void 0?new Jl(o,e,t):new Ql(o,e,t));break}{let h=n.map[o];h===void 0&&(h=new ec(o),ml(n,h)),n=h}}}class $i{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);Ru(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let s=t[r],o=n[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}}function gl(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Cu=0,vl=new Pe;function _l(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=e.getShaderInfoLog(t).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let f=d;f<u;f++){let _=f+1;h.push(`${_===l?">":" "} ${_}: ${c[f]}`)}return h.join(`
`)}(e.getShaderSource(t),s)}return r}function Iu(e,t){let n=function(i){Ge._getMatrix(vl,Ge.workingColorSpace,i);let r=`mat3( ${vl.elements.map((a)=>a.toFixed(4))} )`;switch(Ge.getTransfer(i)){case"linear":return[r,"LinearTransferOETF"];case"srgb":return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Pu(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Fr=new E;function Lu(){return Ge.getLuminanceCoefficients(Fr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Fr.x.toFixed(4)}, ${Fr.y.toFixed(4)}, ${Fr.z.toFixed(4)} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ji(e){return e!==""}function yl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uu=/^[ \t]*#include +<([\w\d./]+)>/gm;function _s(e){return e.replace(Uu,Nu)}var Du=new Map;function Nu(e,t){let n=De[t];if(n===void 0){let i=Du.get(t);if(i===void 0)throw Error("Can not resolve #include <"+t+">");n=De[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i)}return _s(n)}var ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(e){return e.replace(ku,zu)}function zu(e,t,n,i){let r="";for(let a=parseInt(t);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Sl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Ou(e,t,n,i){let r=e.getContext(),{defines:a,vertexShader:s,fragmentShader:o}=n,l=function(X){let F="SHADOWMAP_TYPE_BASIC";return X.shadowMapType===1?F="SHADOWMAP_TYPE_PCF":X.shadowMapType===2?F="SHADOWMAP_TYPE_PCF_SOFT":X.shadowMapType===3&&(F="SHADOWMAP_TYPE_VSM"),F}(n),c=function(X){let F="ENVMAP_TYPE_CUBE";if(X.envMap)switch(X.envMapMode){case 301:case 302:F="ENVMAP_TYPE_CUBE";break;case 306:F="ENVMAP_TYPE_CUBE_UV"}return F}(n),h=function(X){let F="ENVMAP_MODE_REFLECTION";return X.envMap&&X.envMapMode===302&&(F="ENVMAP_MODE_REFRACTION"),F}(n),d=function(X){let F="ENVMAP_BLENDING_NONE";if(X.envMap)switch(X.combine){case 0:F="ENVMAP_BLENDING_MULTIPLY";break;case 1:F="ENVMAP_BLENDING_MIX";break;case 2:F="ENVMAP_BLENDING_ADD"}return F}(n),u=function(X){let F=X.envMapCubeUVHeight;if(F===null)return null;let Q=Math.log2(F)-2,B=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:B,maxMip:Q}}(n),f=function(X){return[X.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",X.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ji).join(`
`)}(n),_=function(X){let F=[];for(let Q in X){let B=X[Q];B!==!1&&F.push("#define "+Q+" "+B)}return F.join(`
`)}(a),v=r.createProgram(),p,y,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ji).join(`
`),p.length>0&&(p+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ji).join(`
`),y.length>0&&(y+=`
`)):(p=[Sl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ji).join(`
`),y=[Sl(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?De.tonemapping_pars_fragment:"",n.toneMapping!==0?Pu("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Iu("linearToOutputTexel",n.outputColorSpace),Lu(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ji).join(`
`)),s=_s(s),s=yl(s,n),s=xl(s,n),o=_s(o),o=yl(o,n),o=xl(o,n),s=Ml(s),o=Ml(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let m=g+p+s,T=g+y+o,C=gl(r,r.VERTEX_SHADER,m),A=gl(r,r.FRAGMENT_SHADER,T);function L(X){if(e.debug.checkShaderErrors){let F=r.getProgramInfoLog(v).trim(),Q=r.getShaderInfoLog(C).trim(),B=r.getShaderInfoLog(A).trim(),J=!0,Z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(J=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,v,C,A);else{let ne=_l(r,C,"vertex"),ie=_l(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+F+`
`+ne+`
`+ie)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):Q!==""&&B!==""||(Z=!1);Z&&(X.diagnostics={runnable:J,programLog:F,vertexShader:{log:Q,prefix:p},fragmentShader:{log:B,prefix:y}})}r.deleteShader(C),r.deleteShader(A),j=new $i(r,v),U=function(F,Q){let B={},J=F.getProgramParameter(Q,F.ACTIVE_ATTRIBUTES);for(let Z=0;Z<J;Z++){let ne=F.getActiveAttrib(Q,Z),ie=ne.name,fe=1;ne.type===F.FLOAT_MAT2&&(fe=2),ne.type===F.FLOAT_MAT3&&(fe=3),ne.type===F.FLOAT_MAT4&&(fe=4),B[ie]={type:ne.type,location:F.getAttribLocation(Q,ie),locationSize:fe}}return B}(r,v)}let j,U;r.attachShader(v,C),r.attachShader(v,A),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return j===void 0&&L(this),j},this.getAttributes=function(){return U===void 0&&L(this),U};let V=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(v,37297)),V},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cu++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}var Fu=0;class tc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nc(e),t.set(e,n)),n}}class nc{constructor(e){this.id=Fu++,this.code=e,this.usedTimes=0}}function Bu(e,t,n,i,r,a,s){let o=new ws,l=new tc,c=new Set,h=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:f}=r,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,y,g,m,T){let C=m.fog,A=T.geometry,L=p.isMeshStandardMaterial?m.environment:null,j=(p.isMeshStandardMaterial?n:t).get(p.envMap||L),U=j&&j.mapping===306?j.image.height:null,V=_[p.type];p.precision!==null&&(f=r.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let X=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,F=X!==void 0?X.length:0,Q,B,J,Z,ne=0;if(A.morphAttributes.position!==void 0&&(ne=1),A.morphAttributes.normal!==void 0&&(ne=2),A.morphAttributes.color!==void 0&&(ne=3),V){let Oi=$t[V];Q=Oi.vertexShader,B=Oi.fragmentShader}else Q=p.vertexShader,B=p.fragmentShader,l.update(p),J=l.getVertexShaderID(p),Z=l.getFragmentShaderID(p);let ie=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),te=T.isInstancedMesh===!0,oe=T.isBatchedMesh===!0,de=!!p.map,ge=!!p.matcap,Se=!!j,ee=!!p.aoMap,R=!!p.lightMap,b=!!p.bumpMap,w=!!p.normalMap,D=!!p.displacementMap,I=!!p.emissiveMap,N=!!p.metalnessMap,x=!!p.roughnessMap,P=p.anisotropy>0,k=p.clearcoat>0,Y=p.dispersion>0,G=p.iridescence>0,W=p.sheen>0,re=p.transmission>0,ce=P&&!!p.anisotropyMap,ue=k&&!!p.clearcoatMap,me=k&&!!p.clearcoatNormalMap,Me=k&&!!p.clearcoatRoughnessMap,Ee=G&&!!p.iridescenceMap,ke=G&&!!p.iridescenceThicknessMap,Xe=W&&!!p.sheenColorMap,xe=W&&!!p.sheenRoughnessMap,je=!!p.specularMap,He=!!p.specularColorMap,st=!!p.specularIntensityMap,ve=re&&!!p.transmissionMap,Je=re&&!!p.thicknessMap,Ze=!!p.gradientMap,ai=!!p.alphaMap,Ft=p.alphaTest>0,an=!!p.alphaHash,On=!!p.extensions,z=0;p.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||(z=e.toneMapping));let Fn={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:Q,fragmentShader:B,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:Z,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:oe,batchingColor:oe&&T._colorsTexture!==null,instancing:te,instancingColor:te&&T.instanceColor!==null,instancingMorph:te&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:"srgb-linear",alphaToCoverage:!!p.alphaToCoverage,map:de,matcap:ge,envMap:Se,envMapMode:Se&&j.mapping,envMapCubeUVHeight:U,aoMap:ee,lightMap:R,bumpMap:b,normalMap:w,displacementMap:u&&D,emissiveMap:I,normalMapObjectSpace:w&&p.normalMapType===1,normalMapTangentSpace:w&&p.normalMapType===0,metalnessMap:N,roughnessMap:x,anisotropy:P,anisotropyMap:ce,clearcoat:k,clearcoatMap:ue,clearcoatNormalMap:me,clearcoatRoughnessMap:Me,dispersion:Y,iridescence:G,iridescenceMap:Ee,iridescenceThicknessMap:ke,sheen:W,sheenColorMap:Xe,sheenRoughnessMap:xe,specularMap:je,specularColorMap:He,specularIntensityMap:st,transmission:re,transmissionMap:ve,thicknessMap:Je,gradientMap:Ze,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:ai,alphaTest:Ft,alphaHash:an,combine:p.combine,mapUv:de&&v(p.map.channel),aoMapUv:ee&&v(p.aoMap.channel),lightMapUv:R&&v(p.lightMap.channel),bumpMapUv:b&&v(p.bumpMap.channel),normalMapUv:w&&v(p.normalMap.channel),displacementMapUv:D&&v(p.displacementMap.channel),emissiveMapUv:I&&v(p.emissiveMap.channel),metalnessMapUv:N&&v(p.metalnessMap.channel),roughnessMapUv:x&&v(p.roughnessMap.channel),anisotropyMapUv:ce&&v(p.anisotropyMap.channel),clearcoatMapUv:ue&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(p.sheenRoughnessMap.channel),specularMapUv:je&&v(p.specularMap.channel),specularColorMapUv:He&&v(p.specularColorMap.channel),specularIntensityMapUv:st&&v(p.specularIntensityMap.channel),transmissionMapUv:ve&&v(p.transmissionMap.channel),thicknessMapUv:Je&&v(p.thicknessMap.channel),alphaMapUv:ai&&v(p.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(w||P),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!A.attributes.uv&&(de||ai),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:fe,skinning:T.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&g.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:de&&p.map.isVideoTexture===!0&&Ge.getTransfer(p.map.colorSpace)==="srgb",decodeVideoTextureEmissive:I&&p.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(p.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===1,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:On&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(On&&p.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Fn.vertexUv1s=c.has(1),Fn.vertexUv2s=c.has(2),Fn.vertexUv3s=c.has(3),c.clear(),Fn},getProgramCacheKey:function(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)y.push(g),y.push(p.defines[g]);return p.isRawShaderMaterial===!1&&(function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapCubeUVHeight),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.morphAttributeCount),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)}(y,p),function(g,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reverseDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),g.push(o.mask)}(y,p),y.push(e.outputColorSpace)),y.push(p.customProgramCacheKey),y.join()},getUniforms:function(p){let y=_[p.type],g;if(y){let m=$t[y];g=wh.clone(m.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,y){let g;for(let m=0,T=h.length;m<T;m++){let C=h[m];if(C.cacheKey===y){g=C,++g.usedTimes;break}}return g===void 0&&(g=new Ou(e,y,p,a),h.push(g)),g},releaseProgram:function(p){if(--p.usedTimes==0){let y=h.indexOf(p);h[y]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function Hu(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,i){e.get(t)[n]=i},dispose:function(){e=new WeakMap}}}function Vu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function bl(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Tl(){let e=[],t=0,n=[],i=[],r=[];function a(s,o,l,c,h,d){let u=e[t];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:d},e[t]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=d),t++,u}return{opaque:n,transmissive:i,transparent:r,init:function(){t=0,n.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):n.push(u)},unshift:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):n.unshift(u)},finish:function(){for(let s=t,o=e.length;s<o;s++){let l=e[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){n.length>1&&n.sort(s||Vu),i.length>1&&i.sort(o||bl),r.length>1&&r.sort(o||bl)}}}function Gu(){let e=new WeakMap;return{get:function(t,n){let i=e.get(t),r;return i===void 0?(r=new Tl,e.set(t,[r])):n>=i.length?(r=new Tl,i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}function Wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new E,color:new Re};break;case"SpotLight":n={position:new E,direction:new E,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new E,color:new Re,distance:0,decay:0};break;case"HemisphereLight":n={direction:new E,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":n={color:new Re,position:new E,halfWidth:new E,halfHeight:new E}}return e[t.id]=n,n}}}var Xu=0;function ju(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function qu(e){let t=new Wu,n=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1000}}return o[l.id]=c,c}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new E);let r=new E,a=new Le,s=new Le;return{setup:function(o){let l=0,c=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,u=0,f=0,_=0,v=0,p=0,y=0,g=0,m=0,T=0,C=0;o.sort(ju);for(let L=0,j=o.length;L<j;L++){let U=o[L],{color:V,intensity:X,distance:F}=U,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=V.r*X,c+=V.g*X,h+=V.b*X;else if(U.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(U.sh.coefficients[B],X);C++}else if(U.isDirectionalLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,Z=n.get(U);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=U.shadow.matrix,p++}i.directional[d]=B,d++}else if(U.isSpotLight){let B=t.get(U);B.position.setFromMatrixPosition(U.matrixWorld),B.color.copy(V).multiplyScalar(X),B.distance=F,B.coneCos=Math.cos(U.angle),B.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),B.decay=U.decay,i.spot[f]=B;let J=U.shadow;if(U.map&&(i.spotLightMap[m]=U.map,m++,J.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[f]=J.matrix,U.castShadow){let Z=n.get(U);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,i.spotShadow[f]=Z,i.spotShadowMap[f]=Q,g++}f++}else if(U.isRectAreaLight){let B=t.get(U);B.color.copy(V).multiplyScalar(X),B.halfWidth.set(0.5*U.width,0,0),B.halfHeight.set(0,0.5*U.height,0),i.rectArea[_]=B,_++}else if(U.isPointLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),B.distance=U.distance,B.decay=U.decay,U.castShadow){let J=U.shadow,Z=n.get(U);Z.shadowIntensity=J.intensity,Z.shadowBias=J.bias,Z.shadowNormalBias=J.normalBias,Z.shadowRadius=J.radius,Z.shadowMapSize=J.mapSize,Z.shadowCameraNear=J.camera.near,Z.shadowCameraFar=J.camera.far,i.pointShadow[u]=Z,i.pointShadowMap[u]=Q,i.pointShadowMatrix[u]=U.shadow.matrix,y++}i.point[u]=B,u++}else if(U.isHemisphereLight){let B=t.get(U);B.skyColor.copy(U.color).multiplyScalar(X),B.groundColor.copy(U.groundColor).multiplyScalar(X),i.hemi[v]=B,v++}}_>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let A=i.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===f&&A.rectAreaLength===_&&A.hemiLength===v&&A.numDirectionalShadows===p&&A.numPointShadows===y&&A.numSpotShadows===g&&A.numSpotMaps===m&&A.numLightProbes===C||(i.directional.length=d,i.spot.length=f,i.rectArea.length=_,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+m-T,i.spotLightMap.length=m,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,A.directionalLength=d,A.pointLength=u,A.spotLength=f,A.rectAreaLength=_,A.hemiLength=v,A.numDirectionalShadows=p,A.numPointShadows=y,A.numSpotShadows=g,A.numSpotMaps=m,A.numLightProbes=C,i.version=Xu++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,f=0,_=l.matrixWorldInverse;for(let v=0,p=o.length;v<p;v++){let y=o[v];if(y.isDirectionalLight){let g=i.directional[c];g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),c++}else if(y.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(_),d++}else if(y.isRectAreaLight){let g=i.rectArea[u];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(_),s.identity(),a.copy(y.matrixWorld),a.premultiply(_),s.extractRotation(a),g.halfWidth.set(0.5*y.width,0,0),g.halfHeight.set(0,0.5*y.height,0),g.halfWidth.applyMatrix4(s),g.halfHeight.applyMatrix4(s),u++}else if(y.isPointLight){let g=i.point[h];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(_),h++}else if(y.isHemisphereLight){let g=i.hemi[f];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(_),f++}}},state:i}}function El(e){let t=new qu(e),n=[],i=[],r={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,n.length=0,i.length=0},state:r,setupLights:function(){t.setup(n)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){i.push(a)}}}function Yu(e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),a;return r===void 0?(a=new El(e),t.set(n,[a])):i>=r.length?(a=new El(e),r.push(a)):a=r[i],a},dispose:function(){t=new WeakMap}}}class ic extends Un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rc extends Un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Zu(e,t,n){let i=new rr,r=new ae,a=new ae,s=new it,o=new ic({depthPacking:3201}),l=new rc,c={},h=n.maxTextureSize,d={[0]:1,[1]:0,[2]:2},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new et;_.setAttribute("position",new Mt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Ae(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;function g(A,L){let j=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(L,null,j,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(L,null,j,f,v,null)}function m(A,L,j,U){let V=null,X=j.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)V=X;else if(V=j.isPointLight===!0?l:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let F=V.uuid,Q=L.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let J=B[Q];J===void 0&&(J=V.clone(),B[Q]=J,L.addEventListener("dispose",C)),V=J}if(V.visible=L.visible,V.wireframe=L.wireframe,V.side=U===3?L.shadowSide!==null?L.shadowSide:L.side:L.shadowSide!==null?L.shadowSide:d[L.side],V.alphaMap=L.alphaMap,V.alphaTest=L.alphaTest,V.map=L.map,V.clipShadows=L.clipShadows,V.clippingPlanes=L.clippingPlanes,V.clipIntersection=L.clipIntersection,V.displacementMap=L.displacementMap,V.displacementScale=L.displacementScale,V.displacementBias=L.displacementBias,V.wireframeLinewidth=L.wireframeLinewidth,V.linewidth=L.linewidth,j.isPointLight===!0&&V.isMeshDistanceMaterial===!0)e.properties.get(V).light=j;return V}function T(A,L,j,U,V){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&V===3)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld);let F=t.update(A),Q=A.material;if(Array.isArray(Q)){let B=F.groups;for(let J=0,Z=B.length;J<Z;J++){let ne=B[J],ie=Q[ne.materialIndex];if(ie&&ie.visible){let fe=m(A,ie,U,V);A.onBeforeShadow(e,A,L,j,F,fe,ne),e.renderBufferDirect(j,null,F,fe,A,ne),A.onAfterShadow(e,A,L,j,F,fe,ne)}}}else if(Q.visible){let B=m(A,Q,U,V);A.onBeforeShadow(e,A,L,j,F,B,null),e.renderBufferDirect(j,null,F,B,A,null),A.onAfterShadow(e,A,L,j,F,B,null)}}let X=A.children;for(let F=0,Q=X.length;F<Q;F++)T(X[F],L,j,U,V)}function C(A){A.target.removeEventListener("dispose",C);for(let L in c){let j=c[L],U=A.target.uuid;if(U in j)j[U].dispose(),delete j[U]}}this.render=function(A,L,j){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;let U=e.getRenderTarget(),V=e.getActiveCubeFace(),X=e.getActiveMipmapLevel(),F=e.state;F.setBlending(0),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Q=y!==3&&this.type===3,B=y===3&&this.type!==3;for(let J=0,Z=A.length;J<Z;J++){let ne=A[J],ie=ne.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let fe=ie.getFrameExtents();if(r.multiply(fe),a.copy(ie.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/fe.x),r.x=a.x*fe.x,ie.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/fe.y),r.y=a.y*fe.y,ie.mapSize.y=a.y)),ie.map===null||Q===!0||B===!0){let oe=this.type!==3?{minFilter:1003,magFilter:1003}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Pn(r.x,r.y,oe),ie.map.texture.name=ne.name+".shadowMap",ie.camera.updateProjectionMatrix()}e.setRenderTarget(ie.map),e.clear();let te=ie.getViewportCount();for(let oe=0;oe<te;oe++){let de=ie.getViewport(oe);s.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),F.viewport(s),ie.updateMatrices(ne,oe),i=ie.getFrustum(),T(L,j,ie.camera,ne,this.type)}ie.isPointLightShadow!==!0&&this.type===3&&g(ie,j),ie.needsUpdate=!1}y=this.type,p.needsUpdate=!1,e.setRenderTarget(U,V,X)}}var Ku={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function $u(e,t){let n=new function(){let x=!1,P=new it,k=null,Y=new it(0,0,0,0);return{setMask:function(G){k===G||x||(e.colorMask(G,G,G,G),k=G)},setLocked:function(G){x=G},setClear:function(G,W,re,ce,ue){ue===!0&&(G*=ce,W*=ce,re*=ce),P.set(G,W,re,ce),Y.equals(P)===!1&&(e.clearColor(G,W,re,ce),Y.copy(P))},reset:function(){x=!1,k=null,Y.set(-1,0,0,0)}}},i=new function(){let x=!1,P=!1,k=null,Y=null,G=null;return{setReversed:function(W){if(P!==W){let re=t.get("EXT_clip_control");P?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let ce=G;G=null,this.setClear(ce)}P=W},getReversed:function(){return P},setTest:function(W){W?Se(e.DEPTH_TEST):ee(e.DEPTH_TEST)},setMask:function(W){k===W||x||(e.depthMask(W),k=W)},setFunc:function(W){if(P&&(W=Ku[W]),Y!==W){switch(W){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}Y=W}},setLocked:function(W){x=W},setClear:function(W){G!==W&&(P&&(W=1-W),e.clearDepth(W),G=W)},reset:function(){x=!1,k=null,Y=null,G=null,P=!1}}},r=new function(){let x=!1,P=null,k=null,Y=null,G=null,W=null,re=null,ce=null,ue=null;return{setTest:function(me){x||(me?Se(e.STENCIL_TEST):ee(e.STENCIL_TEST))},setMask:function(me){P===me||x||(e.stencilMask(me),P=me)},setFunc:function(me,Me,Ee){k===me&&Y===Me&&G===Ee||(e.stencilFunc(me,Me,Ee),k=me,Y=Me,G=Ee)},setOp:function(me,Me,Ee){W===me&&re===Me&&ce===Ee||(e.stencilOp(me,Me,Ee),W=me,re=Me,ce=Ee)},setLocked:function(me){x=me},setClear:function(me){ue!==me&&(e.clearStencil(me),ue=me)},reset:function(){x=!1,P=null,k=null,Y=null,G=null,W=null,re=null,ce=null,ue=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,f=null,_=null,v=null,p=null,y=null,g=null,m=null,T=new Re(0,0,0),C=0,A=!1,L=null,j=null,U=null,V=null,X=null,F=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,B=0,J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=B>=1):J.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=B>=2);let Z=null,ne={},ie=e.getParameter(e.SCISSOR_BOX),fe=e.getParameter(e.VIEWPORT),te=new it().fromArray(ie),oe=new it().fromArray(fe);function de(x,P,k,Y){let G=new Uint8Array(4),W=e.createTexture();e.bindTexture(x,W),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let re=0;re<k;re++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(P,0,e.RGBA,1,1,Y,0,e.RGBA,e.UNSIGNED_BYTE,G):e.texImage2D(P+re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,G);return W}let ge={};function Se(x){o[x]!==!0&&(e.enable(x),o[x]=!0)}function ee(x){o[x]!==!1&&(e.disable(x),o[x]=!1)}ge[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),ge[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ge[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),Se(e.DEPTH_TEST),i.setFunc(3),D(!1),I(1),Se(e.CULL_FACE),w(0);let R={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let b={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function w(x,P,k,Y,G,W,re,ce,ue,me){if(x!==0){if(u===!1&&(Se(e.BLEND),u=!0),x===5)G=G||P,W=W||k,re=re||Y,P===_&&G===y||(e.blendEquationSeparate(R[P],R[G]),_=P,y=G),k===v&&Y===p&&W===g&&re===m||(e.blendFuncSeparate(b[k],b[Y],b[W],b[re]),v=k,p=Y,g=W,m=re),ce.equals(T)!==!1&&ue===C||(e.blendColor(ce.r,ce.g,ce.b,ue),T.copy(ce),C=ue),f=x,A=!1;else if(x!==f||me!==A){if(_===100&&y===100||(e.blendEquation(e.FUNC_ADD),_=100,y=100),me)switch(x){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}else switch(x){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}v=null,p=null,g=null,m=null,T.set(0,0,0),C=0,f=x,A=me}}else u===!0&&(ee(e.BLEND),u=!1)}function D(x){L!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),L=x)}function I(x){x!==0?(Se(e.CULL_FACE),x!==j&&(x===1?e.cullFace(e.BACK):x===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ee(e.CULL_FACE),j=x}function N(x,P,k){x?(Se(e.POLYGON_OFFSET_FILL),V===P&&X===k||(e.polygonOffset(P,k),V=P,X=k)):ee(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:Se,disable:ee,bindFramebuffer:function(x,P){return l[x]!==P&&(e.bindFramebuffer(x,P),l[x]=P,x===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=P),x===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(x,P){let k=h,Y=!1;if(x){k=c.get(P),k===void 0&&(k=[],c.set(P,k));let G=x.textures;if(k.length!==G.length||k[0]!==e.COLOR_ATTACHMENT0){for(let W=0,re=G.length;W<re;W++)k[W]=e.COLOR_ATTACHMENT0+W;k.length=G.length,Y=!0}}else k[0]!==e.BACK&&(k[0]=e.BACK,Y=!0);Y&&e.drawBuffers(k)},useProgram:function(x){return d!==x&&(e.useProgram(x),d=x,!0)},setBlending:w,setMaterial:function(x,P){x.side===2?ee(e.CULL_FACE):Se(e.CULL_FACE);let k=x.side===1;P&&(k=!k),D(k),x.blending===1&&x.transparent===!1?w(0):w(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),i.setFunc(x.depthFunc),i.setTest(x.depthTest),i.setMask(x.depthWrite),n.setMask(x.colorWrite);let Y=x.stencilWrite;r.setTest(Y),Y&&(r.setMask(x.stencilWriteMask),r.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),r.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),N(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):ee(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:D,setCullFace:I,setLineWidth:function(x){x!==U&&(Q&&e.lineWidth(x),U=x)},setPolygonOffset:N,setScissorTest:function(x){x?Se(e.SCISSOR_TEST):ee(e.SCISSOR_TEST)},activeTexture:function(x){x===void 0&&(x=e.TEXTURE0+F-1),Z!==x&&(e.activeTexture(x),Z=x)},bindTexture:function(x,P,k){k===void 0&&(k=Z===null?e.TEXTURE0+F-1:Z);let Y=ne[k];Y===void 0&&(Y={type:void 0,texture:void 0},ne[k]=Y),Y.type===x&&Y.texture===P||(Z!==k&&(e.activeTexture(k),Z=k),e.bindTexture(x,P||ge[x]),Y.type=x,Y.texture=P)},unbindTexture:function(){let x=ne[Z];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},updateUBOMapping:function(x,P){let k=s.get(P);k===void 0&&(k=new WeakMap,s.set(P,k));let Y=k.get(x);Y===void 0&&(Y=e.getUniformBlockIndex(P,x.name),k.set(x,Y))},uniformBlockBinding:function(x,P){let k=s.get(P).get(x);a.get(P)!==k&&(e.uniformBlockBinding(P,k,x.__bindingPointIndex),a.set(P,k))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},scissor:function(x){te.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),te.copy(x))},viewport:function(x){oe.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),oe.copy(x))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),o={},Z=null,ne={},l={},c=new WeakMap,h=[],d=null,u=!1,f=null,_=null,v=null,p=null,y=null,g=null,m=null,T=new Re(0,0,0),C=0,A=!1,L=null,j=null,U=null,V=null,X=null,te.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),i.reset(),r.reset()}}}function wl(e,t,n,i){let r=function(a){switch(a){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${a}.`)}(i);switch(n){case 1021:case 1024:return e*t;case 1025:return e*t*2;case 1028:case 1029:return e*t/r.components*r.byteLength;case 1030:case 1031:return e*t*2/r.components*r.byteLength;case 1022:return e*t*3/r.components*r.byteLength;case 1023:case 1033:return e*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ju(e,t,n,i,r,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function _(R,b){return f?new OffscreenCanvas(R,b):ea("canvas")}function v(R,b,w){let D=1,I=ee(R);if((I.width>w||I.height>w)&&(D=w/Math.max(I.width,I.height)),D<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let N=Math.floor(D*I.width),x=Math.floor(D*I.height);d===void 0&&(d=_(N,x));let P=b?_(N,x):d;return P.width=N,P.height=x,P.getContext("2d").drawImage(R,0,0,N,x),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+N+"x"+x+")."),P}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),R}return R}function p(R){return R.generateMipmaps}function y(R){e.generateMipmap(R)}function g(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(R,b,w,D,I=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let N=b;if(b===e.RED&&(w===e.FLOAT&&(N=e.R32F),w===e.HALF_FLOAT&&(N=e.R16F),w===e.UNSIGNED_BYTE&&(N=e.R8)),b===e.RED_INTEGER&&(w===e.UNSIGNED_BYTE&&(N=e.R8UI),w===e.UNSIGNED_SHORT&&(N=e.R16UI),w===e.UNSIGNED_INT&&(N=e.R32UI),w===e.BYTE&&(N=e.R8I),w===e.SHORT&&(N=e.R16I),w===e.INT&&(N=e.R32I)),b===e.RG&&(w===e.FLOAT&&(N=e.RG32F),w===e.HALF_FLOAT&&(N=e.RG16F),w===e.UNSIGNED_BYTE&&(N=e.RG8)),b===e.RG_INTEGER&&(w===e.UNSIGNED_BYTE&&(N=e.RG8UI),w===e.UNSIGNED_SHORT&&(N=e.RG16UI),w===e.UNSIGNED_INT&&(N=e.RG32UI),w===e.BYTE&&(N=e.RG8I),w===e.SHORT&&(N=e.RG16I),w===e.INT&&(N=e.RG32I)),b===e.RGB_INTEGER&&(w===e.UNSIGNED_BYTE&&(N=e.RGB8UI),w===e.UNSIGNED_SHORT&&(N=e.RGB16UI),w===e.UNSIGNED_INT&&(N=e.RGB32UI),w===e.BYTE&&(N=e.RGB8I),w===e.SHORT&&(N=e.RGB16I),w===e.INT&&(N=e.RGB32I)),b===e.RGBA_INTEGER&&(w===e.UNSIGNED_BYTE&&(N=e.RGBA8UI),w===e.UNSIGNED_SHORT&&(N=e.RGBA16UI),w===e.UNSIGNED_INT&&(N=e.RGBA32UI),w===e.BYTE&&(N=e.RGBA8I),w===e.SHORT&&(N=e.RGBA16I),w===e.INT&&(N=e.RGBA32I)),b===e.RGB&&w===e.UNSIGNED_INT_5_9_9_9_REV&&(N=e.RGB9_E5),b===e.RGBA){let x=I?"linear":Ge.getTransfer(D);w===e.FLOAT&&(N=e.RGBA32F),w===e.HALF_FLOAT&&(N=e.RGBA16F),w===e.UNSIGNED_BYTE&&(N=x==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),w===e.UNSIGNED_SHORT_4_4_4_4&&(N=e.RGBA4),w===e.UNSIGNED_SHORT_5_5_5_1&&(N=e.RGB5_A1)}return N!==e.R16F&&N!==e.R32F&&N!==e.RG16F&&N!==e.RG32F&&N!==e.RGBA16F&&N!==e.RGBA32F||t.get("EXT_color_buffer_float"),N}function T(R,b){let w;return R?b===null||b===1014||b===1020?w=e.DEPTH24_STENCIL8:b===1015?w=e.DEPTH32F_STENCIL8:b===1012&&(w=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===1014||b===1020?w=e.DEPTH_COMPONENT24:b===1015?w=e.DEPTH_COMPONENT32F:b===1012&&(w=e.DEPTH_COMPONENT16),w}function C(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=R.target;b.removeEventListener("dispose",A),function(w){let D=i.get(w);if(D.__webglInit===void 0)return;let I=w.source,N=u.get(I);if(N){let x=N[D.__cacheKey];x.usedTimes--,x.usedTimes===0&&j(w),Object.keys(N).length===0&&u.delete(I)}i.remove(w)}(b),b.isVideoTexture&&h.delete(b)}function L(R){let b=R.target;b.removeEventListener("dispose",L),function(w){let D=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(D.__webglFramebuffer[N]))for(let x=0;x<D.__webglFramebuffer[N].length;x++)e.deleteFramebuffer(D.__webglFramebuffer[N][x]);else e.deleteFramebuffer(D.__webglFramebuffer[N]);D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer[N])}else{if(Array.isArray(D.__webglFramebuffer))for(let N=0;N<D.__webglFramebuffer.length;N++)e.deleteFramebuffer(D.__webglFramebuffer[N]);else e.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&e.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let N=0;N<D.__webglColorRenderbuffer.length;N++)D.__webglColorRenderbuffer[N]&&e.deleteRenderbuffer(D.__webglColorRenderbuffer[N]);D.__webglDepthRenderbuffer&&e.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let I=w.textures;for(let N=0,x=I.length;N<x;N++){let P=i.get(I[N]);P.__webglTexture&&(e.deleteTexture(P.__webglTexture),s.memory.textures--),i.remove(I[N])}i.remove(w)}(b)}function j(R){let b=i.get(R);e.deleteTexture(b.__webglTexture);let w=R.source;delete u.get(w)[b.__cacheKey],s.memory.textures--}let U=0;function V(R,b){let w=i.get(R);if(R.isVideoTexture&&function(D){let I=s.render.frame;h.get(D)!==I&&(h.set(D,I),D.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&w.__version!==R.version){let D=R.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(D.complete!==!1)return void Z(w,R,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(e.TEXTURE_2D,w.__webglTexture,e.TEXTURE0+b)}let X={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},F={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},Q={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function B(R,b){if(b.type!==1015||t.has("OES_texture_float_linear")!==!1||b.magFilter!==1006&&b.magFilter!==1007&&b.magFilter!==1005&&b.magFilter!==1008&&b.minFilter!==1006&&b.minFilter!==1007&&b.minFilter!==1005&&b.minFilter!==1008||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,X[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,X[b.wrapT]),R!==e.TEXTURE_3D&&R!==e.TEXTURE_2D_ARRAY||e.texParameteri(R,e.TEXTURE_WRAP_R,X[b.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,F[b.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,F[b.minFilter]),b.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003)return;if(b.minFilter!==1005&&b.minFilter!==1008)return;if(b.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let w=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function J(R,b){let w=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));let D=b.source,I=u.get(D);I===void 0&&(I={},u.set(D,I));let N=function(x){let P=[];return P.push(x.wrapS),P.push(x.wrapT),P.push(x.wrapR||0),P.push(x.magFilter),P.push(x.minFilter),P.push(x.anisotropy),P.push(x.internalFormat),P.push(x.format),P.push(x.type),P.push(x.generateMipmaps),P.push(x.premultiplyAlpha),P.push(x.flipY),P.push(x.unpackAlignment),P.push(x.colorSpace),P.join()}(b);if(N!==R.__cacheKey){I[N]===void 0&&(I[N]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,w=!0),I[N].usedTimes++;let x=I[R.__cacheKey];x!==void 0&&(I[R.__cacheKey].usedTimes--,x.usedTimes===0&&j(b)),R.__cacheKey=N,R.__webglTexture=I[N].texture}return w}function Z(R,b,w){let D=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(D=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(D=e.TEXTURE_3D);let I=J(R,b),N=b.source;n.bindTexture(D,R.__webglTexture,e.TEXTURE0+w);let x=i.get(N);if(N.version!==x.__version||I===!0){n.activeTexture(e.TEXTURE0+w);let P=Ge.getPrimaries(Ge.workingColorSpace),k=b.colorSpace===""?null:Ge.getPrimaries(b.colorSpace),Y=b.colorSpace===""||P===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let G=v(b.image,!1,r.maxTextureSize);G=Se(b,G);let W=a.convert(b.format,b.colorSpace),re=a.convert(b.type),ce,ue=m(b.internalFormat,W,re,b.colorSpace,b.isVideoTexture);B(D,b);let me=b.mipmaps,Me=b.isVideoTexture!==!0,Ee=x.__version===void 0||I===!0,ke=N.dataReady,Xe=C(b,G);if(b.isDepthTexture)ue=T(b.format===1027,b.type),Ee&&(Me?n.texStorage2D(e.TEXTURE_2D,1,ue,G.width,G.height):n.texImage2D(e.TEXTURE_2D,0,ue,G.width,G.height,0,W,re,null));else if(b.isDataTexture)if(me.length>0){Me&&Ee&&n.texStorage2D(e.TEXTURE_2D,Xe,ue,me[0].width,me[0].height);for(let xe=0,je=me.length;xe<je;xe++)ce=me[xe],Me?ke&&n.texSubImage2D(e.TEXTURE_2D,xe,0,0,ce.width,ce.height,W,re,ce.data):n.texImage2D(e.TEXTURE_2D,xe,ue,ce.width,ce.height,0,W,re,ce.data);b.generateMipmaps=!1}else Me?(Ee&&n.texStorage2D(e.TEXTURE_2D,Xe,ue,G.width,G.height),ke&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,G.width,G.height,W,re,G.data)):n.texImage2D(e.TEXTURE_2D,0,ue,G.width,G.height,0,W,re,G.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Me&&Ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Xe,ue,me[0].width,me[0].height,G.depth);for(let xe=0,je=me.length;xe<je;xe++)if(ce=me[xe],b.format!==1023)if(W!==null)if(Me){if(ke)if(b.layerUpdates.size>0){let He=wl(ce.width,ce.height,b.format,b.type);for(let st of b.layerUpdates){let ve=ce.data.subarray(st*He/ce.data.BYTES_PER_ELEMENT,(st+1)*He/ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,st,ce.width,ce.height,1,W,ve)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,ce.width,ce.height,G.depth,W,ce.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,xe,ue,ce.width,ce.height,G.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?ke&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,ce.width,ce.height,G.depth,W,re,ce.data):n.texImage3D(e.TEXTURE_2D_ARRAY,xe,ue,ce.width,ce.height,G.depth,0,W,re,ce.data)}else{Me&&Ee&&n.texStorage2D(e.TEXTURE_2D,Xe,ue,me[0].width,me[0].height);for(let xe=0,je=me.length;xe<je;xe++)ce=me[xe],b.format!==1023?W!==null?Me?ke&&n.compressedTexSubImage2D(e.TEXTURE_2D,xe,0,0,ce.width,ce.height,W,ce.data):n.compressedTexImage2D(e.TEXTURE_2D,xe,ue,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?ke&&n.texSubImage2D(e.TEXTURE_2D,xe,0,0,ce.width,ce.height,W,re,ce.data):n.texImage2D(e.TEXTURE_2D,xe,ue,ce.width,ce.height,0,W,re,ce.data)}else if(b.isDataArrayTexture)if(Me){if(Ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Xe,ue,G.width,G.height,G.depth),ke)if(b.layerUpdates.size>0){let xe=wl(G.width,G.height,b.format,b.type);for(let je of b.layerUpdates){let He=G.data.subarray(je*xe/G.data.BYTES_PER_ELEMENT,(je+1)*xe/G.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,G.width,G.height,1,W,re,He)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,W,re,G.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ue,G.width,G.height,G.depth,0,W,re,G.data);else if(b.isData3DTexture)Me?(Ee&&n.texStorage3D(e.TEXTURE_3D,Xe,ue,G.width,G.height,G.depth),ke&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,W,re,G.data)):n.texImage3D(e.TEXTURE_3D,0,ue,G.width,G.height,G.depth,0,W,re,G.data);else if(b.isFramebufferTexture){if(Ee)if(Me)n.texStorage2D(e.TEXTURE_2D,Xe,ue,G.width,G.height);else{let xe=G.width,je=G.height;for(let He=0;He<Xe;He++)n.texImage2D(e.TEXTURE_2D,He,ue,xe,je,0,W,re,null),xe>>=1,je>>=1}}else if(me.length>0){if(Me&&Ee){let xe=ee(me[0]);n.texStorage2D(e.TEXTURE_2D,Xe,ue,xe.width,xe.height)}for(let xe=0,je=me.length;xe<je;xe++)ce=me[xe],Me?ke&&n.texSubImage2D(e.TEXTURE_2D,xe,0,0,W,re,ce):n.texImage2D(e.TEXTURE_2D,xe,ue,W,re,ce);b.generateMipmaps=!1}else if(Me){if(Ee){let xe=ee(G);n.texStorage2D(e.TEXTURE_2D,Xe,ue,xe.width,xe.height)}ke&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,W,re,G)}else n.texImage2D(e.TEXTURE_2D,0,ue,W,re,G);p(b)&&y(D),x.__version=N.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ne(R,b,w,D,I,N){let x=a.convert(w.format,w.colorSpace),P=a.convert(w.type),k=m(w.internalFormat,x,P,w.colorSpace),Y=i.get(b),G=i.get(w);if(G.__renderTarget=b,!Y.__hasExternalTextures){let W=Math.max(1,b.width>>N),re=Math.max(1,b.height>>N);I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?n.texImage3D(I,N,k,W,re,b.depth,0,x,P,null):n.texImage2D(I,N,k,W,re,0,x,P,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),ge(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,D,I,G.__webglTexture,0,de(b)):(I===e.TEXTURE_2D||I>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,D,I,G.__webglTexture,N),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(R,b,w){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){let D=b.depthTexture,I=D&&D.isDepthTexture?D.type:null,N=T(b.stencilBuffer,I),x=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,P=de(b);ge(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P,N,b.width,b.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,P,N,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,N,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,x,e.RENDERBUFFER,R)}else{let D=b.textures;for(let I=0;I<D.length;I++){let N=D[I],x=a.convert(N.format,N.colorSpace),P=a.convert(N.type),k=m(N.internalFormat,x,P,N.colorSpace),Y=de(b);w&&ge(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,k,b.width,b.height):ge(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Y,k,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,k,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(R){let b=i.get(R),w=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let D=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),D){let I=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,D.removeEventListener("dispose",I)};D.addEventListener("dispose",I),b.__depthDisposeCallback=I}b.__boundDepthTexture=D}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(w)throw Error("target.depthTexture not supported in Cube render targets");(function(D,I){if(I&&I.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,D),!I.depthTexture||!I.depthTexture.isDepthTexture)throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=i.get(I.depthTexture);N.__renderTarget=I,N.__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),V(I.depthTexture,0);let x=N.__webglTexture,P=de(I);if(I.depthTexture.format===1026)ge(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,x,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,x,0);else{if(I.depthTexture.format!==1027)throw Error("Unknown depthTexture format");ge(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,x,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,x,0)}})(b.__webglFramebuffer,R)}else if(w){b.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[D]),b.__webglDepthbuffer[D]===void 0)b.__webglDepthbuffer[D]=e.createRenderbuffer(),ie(b.__webglDepthbuffer[D],R,!1);else{let I=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,N=b.__webglDepthbuffer[D];e.bindRenderbuffer(e.RENDERBUFFER,N),e.framebufferRenderbuffer(e.FRAMEBUFFER,I,e.RENDERBUFFER,N)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ie(b.__webglDepthbuffer,R,!1);else{let D=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,I=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,I),e.framebufferRenderbuffer(e.FRAMEBUFFER,D,e.RENDERBUFFER,I)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let te=[],oe=[];function de(R){return Math.min(r.maxSamples,R.samples)}function ge(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(R,b){let{colorSpace:w,format:D,type:I}=R;return R.isCompressedTexture===!0||R.isVideoTexture===!0||w!=="srgb-linear"&&w!==""&&(Ge.getTransfer(w)==="srgb"?D===1023&&I===1009||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",w)),b}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=U;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),U+=1,R},this.resetTextureUnits=function(){U=0},this.setTexture2D=V,this.setTexture2DArray=function(R,b){let w=i.get(R);R.version>0&&w.__version!==R.version?Z(w,R,b):n.bindTexture(e.TEXTURE_2D_ARRAY,w.__webglTexture,e.TEXTURE0+b)},this.setTexture3D=function(R,b){let w=i.get(R);R.version>0&&w.__version!==R.version?Z(w,R,b):n.bindTexture(e.TEXTURE_3D,w.__webglTexture,e.TEXTURE0+b)},this.setTextureCube=function(R,b){let w=i.get(R);R.version>0&&w.__version!==R.version?function(D,I,N){if(I.image.length!==6)return;let x=J(D,I),P=I.source;n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+N);let k=i.get(P);if(P.version!==k.__version||x===!0){n.activeTexture(e.TEXTURE0+N);let Y=Ge.getPrimaries(Ge.workingColorSpace),G=I.colorSpace===""?null:Ge.getPrimaries(I.colorSpace),W=I.colorSpace===""||Y===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let re=I.isCompressedTexture||I.image[0].isCompressedTexture,ce=I.image[0]&&I.image[0].isDataTexture,ue=[];for(let ve=0;ve<6;ve++)ue[ve]=re||ce?ce?I.image[ve].image:I.image[ve]:v(I.image[ve],!0,r.maxCubemapSize),ue[ve]=Se(I,ue[ve]);let me=ue[0],Me=a.convert(I.format,I.colorSpace),Ee=a.convert(I.type),ke=m(I.internalFormat,Me,Ee,I.colorSpace),Xe=I.isVideoTexture!==!0,xe=k.__version===void 0||x===!0,je=P.dataReady,He,st=C(I,me);if(B(e.TEXTURE_CUBE_MAP,I),re){Xe&&xe&&n.texStorage2D(e.TEXTURE_CUBE_MAP,st,ke,me.width,me.height);for(let ve=0;ve<6;ve++){He=ue[ve].mipmaps;for(let Je=0;Je<He.length;Je++){let Ze=He[Je];I.format!==1023?Me!==null?Xe?je&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Ze.width,Ze.height,Me,Ze.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,ke,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?je&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Ze.width,Ze.height,Me,Ee,Ze.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,ke,Ze.width,Ze.height,0,Me,Ee,Ze.data)}}}else{if(He=I.mipmaps,Xe&&xe){He.length>0&&st++;let ve=ee(ue[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,st,ke,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ce){Xe?je&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ue[ve].width,ue[ve].height,Me,Ee,ue[ve].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ke,ue[ve].width,ue[ve].height,0,Me,Ee,ue[ve].data);for(let Je=0;Je<He.length;Je++){let Ze=He[Je].image[ve].image;Xe?je&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,Ze.width,Ze.height,Me,Ee,Ze.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,ke,Ze.width,Ze.height,0,Me,Ee,Ze.data)}}else{Xe?je&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Me,Ee,ue[ve]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ke,Me,Ee,ue[ve]);for(let Je=0;Je<He.length;Je++){let Ze=He[Je];Xe?je&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,Me,Ee,Ze.image[ve]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,ke,Me,Ee,Ze.image[ve])}}}p(I)&&y(e.TEXTURE_CUBE_MAP),k.__version=P.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}(w,R,b):n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+b)},this.rebindTextures=function(R,b,w){let D=i.get(R);b!==void 0&&ne(D.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),w!==void 0&&fe(R)},this.setupRenderTarget=function(R){let b=R.texture,w=i.get(R),D=i.get(b);R.addEventListener("dispose",L);let I=R.textures,N=R.isWebGLCubeRenderTarget===!0,x=I.length>1;if(x||(D.__webglTexture===void 0&&(D.__webglTexture=e.createTexture()),D.__version=b.version,s.memory.textures++),N){w.__webglFramebuffer=[];for(let P=0;P<6;P++)if(b.mipmaps&&b.mipmaps.length>0){w.__webglFramebuffer[P]=[];for(let k=0;k<b.mipmaps.length;k++)w.__webglFramebuffer[P][k]=e.createFramebuffer()}else w.__webglFramebuffer[P]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){w.__webglFramebuffer=[];for(let P=0;P<b.mipmaps.length;P++)w.__webglFramebuffer[P]=e.createFramebuffer()}else w.__webglFramebuffer=e.createFramebuffer();if(x)for(let P=0,k=I.length;P<k;P++){let Y=i.get(I[P]);Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&ge(R)===!1){w.__webglMultisampledFramebuffer=e.createFramebuffer(),w.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let P=0;P<I.length;P++){let k=I[P];w.__webglColorRenderbuffer[P]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w.__webglColorRenderbuffer[P]);let Y=a.convert(k.format,k.colorSpace),G=a.convert(k.type),W=m(k.internalFormat,Y,G,k.colorSpace,R.isXRRenderTarget===!0),re=de(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,re,W,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.RENDERBUFFER,w.__webglColorRenderbuffer[P])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(w.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(w.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(N){n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture),B(e.TEXTURE_CUBE_MAP,b);for(let P=0;P<6;P++)if(b.mipmaps&&b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)ne(w.__webglFramebuffer[P][k],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,k);else ne(w.__webglFramebuffer[P],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);p(b)&&y(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(x){for(let P=0,k=I.length;P<k;P++){let Y=I[P],G=i.get(Y);n.bindTexture(e.TEXTURE_2D,G.__webglTexture),B(e.TEXTURE_2D,Y),ne(w.__webglFramebuffer,R,Y,e.COLOR_ATTACHMENT0+P,e.TEXTURE_2D,0),p(Y)&&y(e.TEXTURE_2D)}n.unbindTexture()}else{let P=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(P,D.__webglTexture),B(P,b),b.mipmaps&&b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)ne(w.__webglFramebuffer[k],R,b,e.COLOR_ATTACHMENT0,P,k);else ne(w.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,P,0);p(b)&&y(P),n.unbindTexture()}R.depthBuffer&&fe(R)},this.updateRenderTargetMipmap=function(R){let b=R.textures;for(let w=0,D=b.length;w<D;w++){let I=b[w];if(p(I)){let N=g(R),x=i.get(I).__webglTexture;n.bindTexture(N,x),y(N),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(ge(R)===!1){let{textures:b,width:w,height:D}=R,I=e.COLOR_BUFFER_BIT,N=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,x=i.get(R),P=b.length>1;if(P)for(let k=0;k<b.length;k++)n.bindFramebuffer(e.FRAMEBUFFER,x.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,x.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,x.__webglFramebuffer);for(let k=0;k<b.length;k++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=e.STENCIL_BUFFER_BIT)),P){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,x.__webglColorRenderbuffer[k]);let Y=i.get(b[k]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Y,0)}e.blitFramebuffer(0,0,w,D,0,0,w,D,I,e.NEAREST),l===!0&&(te.length=0,oe.length=0,te.push(e.COLOR_ATTACHMENT0+k),R.depthBuffer&&R.resolveDepthBuffer===!1&&(te.push(N),oe.push(N),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),P)for(let k=0;k<b.length;k++){n.bindFramebuffer(e.FRAMEBUFFER,x.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,x.__webglColorRenderbuffer[k]);let Y=i.get(b[k]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.TEXTURE_2D,Y,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,x.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ge}function Qu(e,t){return{convert:function(n,i=""){let r,a=Ge.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a==="srgb"){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===35840||n===35841||n===35842||n===35843){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===36196||n===37492||n===37496){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(n===36196||n===37492)return a==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(n===37808)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===36492||n===36494||n===36495){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(n===36492)return a==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===36284||n===36285||n===36286){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===1020?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}}}class ac extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _t extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}var ed={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,n),p=this._getHandJoint(l,_);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,f=0.005;l.inputState.pinching&&d>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class sc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Et;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oc extends $n{constructor(e,t){super();let n=this,i=null,r=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,f=null,_=new sc,v=t.getContextAttributes(),p=null,y=null,g=[],m=[],T=new ae,C=null,A=new Ct;A.viewport=new it;let L=new Ct;L.viewport=new it;let j=[A,L],U=new ac,V=null,X=null;function F(te){let oe=m.indexOf(te.inputSource);if(oe===-1)return;let de=g[oe];de!==void 0&&(de.update(te.inputSource,te.frame,l||a),de.dispatchEvent({type:te.type,data:te.inputSource}))}function Q(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",B);for(let te=0;te<g.length;te++){let oe=m[te];oe!==null&&(m[te]=null,g[te].disconnect(oe))}V=null,X=null,_.reset(),e.setRenderTarget(p),u=null,d=null,h=null,i=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function B(te){for(let oe=0;oe<te.removed.length;oe++){let de=te.removed[oe],ge=m.indexOf(de);ge>=0&&(m[ge]=null,g[ge].disconnect(de))}for(let oe=0;oe<te.added.length;oe++){let de=te.added[oe],ge=m.indexOf(de);if(ge===-1){for(let ee=0;ee<g.length;ee++){if(ee>=m.length){m.push(de),ge=ee;break}if(m[ee]===null){m[ee]=de,ge=ee;break}}if(ge===-1)break}let Se=g[ge];Se&&Se.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let oe=g[te];return oe===void 0&&(oe=new Qr,g[te]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(te){let oe=g[te];return oe===void 0&&(oe=new Qr,g[te]=oe),oe.getGripSpace()},this.getHand=function(te){let oe=g[te];return oe===void 0&&(oe=new Qr,g[te]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){s=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Pn(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,de=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?1027:1026,de=v.stencil?1020:1014);let Se={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(Se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Pn(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Ls(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(s),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let J=new E,Z=new E;function ne(te,oe){oe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(oe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let{near:oe,far:de}=te;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(de=_.depthFar)),U.near=L.near=A.near=oe,U.far=L.far=A.far=de,V===U.near&&X===U.far||(i.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,X=U.far),A.layers.mask=2|te.layers.mask,L.layers.mask=4|te.layers.mask,U.layers.mask=A.layers.mask|L.layers.mask;let ge=te.parent,Se=U.cameras;ne(U,ge);for(let ee=0;ee<Se.length;ee++)ne(Se[ee],ge);Se.length===2?function(ee,R,b){J.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(b.matrixWorld);let w=J.distanceTo(Z),D=R.projectionMatrix.elements,I=b.projectionMatrix.elements,N=D[14]/(D[10]-1),x=D[14]/(D[10]+1),P=(D[9]+1)/D[5],k=(D[9]-1)/D[5],Y=(D[8]-1)/D[0],G=(I[8]+1)/I[0],W=N*Y,re=N*G,ce=w/(-Y+G),ue=ce*-Y;if(R.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(ue),ee.translateZ(ce),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),D[10]===-1)ee.projectionMatrix.copy(R.projectionMatrix),ee.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let me=N+ce,Me=x+ce,Ee=W-ue,ke=re+(w-ue),Xe=P*x/Me*me,xe=k*x/Me*me;ee.projectionMatrix.makePerspective(Ee,ke,Xe,xe,me,Me),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}(U,A,L):U.projectionMatrix.copy(A.projectionMatrix),function(ee,R,b){b===null?ee.matrix.copy(R.matrixWorld):(ee.matrix.copy(b.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(R.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(R.projectionMatrix),ee.projectionMatrixInverse.copy(R.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=2*gs*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}(te,U,ge)},this.getCamera=function(){return U},this.getFoveation=function(){if(d!==null||u!==null)return o},this.setFoveation=function(te){o=te,d!==null&&(d.fixedFoveation=te),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(U)};let ie=null,fe=new ql;fe.setAnimationLoop(function(te,oe){if(c=oe.getViewerPose(l||a),f=oe,c!==null){let de=c.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let ge=!1;de.length!==U.cameras.length&&(U.cameras.length=0,ge=!0);for(let ee=0;ee<de.length;ee++){let R=de[ee],b=null;if(u!==null)b=u.getViewport(R);else{let D=h.getViewSubImage(d,R);b=D.viewport,ee===0&&(e.setRenderTargetTextures(y,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let w=j[ee];w===void 0&&(w=new Ct,w.layers.enable(ee),w.viewport=new it,j[ee]=w),w.matrix.fromArray(R.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(R.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(b.x,b.y,b.width,b.height),ee===0&&(U.matrix.copy(w.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ge===!0&&U.cameras.push(w)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let ee=h.getDepthInformation(de[0]);ee&&ee.isValid&&ee.texture&&_.init(e,ee,i.renderState)}}for(let de=0;de<g.length;de++){let ge=m[de],Se=g[de];ge!==null&&Se!==void 0&&Se.update(ge,oe,l||a)}ie&&ie(te,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),f=null}),this.setAnimationLoop=function(te){ie=te},this.dispose=function(){}}}var Yn=new en,td=new Le;function nd(e,t){function n(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,n(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,n(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,n(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,n(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,n(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,n(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,n(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=t.get(a),{envMap:o,envMapRotation:l}=s;o&&(r.envMap.value=o,Yn.copy(l),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),r.envMapRotation.value.setFromMatrix4(td.makeRotationFromEuler(Yn)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,n(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,n(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Wl(e)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(r,a)):a.isMeshPhongMaterial?(i(r,a),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,0.0001)}(r,a)):a.isMeshStandardMaterial?(i(r,a),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(r,a),a.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,c.specularIntensityMapTransform))}(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),function(c,h){let d=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,n(h.map,c.mapTransform))}(r,a),a.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(r,a)):a.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=0.5*u,h.map&&(c.map.value=h.map,n(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,n(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,a,s,o):a.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,n(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,n(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function id(e,t,n,i){let r={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,f,_){let v=d.value,p=u+"_"+f;if(_[p]===void 0)return _[p]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=_[p];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return _[p]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let f=s.indexOf(u.__bindingPointIndex);s.splice(f,1),e.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let f=u.program;i.uniformBlockBinding(d,f)},update:function(d,u){let f=r[d.id];f===void 0&&(function(p){let y=p.uniforms,g=0,m=16;for(let C=0,A=y.length;C<A;C++){let L=Array.isArray(y[C])?y[C]:[y[C]];for(let j=0,U=L.length;j<U;j++){let V=L[j],X=Array.isArray(V.value)?V.value:[V.value];for(let F=0,Q=X.length;F<Q;F++){let B=c(X[F]),J=g%m,Z=J%B.boundary,ne=J+Z;g+=Z,ne!==0&&m-ne<B.storage&&(g+=m-ne),V.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=g,g+=B.storage}}}let T=g%m;T>0&&(g+=m-T),p.__size=g,p.__cache={}}(d),f=function(p){let y=function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();p.__bindingPointIndex=y;let g=e.createBuffer(),{__size:m,usage:T}=p;return e.bindBuffer(e.UNIFORM_BUFFER,g),e.bufferData(e.UNIFORM_BUFFER,m,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,g),g}(d),r[d.id]=f,d.addEventListener("dispose",h));let _=u.program;i.updateUBOMapping(d,_);let v=t.render.frame;a[d.id]!==v&&(function(p){let y=r[p.id],{uniforms:g,__cache:m}=p;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let T=0,C=g.length;T<C;T++){let A=Array.isArray(g[T])?g[T]:[g[T]];for(let L=0,j=A.length;L<j;L++){let U=A[L];if(l(U,T,L,m)===!0){let V=U.__offset,X=Array.isArray(U.value)?U.value:[U.value],F=0;for(let Q=0;Q<X.length;Q++){let B=X[Q],J=c(B);typeof B=="number"||typeof B=="boolean"?(U.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,V+F,U.__data)):B.isMatrix3?(U.__data[0]=B.elements[0],U.__data[1]=B.elements[1],U.__data[2]=B.elements[2],U.__data[3]=0,U.__data[4]=B.elements[3],U.__data[5]=B.elements[4],U.__data[6]=B.elements[5],U.__data[7]=0,U.__data[8]=B.elements[6],U.__data[9]=B.elements[7],U.__data[10]=B.elements[8],U.__data[11]=0):(B.toArray(U.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(d),a[d.id]=v)},dispose:function(){for(let d in r)e.deleteBuffer(r[d]);s=[],r={},a={}}}}class Us{constructor(e={}){let{canvas:t=ph(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e,u;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let f=new Uint32Array(4),_=new Int32Array(4),v=null,p=null,y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let m=this,T=!1,C=0,A=0,L=null,j=-1,U=null,V=new it,X=new it,F=null,Q=new Re(0),B=0,{width:J,height:Z}=t,ne=1,ie=null,fe=null,te=new it(0,0,J,Z),oe=new it(0,0,J,Z),de=!1,ge=new rr,Se=!1,ee=!1,R=new Le,b=new Le,w=new E,D=new it,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function x(){return L===null?ne:1}let P,k,Y,G,W,re,ce,ue,me,Me,Ee,ke,Xe,xe,je,He,st,ve,Je,Ze,ai,Ft,an,On,z=n;function Fn(M,O){return t.getContext(M,O)}try{let M={alpha:!0,depth:i,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Mo,!1),t.addEventListener("webglcontextrestored",So,!1),t.addEventListener("webglcontextcreationerror",bo,!1),z===null){if(z=Fn("webgl2",M),z===null)throw Fn("webgl2")?Error("Error creating WebGL context with your selected attributes."):Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}function Oi(){P=new Oh(z),P.init(),Ft=new Qu(z,P),k=new Dh(z,P,e,Ft),Y=new $u(z,P),k.reverseDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),G=new Hh(z),W=new Hu,re=new Ju(z,P,Y,W,k,Ft,G),ce=new kh(m),ue=new zh(m),me=new Ch(z),an=new Lh(z,me),Me=new Fh(z,me,G,an),Ee=new Gh(z,Me,me,G),Je=new Vh(z,k,re),He=new Nh(W),ke=new Bu(m,ce,ue,P,k,an,He),Xe=new nd(m,W),xe=new Gu,je=new Yu(P),ve=new Ph(m,ce,ue,Y,Ee,u,o),st=new Zu(m,Ee,k),On=new id(z,G,k,Y),Ze=new Uh(z,P,G),ai=new Bh(z,P,G),G.programs=ke.programs,m.capabilities=k,m.extensions=P,m.properties=W,m.renderLists=xe,m.shadowMap=st,m.state=Y,m.info=G}Oi();let ft=new oc(m,z);function Mo(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function So(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let M=G.autoReset,O=st.enabled,q=st.autoUpdate,K=st.needsUpdate,H=st.type;Oi(),G.autoReset=M,st.enabled=O,st.autoUpdate=q,st.needsUpdate=K,st.type=H}function bo(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function To(M){let O=M.target;O.removeEventListener("dispose",To),function(q){(function(K){let H=W.get(K).programs;H!==void 0&&(H.forEach(function(se){ke.releaseProgram(se)}),K.isShaderMaterial&&ke.releaseShaderCache(K))})(q),W.remove(q)}(O)}function Eo(M,O,q){M.transparent===!0&&M.side===2&&M.forceSinglePass===!1?(M.side=1,M.needsUpdate=!0,yr(M,O,q),M.side=0,M.needsUpdate=!0,yr(M,O,q),M.side=2):yr(M,O,q)}this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=P.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=P.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(M){M!==void 0&&(ne=M,this.setSize(J,Z,!1))},this.getSize=function(M){return M.set(J,Z)},this.setSize=function(M,O,q=!0){ft.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(J=M,Z=O,t.width=Math.floor(M*ne),t.height=Math.floor(O*ne),q===!0&&(t.style.width=M+"px",t.style.height=O+"px"),this.setViewport(0,0,M,O))},this.getDrawingBufferSize=function(M){return M.set(J*ne,Z*ne).floor()},this.setDrawingBufferSize=function(M,O,q){J=M,Z=O,ne=q,t.width=Math.floor(M*q),t.height=Math.floor(O*q),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(V)},this.getViewport=function(M){return M.copy(te)},this.setViewport=function(M,O,q,K){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,O,q,K),Y.viewport(V.copy(te).multiplyScalar(ne).round())},this.getScissor=function(M){return M.copy(oe)},this.setScissor=function(M,O,q,K){M.isVector4?oe.set(M.x,M.y,M.z,M.w):oe.set(M,O,q,K),Y.scissor(X.copy(oe).multiplyScalar(ne).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(M){Y.setScissorTest(de=M)},this.setOpaqueSort=function(M){ie=M},this.setTransparentSort=function(M){fe=M},this.getClearColor=function(M){return M.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(M=!0,O=!0,q=!0){let K=0;if(M){let H=!1;if(L!==null){let se=L.texture.format;H=se===1033||se===1031||se===1029}if(H){let se=L.texture.type,pe=se===1009||se===1014||se===1012||se===1020||se===1017||se===1018,ye=ve.getClearColor(),be=ve.getClearAlpha(),{r:Ie,g:Ue,b:Te}=ye;pe?(f[0]=Ie,f[1]=Ue,f[2]=Te,f[3]=be,z.clearBufferuiv(z.COLOR,0,f)):(_[0]=Ie,_[1]=Ue,_[2]=Te,_[3]=be,z.clearBufferiv(z.COLOR,0,_))}else K|=z.COLOR_BUFFER_BIT}O&&(K|=z.DEPTH_BUFFER_BIT),q&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Mo,!1),t.removeEventListener("webglcontextrestored",So,!1),t.removeEventListener("webglcontextcreationerror",bo,!1),xe.dispose(),je.dispose(),W.dispose(),ce.dispose(),ue.dispose(),Ee.dispose(),an.dispose(),On.dispose(),ke.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",wo),ft.removeEventListener("sessionend",Ao),Bn.stop()},this.renderBufferDirect=function(M,O,q,K,H,se){O===null&&(O=I);let pe=H.isMesh&&H.matrixWorld.determinant()<0,ye=function(Be,St,gt,Ne,we){St.isScene!==!0&&(St=I),re.resetTextureUnits();let Bt=St.fog,Ia=Ne.isMeshStandardMaterial?St.environment:null,Fi=L===null?m.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:"srgb-linear",si=(Ne.isMeshStandardMaterial?ue:ce).get(Ne.envMap||Ia),Pa=Ne.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,La=!!gt.attributes.tangent&&(!!Ne.normalMap||Ne.anisotropy>0),Ua=!!gt.morphAttributes.position,Mn=!!gt.morphAttributes.normal,ch=!!gt.morphAttributes.color,Uo=0;Ne.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(Uo=m.toneMapping));let Do=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,hh=Do!==void 0?Do.length:0,Oe=W.get(Ne),uh=p.state.lights;if(Se===!0&&(ee===!0||Be!==U)){let Dt=Be===U&&Ne.id===j;He.setState(Ne,Be,Dt)}let Ht=!1;Ne.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==uh.state.version||Oe.outputColorSpace!==Fi||we.isBatchedMesh&&Oe.batching===!1?Ht=!0:we.isBatchedMesh||Oe.batching!==!0?we.isBatchedMesh&&Oe.batchingColor===!0&&we.colorTexture===null||we.isBatchedMesh&&Oe.batchingColor===!1&&we.colorTexture!==null||we.isInstancedMesh&&Oe.instancing===!1?Ht=!0:we.isInstancedMesh||Oe.instancing!==!0?we.isSkinnedMesh&&Oe.skinning===!1?Ht=!0:we.isSkinnedMesh||Oe.skinning!==!0?we.isInstancedMesh&&Oe.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Oe.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Oe.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Oe.instancingMorph===!1&&we.morphTexture!==null||Oe.envMap!==si||Ne.fog===!0&&Oe.fog!==Bt?Ht=!0:Oe.numClippingPlanes===void 0||Oe.numClippingPlanes===He.numPlanes&&Oe.numIntersection===He.numIntersection?(Oe.vertexAlphas!==Pa||Oe.vertexTangents!==La||Oe.morphTargets!==Ua||Oe.morphNormals!==Mn||Oe.morphColors!==ch||Oe.toneMapping!==Uo||Oe.morphTargetsCount!==hh)&&(Ht=!0):Ht=!0:Ht=!0:Ht=!0:Ht=!0:(Ht=!0,Oe.__version=Ne.version);let Hn=Oe.currentProgram;Ht===!0&&(Hn=yr(Ne,St,we));let No=!1,Bi=!1,Da=!1,lt=Hn.getUniforms(),Sn=Oe.uniforms;if(Y.useProgram(Hn.program)&&(No=!0,Bi=!0,Da=!0),Ne.id!==j&&(j=Ne.id,Bi=!0),No||U!==Be){Y.buffers.depth.getReversed()?(R.copy(Be.projectionMatrix),function(Vn){let nt=Vn.elements;nt[2]=0.5*nt[2]+0.5*nt[3],nt[6]=0.5*nt[6]+0.5*nt[7],nt[10]=0.5*nt[10]+0.5*nt[11],nt[14]=0.5*nt[14]+0.5*nt[15]}(R),function(Vn){let nt=Vn.elements;nt[11]===-1?(nt[10]=-nt[10]-1,nt[14]=-nt[14]):(nt[10]=-nt[10],nt[14]=1-nt[14])}(R),lt.setValue(z,"projectionMatrix",R)):lt.setValue(z,"projectionMatrix",Be.projectionMatrix),lt.setValue(z,"viewMatrix",Be.matrixWorldInverse);let Dt=lt.map.cameraPosition;Dt!==void 0&&Dt.setValue(z,w.setFromMatrixPosition(Be.matrixWorld)),k.logarithmicDepthBuffer&&lt.setValue(z,"logDepthBufFC",2/(Math.log(Be.far+1)/Math.LN2)),(Ne.isMeshPhongMaterial||Ne.isMeshToonMaterial||Ne.isMeshLambertMaterial||Ne.isMeshBasicMaterial||Ne.isMeshStandardMaterial||Ne.isShaderMaterial)&&lt.setValue(z,"isOrthographic",Be.isOrthographicCamera===!0),U!==Be&&(U=Be,Bi=!0,Da=!0)}if(we.isSkinnedMesh){lt.setOptional(z,we,"bindMatrix"),lt.setOptional(z,we,"bindMatrixInverse");let Dt=we.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),lt.setValue(z,"boneTexture",Dt.boneTexture,re))}we.isBatchedMesh&&(lt.setOptional(z,we,"batchingTexture"),lt.setValue(z,"batchingTexture",we._matricesTexture,re),lt.setOptional(z,we,"batchingIdTexture"),lt.setValue(z,"batchingIdTexture",we._indirectTexture,re),lt.setOptional(z,we,"batchingColorTexture"),we._colorsTexture!==null&&lt.setValue(z,"batchingColorTexture",we._colorsTexture,re));let Na=gt.morphAttributes;Na.position===void 0&&Na.normal===void 0&&Na.color===void 0||Je.update(we,gt,Hn),(Bi||Oe.receiveShadow!==we.receiveShadow)&&(Oe.receiveShadow=we.receiveShadow,lt.setValue(z,"receiveShadow",we.receiveShadow)),Ne.isMeshGouraudMaterial&&Ne.envMap!==null&&(Sn.envMap.value=si,Sn.flipEnvMap.value=si.isCubeTexture&&si.isRenderTargetTexture===!1?-1:1),Ne.isMeshStandardMaterial&&Ne.envMap===null&&St.environment!==null&&(Sn.envMapIntensity.value=St.environmentIntensity),Bi&&(lt.setValue(z,"toneMappingExposure",m.toneMappingExposure),Oe.needsLights&&(Vt=Da,(Kt=Sn).ambientLightColor.needsUpdate=Vt,Kt.lightProbe.needsUpdate=Vt,Kt.directionalLights.needsUpdate=Vt,Kt.directionalLightShadows.needsUpdate=Vt,Kt.pointLights.needsUpdate=Vt,Kt.pointLightShadows.needsUpdate=Vt,Kt.spotLights.needsUpdate=Vt,Kt.spotLightShadows.needsUpdate=Vt,Kt.rectAreaLights.needsUpdate=Vt,Kt.hemisphereLights.needsUpdate=Vt),Bt&&Ne.fog===!0&&Xe.refreshFogUniforms(Sn,Bt),Xe.refreshMaterialUniforms(Sn,Ne,ne,Z,p.state.transmissionRenderTarget[Be.id]),$i.upload(z,Po(Oe),Sn,re));var Kt,Vt;if(Ne.isShaderMaterial&&Ne.uniformsNeedUpdate===!0&&($i.upload(z,Po(Oe),Sn,re),Ne.uniformsNeedUpdate=!1),Ne.isSpriteMaterial&&lt.setValue(z,"center",we.center),lt.setValue(z,"modelViewMatrix",we.modelViewMatrix),lt.setValue(z,"normalMatrix",we.normalMatrix),lt.setValue(z,"modelMatrix",we.matrixWorld),Ne.isShaderMaterial||Ne.isRawShaderMaterial){let Dt=Ne.uniformsGroups;for(let Vn=0,nt=Dt.length;Vn<nt;Vn++){let ko=Dt[Vn];On.update(ko,Hn),On.bind(ko,Hn)}}return Hn}(M,O,q,K,H);Y.setMaterial(K,pe);let be=q.index,Ie=1;if(K.wireframe===!0){if(be=Me.getWireframeAttribute(q),be===void 0)return;Ie=2}let Ue=q.drawRange,Te=q.attributes.position,ze=Ue.start*Ie,ot=(Ue.start+Ue.count)*Ie;se!==null&&(ze=Math.max(ze,se.start*Ie),ot=Math.min(ot,(se.start+se.count)*Ie)),be!==null?(ze=Math.max(ze,0),ot=Math.min(ot,be.count)):Te!=null&&(ze=Math.max(ze,0),ot=Math.min(ot,Te.count));let Ke=ot-ze;if(Ke<0||Ke===1/0)return;let ht;an.setup(H,K,ye,q,be);let Qe=Ze;if(be!==null&&(ht=me.get(be),Qe=ai,Qe.setIndex(ht)),H.isMesh)K.wireframe===!0?(Y.setLineWidth(K.wireframeLinewidth*x()),Qe.setMode(z.LINES)):Qe.setMode(z.TRIANGLES);else if(H.isLine){let Be=K.linewidth;Be===void 0&&(Be=1),Y.setLineWidth(Be*x()),H.isLineSegments?Qe.setMode(z.LINES):H.isLineLoop?Qe.setMode(z.LINE_LOOP):Qe.setMode(z.LINE_STRIP)}else H.isPoints?Qe.setMode(z.POINTS):H.isSprite&&Qe.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Qe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))Qe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let{_multiDrawStarts:Be,_multiDrawCounts:St,_multiDrawCount:gt}=H,Ne=be?me.get(be).bytesPerElement:1,we=W.get(K).currentProgram.getUniforms();for(let Bt=0;Bt<gt;Bt++)we.setValue(z,"_gl_DrawID",Bt),Qe.render(Be[Bt]/Ne,St[Bt])}else if(H.isInstancedMesh)Qe.renderInstances(ze,Ke,H.count);else if(q.isInstancedBufferGeometry){let Be=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,St=Math.min(q.instanceCount,Be);Qe.renderInstances(ze,Ke,St)}else Qe.render(ze,Ke)},this.compile=function(M,O,q=null){q===null&&(q=M),p=je.get(q),p.init(O),g.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),M!==q&&M.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let K=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let se=H.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let ye=se[pe];Eo(ye,q,H),K.add(ye)}else Eo(se,q,H),K.add(se)}),g.pop(),p=null,K},this.compileAsync=function(M,O,q=null){let K=this.compile(M,O,q);return new Promise((H)=>{function se(){K.forEach(function(pe){W.get(pe).currentProgram.isReady()&&K.delete(pe)}),K.size!==0?setTimeout(se,10):H(M)}P.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Ra=null;function wo(){Bn.stop()}function Ao(){Bn.start()}let Bn=new ql;function Ca(M,O,q,K){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ge.intersectsSprite(M)){K&&D.setFromMatrixPosition(M.matrixWorld).applyMatrix4(b);let se=Ee.update(M),pe=M.material;pe.visible&&v.push(M,se,pe,q,D.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ge.intersectsObject(M))){let se=Ee.update(M),pe=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),D.copy(M.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),D.copy(se.boundingSphere.center)),D.applyMatrix4(M.matrixWorld).applyMatrix4(b)),Array.isArray(pe)){let ye=se.groups;for(let be=0,Ie=ye.length;be<Ie;be++){let Ue=ye[be],Te=pe[Ue.materialIndex];Te&&Te.visible&&v.push(M,se,Te,q,D.z,Ue)}}else pe.visible&&v.push(M,se,pe,q,D.z,null)}}let H=M.children;for(let se=0,pe=H.length;se<pe;se++)Ca(H[se],O,q,K)}function Ro(M,O,q,K){let{opaque:H,transmissive:se,transparent:pe}=M;p.setupLightsView(q),Se===!0&&He.setGlobalState(m.clippingPlanes,q),K&&Y.viewport(V.copy(K)),H.length>0&&_r(H,O,q),se.length>0&&_r(se,O,q),pe.length>0&&_r(pe,O,q),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Co(M,O,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let H=p.state.transmissionRenderTarget[K.id],se=K.viewport||V;H.setSize(se.z,se.w);let pe=m.getRenderTarget();m.setRenderTarget(H),m.getClearColor(Q),B=m.getClearAlpha(),B<1&&m.setClearColor(16777215,0.5),m.clear(),N&&ve.render(q);let ye=m.toneMapping;m.toneMapping=0;let be=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),Se===!0&&He.setGlobalState(m.clippingPlanes,K),_r(M,q,K),re.updateMultisampleRenderTarget(H),re.updateRenderTargetMipmap(H),P.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ue=0,Te=O.length;Ue<Te;Ue++){let ze=O[Ue],{object:ot,geometry:Ke,material:ht,group:Qe}=ze;if(ht.side===2&&ot.layers.test(K.layers)){let Be=ht.side;ht.side=1,ht.needsUpdate=!0,Io(ot,q,K,Ke,ht,Qe),ht.side=Be,ht.needsUpdate=!0,Ie=!0}}Ie===!0&&(re.updateMultisampleRenderTarget(H),re.updateRenderTargetMipmap(H))}m.setRenderTarget(pe),m.setClearColor(Q,B),be!==void 0&&(K.viewport=be),m.toneMapping=ye}function _r(M,O,q){let K=O.isScene===!0?O.overrideMaterial:null;for(let H=0,se=M.length;H<se;H++){let pe=M[H],{object:ye,geometry:be}=pe,Ie=K===null?pe.material:K,Ue=pe.group;ye.layers.test(q.layers)&&Io(ye,O,q,be,Ie,Ue)}}function Io(M,O,q,K,H,se){M.onBeforeRender(m,O,q,K,H,se),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(m,O,q,K,M,se),H.transparent===!0&&H.side===2&&H.forceSinglePass===!1?(H.side=1,H.needsUpdate=!0,m.renderBufferDirect(q,O,K,H,M,se),H.side=0,H.needsUpdate=!0,m.renderBufferDirect(q,O,K,H,M,se),H.side=2):m.renderBufferDirect(q,O,K,H,M,se),M.onAfterRender(m,O,q,K,H,se)}function yr(M,O,q){O.isScene!==!0&&(O=I);let K=W.get(M),H=p.state.lights,se=p.state.shadowsArray,pe=H.state.version,ye=ke.getParameters(M,H.state,se,O,q),be=ke.getProgramCacheKey(ye),Ie=K.programs;K.environment=M.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(M.isMeshStandardMaterial?ue:ce).get(M.envMap||K.environment),K.envMapRotation=K.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",To),Ie=new Map,K.programs=Ie);let Ue=Ie.get(be);if(Ue!==void 0){if(K.currentProgram===Ue&&K.lightsStateVersion===pe)return Lo(M,ye),Ue}else ye.uniforms=ke.getUniforms(M),M.onBeforeCompile(ye,m),Ue=ke.acquireProgram(ye,be),Ie.set(be,Ue),K.uniforms=ye.uniforms;let Te=K.uniforms;return(M.isShaderMaterial||M.isRawShaderMaterial)&&M.clipping!==!0||(Te.clippingPlanes=He.uniform),Lo(M,ye),K.needsLights=function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0}(M),K.lightsStateVersion=pe,K.needsLights&&(Te.ambientLightColor.value=H.state.ambient,Te.lightProbe.value=H.state.probe,Te.directionalLights.value=H.state.directional,Te.directionalLightShadows.value=H.state.directionalShadow,Te.spotLights.value=H.state.spot,Te.spotLightShadows.value=H.state.spotShadow,Te.rectAreaLights.value=H.state.rectArea,Te.ltc_1.value=H.state.rectAreaLTC1,Te.ltc_2.value=H.state.rectAreaLTC2,Te.pointLights.value=H.state.point,Te.pointLightShadows.value=H.state.pointShadow,Te.hemisphereLights.value=H.state.hemi,Te.directionalShadowMap.value=H.state.directionalShadowMap,Te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Te.spotShadowMap.value=H.state.spotShadowMap,Te.spotLightMatrix.value=H.state.spotLightMatrix,Te.spotLightMap.value=H.state.spotLightMap,Te.pointShadowMap.value=H.state.pointShadowMap,Te.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=Ue,K.uniformsList=null,Ue}function Po(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=$i.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function Lo(M,O){let q=W.get(M);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}Bn.setAnimationLoop(function(M){Ra&&Ra(M)}),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(M){Ra=M,ft.setAnimationLoop(M),M===null?Bn.stop():Bn.start()},ft.addEventListener("sessionstart",wo),ft.addEventListener("sessionend",Ao),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),M.isScene===!0&&M.onBeforeRender(m,M,O,L),p=je.get(M,g.length),p.init(O),g.push(p),b.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ge.setFromProjectionMatrix(b),ee=this.localClippingEnabled,Se=He.init(this.clippingPlanes,ee),v=xe.get(M,y.length),v.init(),y.push(v),ft.enabled===!0&&ft.isPresenting===!0){let se=m.xr.getDepthSensingMesh();se!==null&&Ca(se,O,-1/0,m.sortObjects)}Ca(M,O,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(ie,fe),N=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,N&&ve.addToRenderList(v,M),this.info.render.frame++,Se===!0&&He.beginShadows();let q=p.state.shadowsArray;st.render(q,M,O),Se===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=v.opaque,H=v.transmissive;if(p.setupLights(),O.isArrayCamera){let se=O.cameras;if(H.length>0)for(let pe=0,ye=se.length;pe<ye;pe++)Co(K,H,M,se[pe]);N&&ve.render(M);for(let pe=0,ye=se.length;pe<ye;pe++){let be=se[pe];Ro(v,M,be,be.viewport)}}else H.length>0&&Co(K,H,M,O),N&&ve.render(M),Ro(v,M,O);L!==null&&(re.updateMultisampleRenderTarget(L),re.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(m,M,O),an.resetDefaultState(),j=-1,U=null,g.pop(),g.length>0?(p=g[g.length-1],Se===!0&&He.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,O,q){W.get(M.texture).__webglTexture=O,W.get(M.depthTexture).__webglTexture=q;let K=W.get(M);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||P.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,O){let q=W.get(M);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,q=0){L=M,C=O,A=q;let K=!0,H=null,se=!1,pe=!1;if(M){let ye=W.get(M);if(ye.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(z.FRAMEBUFFER,null),K=!1;else if(ye.__webglFramebuffer===void 0)re.setupRenderTarget(M);else if(ye.__hasExternalTextures)re.rebindTextures(M,W.get(M.texture).__webglTexture,W.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ue=M.depthTexture;if(ye.__boundDepthTexture!==Ue){if(Ue!==null&&W.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let Ie=W.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(H=Array.isArray(Ie[O])?Ie[O][q]:Ie[O],se=!0):H=M.samples>0&&re.useMultisampledRTT(M)===!1?W.get(M).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[q]:Ie,V.copy(M.viewport),X.copy(M.scissor),F=M.scissorTest}else V.copy(te).multiplyScalar(ne).floor(),X.copy(oe).multiplyScalar(ne).floor(),F=de;if(Y.bindFramebuffer(z.FRAMEBUFFER,H)&&K&&Y.drawBuffers(M,H),Y.viewport(V),Y.scissor(X),Y.setScissorTest(F),se){let ye=W.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,ye.__webglTexture,q)}else if(pe){let ye=W.get(M.texture),be=O||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,q||0,be)}j=-1},this.readRenderTargetPixels=function(M,O,q,K,H,se,pe){if(!M||!M.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=W.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){Y.bindFramebuffer(z.FRAMEBUFFER,ye);try{let be=M.texture,{format:Ie,type:Ue}=be;if(!k.textureFormatReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");O>=0&&O<=M.width-K&&q>=0&&q<=M.height-H&&z.readPixels(O,q,K,H,Ft.convert(Ie),Ft.convert(Ue),se)}finally{let be=L!==null?W.get(L).__webglFramebuffer:null;Y.bindFramebuffer(z.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(M,O,q,K,H,se,pe){if(!M||!M.isWebGLRenderTarget)throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=W.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){let be=M.texture,{format:Ie,type:Ue}=be;if(!k.textureFormatReadable(Ie))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ue))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=M.width-K&&q>=0&&q<=M.height-H){Y.bindFramebuffer(z.FRAMEBUFFER,ye);let Te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.bufferData(z.PIXEL_PACK_BUFFER,se.byteLength,z.STREAM_READ),z.readPixels(O,q,K,H,Ft.convert(Ie),Ft.convert(Ue),0);let ze=L!==null?W.get(L).__webglFramebuffer:null;Y.bindFramebuffer(z.FRAMEBUFFER,ze);let ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await function(Ke,ht,Qe){return new Promise(function(Be,St){setTimeout(function gt(){switch(Ke.clientWaitSync(ht,Ke.SYNC_FLUSH_COMMANDS_BIT,0)){case Ke.WAIT_FAILED:St();break;case Ke.TIMEOUT_EXPIRED:setTimeout(gt,Qe);break;default:Be()}},Qe)})}(z,ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,se),z.deleteBuffer(Te),z.deleteSync(ot),se}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,O=null,q=0){M.isTexture!==!0&&(Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,M=arguments[1]);let K=Math.pow(2,-q),H=Math.floor(M.image.width*K),se=Math.floor(M.image.height*K),pe=O!==null?O.x:0,ye=O!==null?O.y:0;re.setTexture2D(M,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,pe,ye,H,se),Y.unbindTexture()},this.copyTextureToTexture=function(M,O,q=null,K=null,H=0){let se,pe,ye,be,Ie,Ue,Te,ze,ot;M.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,M=arguments[1],O=arguments[2],H=arguments[3]||0,q=null);let Ke=M.isCompressedTexture?M.mipmaps[H]:M.image;q!==null?(se=q.max.x-q.min.x,pe=q.max.y-q.min.y,ye=q.isBox3?q.max.z-q.min.z:1,be=q.min.x,Ie=q.min.y,Ue=q.isBox3?q.min.z:0):(se=Ke.width,pe=Ke.height,ye=Ke.depth||1,be=0,Ie=0,Ue=0),K!==null?(Te=K.x,ze=K.y,ot=K.z):(Te=0,ze=0,ot=0);let ht=Ft.convert(O.format),Qe=Ft.convert(O.type),Be;O.isData3DTexture?(re.setTexture3D(O,0),Be=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(re.setTexture2DArray(O,0),Be=z.TEXTURE_2D_ARRAY):(re.setTexture2D(O,0),Be=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let St=z.getParameter(z.UNPACK_ROW_LENGTH),gt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ne=z.getParameter(z.UNPACK_SKIP_PIXELS),we=z.getParameter(z.UNPACK_SKIP_ROWS),Bt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ke.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ke.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,be),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ie),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ue);let Ia=M.isDataArrayTexture||M.isData3DTexture,Fi=O.isDataArrayTexture||O.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let si=W.get(M),Pa=W.get(O),La=W.get(si.__renderTarget),Ua=W.get(Pa.__renderTarget);Y.bindFramebuffer(z.READ_FRAMEBUFFER,La.__webglFramebuffer),Y.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ua.__webglFramebuffer);for(let Mn=0;Mn<ye;Mn++)Ia&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(M).__webglTexture,H,Ue+Mn),M.isDepthTexture?(Fi&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(O).__webglTexture,H,ot+Mn),z.blitFramebuffer(be,Ie,se,pe,Te,ze,se,pe,z.DEPTH_BUFFER_BIT,z.NEAREST)):Fi?z.copyTexSubImage3D(Be,H,Te,ze,ot+Mn,be,Ie,se,pe):z.copyTexSubImage2D(Be,H,Te,ze,ot+Mn,be,Ie,se,pe);Y.bindFramebuffer(z.READ_FRAMEBUFFER,null),Y.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fi?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Be,H,Te,ze,ot,se,pe,ye,ht,Qe,Ke.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Be,H,Te,ze,ot,se,pe,ye,ht,Ke.data):z.texSubImage3D(Be,H,Te,ze,ot,se,pe,ye,ht,Qe,Ke):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,H,Te,ze,se,pe,ht,Qe,Ke.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,H,Te,ze,Ke.width,Ke.height,ht,Ke.data):z.texSubImage2D(z.TEXTURE_2D,H,Te,ze,se,pe,ht,Qe,Ke);z.pixelStorei(z.UNPACK_ROW_LENGTH,St),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ne),z.pixelStorei(z.UNPACK_SKIP_ROWS,we),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Bt),H===0&&O.generateMipmaps&&z.generateMipmap(Be),Y.unbindTexture()},this.copyTextureToTexture3D=function(M,O,q=null,K=null,H=0){return M.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,K=arguments[1]||null,M=arguments[2],O=arguments[3],H=arguments[4]||0),Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,O,q,K,H)},this.initRenderTarget=function(M){W.get(M).__webglFramebuffer===void 0&&re.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?re.setTextureCube(M,0):M.isData3DTexture?re.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?re.setTexture2DArray(M,0):re.setTexture2D(M,0),Y.unbindTexture()},this.resetState=function(){C=0,A=0,L=null,Y.reset(),an.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}}class sa{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ds extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lc{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var bt=new E;class ta{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ye(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array),r=Ye(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ta(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ci extends Un{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var yi,qi=new E,xi=new E,Mi=new E,Si=new ae,Yi=new ae,cc=new Le,Br=new E,Zi=new E,Hr=new E,Al=new ae,cs=new ae,Rl=new ae;class sr extends ut{constructor(e=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new et;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new lc(t,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new ta(n,3,0,!1)),yi.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=yi,this.material=e,this.center=new ae(0.5,0.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xi.setFromMatrixScale(this.matrixWorld),cc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xi.multiplyScalar(-Mi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Vr(Br.set(-0.5,-0.5,0),Mi,a,xi,i,r),Vr(Zi.set(0.5,-0.5,0),Mi,a,xi,i,r),Vr(Hr.set(0.5,0.5,0),Mi,a,xi,i,r),Al.set(0,0),cs.set(1,0),Rl.set(1,1);let s=e.ray.intersectTriangle(Br,Zi,Hr,!1,qi);if(s===null&&(Vr(Zi.set(-0.5,0.5,0),Mi,a,xi,i,r),cs.set(0,1),s=e.ray.intersectTriangle(Br,Hr,Zi,!1,qi),s===null))return;let o=e.ray.origin.distanceTo(qi);o<e.near||o>e.far||t.push({distance:o,point:qi.clone(),uv:Ut.getInterpolation(qi,Br,Zi,Hr,Al,cs,Rl,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Vr(e,t,n,i,r,a){Si.subVectors(e,n).addScalar(0.5).multiply(i),r!==void 0?(Yi.x=a*Si.x-r*Si.y,Yi.y=r*Si.x+a*Si.y):Yi.copy(Si),e.copy(t),e.x+=Yi.x,e.y+=Yi.y,e.applyMatrix4(cc)}var fp=new E,mp=new E;var gp=new E,vp=new it,_p=new it,yp=new E,xp=new Le,Mp=new E,Sp=new gn,bp=new Le,Tp=new ir;var Ep=new Le,wp=new Le;var Ap=new Le,Rp=new Le;var Cp=new mn,Ip=new Le,Pp=new Ae,Lp=new gn;class hc{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let s=r[this.index];a.push(s),this.index++,s.start=e,s.count=t,s.z=n,s.index=i}reset(){this.list.length=0,this.index=0}}var Up=new Le,Dp=new Re(1,1,1),Np=new rr,kp=new mn,zp=new gn,Op=new E,Fp=new E,Bp=new E,Hp=new hc,Vp=new Ae;var Gp=new E,Wp=new E,Xp=new Le,jp=new ir,qp=new gn,Yp=new E,Zp=new E;var Kp=new E,$p=new E;class or extends Un{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Cl=new Le,ys=new ir,Gr=new gn,Wr=new E;class oa extends ut{constructor(e=new et,t=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;Cl.copy(i).invert(),ys.copy(e.ray).applyMatrix4(Cl);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=n.index,c=n.attributes.position;if(l!==null)for(let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);h<d;h++){let u=l.getX(h);Wr.fromBufferAttribute(c,u),Il(Wr,u,o,i,e,t,this)}else for(let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);h<d;h++)Wr.fromBufferAttribute(c,h),Il(Wr,h,o,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}}function Il(e,t,n,i,r,a,s){let o=ys.distanceSqToPoint(e);if(o<n){let l=new E;ys.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}class Ns extends Et{constructor(e,t,n,i,r,a,s,o,l){super(e,t,n,i,r,a,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let s,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),s=n[i]-a,s<0)o=i+1;else{if(!(s>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(r-1);let c=n[i];return(i+(a-c)/(n[i+1]-c))/(r-1)}getTangent(e,t){let i=e-0.0001,r=e+0.0001;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),o=t||(a.isVector2?new ae:new E);return o.copy(s).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new E,i=[],r=[],a=[],s=new E,o=new Le;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new E)}r[0]=new E,a[0]=new E;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),s.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],s),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),s.crossVectors(i[u-1],i[u]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(vt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(s,f))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(vt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(s.crossVectors(r[0],r[e]))>0&&(u=-u);for(let f=1;f<=e;f++)r[f].applyMatrix4(o.makeRotationAxis(i[f],u*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class la extends qt{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let s=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uc extends la{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ks(){let e=0,t=0,n=0,i=0;function r(a,s,o,l){e=a,t=o,n=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,d){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,f*=h,r(s,o,u,f)},calc:function(a){let s=a*a;return e+t*a+n*s+i*(s*a)}}}var Xr=new E,hs=new ks,us=new ks,ds=new ks;class dc extends qt{constructor(e=[],t=!1,n="centripetal",i=0.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,s,o,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1),this.closed||l>0?s=i[(l-1)%r]:(Xr.subVectors(i[0],i[1]).add(i[0]),s=Xr);let h=i[l%r],d=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(Xr.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,f=Math.pow(s.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(o),u);_<0.0001&&(_=1),f<0.0001&&(f=_),v<0.0001&&(v=_),hs.initNonuniformCatmullRom(s.x,h.x,d.x,o.x,f,_,v),us.initNonuniformCatmullRom(s.y,h.y,d.y,o.y,f,_,v),ds.initNonuniformCatmullRom(s.z,h.z,d.z,o.z,f,_,v)}else this.curveType==="catmullrom"&&(hs.initCatmullRom(s.x,h.x,d.x,o.x,this.tension),us.initCatmullRom(s.y,h.y,d.y,o.y,this.tension),ds.initCatmullRom(s.z,h.z,d.z,o.z,this.tension));return n.set(hs.calc(c),us.calc(c),ds.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pl(e,t,n,i,r){let a=0.5*(i-t),s=0.5*(r-n),o=e*e;return(2*n-2*i+a+s)*(e*o)+(-3*n+3*i-2*a-s)*o+a*e+n}function Ji(e,t,n,i){return function(r,a){let s=1-r;return s*s*a}(e,t)+function(r,a){return 2*(1-r)*r*a}(e,n)+function(r,a){return r*r*a}(e,i)}function Qi(e,t,n,i,r){return function(a,s){let o=1-a;return o*o*o*s}(e,t)+function(a,s){let o=1-a;return 3*o*o*a*s}(e,n)+function(a,s){return 3*(1-a)*a*a*s}(e,i)+function(a,s){return a*a*a*s}(e,r)}class zs extends qt{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2,s=this.v3;return n.set(Qi(e,i.x,r.x,a.x,s.x),Qi(e,i.y,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pc extends qt{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,r=this.v1,a=this.v2,s=this.v3;return n.set(Qi(e,i.x,r.x,a.x,s.x),Qi(e,i.y,r.y,a.y,s.y),Qi(e,i.z,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Os extends qt{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fc extends qt{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fs extends qt{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ji(e,i.x,r.x,a.x),Ji(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bs extends qt{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ji(e,i.x,r.x,a.x),Ji(e,i.y,r.y,a.y),Ji(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hs extends qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),s=r-a,o=i[a===0?a:a-1],l=i[a],c=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Pl(s,o.x,l.x,c.x,h.x),Pl(s,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var na=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:dc,CubicBezierCurve:zs,CubicBezierCurve3:pc,EllipseCurve:la,LineCurve:Os,LineCurve3:fc,QuadraticBezierCurve:Fs,QuadraticBezierCurve3:Bs,SplineCurve:Hs});class mc extends qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,s=this.curves[r],o=s.getLength(),l=o===0?0:1-a/o;return s.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],s=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new na[i.type]().fromJSON(i))}return this}}class ia extends mc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Os(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Fs(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let s=new zs(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(s),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,r,a,s,o),this}absellipse(e,t,n,i,r,a,s,o){let l=new la(e,t,n,i,r,a,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ca extends et{constructor(e=[new ae(0,-0.5),new ae(0.5,0),new ae(0,0.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=vt(i,0,2*Math.PI);let r=[],a=[],s=[],o=[],l=[],c=1/t,h=new E,d=new ae,u=new E,f=new E,_=new E,v=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:v=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,u.x=1*p,u.y=-v,u.z=0*p,_.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:o.push(_.x,_.y,_.z);break;default:v=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,u.x=1*p,u.y=-v,u.z=0*p,f.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),o.push(u.x,u.y,u.z),_.copy(f)}for(let y=0;y<=t;y++){let g=n+y*c*i,m=Math.sin(g),T=Math.cos(g);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*m,h.y=e[C].y,h.z=e[C].x*T,a.push(h.x,h.y,h.z),d.x=y/t,d.y=C/(e.length-1),s.push(d.x,d.y);let A=o[3*C+0]*m,L=o[3*C+1],j=o[3*C+0]*T;l.push(A,L,j)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){let m=g+y*e.length,T=m,C=m+e.length,A=m+e.length+1,L=m+1;r.push(T,C,L),r.push(A,L,C)}this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(s,2)),this.setAttribute("normal",new Ce(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.points,e.segments,e.phiStart,e.phiLength)}}class Vs extends ca{constructor(e=1,t=1,n=4,i=8){let r=new ia;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,0.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Vs(e.radius,e.length,e.capSegments,e.radialSegments)}}class Gs extends et{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],s=[],o=[],l=new E,c=new ae;a.push(0,0,0),s.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),s.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vn extends et{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o};let l=this;i=Math.floor(i),r=Math.floor(r);let c=[],h=[],d=[],u=[],f=0,_=[],v=n/2,p=0;function y(g){let m=f,T=new ae,C=new E,A=0,L=g===!0?e:t,j=g===!0?1:-1;for(let V=1;V<=i;V++)h.push(0,v*j,0),d.push(0,j,0),u.push(0.5,0.5),f++;let U=f;for(let V=0;V<=i;V++){let X=V/i*o+s,F=Math.cos(X),Q=Math.sin(X);C.x=L*Q,C.y=v*j,C.z=L*F,h.push(C.x,C.y,C.z),d.push(0,j,0),T.x=0.5*F+0.5,T.y=0.5*Q*j+0.5,u.push(T.x,T.y),f++}for(let V=0;V<i;V++){let X=m+V,F=U+V;g===!0?c.push(F,F+1,X):c.push(F+1,F,X),A+=3}l.addGroup(p,A,g===!0?1:2),p+=A}(function(){let g=new E,m=new E,T=0,C=(t-e)/n;for(let A=0;A<=r;A++){let L=[],j=A/r,U=j*(t-e)+e;for(let V=0;V<=i;V++){let X=V/i,F=X*o+s,Q=Math.sin(F),B=Math.cos(F);m.x=U*Q,m.y=-j*n+v,m.z=U*B,h.push(m.x,m.y,m.z),g.set(Q,C,B).normalize(),d.push(g.x,g.y,g.z),u.push(X,1-j),L.push(f++)}_.push(L)}for(let A=0;A<i;A++)for(let L=0;L<r;L++){let j=_[L][A],U=_[L+1][A],V=_[L+1][A+1],X=_[L][A+1];(e>0||L!==0)&&(c.push(j,U,X),T+=3),(t>0||L!==r-1)&&(c.push(U,V,X),T+=3)}l.addGroup(p,T,0),p+=T})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dn extends vn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,s=2*Math.PI){super(0,e,t,n,i,r,a,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:s}}static fromJSON(e){return new Dn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jn extends et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function s(d,u,f,_){let v=_+1,p=[];for(let y=0;y<=v;y++){p[y]=[];let g=d.clone().lerp(f,y/v),m=u.clone().lerp(f,y/v),T=v-y;for(let C=0;C<=T;C++)p[y][C]=C===0&&y===v?g:g.clone().lerp(m,C/T)}for(let y=0;y<v;y++)for(let g=0;g<2*(v-y)-1;g++){let m=Math.floor(g/2);g%2==0?(o(p[y][m+1]),o(p[y+1][m]),o(p[y][m])):(o(p[y][m+1]),o(p[y+1][m+1]),o(p[y+1][m]))}}function o(d){r.push(d.x,d.y,d.z)}function l(d,u){let f=3*d;u.x=e[f+0],u.y=e[f+1],u.z=e[f+2]}function c(d,u,f,_){_<0&&d.x===1&&(a[u]=d.x-1),f.x===0&&f.z===0&&(a[u]=_/2/Math.PI+0.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let u=new E,f=new E,_=new E;for(let v=0;v<t.length;v+=3)l(t[v+0],u),l(t[v+1],f),l(t[v+2],_),s(u,f,_,d)})(i),function(d){let u=new E;for(let f=0;f<r.length;f+=3)u.x=r[f+0],u.y=r[f+1],u.z=r[f+2],u.normalize().multiplyScalar(d),r[f+0]=u.x,r[f+1]=u.y,r[f+2]=u.z}(n),function(){let d=new E;for(let f=0;f<r.length;f+=3){d.x=r[f+0],d.y=r[f+1],d.z=r[f+2];let _=h(d)/2/Math.PI+0.5,v=(u=d,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+0.5);a.push(_,1-v)}var u;(function(){let f=new E,_=new E,v=new E,p=new E,y=new ae,g=new ae,m=new ae;for(let T=0,C=0;T<r.length;T+=9,C+=6){f.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),y.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),m.set(a[C+4],a[C+5]),p.copy(f).add(_).add(v).divideScalar(3);let A=h(p);c(y,C+0,f,A),c(g,C+2,_,A),c(m,C+4,v,A)}})(),function(){for(let f=0;f<a.length;f+=6){let _=a[f+0],v=a[f+2],p=a[f+4],y=Math.max(_,v,p),g=Math.min(_,v,p);y>0.9&&g<0.1&&(_<0.2&&(a[f+0]+=1),v<0.2&&(a[f+2]+=1),p<0.2&&(a[f+4]+=1))}}()}(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.vertices,e.indices,e.radius,e.details)}}class lr extends Jn{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lr(e.radius,e.detail)}}var jr=new E,qr=new E,ps=new E,Yr=new Ut;class gc extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Jr*t),a=e.getIndex(),s=e.getAttribute("position"),o=a?a.count:s.count,l=[0,0,0],c=["a","b","c"],h=[,,,],d={},u=[];for(let f=0;f<o;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:_,b:v,c:p}=Yr;if(_.fromBufferAttribute(s,l[0]),v.fromBufferAttribute(s,l[1]),p.fromBufferAttribute(s,l[2]),Yr.getNormal(ps),h[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,h[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let y=0;y<3;y++){let g=(y+1)%3,m=h[y],T=h[g],C=Yr[c[y]],A=Yr[c[g]],L=`${m}_${T}`,j=`${T}_${m}`;j in d&&d[j]?(ps.dot(d[j].normal)<=r&&(u.push(C.x,C.y,C.z),u.push(A.x,A.y,A.z)),d[j]=null):(L in d)||(d[L]={index0:l[y],index1:l[g],normal:ps.clone()})}}for(let f in d)if(d[f]){let{index0:_,index1:v}=d[f];jr.fromBufferAttribute(s,_),qr.fromBufferAttribute(s,v),u.push(jr.x,jr.y,jr.z),u.push(qr.x,qr.y,qr.z)}this.setAttribute("position",new Ce(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ws extends ia{constructor(e){super(e),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ia().fromJSON(i))}return this}}var rd=function(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,a=Ll(e,0,r,n,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,d,u,f;if(i&&(a=function(_,v,p,y){let g=[],m,T,C,A,L;for(m=0,T=v.length;m<T;m++)C=v[m]*y,A=m<T-1?v[m+1]*y:_.length,L=Ll(_,C,A,y,!1),L===L.next&&(L.steiner=!0),g.push(dd(L));for(g.sort(cd),m=0;m<g.length;m++)p=hd(g[m],p);return p}(e,t,a,n)),e.length>80*n){o=c=e[0],l=h=e[1];for(let _=n;_<r;_+=n)d=e[_],u=e[_+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return er(a,s,n,o,l,f,0),s};function Ll(e,t,n,i,r){let a,s;if(r===function(o,l,c,h){let d=0;for(let u=l,f=c-h;u<c;u+=h)d+=(o[f]-o[u])*(o[u+1]+o[f+1]),f=u;return d}(e,t,n,i)>0)for(a=t;a<n;a+=i)s=Ul(a,e[a],e[a+1],s);else for(a=n-i;a>=t;a-=i)s=Ul(a,e[a],e[a+1],s);return s&&ha(s,s.next)&&(nr(s),s=s.next),s}function Kn(e,t){if(!e)return e;t||(t=e);let n,i=e;do if(n=!1,i.steiner||!ha(i,i.next)&&rt(i.prev,i,i.next)!==0)i=i.next;else{if(nr(i),i=t=i.prev,i===i.next)break;n=!0}while(n||i!==t);return t}function er(e,t,n,i,r,a,s){if(!e)return;!s&&a&&function(h,d,u,f){let _=h;do _.z===0&&(_.z=xs(_.x,_.y,d,u,f)),_.prevZ=_.prev,_.nextZ=_.next,_=_.next;while(_!==h);_.prevZ.nextZ=null,_.prevZ=null,function(v){let p,y,g,m,T,C,A,L,j=1;do{for(y=v,v=null,T=null,C=0;y;){for(C++,g=y,A=0,p=0;p<j&&(A++,g=g.nextZ,g);p++);for(L=j;A>0||L>0&&g;)A!==0&&(L===0||!g||y.z<=g.z)?(m=y,y=y.nextZ,A--):(m=g,g=g.nextZ,L--),T?T.nextZ=m:v=m,m.prevZ=T,T=m;y=g}T.nextZ=null,j*=2}while(C>1)}(_)}(e,i,r,a);let o,l,c=e;for(;e.prev!==e.next;)if(o=e.prev,l=e.next,a?sd(e,i,r,a):ad(e))t.push(o.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),nr(e),e=l.next,c=l.next;else if((e=l)===c){s?s===1?er(e=od(Kn(e),t,n),t,n,i,r,a,2):s===2&&ld(e,t,n,i,r,a):er(Kn(e),t,n,i,r,a,1);break}}function ad(e){let t=e.prev,n=e,i=e.next;if(rt(t,n,i)>=0)return!1;let r=t.x,a=n.x,s=i.x,o=t.y,l=n.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,d=o<l?o<c?o:c:l<c?l:c,u=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&Ei(r,o,a,l,s,c,_.x,_.y)&&rt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function sd(e,t,n,i){let r=e.prev,a=e,s=e.next;if(rt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,d=a.y,u=s.y,f=o<l?o<c?o:c:l<c?l:c,_=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,y=xs(f,_,t,n,i),g=xs(v,p,t,n,i),{prevZ:m,nextZ:T}=e;for(;m&&m.z>=y&&T&&T.z<=g;){if(m.x>=f&&m.x<=v&&m.y>=_&&m.y<=p&&m!==r&&m!==s&&Ei(o,h,l,d,c,u,m.x,m.y)&&rt(m.prev,m,m.next)>=0)return!1;if(m=m.prevZ,T.x>=f&&T.x<=v&&T.y>=_&&T.y<=p&&T!==r&&T!==s&&Ei(o,h,l,d,c,u,T.x,T.y)&&rt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}for(;m&&m.z>=y;){if(m.x>=f&&m.x<=v&&m.y>=_&&m.y<=p&&m!==r&&m!==s&&Ei(o,h,l,d,c,u,m.x,m.y)&&rt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;T&&T.z<=g;){if(T.x>=f&&T.x<=v&&T.y>=_&&T.y<=p&&T!==r&&T!==s&&Ei(o,h,l,d,c,u,T.x,T.y)&&rt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function od(e,t,n){let i=e;do{let r=i.prev,a=i.next.next;!ha(r,a)&&vc(r,i,i.next,a)&&tr(r,a)&&tr(a,r)&&(t.push(r.i/n|0),t.push(i.i/n|0),t.push(a.i/n|0),nr(i),nr(i.next),i=e=a),i=i.next}while(i!==e);return Kn(i)}function ld(e,t,n,i,r,a){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&pd(s,o)){let l=_c(s,o);return s=Kn(s,s.next),l=Kn(l,l.next),er(s,t,n,i,r,a,0),void er(l,t,n,i,r,a,0)}o=o.next}s=s.next}while(s!==e)}function cd(e,t){return e.x-t.x}function hd(e,t){let n=function(r,a){let s,o=a,l=-1/0,{x:c,y:h}=r;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,s=o.x<o.next.x?o:o.next,p===c))return s}o=o.next}while(o!==a);if(!s)return null;let d=s,u=s.x,f=s.y,_,v=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&Ei(h<f?c:l,h,u,f,h<f?l:c,h,o.x,o.y)&&(_=Math.abs(h-o.y)/(c-o.x),tr(o,r)&&(_<v||_===v&&(o.x>s.x||o.x===s.x&&ud(s,o)))&&(s=o,v=_)),o=o.next;while(o!==d);return s}(e,t);if(!n)return t;let i=_c(n,e);return Kn(i,i.next),Kn(n,n.next)}function ud(e,t){return rt(e.prev,e,t.prev)<0&&rt(t.next,e,e.next)<0}function xs(e,t,n,i,r){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-i)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function dd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ei(e,t,n,i,r,a,s,o){return(r-s)*(t-o)>=(e-s)*(a-o)&&(e-s)*(i-o)>=(n-s)*(t-o)&&(n-s)*(a-o)>=(r-s)*(i-o)}function pd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&vc(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1}(e,t)&&(tr(e,t)&&tr(t,e)&&function(n,i){let r=n,a=!1,s=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==n);return a}(e,t)&&(rt(e.prev,e,t.prev)||rt(e,t.prev,t))||ha(e,t)&&rt(e.prev,e,e.next)>0&&rt(t.prev,t,t.next)>0)}function rt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ha(e,t){return e.x===t.x&&e.y===t.y}function vc(e,t,n,i){let r=Kr(rt(e,t,n)),a=Kr(rt(e,t,i)),s=Kr(rt(n,i,e)),o=Kr(rt(n,i,t));return r!==a&&s!==o||(!(r!==0||!Zr(e,n,t))||(!(a!==0||!Zr(e,i,t))||(!(s!==0||!Zr(n,e,i))||!(o!==0||!Zr(n,t,i)))))}function Zr(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Kr(e){return e>0?1:e<0?-1:0}function tr(e,t){return rt(e.prev,e,e.next)<0?rt(e,t,e.next)>=0&&rt(e,e.prev,t)>=0:rt(e,t,e.prev)<0||rt(e,e.next,t)<0}function _c(e,t){let n=new Ms(e.i,e.x,e.y),i=new Ms(t.i,t.x,t.y),r=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Ul(e,t,n,i){let r=new Ms(e,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function nr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ms(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class In{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return 0.5*n}static isClockWise(e){return In.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Dl(e),Nl(n,e);let a=e.length;t.forEach(Dl);for(let o=0;o<t.length;o++)i.push(a),a+=t[o].length,Nl(n,t[o]);let s=rd(n,i);for(let o=0;o<s.length;o+=3)r.push(s.slice(o,o+3));return r}}function Dl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Nl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Xs extends et{constructor(e=new Ws([new ae(0.5,0.5),new ae(-0.5,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let s=0,o=e.length;s<o;s++)a(e[s]);function a(s){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,f=t.bevelSize!==void 0?t.bevelSize:u-0.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:fd,g,m,T,C,A,L=!1;p&&(g=p.getSpacedPoints(c),L=!0,d=!1,m=p.computeFrenetFrames(c,!1),T=new E,C=new E,A=new E),d||(v=0,u=0,f=0,_=0);let j=s.extractPoints(l),{shape:U,holes:V}=j;if(!In.isClockWise(U)){U=U.reverse();for(let w=0,D=V.length;w<D;w++){let I=V[w];In.isClockWise(I)&&(V[w]=I.reverse())}}let X=In.triangulateShape(U,V),F=U;for(let w=0,D=V.length;w<D;w++){let I=V[w];U=U.concat(I)}function Q(w,D,I){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(D,I)}let B=U.length,J=X.length;function Z(w,D,I){let N,x,P,k=w.x-D.x,Y=w.y-D.y,G=I.x-w.x,W=I.y-w.y,re=k*k+Y*Y,ce=k*W-Y*G;if(Math.abs(ce)>Number.EPSILON){let ue=Math.sqrt(re),me=Math.sqrt(G*G+W*W),Me=D.x-Y/ue,Ee=D.y+k/ue,ke=((I.x-W/me-Me)*W-(I.y+G/me-Ee)*G)/(k*W-Y*G);N=Me+k*ke-w.x,x=Ee+Y*ke-w.y;let Xe=N*N+x*x;if(Xe<=2)return new ae(N,x);P=Math.sqrt(Xe/2)}else{let ue=!1;k>Number.EPSILON?G>Number.EPSILON&&(ue=!0):k<-Number.EPSILON?G<-Number.EPSILON&&(ue=!0):Math.sign(Y)===Math.sign(W)&&(ue=!0),ue?(N=-Y,x=k,P=Math.sqrt(re)):(N=k,x=Y,P=Math.sqrt(re/2))}return new ae(N/P,x/P)}let ne=[];for(let w=0,D=F.length,I=D-1,N=w+1;w<D;w++,I++,N++)I===D&&(I=0),N===D&&(N=0),ne[w]=Z(F[w],F[I],F[N]);let ie=[],fe,te=ne.concat();for(let w=0,D=V.length;w<D;w++){let I=V[w];fe=[];for(let N=0,x=I.length,P=x-1,k=N+1;N<x;N++,P++,k++)P===x&&(P=0),k===x&&(k=0),fe[N]=Z(I[N],I[P],I[k]);ie.push(fe),te=te.concat(fe)}for(let w=0;w<v;w++){let D=w/v,I=u*Math.cos(D*Math.PI/2),N=f*Math.sin(D*Math.PI/2)+_;for(let x=0,P=F.length;x<P;x++){let k=Q(F[x],ne[x],N);ge(k.x,k.y,-I)}for(let x=0,P=V.length;x<P;x++){let k=V[x];fe=ie[x];for(let Y=0,G=k.length;Y<G;Y++){let W=Q(k[Y],fe[Y],N);ge(W.x,W.y,-I)}}}let oe=f+_;for(let w=0;w<B;w++){let D=d?Q(U[w],te[w],oe):U[w];L?(C.copy(m.normals[0]).multiplyScalar(D.x),T.copy(m.binormals[0]).multiplyScalar(D.y),A.copy(g[0]).add(C).add(T),ge(A.x,A.y,A.z)):ge(D.x,D.y,0)}for(let w=1;w<=c;w++)for(let D=0;D<B;D++){let I=d?Q(U[D],te[D],oe):U[D];L?(C.copy(m.normals[w]).multiplyScalar(I.x),T.copy(m.binormals[w]).multiplyScalar(I.y),A.copy(g[w]).add(C).add(T),ge(A.x,A.y,A.z)):ge(I.x,I.y,h/c*w)}for(let w=v-1;w>=0;w--){let D=w/v,I=u*Math.cos(D*Math.PI/2),N=f*Math.sin(D*Math.PI/2)+_;for(let x=0,P=F.length;x<P;x++){let k=Q(F[x],ne[x],N);ge(k.x,k.y,h+I)}for(let x=0,P=V.length;x<P;x++){let k=V[x];fe=ie[x];for(let Y=0,G=k.length;Y<G;Y++){let W=Q(k[Y],fe[Y],N);L?ge(W.x,W.y+g[c-1].y,g[c-1].x+I):ge(W.x,W.y,h+I)}}}function de(w,D){let I=w.length;for(;--I>=0;){let N=I,x=I-1;x<0&&(x=w.length-1);for(let P=0,k=c+2*v;P<k;P++){let Y=B*P,G=B*(P+1);ee(D+N+Y,D+x+Y,D+x+G,D+N+G)}}}function ge(w,D,I){o.push(w),o.push(D),o.push(I)}function Se(w,D,I){R(w),R(D),R(I);let N=i.length/3,x=y.generateTopUV(n,i,N-3,N-2,N-1);b(x[0]),b(x[1]),b(x[2])}function ee(w,D,I,N){R(w),R(D),R(N),R(D),R(I),R(N);let x=i.length/3,P=y.generateSideWallUV(n,i,x-6,x-3,x-2,x-1);b(P[0]),b(P[1]),b(P[3]),b(P[1]),b(P[2]),b(P[3])}function R(w){i.push(o[3*w+0]),i.push(o[3*w+1]),i.push(o[3*w+2])}function b(w){r.push(w.x),r.push(w.y)}(function(){let w=i.length/3;if(d){let D=0,I=B*D;for(let N=0;N<J;N++){let x=X[N];Se(x[2]+I,x[1]+I,x[0]+I)}D=c+2*v,I=B*D;for(let N=0;N<J;N++){let x=X[N];Se(x[0]+I,x[1]+I,x[2]+I)}}else{for(let D=0;D<J;D++){let I=X[D];Se(I[2],I[1],I[0])}for(let D=0;D<J;D++){let I=X[D];Se(I[0]+B*c,I[1]+B*c,I[2]+B*c)}}n.addGroup(w,i.length/3-w,0)})(),function(){let w=i.length/3,D=0;de(F,D),D+=F.length;for(let I=0,N=V.length;I<N;I++){let x=V[I];de(x,D),D+=x.length}n.addGroup(w,i.length/3-w,1)}()}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new na[i.type]().fromJSON(i)),new Xs(n,e.options)}}var fd={generateTopUV:function(e,t,n,i,r){let a=t[3*n],s=t[3*n+1],o=t[3*i],l=t[3*i+1],c=t[3*r],h=t[3*r+1];return[new ae(a,s),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(e,t,n,i,r,a){let s=t[3*n],o=t[3*n+1],l=t[3*n+2],c=t[3*i],h=t[3*i+1],d=t[3*i+2],u=t[3*r],f=t[3*r+1],_=t[3*r+2],v=t[3*a],p=t[3*a+1],y=t[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-d),new ae(u,1-_),new ae(v,1-y)]:[new ae(o,1-l),new ae(h,1-d),new ae(f,1-_),new ae(p,1-y)]}};class Nn extends Jn{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nn(e.radius,e.detail)}}class Ii extends Jn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ii(e.radius,e.detail)}}class js extends et{constructor(e=0.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let s=[],o=[],l=[],c=[],h=e,d=(t-e)/(i=Math.max(1,i)),u=new E,f=new ae;for(let _=0;_<=i;_++){for(let v=0;v<=n;v++){let p=r+v/n*a;u.x=h*Math.cos(p),u.y=h*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,c.push(f.x,f.y)}h+=d}for(let _=0;_<i;_++){let v=_*(n+1);for(let p=0;p<n;p++){let y=p+v,g=y,m=y+n+1,T=y+n+2,C=y+1;s.push(g,m,C),s.push(m,T,C)}}this.setIndex(s),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qs extends et{constructor(e=new Ws([new ae(0,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],s=0,o=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(s,o,c),s+=o,o=0;function l(c){let h=i.length/3,d=c.extractPoints(t),{shape:u,holes:f}=d;In.isClockWise(u)===!1&&(u=u.reverse());for(let v=0,p=f.length;v<p;v++){let y=f[v];In.isClockWise(y)===!0&&(f[v]=y.reverse())}let _=In.triangulateShape(u,f);for(let v=0,p=f.length;v<p;v++){let y=f[v];u=u.concat(y)}for(let v=0,p=u.length;v<p;v++){let y=u[v];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let v=0,p=_.length;v<p;v++){let y=_[v],g=y[0]+h,m=y[1]+h,T=y[2]+h;n.push(g,m,T),o+=3}}this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new qs(n,e.curveSegments)}}class _n extends et{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+s,Math.PI),l=0,c=[],h=new E,d=new E,u=[],f=[],_=[],v=[];for(let p=0;p<=n;p++){let y=[],g=p/n,m=0;p===0&&a===0?m=0.5/t:p===n&&o===Math.PI&&(m=-0.5/t);for(let T=0;T<=t;T++){let C=T/t;h.x=-e*Math.cos(i+C*r)*Math.sin(a+g*s),h.y=e*Math.cos(a+g*s),h.z=e*Math.sin(i+C*r)*Math.sin(a+g*s),f.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),v.push(C+m,1-g),y.push(l++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let g=c[p][y+1],m=c[p][y],T=c[p+1][y],C=c[p+1][y+1];(p!==0||a>0)&&u.push(g,m,C),(p!==n-1||o<Math.PI)&&u.push(m,T,C)}this.setIndex(u),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ys extends Jn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ys(e.radius,e.detail)}}class Qn extends et{constructor(e=1,t=0.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],s=[],o=[],l=[],c=new E,h=new E,d=new E;for(let u=0;u<=n;u++)for(let f=0;f<=i;f++){let _=f/i*r,v=u/n*Math.PI*2;h.x=(e+t*Math.cos(v))*Math.cos(_),h.y=(e+t*Math.cos(v))*Math.sin(_),h.z=t*Math.sin(v),s.push(h.x,h.y,h.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),d.subVectors(h,c).normalize(),o.push(d.x,d.y,d.z),l.push(f/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let f=1;f<=i;f++){let _=(i+1)*u+f-1,v=(i+1)*(u-1)+f-1,p=(i+1)*(u-1)+f,y=(i+1)*u+f;a.push(_,v,y),a.push(v,p,y)}this.setIndex(a),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Zs extends et{constructor(e=1,t=0.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],l=[],c=[],h=new E,d=new E,u=new E,f=new E,_=new E,v=new E,p=new E;for(let g=0;g<=n;++g){let m=g/n*r*Math.PI*2;y(m,r,a,e,u),y(m+0.01,r,a,e,f),v.subVectors(f,u),p.addVectors(f,u),_.crossVectors(v,p),p.crossVectors(_,v),_.normalize(),p.normalize();for(let T=0;T<=i;++T){let C=T/i*Math.PI*2,A=-t*Math.cos(C),L=t*Math.sin(C);h.x=u.x+(A*p.x+L*_.x),h.y=u.y+(A*p.y+L*_.y),h.z=u.z+(A*p.z+L*_.z),o.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(T/i)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let T=(i+1)*(g-1)+(m-1),C=(i+1)*g+(m-1),A=(i+1)*g+m,L=(i+1)*(g-1)+m;s.push(T,C,L),s.push(C,A,L)}function y(g,m,T,C,A){let L=Math.cos(g),j=Math.sin(g),U=T/m*g,V=Math.cos(U);A.x=C*(2+V)*0.5*L,A.y=C*(2+V)*j*0.5,A.z=C*Math.sin(U)*0.5}this.setIndex(s),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Ks extends et{constructor(e=new Bs(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let s=new E,o=new E,l=new ae,c=new E,h=[],d=[],u=[],f=[];function _(v){c=e.getPointAt(v/t,c);let p=a.normals[v],y=a.binormals[v];for(let g=0;g<=i;g++){let m=g/i*Math.PI*2,T=Math.sin(m),C=-Math.cos(m);o.x=C*p.x+T*y.x,o.y=C*p.y+T*y.y,o.z=C*p.z+T*y.z,o.normalize(),d.push(o.x,o.y,o.z),s.x=c.x+n*o.x,s.y=c.y+n*o.y,s.z=c.z+n*o.z,h.push(s.x,s.y,s.z)}}(function(){for(let v=0;v<t;v++)_(v);_(r===!1?t:0),function(){for(let v=0;v<=t;v++)for(let p=0;p<=i;p++)l.x=v/t,l.y=p/i,u.push(l.x,l.y)}(),function(){for(let v=1;v<=t;v++)for(let p=1;p<=i;p++){let y=(i+1)*(v-1)+(p-1),g=(i+1)*v+(p-1),m=(i+1)*v+p,T=(i+1)*(v-1)+p;f.push(y,g,T),f.push(g,m,T)}}()})(),this.setIndex(f),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ks(new na[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class yc extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new E,r=new E;if(e.index!==null){let a=e.attributes.position,{index:s,groups:o}=e;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],d=h.start;for(let u=d,f=d+h.count;u<f;u+=3)for(let _=0;_<3;_++){let v=s.getX(u+_),p=s.getX(u+(_+1)%3);i.fromBufferAttribute(a,v),r.fromBufferAttribute(a,p),kl(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let s=0,o=a.count/3;s<o;s++)for(let l=0;l<3;l++){let c=3*s+l,h=3*s+(l+1)%3;i.fromBufferAttribute(a,c),r.fromBufferAttribute(a,h),kl(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function kl(e,t,n){let i=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}var Jp=Object.freeze({__proto__:null,BoxGeometry:It,CapsuleGeometry:Vs,CircleGeometry:Gs,ConeGeometry:Dn,CylinderGeometry:vn,DodecahedronGeometry:lr,EdgesGeometry:gc,ExtrudeGeometry:Xs,IcosahedronGeometry:Nn,LatheGeometry:ca,OctahedronGeometry:Ii,PlaneGeometry:ar,PolyhedronGeometry:Jn,RingGeometry:js,ShapeGeometry:qs,SphereGeometry:_n,TetrahedronGeometry:Ys,TorusGeometry:Qn,TorusKnotGeometry:Zs,TubeGeometry:Ks,WireframeGeometry:yc});class ua extends Un{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function $r(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function md(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class cr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let s=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=r)break t;{let s=t[1];e<s&&(n=2,r=s);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let s=n+a>>>1;e<t[s]?a=s:n=s+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class xc extends cr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,s=i[r],o=i[a];if(s===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,s=2*t-n;break;case 2402:r=i.length-2,s=t+i[r]-i[r+1];break;default:r=e,s=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,o=2*n-t;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let l=0.5*(n-t),c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),_=f*f,v=_*f,p=-d*v+2*d*_-d*f,y=(1+d)*v+(-1.5-2*d)*_+(-0.5+d)*f+1,g=(-1-u)*v+(1.5+u)*_+0.5*f,m=u*v-u*_;for(let T=0;T!==s;++T)r[T]=p*a[c+T]+y*a[l+T]+g*a[o+T]+m*a[h+T];return r}}class Mc extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==s;++d)r[d]=a[l+d]*h+a[o+d]*c;return r}}class Sc extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Qt{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let s=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==r;s++){let o=n[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(i!==void 0&&md(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1,a=1;for(let s=1;s<r;++s){let o=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(i)o=!0;else{let c=s*n,h=c-n,d=c+n;for(let u=0;u!==n;++u){let f=t[c+u];if(f!==t[h+u]||f!==t[d+u]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let c=s*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[c+d]}++a}}if(r>0){e[a]=e[r];for(let s=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}}Qt.prototype.TimeBufferType=Float32Array,Qt.prototype.ValueBufferType=Float32Array,Qt.prototype.DefaultInterpolation=2301;class bi extends Qt{constructor(e,t,n){super(e,t,n)}}bi.prototype.ValueTypeName="bool",bi.prototype.ValueBufferType=Array,bi.prototype.DefaultInterpolation=2300,bi.prototype.InterpolantFactoryMethodLinear=void 0,bi.prototype.InterpolantFactoryMethodSmooth=void 0;class bc extends Qt{}bc.prototype.ValueTypeName="color";class Tc extends Qt{}Tc.prototype.ValueTypeName="number";class Ec extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(n-t)/(i-t),l=e*s;for(let c=l+s;l!==c;l+=4)fn.slerpFlat(r,0,a,l-s,a,l,o);return r}}class Ss extends Qt{InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}}Ss.prototype.ValueTypeName="quaternion",Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Ti extends Qt{constructor(e,t,n){super(e,t,n)}}Ti.prototype.ValueTypeName="string",Ti.prototype.ValueBufferType=Array,Ti.prototype.DefaultInterpolation=2300,Ti.prototype.InterpolantFactoryMethodLinear=void 0,Ti.prototype.InterpolantFactoryMethodSmooth=void 0;class wc extends Qt{}wc.prototype.ValueTypeName="vector";class Ac{constructor(e,t,n){let i=this,r,a=!1,s=0,o=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,a===!1&&i.onStart!==void 0&&i.onStart(c,s,o),a=!0},this.itemEnd=function(c){s++,i.onProgress!==void 0&&i.onProgress(c,s,o),s===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null}}}var gd=new Ac;class Rc{constructor(e){this.manager=e!==void 0?e:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";class $s extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Js extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}var fs=new Le,zl=new E,Ol=new E;class Cc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zl.setFromMatrixPosition(e.matrixWorld),t.position.copy(zl),Ol.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ol),t.updateMatrixWorld(),fs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fs),n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),n.multiply(fs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Qp=new Le,ef=new E,tf=new E;class Ic extends Cc{constructor(){super(new Is(-5,5,5,-5,0.5,500)),this.isDirectionalLightShadow=!0}}class Qs extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}var nf=new Le,rf=new Le,af=new Le;var sf=new E,of=new fn,lf=new E,cf=new E;var hf=new E,uf=new fn,df=new E,pf=new E;var eo="\\[\\]\\.:\\/",vd=new RegExp("["+eo+"]","g"),ms="[^"+eo+"]",_d="[^"+eo.replace("\\.","")+"]",yd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ms)+/(WCOD+)?/.source.replace("WCOD",_d)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ms)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ms)+"$"),xd=["material","materials","bones","map"];class qe{constructor(e,t,n){this.path=t,this.parsedPath=n||qe.parseTrackName(t),this.node=qe.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new qe.Composite(e,t,n):new qe(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vd,"")}static parseTrackName(e){let t=yd.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let s=r[a];if(s.name===t||s.uuid===t)return s;let o=n(s.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:r}=t;if(e||(e=qe.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}qe.Composite=class{constructor(e,t,n){let i=n||qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray],qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ff=new Float32Array(1);var mf=new Le;var gf=new ae;var vf=new E,_f=new E;var yf=new E;var xf=new E,Mf=new Le,Sf=new Le;var bf=new E,Tf=new Re,Ef=new Re;var wf=new E,Af=new E,Rf=new E;var Cf=new E,If=new ra;var Pf=new mn;var Lf=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wc="yildizAkincisi.v1",ti=5,Ve={kucuk:{acik:1,rekor:0},buyuk:{acik:1,rekor:0},sonsuzRekor:0,efekt:!0,muzik:!0,anlatim:!0};try{let e=JSON.parse(localStorage.getItem(Wc)||"null");if(e&&e.kucuk&&e.buyuk)Ve=Object.assign(Ve,e)}catch(e){}function Ui(){try{localStorage.setItem(Wc,JSON.stringify(Ve))}catch(e){}}window.onerror=(e)=>{try{document.body.setAttribute("data-hata",(document.body.getAttribute("data-hata")||"")+e+" | ")}catch(t){}};var We=(e)=>document.getElementById(e),_e=(e,t)=>e+Math.random()*(t-e),Sd=(e,t)=>Math.floor(_e(e,t+1)),Pi=(e,t,n)=>Math.max(t,Math.min(n,e));function Xc(e){let t=0;for(let i in e)t+=e[i];let n=Math.random()*t;for(let i in e)if(n-=e[i],n<=0)return i;return Object.keys(e)[0]}var Pc=0;function tt(e,t=!0,n=!1){if(!Ve.anlatim||!e)return;let i=performance.now();if(!n&&!t&&i-Pc<900)return;Pc=i;try{if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify({soyle:e,kes:t}));else if(window.speechSynthesis){if(t)speechSynthesis.cancel();let r=new SpeechSynthesisUtterance(e);r.lang="tr-TR",speechSynthesis.speak(r)}}catch(r){}}function bd(e){try{window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify(e))}catch(t){}}var Td=["lazer","lazer_guclu","fuze","patlama_kucuk","patlama_buyuk","patlama_boss","isabet","vuruldu","kalkan","kalkan_vurus","guc","can","bomba","dusman_ates","siren","boss_kukreme","gelis","kaya_kirilma","menu_sec","menu_tamam","bolum_bitti","oyun_bitti","motor","lazer_uyari","lazer_isin"],Ed=["muzik_menu","muzik_1","muzik_2","muzik_3","muzik_4","muzik_5","muzik_boss"],le={ac:null,ana:null,efekt:null,muzik:null,tampon:{},aktif:0,muzikAd:null,muzikKaynak:null,muzikKazanc:null,motor:null};function jc(){if(le.ac){if(le.ac.state==="suspended")le.ac.resume().catch(()=>{});return}try{let e=window.AudioContext||window.webkitAudioContext;le.ac=new e,le.ana=le.ac.createGain(),le.ana.gain.value=0.9;let t=le.ac.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,le.ana.connect(t),t.connect(le.ac.destination),le.efekt=le.ac.createGain(),le.efekt.gain.value=Ve.efekt?1:0,le.efekt.connect(le.ana),le.muzik=le.ac.createGain(),le.muzik.gain.value=Ve.muzik?0.55:0,le.muzik.connect(le.ana);for(let n of Td.concat(Ed))wd(n)}catch(e){le.ac=null}}function wd(e){try{let t=new XMLHttpRequest;t.open("GET","ses/"+e+".mp3"),t.responseType="arraybuffer",t.onload=()=>{if((t.status===200||t.status===0)&&t.response&&t.response.byteLength>100)le.ac.decodeAudioData(t.response,(n)=>{if(le.tampon[e]=n,e===le.bekleyenMuzik)mr(e,!0);if(e==="motor"&&le.motorIstek)uo()},()=>{})},t.onerror=()=>{},t.send()}catch(t){}}function Lc(){if(!le.ac)return;le.efekt.gain.value=Ve.efekt?1:0,le.muzik.gain.value=Ve.muzik?0.55:0}function qc(e){let t=le.ac.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=6,t.rolloffFactor=0.9,t.maxDistance=200;let n=e.x-(S?S.gemi.x:0),i=e.y-(S?S.gemi.y:0),r=e.z;if(t.positionX)t.positionX.value=n,t.positionY.value=i,t.positionZ.value=r;else t.setPosition(n,i,r);return t.connect(le.efekt),t}function Fe(e,t={}){if(!le.ac||!Ve.efekt)return;if(le.aktif>28)return;let n=t.vol===void 0?1:t.vol,i=t.konum?qc(t.konum):le.efekt,r=le.tampon[e];if(r){let a=le.ac.createBufferSource();a.buffer=r,a.playbackRate.value=t.oran||1;let s=le.ac.createGain();s.gain.value=n,a.connect(s),s.connect(i),le.aktif++,a.onended=()=>{le.aktif--},a.start()}else if(Uc[e])Uc[e](i,n)}var da=null;function $e(e,t,n,i,r,a=0,s=0){let o=le.ac,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();if(c.type=i,c.frequency.setValueAtTime(t,l),s)c.frequency.exponentialRampToValueAtTime(s,l+n);h.gain.setValueAtTime(0.0001,l),h.gain.exponentialRampToValueAtTime(r,l+0.01),h.gain.exponentialRampToValueAtTime(0.0001,l+n),c.connect(h),h.connect(e),c.start(l),c.stop(l+n+0.05)}function tn(e,t,n,i,r="lowpass",a=0,s=0){let o=le.ac;if(!da){da=o.createBuffer(1,o.sampleRate*2,o.sampleRate);let u=da.getChannelData(0);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1}let l=o.currentTime+a,c=o.createBufferSource();c.buffer=da;let h=o.createBiquadFilter();if(h.type=r,h.frequency.setValueAtTime(i,l),s)h.frequency.exponentialRampToValueAtTime(s,l+t);let d=o.createGain();d.gain.setValueAtTime(0.0001,l),d.gain.exponentialRampToValueAtTime(n,l+0.01),d.gain.exponentialRampToValueAtTime(0.0001,l+t),c.connect(h),h.connect(d),d.connect(e),c.start(l,Math.random()),c.stop(l+t+0.05)}var Uc={lazer:(e,t)=>$e(e,1400,0.09,"square",0.05*t,0,500),lazer_guclu:(e,t)=>{$e(e,900,0.14,"sawtooth",0.07*t,0,300)},fuze:(e,t)=>tn(e,0.5,0.15*t,400,"bandpass",0,2400),patlama_kucuk:(e,t)=>{tn(e,0.45,0.4*t,1800,"lowpass",0,200),$e(e,120,0.3,"sine",0.3*t,0,40)},patlama_buyuk:(e,t)=>{tn(e,1,0.55*t,1200,"lowpass",0,90),$e(e,80,0.8,"sine",0.5*t,0,30)},patlama_boss:(e,t)=>{tn(e,2.2,0.6*t,1500,"lowpass",0,60),$e(e,60,2,"sine",0.6*t,0,25)},isabet:(e,t)=>$e(e,700,0.06,"triangle",0.12*t,0,350),vuruldu:(e,t)=>{tn(e,0.6,0.5*t,900),$e(e,300,0.5,"sawtooth",0.2*t,0,60)},kalkan:(e,t)=>{$e(e,300,0.5,"sine",0.2*t,0,900),$e(e,600,0.6,"sine",0.1*t,0.1,1500)},kalkan_vurus:(e,t)=>$e(e,500,0.2,"sine",0.25*t,0,250),guc:(e,t)=>[660,880,1320].forEach((n,i)=>$e(e,n,0.18,"triangle",0.15*t,i*0.07)),can:(e,t)=>[523,659,784,1047].forEach((n,i)=>$e(e,n,0.25,"sine",0.18*t,i*0.08)),bomba:(e,t)=>{tn(e,1.6,0.7*t,3000,"lowpass",0,80),$e(e,50,1.5,"sine",0.6*t,0,20)},dusman_ates:(e,t)=>$e(e,500,0.15,"sawtooth",0.06*t,0,180),siren:(e,t)=>{for(let n=0;n<3;n++)$e(e,440,0.4,"square",0.1*t,n*0.8,880),$e(e,880,0.4,"square",0.1*t,n*0.8+0.4,440)},boss_kukreme:(e,t)=>{$e(e,90,1.4,"sawtooth",0.35*t,0,45),tn(e,1.2,0.3*t,500)},gelis:(e,t)=>tn(e,0.35,0.12*t,300,"bandpass",0,3000),kaya_kirilma:(e,t)=>{tn(e,0.35,0.35*t,900),$e(e,160,0.2,"triangle",0.15*t,0,70)},menu_sec:(e,t)=>$e(e,880,0.06,"triangle",0.15*t),menu_tamam:(e,t)=>{$e(e,660,0.08,"triangle",0.18*t),$e(e,990,0.14,"triangle",0.18*t,0.07)},bolum_bitti:(e,t)=>[523,659,784,1047,1319].forEach((n,i)=>$e(e,n,0.35,"triangle",0.2*t,i*0.13)),oyun_bitti:(e,t)=>[392,330,262,196].forEach((n,i)=>$e(e,n,0.45,"triangle",0.2*t,i*0.25)),lazer_uyari:(e,t)=>$e(e,1200,0.9,"sine",0.12*t,0,2400),lazer_isin:(e,t)=>{$e(e,110,1,"sawtooth",0.25*t),tn(e,1,0.2*t,2000,"bandpass")}};function mr(e,t){if(!le.ac)return;if(le.muzikAd===e&&le.muzikKaynak)return;le.bekleyenMuzik=e;let{muzikKaynak:n,muzikKazanc:i}=le,r=le.ac.currentTime;if(n)i.gain.setValueAtTime(i.gain.value,r),i.gain.linearRampToValueAtTime(0,r+1.2),setTimeout(()=>{try{n.stop()}catch(l){}},1400),le.muzikKaynak=null;le.muzikAd=e;let a=le.tampon[e];if(!a)return;let s=le.ac.createBufferSource();s.buffer=a,s.loop=!0;let o=le.ac.createGain();o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(1,r+(t?0.3:1.5)),s.connect(o),o.connect(le.muzik),s.start(),le.muzikKaynak=s,le.muzikKazanc=o}function Yc(){if(!le.ac||!le.muzikKaynak){le.muzikAd=null;return}let{muzikKaynak:e,muzikKazanc:t}=le,n=le.ac.currentTime;t.gain.setValueAtTime(t.gain.value,n),t.gain.linearRampToValueAtTime(0,n+0.8),setTimeout(()=>{try{e.stop()}catch(i){}},900),le.muzikKaynak=null,le.muzikAd=null}function uo(){if(le.motorIstek=!0,!le.ac||le.motor)return;let e=le.ac.createGain();e.gain.value=0.18,e.connect(le.efekt);let t;if(le.tampon.motor)t=le.ac.createBufferSource(),t.buffer=le.tampon.motor,t.loop=!0,t.connect(e),t.start();else{let n=le.ac.createOscillator(),i=le.ac.createOscillator(),r=le.ac.createBiquadFilter();n.type="sawtooth",n.frequency.value=55,i.type="sawtooth",i.frequency.value=55.8,r.type="lowpass",r.frequency.value=260,n.connect(r),i.connect(r),r.connect(e),n.start(),i.start(),t={stop:()=>{n.stop(),i.stop()},playbackRate:null}}le.motor={kaynak:t,g:e}}function Sa(){if(le.motorIstek=!1,!le.motor)return;try{le.motor.kaynak.stop()}catch(e){}le.motor=null}var Ad=We("sahne"),Ni=new Us({canvas:Ad,antialias:!1,powerPreference:"high-performance"});Ni.outputColorSpace=bs;var Rt=new Ds,kt=new Ct(62,1.7777777777777777,0.1,600),ma=1;function po(){let e=window.innerWidth||960,t=window.innerHeight||540;Ni.setPixelRatio(Math.min(window.devicePixelRatio||1,1)*ma),Ni.setSize(e,t,!1),kt.aspect=e/t,kt.updateProjectionMatrix()}window.addEventListener("resize",po);po();var ao=new Js(8952319,2232627,1.1);Rt.add(ao);var Zc=new Qs(16777215,2.2);Zc.position.set(4,6,5);Rt.add(Zc);Rt.fog=new sa(8,90,230);function fo(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let r=new Ns(i);return r.colorSpace=bs,r}var ba=fo(64,64,(e)=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(0.25,"rgba(255,255,255,0.8)"),t.addColorStop(0.6,"rgba(255,255,255,0.15)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});function Rd(e,t){return fo(256,128,(n,i,r)=>{let a=n.createLinearGradient(0,0,0,r);e.forEach((s,o)=>a.addColorStop(o/(e.length-1),s)),n.fillStyle=a,n.fillRect(0,0,i,r);for(let s=0;s<(t?40:160);s++)if(n.fillStyle="rgba("+(Math.random()>0.5?"255,255,255":"0,0,0")+","+_e(0.03,0.12)+")",t)n.fillRect(0,_e(0,r),i,_e(2,9));else n.beginPath(),n.arc(_e(0,i),_e(0,r),_e(2,14),0,Math.PI*2),n.fill()})}function Cd(e){return fo(128,128,(t)=>{for(let i=0;i<26;i++){let r=_e(44,84),a=_e(44,84),s=_e(10,30),o=t.createRadialGradient(r,a,0,r,a,s);o.addColorStop(0,e.replace("A","0.22")),o.addColorStop(1,e.replace("A","0")),t.fillStyle=o,t.fillRect(0,0,128,128)}let n=t.createRadialGradient(64,64,20,64,64,64);n.addColorStop(0,"rgba(0,0,0,1)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.globalCompositeOperation="destination-in",t.fillStyle=n,t.fillRect(0,0,128,128),t.globalCompositeOperation="source-over"})}var mo=700,go=new et,yn=new Float32Array(mo*3);for(let e=0;e<mo;e++)yn[e*3]=_e(-70,70),yn[e*3+1]=_e(-45,45),yn[e*3+2]=_e(-220,10);go.setAttribute("position",new Mt(yn,3));var Id=new oa(go,new or({size:0.55,map:ba,transparent:!0,depthWrite:!1,blending:Ln,color:13625087,fog:!1}));Rt.add(Id);var Li=new _t;Rt.add(Li);function vo(e){while(Li.children.length){let n=Li.children.pop();if(n.material){if(n.material.map)n.material.map.dispose();n.material.dispose()}if(n.geometry)n.geometry.dispose()}let t=new Ae(new _n(e.gezegen.boy,32,20),new ua({map:Rd(e.gezegen.renk,e.gezegen.serit),fog:!1,emissive:new Re(e.gezegen.isik||0),emissiveIntensity:0.25}));t.position.set(e.gezegen.x,e.gezegen.y,-380),Li.add(t);for(let n=0;n<6;n++){let i=new sr(new Ci({map:Cd(e.bulut[n%e.bulut.length]),transparent:!0,depthWrite:!1,blending:Ln,fog:!1,opacity:0.9}));i.position.set(_e(-220,220),_e(-110,110),_e(-420,-330));let r=_e(140,260);i.scale.set(r,r,1),Li.add(i)}Rt.fog.color.set(e.sis),Ni.setClearColor(e.sis),ao.color.set(e.isik1),ao.groundColor.set(e.isik2)}function at(e,t=0,n=0,i=!0){return new ua({color:e,emissive:t,emissiveIntensity:n,flatShading:i})}function Yt(e,t){let n=new sr(new Ci({map:ba,color:e,transparent:!0,depthWrite:!1,blending:Ln}));return n.scale.set(t,t,1),n}function Pd(){let e=new _t,t=new Ae(new Dn(0.42,2.4,6),at(15265535,2245802,0.25));t.rotation.x=-Math.PI/2,e.add(t);let n=new Ae(new It(0.5,0.35,1.3),at(10466303));n.position.set(0,0.12,0.35),e.add(n);let i=new Ae(new _n(0.26,12,8),at(6742271,2271999,0.9,!1));i.scale.set(1,0.7,1.6),i.position.set(0,0.28,-0.25),e.add(i);let r=new Ae(new It(2.8,0.08,0.9),at(5205503,1127338,0.3));r.position.set(0,-0.05,0.45),e.add(r),[-1,1].forEach((s)=>{let o=new Ae(new It(0.14,0.45,0.9),at(16729190,16720452,0.8));o.position.set(1.4*s,0.12,0.5),e.add(o);let l=new Ae(new vn(0.16,0.2,0.7,8),at(8952268));l.rotation.x=Math.PI/2,l.position.set(0.55*s,-0.05,0.95),e.add(l);let c=Yt(5623039,0.55);c.position.set(0.55*s,-0.05,1.4),e.add(c),e.userData["alev"+(s>0?"Sag":"Sol")]=c});let a=new Ae(new Nn(1.9,1),new jt({color:5614335,transparent:!0,opacity:0.25,wireframe:!0,blending:Ln,depthWrite:!1}));return a.visible=!1,e.add(a),e.userData.kalkan=a,e}function Ld(e,t){let n=new _t,{ana:i,isik:r}=t;if(e==="avci"){let a=new Ae(new Ii(0.8,0),at(i,r,0.25));a.scale.set(1,0.45,1.4),n.add(a),[-1,1].forEach((o)=>{let l=new Ae(new It(1.1,0.06,0.5),at(i));l.position.set(0.75*o,0,0.1),l.rotation.z=0.35*o,n.add(l)});let s=Yt(r,0.9);s.position.set(0,0.15,0.6),n.add(s)}else if(e==="dalga"){let a=new Ae(new Qn(0.6,0.18,6,12),at(i,r,0.35));n.add(a);let s=new Ae(new _n(0.32,10,8),at(16777215,r,1,!1));n.add(s)}else if(e==="tank"){let a=new Ae(new It(2.2,1,2),at(i,r,0.15));n.add(a);let s=new Ae(new vn(0.35,0.35,1.6,8),at(5592422));s.rotation.x=Math.PI/2,s.position.set(0,0.2,1.1),n.add(s),[-1,1].forEach((l)=>{let c=new Ae(new It(0.4,1.4,2.4),at(i));c.position.x=1.3*l,n.add(c)});let o=Yt(r,1.4);o.position.set(0,0.6,0.9),n.add(o)}else if(e==="kamikaze"){let a=new Ae(new Dn(0.55,1.8,5),at(i,r,0.5));a.rotation.x=Math.PI/2,n.add(a);let s=Yt(16755251,1.2);s.position.z=-1,n.add(s)}else if(e==="mayin"){let a=new Ae(new Nn(0.7,0),at(4473941,r,0.2));n.add(a);for(let o=0;o<8;o++){let l=new Ae(new Dn(0.14,0.6,4),at(8947865)),c=new E(_e(-1,1),_e(-1,1),_e(-1,1)).normalize();l.position.copy(c.clone().multiplyScalar(0.8)),l.quaternion.setFromUnitVectors(new E(0,1,0),c),n.add(l)}let s=Yt(16724787,1.3);n.add(s),n.userData.yanip=s}else if(e==="kaya"){let a=new Nn(1,1),s=a.attributes.position;for(let o=0;o<s.count;o++){let l=new E().fromBufferAttribute(s,o);l.multiplyScalar(_e(0.75,1.2)),s.setXYZ(o,l.x,l.y,l.z)}a.computeVertexNormals(),n.add(new Ae(a,at(t.kaya||8022618,t.kayaIsik||0,0.2)))}return n}function Ud(e){let t=new _t,n=pr[e].renk,i=new Ae(new Ii(0.75,0),at(n,n,0.9));t.add(i);let r=new Ae(new Qn(1,0.07,6,20),new jt({color:16777215}));t.add(r),t.userData.halka=r;let a=Yt(n,3.2);return t.add(a),t}var pr={cift:{ad:"Çift atış",renk:16765498},yayilim:{ad:"Yayılan atış",renk:4521847},fuze:{ad:"Güdümlü füze",renk:16730698},kalkan:{ad:"Kalkan",renk:4892927},can:{ad:"Ek can",renk:16737996},bomba:{ad:"Bomba",renk:16777215}},va={avci:{can:2,hiz:18,r:1.1,puan:100,ates:2.4},dalga:{can:1,hiz:22,r:1,puan:80},tank:{can:9,hiz:10,r:1.9,puan:300,ates:1.7,yayilim:3},kamikaze:{can:2,hiz:30,r:1,puan:150},mayin:{can:3,hiz:13,r:1.2,puan:120},kaya:{can:4,hiz:15,r:1.5,puan:50}},ni=[{ad:"Göktaşı Kuşağı",muzik:"muzik_1",sure:105,sis:460050,isik1:10070783,isik2:3351057,gezegen:{renk:["#c98a4a","#8a5a33","#5a3a22"],boy:90,x:150,y:40,serit:!0},bulut:["rgba(255,160,90,A)","rgba(140,90,255,A)"],renk:{ana:13647936,isik:16737860,kaya:9074016},turler:{kaya:6,avci:3,dalga:2},siklik:1.25,boss:"tas"},{ad:"Buz Gezegeni Yörüngesi",muzik:"muzik_2",sure:115,sis:266268,isik1:11462911,isik2:1127253,gezegen:{renk:["#e8fbff","#8fd3ff","#3a7fbf"],boy:110,x:-160,y:30,serit:!1,isik:1127253},bulut:["rgba(120,220,255,A)","rgba(180,200,255,A)"],renk:{ana:3837920,isik:6745855,kaya:12577023,kayaIsik:2254506},turler:{avci:3,dalga:3,mayin:2,kaya:2},siklik:1.15,boss:"buz"},{ad:"Uzaylı Kovanı",muzik:"muzik_3",sure:120,sis:397832,isik1:11992986,isik2:2241297,gezegen:{renk:["#a6ff5a","#4a9a2a","#1a3a12"],boy:100,x:120,y:-50,serit:!1,isik:1127168},bulut:["rgba(140,255,90,A)","rgba(255,230,80,A)"],renk:{ana:6998826,isik:16772676,kaya:5925434},turler:{dalga:4,kamikaze:3,avci:2},siklik:1.05,boss:"kovan"},{ad:"Ateş Bulutsusu",muzik:"muzik_4",sure:125,sis:1443332,isik1:16756858,isik2:4460800,gezegen:{renk:["#fff2a0","#ff8a2a","#a01a0a"],boy:120,x:-140,y:-30,serit:!0,isik:6689024},bulut:["rgba(255,120,40,A)","rgba(255,60,90,A)"],renk:{ana:16738842,isik:16768307,kaya:6957594,kayaIsik:16724736},turler:{tank:2,avci:3,kamikaze:2,mayin:2,kaya:1},siklik:1,boss:"alev"},{ad:"Kara Delik",muzik:"muzik_5",sure:130,sis:524820,isik1:13672703,isik2:2228275,gezegen:{renk:["#000000","#2a0a4a","#000000"],boy:95,x:0,y:55,serit:!0,isik:6689194},bulut:["rgba(180,80,255,A)","rgba(80,120,255,A)","rgba(255,80,200,A)"],renk:{ana:10107647,isik:16738047,kaya:3811914,kayaIsik:7807692},turler:{avci:3,dalga:3,tank:2,kamikaze:3,mayin:2,kaya:1},siklik:0.9,boss:"goz"}],Kc={tas:{ad:"Taş Muhafız",can:60,renk:9075306,isik:16742195,parca:2,saldirilar:["yayilim","kaya","yayilim"],hiz:1},buz:{ad:"Buz Ejderi",can:80,renk:10476799,isik:3394815,parca:3,saldirilar:["halka","nisan","yayilim"],hiz:1.1},kovan:{ad:"Kovan Kraliçesi",can:95,renk:6988330,isik:16772659,parca:4,saldirilar:["cagir","yayilim","halka"],hiz:1},alev:{ad:"Alev Çekirdeği",can:110,renk:13386769,isik:16763938,parca:4,saldirilar:["lazer","halka","nisan"],hiz:1.2},goz:{ad:"Karanlık Göz",can:140,renk:3807834,isik:16729343,parca:6,saldirilar:["lazer","cagir","halka","nisan","yayilim"],hiz:1.3}},ei=1.7;function Dd(e){let t=new _t,n=new _t;t.add(n);let i=new Ae(new Nn(3.2,1),at(e.renk,e.isik,0.15));n.add(i);let r=new Ae(new Qn(4.6,0.35,8,28),at(5592422,e.isik,0.3));n.add(r),t.userData.halka=r;let a=new Ae(new _n(1.1,16,12),at(16777215,e.isik,1.2,!1));a.position.z=2.6,t.add(a);let s=Yt(e.isik,5);s.position.z=2.8,t.add(s),t.userData.cekirdek=a,t.userData.cekirdekParilti=s;let o=[];for(let l=0;l<e.parca;l++){let c=l/e.parca*Math.PI*2+Math.PI/e.parca,h=new _t,d=new Ae(new lr(1,0),at(e.renk,e.isik,0.4));h.add(d);let u=new Ae(new vn(0.22,0.3,1.4,6),at(4473941));u.rotation.x=Math.PI/2,u.position.z=0.9,h.add(u);let f=Yt(e.isik,1.8);f.position.z=1.4,h.add(f),h.position.set(Math.cos(c)*4.6,Math.sin(c)*4.6,0.8),t.add(h),o.push({grup:h,a:c})}return{grup:t,parcalar:o}}var Nd=new It(0.12,0.12,2.2),$c=new jt({color:9434367}),kd=new jt({color:16773754}),zd=new Dn(0.15,0.8,6),Od=new jt({color:16742229});function Ta(e,t){let n=[];for(let i=0;i<t;i++){let r=e();r.aktif=!1,r.nesne.visible=!1,Rt.add(r.nesne),n.push(r)}return{liste:n,al(){for(let i of n)if(!i.aktif)return i.aktif=!0,i.nesne.visible=!0,i;return null},birak(i){i.aktif=!1,i.nesne.visible=!1},hepsiniBirak(){for(let i of n)i.aktif=!1,i.nesne.visible=!1}}}var ur=Ta(()=>{let e=new _t,t=new Ae(Nd,$c);e.add(t);let n=Yt(5627391,0.9);return e.add(n),{nesne:e,govde:t,par:n}},90),_a=Ta(()=>{let e=new _t,t=new Ae(zd,Od);t.rotation.x=-Math.PI/2,e.add(t);let n=Yt(16746564,1.3);return n.position.z=0.5,e.add(n),{nesne:e}},16),Zt=Ta(()=>{let e=new _t,t=new Ae(new _n(0.28,8,6),new jt({color:16777215}));e.add(t);let n=Yt(16733559,1.6);return e.add(n),{nesne:e,par:n}},140),ki=900,fr=new et,nn=new Float32Array(ki*3),ga=new Float32Array(ki*3);fr.setAttribute("position",new Mt(nn,3));fr.setAttribute("color",new Mt(ga,3));var Jc=new oa(fr,new or({size:0.9,map:ba,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ln}));Jc.frustumCulled=!1;Rt.add(Jc);var Ea=[];for(let e=0;e<ki;e++)Ea.push({omur:0,ilk:1,vx:0,vy:0,vz:0,r:0,g:0,b:0}),nn[e*3+2]=9999;var to=0,so=1;function rn(e,t,n,i,r,a,s=0.8,o=1){let l=new Re(r);i=Math.round(i*so);for(let c=0;c<i;c++){let h=to;to=(to+1)%ki;let d=Ea[h],u=new E(_e(-1,1),_e(-1,1),_e(-1,1)*o).normalize().multiplyScalar(a*_e(0.3,1));d.vx=u.x,d.vy=u.y,d.vz=u.z,d.omur=d.ilk=s*_e(0.6,1.2),d.r=l.r,d.g=l.g,d.b=l.b,nn[h*3]=e,nn[h*3+1]=t,nn[h*3+2]=n}}function Fd(e){for(let t=0;t<ki;t++){let n=Ea[t];if(n.omur<=0)continue;n.omur-=e;let i=Math.max(0,n.omur/n.ilk);if(nn[t*3]+=n.vx*e,nn[t*3+1]+=n.vy*e,nn[t*3+2]+=n.vz*e,n.vx*=0.97,n.vy*=0.97,n.vz*=0.97,ga[t*3]=n.r*i,ga[t*3+1]=n.g*i,ga[t*3+2]=n.b*i,n.omur<=0)nn[t*3+2]=9999}fr.attributes.position.needsUpdate=!0,fr.attributes.color.needsUpdate=!0}var ya=Ta(()=>({nesne:new sr(new Ci({map:ba,transparent:!0,depthWrite:!1,blending:Ln})),t:0,sure:0.5,boy:4}),20);function gr(e,t,n,i,r,a=40){let s=ya.al();if(s)s.nesne.position.set(e,t,n),s.t=0,s.sure=0.35+i*0.06,s.boy=i,s.nesne.material.color.set(r),s.nesne.material.opacity=1,s.nesne.scale.set(0.1,0.1,1);rn(e,t,n,a,r,6+i*2.5,0.7+i*0.06),rn(e,t,n,a*0.5,16777215,3+i,0.4)}var zi="menu",S=null,wt=Pd();wt.scale.setScalar(0.62);wt.visible=!1;Rt.add(wt);var At=new _t;Rt.add(At);function Bd(e){return e==="kucuk"?{can:7,bomba:4,mermiHiz:15,atesCarpan:0.55,dusmanCan:0.7,siklik:1.45,kutuIhtimal:0.2,nisan:!0,bossCan:0.6,saldiriBekle:1.5,cekim:9,yaricapEk:0.5,dokunulmaz:3}:{can:4,bomba:3,mermiHiz:24,atesCarpan:1,dusmanCan:1,siklik:1,kutuIhtimal:0.12,nisan:!1,bossCan:1,saldiriBekle:1,cekim:5,yaricapEk:0.15,dokunulmaz:2.2}}function ii(e,t,n=!1){Qc();let i=Bd(e);S={profil:e,z:i,sonsuz:n,bolumNo:n?1:t,b:ni[n?0:t-1],can:i.can,bomba:i.bomba,puan:0,vurulma:0,gemi:{x:0,y:-0.5,vx:0,vy:0,dokunulmaz:2,kalkan:0},silah:"tek",silahSeviye:1,fuze:0,atesSayac:0,fuzeSayac:0,t:0,dogmaSayac:2.5,dizilisSayac:9,kutuSayac:18,dusmanlar:[],kutular:[],boss:null,bossGeldi:!1,lazerler:[],bitti:!1,durdu:!1,sarsinti:0,hiz:1,sonsuzSeviye:1,sonsuzBossSayac:95,yakinUyari:0,durumSayac:0},vo(S.b),wt.visible=!0,wt.position.set(0,-0.5,0),zi="oyun",ih(),We("hud").style.display="flex",We("ilerleme").style.display=n?"none":"block",xn(),mr(S.b.muzik),uo();let r=n?"Sonsuz mod":"Bölüm "+S.bolumNo+": "+S.b.ad;vr(n?"SONSUZ MOD":"BÖLÜM "+S.bolumNo,n?"Ne kadar dayanabilirsin?":S.b.ad,3),tt(r+". Yön tuşlarıyla gemiyi yönet, ateş kendiliğinden. Tamam tuşu bomba atar. "+S.can+" canın, "+S.bomba+" bomban var.",!0,!0)}function Qc(){for(let e of S?S.dusmanlar:[])At.remove(e.grup);for(let e of S?S.kutular:[])At.remove(e.grup);if(S&&S.boss)At.remove(S.boss.grup);if(S)for(let e of S.lazerler)Rt.remove(e.mesh);while(At.children.length)At.remove(At.children[0]);ur.hepsiniBirak(),Zt.hepsiniBirak(),_a.hepsiniBirak(),ya.hepsiniBirak();for(let e=0;e<ki;e++)Ea[e].omur=0,nn[e*3+2]=9999;We("bossBar").style.display="none"}function kn(e,t,n,i,r={}){let a=va[e],s=S.b,o=Ld(e,s.renk);if(e==="kaya"){let h=r.boy||_e(0.9,1.7);o.scale.setScalar(h),r.boy=h}o.position.set(t,n,i),At.add(o);let l=Math.max(1,Math.round(a.can*S.z.dusmanCan*(r.boy?r.boy:1)*(S.sonsuz?1+S.sonsuzSeviye*0.15:1))),c={tur:e,grup:o,x:t,y:n,z:i,can:l,maxCan:l,r:a.r*(r.boy||1),hiz:a.hiz*(r.hizCarpan||1)*S.hiz,t:_e(0,6),atesSayac:a.ates?_e(1,a.ates/S.z.atesCarpan):0,ox:t,oy:n,dalgaGenlik:r.genlik||0,dalgaHiz:r.dalgaHiz||2,donus:new E(_e(-1,1),_e(-1,1),_e(-1,1)),hedefKilit:!1,vurulduSayac:0};if(S.dusmanlar.push(c),S.dusmanlar.length<6||Math.random()<0.3)Fe("gelis",{vol:0.6,konum:{x:t,y:n,z:Math.max(i,-60)}});return c}function Hd(){let e=Xc(S.b.turler),t=_e(-7,7),n=_e(-4,4);kn(e,t,n,-170)}function Vd(){let e=Math.random()<0.6?"dalga":"avci",t=Sd(0,3),n=-170;if(t===0)for(let i=0;i<5;i++)kn(e,-6+i*3,_e(-2,2),-170-i*4);else if(t===1)for(let i=0;i<5;i++)kn(e,(i-2)*2.6,Math.abs(i-2)*1.4-1,-170-Math.abs(i-2)*5);else if(t===2){let i=_e(-2,2);for(let r=0;r<6;r++)kn("dalga",0,i,-170-r*6,{genlik:5,dalgaHiz:1.6})}else for(let i=0;i<6;i++){let r=i/6*Math.PI*2;kn(e,Math.cos(r)*4,Math.sin(r)*2.6,-170)}}function eh(e,t,n,i){if(!i){let a={cift:3,yayilim:2,fuze:2,kalkan:2,bomba:1.5,can:S.can<3?2:0.8};if(S.silah==="yayilim")a.yayilim=0.6;i=Xc(a)}let r=Ud(i);r.position.set(e,t,n),At.add(r),S.kutular.push({tur:i,grup:r,x:e,y:t,z:n})}function Gd(e){let t=S.gemi;if(S.atesSayac-=e,S.atesSayac<=0){S.atesSayac=S.profil==="kucuk"?0.15:0.17;let n=S.silah==="tek"?[[0,0]]:S.silah==="cift"?[[-0.55,0],[0.55,0]]:S.silahSeviye>=2?[[0,0],[-0.3,-0.12],[0.3,0.12],[-0.6,-0.24],[0.6,0.24]]:[[0,0],[-0.3,-0.12],[0.3,0.12]];for(let[i,r]of n){let a=ur.al();if(!a)break;a.x=t.x+i,a.y=t.y,a.z=-1.4,a.vx=r*30,a.vy=0,a.guclu=S.silah!=="tek",a.govde.material=a.guclu?kd:$c,a.par.material.color.set(a.guclu?16769126:5627391),a.nesne.position.set(a.x,a.y,a.z)}Fe(S.silah==="tek"?"lazer":"lazer_guclu",{vol:0.35,oran:_e(0.95,1.05)})}if(S.fuze>0){if(S.fuze-=e,S.fuzeSayac-=e,S.fuzeSayac<=0){S.fuzeSayac=0.9;for(let n of[-1,1]){let i=_a.al();if(!i)break;i.x=t.x+n*1.3,i.y=t.y,i.z=-0.5,i.vx=n*6,i.vy=4,i.vz=-20,i.hedef=null,i.omur=4,i.nesne.position.set(i.x,i.y,i.z)}Fe("fuze",{vol:0.5})}if(S.fuze<=0)tt("Füzeler bitti.",!1),xn()}}function Dc(e,t,n,i){let r=null,a=1/0;for(let s of S.dusmanlar){if(s.z>n||s.z<-150)continue;let o=s.x-e,l=s.y-t,c=o*o+l*l;if(i&&c>i*i)continue;let h=c+(n-s.z)*0.2;if(h<a)a=h,r=s}if(S.boss&&S.boss.hazir){let s=Zd();if(s){let o=s.x-e,l=s.y-t,c=o*o+l*l;if(!i||c<i*i*4){if(c+4<a)r=s}}}return r}function Wd(e){for(let n of ur.liste){if(!n.aktif)continue;let i=n.z;if(n.z-=95*e,S.z.nisan){let a=Dc(n.x,n.y,n.z,3.2);if(a)n.x+=Pi(a.x-n.x,-1,1)*9*e,n.y+=Pi(a.y-n.y,-1,1)*9*e}if(n.x+=n.vx*e,n.y+=n.vy*e,n.nesne.position.set(n.x,n.y,n.z),n.z<-175){ur.birak(n);continue}let r=!1;for(let a of S.dusmanlar){if(a.z>i+1||a.z<n.z-1.5)continue;let s=a.x-n.x,o=a.y-n.y,l=a.r+0.25+S.z.yaricapEk;if(s*s+o*o<l*l){lo(a,n.guclu?1.4:1),r=!0;break}}if(!r&&S.boss)r=kc(n.x,n.y,n.z,i,n.guclu?1.4:1);if(r)rn(n.x,n.y,n.z,5,11206655,5,0.25),ur.birak(n)}for(let n of _a.liste){if(!n.aktif)continue;if(n.omur-=e,!n.hedef||n.hedef.can!==void 0&&n.hedef.can<=0)n.hedef=Dc(n.x,n.y,n.z,0);if(n.hedef){let r=n.hedef.x,a=n.hedef.y,s=n.hedef.z,o=new E(r-n.x,a-n.y,s-n.z).normalize().multiplyScalar(48);n.vx+=(o.x-n.vx)*4*e,n.vy+=(o.y-n.vy)*4*e,n.vz+=(o.z-n.vz)*4*e}else n.vz-=30*e;if(n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.nesne.position.set(n.x,n.y,n.z),n.nesne.lookAt(n.x+n.vx,n.y+n.vy,n.z+n.vz),Math.random()<0.6)rn(n.x,n.y,n.z,1,16750933,1,0.35);let i=!1;for(let r of S.dusmanlar){let a=r.x-n.x,s=r.y-n.y,o=r.z-n.z,l=r.r+0.6;if(a*a+s*s+o*o<l*l){lo(r,3),i=!0;break}}if(!i&&S.boss)i=kc(n.x,n.y,n.z,n.z+1,3);if(i)gr(n.x,n.y,n.z,2,16746564,18),Fe("patlama_kucuk",{vol:0.6,konum:n});if(i||n.omur<=0||n.z<-180)_a.birak(n)}let t=S.gemi;for(let n of Zt.liste){if(!n.aktif)continue;let i=n.z;if(n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.nesne.position.set(n.x,n.y,n.z),n.z>8||Math.abs(n.x)>40||Math.abs(n.y)>30){Zt.birak(n);continue}if(i<0.6&&n.z>=-0.6||i<=0&&n.z>=0){let r=n.x-t.x,a=n.y-t.y;if(r*r+a*a<0.5625){Zt.birak(n),yo();continue}if(r*r+a*a<4.840000000000001&&!n.yakinSes)n.yakinSes=!0}}}function oo(e,t,n,i,r=16733559,a=1,s=0){let o=S.gemi;for(let l=0;l<a;l++){let c=Zt.al();if(!c)return;c.x=e.x,c.y=e.y,c.z=e.z+1;let h=a>1?(l-(a-1)/2)*s:0,d=new E((t===void 0?o.x:t)+h-c.x,(n===void 0?o.y:n)-c.y,-c.z).normalize().multiplyScalar(i);c.vx=d.x,c.vy=d.y,c.vz=d.z,c.yakinSes=!1,c.par.material.color.set(r),c.nesne.position.set(c.x,c.y,c.z)}}function lo(e,t){if(e.can-=t,e.vurulduSayac=0.08,e.can<=0)co(e,!0);else Fe("isabet",{vol:0.35,konum:e})}function co(e,t){let n=S.dusmanlar.indexOf(e);if(n<0)return;S.dusmanlar.splice(n,1),At.remove(e.grup);let i=e.tur==="kaya"?S.b.renk.kaya||11176038:S.b.renk.isik,r=e.tur==="tank"||e.tur==="kaya"&&e.r>2;if(gr(e.x,e.y,e.z,r?5:3,i,r?70:40),Fe(e.tur==="kaya"?"kaya_kirilma":r?"patlama_buyuk":"patlama_kucuk",{vol:0.8,konum:e,oran:_e(0.9,1.1)}),!t)return;if(S.puan+=va[e.tur].puan,e.tur==="mayin")for(let a=0;a<6;a++){let s=a/6*Math.PI*2;_o(e,Math.cos(s)*6,Math.sin(s)*6,10)}if(e.tur==="kaya"&&e.r>1.9)for(let a=0;a<2;a++)kn("kaya",e.x+(a?1:-1),e.y+_e(-0.5,0.5),e.z,{boy:0.8});if(Math.random()<S.z.kutuIhtimal*(e.tur==="tank"?3:1))eh(e.x,e.y,e.z);xn()}function _o(e,t,n,i){let r=Zt.al();if(!r)return;r.x=e.x,r.y=e.y,r.z=e.z,r.vx=t,r.vy=n,r.vz=i,r.par.material.color.set(16724787),r.nesne.position.set(r.x,r.y,r.z)}function Xd(e){let t=S.gemi;for(let n=S.dusmanlar.length-1;n>=0;n--){let i=S.dusmanlar[n];if(i.t+=e,i.z+=i.hiz*e,i.tur==="dalga"){let a=i.dalgaGenlik||2.5;i.x=i.ox+Math.sin(i.t*i.dalgaHiz)*a,i.y=i.oy+Math.cos(i.t*i.dalgaHiz*0.7)*1.2,i.grup.rotation.z+=e*4}else if(i.tur==="avci")i.x=i.ox+Math.sin(i.t*1.3)*1.5,i.grup.rotation.z=Math.sin(i.t*1.3)*0.5;else if(i.tur==="kamikaze"){if(i.z>-70&&!i.hedefKilit)i.hedefKilit=!0,i.hx=t.x,i.hy=t.y,Fe("gelis",{vol:0.9,konum:i,oran:1.4});if(i.hedefKilit)i.x+=(i.hx-i.x)*1.6*e,i.y+=(i.hy-i.y)*1.6*e,i.hiz=Math.min(i.hiz+30*e,55*S.hiz);i.grup.rotation.z+=e*6}else if(i.tur==="mayin"){if(i.grup.rotation.y+=e,i.grup.rotation.x+=e*0.6,i.grup.userData.yanip)i.grup.userData.yanip.material.opacity=0.4+0.6*(Math.sin(i.t*8)>0?1:0);if(i.z>-3&&i.z<3){let a=i.x-t.x,s=i.y-t.y;if(a*a+s*s<9){co(i,!1);for(let o=0;o<8;o++){let l=o/8*Math.PI*2;_o(i,Math.cos(l)*5,Math.sin(l)*5,6)}continue}}}else if(i.tur==="kaya")i.grup.rotation.x+=i.donus.x*e,i.grup.rotation.y+=i.donus.y*e;else if(i.tur==="tank")i.x+=(t.x-i.x)*0.15*e;if(i.grup.position.set(i.x,i.y,i.z),i.vurulduSayac>0)i.vurulduSayac-=e,i.grup.scale.setScalar((i.tur==="kaya"?1:1)*(1+i.vurulduSayac*1.5)*(i.tur==="kaya"?i.r/va.kaya.r:1));else if(i.tur!=="kaya")i.grup.scale.setScalar(1);let r=va[i.tur];if(r.ates&&i.z>-110&&i.z<-18){if(i.atesSayac-=e,i.atesSayac<=0)i.atesSayac=r.ates/S.z.atesCarpan*_e(0.8,1.3),oo(i,void 0,void 0,S.z.mermiHiz*(S.sonsuz?1+S.sonsuzSeviye*0.05:1),S.b.renk.isik,r.yayilim||1,1.6),Fe("dusman_ates",{vol:0.5,konum:i})}if(i.z>-1.2&&i.z<1.2){let a=i.x-t.x,s=i.y-t.y,o=i.r*0.8+0.7;if(a*a+s*s<o*o){co(i,!1),yo();continue}}if(i.z>8)S.dusmanlar.splice(n,1),At.remove(i.grup)}}function jd(e){let t=S.gemi;for(let n=S.kutular.length-1;n>=0;n--){let i=S.kutular[n];if(i.z+=14*e*S.hiz,i.z>-25){let r=t.x-i.x,a=t.y-i.y;if(Math.sqrt(r*r+a*a)<S.z.cekim)i.x+=r*2.5*e,i.y+=a*2.5*e}if(i.grup.position.set(i.x,i.y,i.z),i.grup.rotation.y+=e*2,i.grup.userData.halka)i.grup.userData.halka.rotation.x+=e*3;if(i.z>-1.5&&i.z<1.5){let r=i.x-t.x,a=i.y-t.y;if(r*r+a*a<5.76){qd(i.tur),S.kutular.splice(n,1),At.remove(i.grup);continue}}if(i.z>8)S.kutular.splice(n,1),At.remove(i.grup)}}function qd(e){let t=pr[e].ad;if(e==="cift"){if(S.silah==="cift"||S.silah==="yayilim")S.silahSeviye=2;if(S.silah!=="yayilim")S.silah="cift"}else if(e==="yayilim"){if(S.silah==="yayilim")S.silahSeviye=2;S.silah="yayilim"}else if(e==="fuze")S.fuze=Math.max(S.fuze,0)+14;else if(e==="kalkan")S.gemi.kalkan=12,Fe("kalkan",{vol:0.8});else if(e==="can")S.can++,Fe("can",{vol:0.9});else if(e==="bomba")S.bomba++;if(e!=="can"&&e!=="kalkan")Fe("guc",{vol:0.9});S.puan+=50,rn(S.gemi.x,S.gemi.y,0,30,pr[e].renk,6,0.6),vr(t.toUpperCase()+"!","",1.3,!0),tt(t+(e==="can"?". "+S.can+" canın var.":"!"),!0),xn()}function yo(){let e=S.gemi;if(e.dokunulmaz>0)return;if(e.kalkan>0){if(e.kalkan=Math.max(0,e.kalkan-4),Fe("kalkan_vurus",{vol:0.9}),rn(e.x,e.y,0,25,6732799,7,0.5),e.dokunulmaz=0.6,e.kalkan<=0)tt("Kalkan kırıldı!",!0);return}if(S.can--,S.vurulma++,S.sarsinti=0.6,xo("#ff3355",0.55),gr(e.x,e.y,0,4,16737860,60),Fe("vuruldu",{vol:1}),e.dokunulmaz=S.z.dokunulmaz,S.silahSeviye>1)S.silahSeviye=1;else S.silah="tek";if(S.can<=0){xn(),rp();return}tt("Vuruldun! "+(S.can===1?"Son canın kaldı, dikkat!":S.can+" can kaldı."),!0),xn()}function Yd(){if(!S||S.bomba<=0){if(S)tt("Bomba kalmadı.",!0);Fe("menu_sec");return}S.bomba--,xo("#ffffff",0.8),S.sarsinti=0.8,Fe("bomba",{vol:1});for(let e of Zt.liste)if(e.aktif)rn(e.x,e.y,e.z,3,16777130,3,0.4),Zt.birak(e);for(let e of S.dusmanlar.slice())if(e.z>-150)lo(e,12);if(S.boss&&S.boss.hazir)xa(S.z.nisan?10:6,null);for(let e of S.lazerler)e.t=99;tt("Bomba! "+S.bomba+" bomba kaldı.",!0),xn()}function Nc(e){let t=Kc[e],n=Dd(t),i=Math.round(t.can*S.z.bossCan*(S.sonsuz?1+S.sonsuzSeviye*0.25:1)),r=Math.max(3,Math.round(i*0.12)),a={anahtar:e,tanim:t,grup:n.grup,x:0,y:1.5,z:-190,hazir:!1,cekirdekCan:i-r*t.parca,cekirdekMax:i-r*t.parca,parcalar:n.parcalar.map((s)=>({...s,can:r,max:r,olu:!1})),toplamMax:i,t:0,saldiriSayac:3,saldiriNo:0,faz:1,vurulduSayac:0,soyleSayac:0};if(n.grup.position.set(a.x,a.y,a.z),n.grup.scale.setScalar(ei),At.add(n.grup),S.boss=a,We("bossBar").style.display="block",We("bossAd").textContent=t.ad,We("ilerleme").style.display="none",Fe("siren",{vol:0.9}),setTimeout(()=>Fe("boss_kukreme",{vol:1}),1800),!S.sonsuz)mr("muzik_boss");vr("DİKKAT!",t.ad+" geliyor!",3),tt("Dikkat! "+t.ad+" geliyor! Önce çevresindeki "+t.parca+" topu vur, sonra ortadaki parlayan çekirdeği.",!0,!0),nh()}function th(e){return Math.max(0,e.cekirdekCan)+e.parcalar.reduce((t,n)=>t+Math.max(0,n.can),0)}function nh(){let e=S.boss;if(!e)return;We("bossDolu").style.width=(100*th(e)/e.toplamMax).toFixed(1)+"%"}function wa(e,t){let n=new E;return t.grup.getWorldPosition(n),n}function Zd(){let e=S.boss;if(!e||!e.hazir)return null;let t=e.parcalar.filter((i)=>!i.olu);if(t.length){let i=null,r=1/0;for(let a of t){let s=wa(e,a),o=(s.x-S.gemi.x)**2+(s.y-S.gemi.y)**2;if(o<r)r=o,i=s}return i?{x:i.x,y:i.y,z:i.z}:null}let n=new E;return e.grup.userData.cekirdek.getWorldPosition(n),{x:n.x,y:n.y,z:n.z}}function kc(e,t,n,i,r){let a=S.boss;if(!a||!a.hazir)return!1;let s=a.z;if(n>s+4||i<s-4)return!1;let o=!1;for(let l of a.parcalar){if(l.olu)continue;let c=wa(a,l),h=1.6*ei+S.z.yaricapEk;if((c.x-e)**2+(c.y-t)**2<h*h){xa(r,l),o=!0;break}}if(!o){let l=new E;a.grup.userData.cekirdek.getWorldPosition(l);let c=a.parcalar.every((d)=>d.olu),h=1.8*ei+S.z.yaricapEk;if((l.x-e)**2+(l.y-t)**2<h*h){if(c)xa(r,null);else Fe("kalkan_vurus",{vol:0.25,konum:l,oran:1.5});o=!0}else if((a.x-e)**2+(a.y-t)**2<16*ei*ei)Fe("isabet",{vol:0.15,konum:a,oran:0.6}),o=!0}return o}function xa(e,t){let n=S.boss;if(t){if(t.can-=e,Fe("isabet",{vol:0.4,konum:n}),t.can<=0&&!t.olu){t.olu=!0;let i=wa(n,t);gr(i.x,i.y,i.z,6,n.tanim.isik,80),Fe("patlama_buyuk",{vol:1,konum:i}),t.grup.visible=!1,S.puan+=500,S.sarsinti=0.4;let r=n.parcalar.filter((a)=>!a.olu).length;if(r===0)n.faz=2,Fe("boss_kukreme",{vol:1,oran:1.2}),tt("Bütün toplar yok! Şimdi ortadaki parlayan çekirdeği vur!",!0,!0),vr("ÇEKİRDEK AÇIK!","",2);else tt(r+" top kaldı.",!0)}}else{if(!n.parcalar.every((r)=>r.olu)){for(let r of n.parcalar)if(!r.olu)xa(e/2,r);return}if(n.cekirdekCan-=e,n.vurulduSayac=0.08,Fe("isabet",{vol:0.5,konum:n,oran:0.8}),n.cekirdekCan<=0)Kd()}nh(),xn()}function Kd(){let e=S.boss;S.puan+=5000;for(let t=0;t<8;t++)setTimeout(()=>{if(!S)return;gr(e.x+_e(-5,5),e.y+_e(-4,4),e.z+_e(-2,2),7,t%2?e.tanim.isik:16777215,90),Fe("patlama_buyuk",{vol:0.8,konum:e})},t*180);setTimeout(()=>{if(!S)return;xo("#ffffff",1),Fe("patlama_boss",{vol:1}),S.sarsinti=1.2,At.remove(e.grup)},1500);for(let t of Zt.liste)if(t.aktif)Zt.birak(t);for(let t of S.lazerler)t.t=99;if(S.boss=null,We("bossBar").style.display="none",tt(e.tanim.ad+" yok edildi!",!0,!0),S.sonsuz)setTimeout(()=>{if(!S)return;S.sonsuzSeviye++,S.hiz=Math.min(1.8,1+S.sonsuzSeviye*0.08),S.sonsuzBossSayac=95,np(),vr("SEVİYE "+S.sonsuzSeviye,"Daha hızlı!",2.5),tt("Sonsuz mod seviye "+S.sonsuzSeviye+". Daha hızlı!",!0)},3200);else setTimeout(()=>ip(),3600)}function $d(e){let t=S.boss;if(!t)return;t.t+=e;let n=t.grup;if(!t.hazir){if(t.z+=28*e,t.z>=-42)t.z=-42,t.hazir=!0}else{let r=t.tanim.hiz*(t.faz===2?1.4:1);t.x=Math.sin(t.t*0.45*r)*4.5,t.y=1+Math.sin(t.t*0.7*r)*2}if(n.position.set(t.x,t.y,t.z),n.rotation.z+=e*(t.faz===2?0.9:0.35),n.userData.halka)n.userData.halka.rotation.x=Math.sin(t.t)*0.4;let i=n.userData.cekirdekParilti;if(i){let a=t.parcalar.every((s)=>s.olu)?6+Math.sin(t.t*10)*1.5:3;i.scale.set(a,a,1)}if(t.vurulduSayac>0)t.vurulduSayac-=e,n.scale.setScalar(ei*(1+t.vurulduSayac*0.4));else n.scale.setScalar(ei);if(!t.hazir)return;if(t.saldiriSayac-=e,t.saldiriSayac<=0){let r=t.tanim.saldirilar,a=r[t.saldiriNo%r.length];t.saldiriNo++,Jd(t,a),t.saldiriSayac=(t.faz===2?2.2:3)*S.z.saldiriBekle}}function Jd(e,t){let n=S.z.mermiHiz*0.9,i=e.tanim.isik,r=e.parcalar.filter((s)=>!s.olu).map((s)=>wa(e,s));if(!r.length){let s=new E;e.grup.userData.cekirdek.getWorldPosition(s),r.push(s)}let a=S.profil==="kucuk";if(t==="yayilim"){for(let s of r.slice(0,a?2:4))oo({x:s.x,y:s.y,z:s.z},void 0,void 0,n,i,a?3:5,1.8);Fe("dusman_ates",{vol:0.9,konum:e,oran:0.7})}else if(t==="nisan")for(let s=0;s<(a?2:4);s++)setTimeout(()=>{if(S&&S.boss===e)oo({x:e.x,y:e.y,z:e.z+3},void 0,void 0,n*1.3,16777215),Fe("dusman_ates",{vol:0.8,konum:e,oran:1.3})},s*260);else if(t==="halka"){let s=a?10:16;for(let o=0;o<s;o++){let l=o/s*Math.PI*2+e.t;_o({x:e.x,y:e.y,z:e.z+2},Math.cos(l)*4,Math.sin(l)*4,n*0.75)}Fe("dusman_ates",{vol:1,konum:e,oran:0.5})}else if(t==="kaya")for(let s=0;s<(a?3:5);s++)kn("kaya",e.x+_e(-6,6),e.y+_e(-3,3),e.z+3,{boy:_e(0.8,1.3),hizCarpan:1.5});else if(t==="cagir"){for(let s=0;s<(a?3:5);s++)kn(s%2?"dalga":"avci",e.x+_e(-5,5),e.y+_e(-3,3),e.z+3);Fe("boss_kukreme",{vol:0.6,oran:1.4})}else if(t==="lazer")Qd(e)}function Qd(e){let t=S.gemi.x,n=S.gemi.y,i=Math.abs(e.z)+10,r=new vn(0.15,0.15,i,8,1,!0),a=new Ae(r,new jt({color:16720452,transparent:!0,opacity:0.35,blending:Ln,depthWrite:!1}));a.rotation.x=Math.PI/2,a.position.set(t,n,e.z/2+5),Rt.add(a),S.lazerler.push({mesh:a,x:t,y:n,t:0,uyari:S.profil==="kucuk"?1.8:1.2,sure:1,ses:!1}),Fe("lazer_uyari",{vol:0.9,konum:{x:t,y:n,z:-10}}),tt("Lazer! Kaç!",!0)}function ep(e){for(let t=S.lazerler.length-1;t>=0;t--){let n=S.lazerler[t];if(n.t+=e,n.t<n.uyari)n.mesh.material.opacity=0.25+0.25*Math.sin(n.t*30);else if(n.t<n.uyari+n.sure){if(!n.ses)n.ses=!0,Fe("lazer_isin",{vol:1,konum:{x:n.x,y:n.y,z:-10}}),n.mesh.scale.set(7,1,7),n.mesh.material.opacity=0.85,n.mesh.material.color.set(16746666);let i=n.x-S.gemi.x,r=n.y-S.gemi.y;if(i*i+r*r<1.5625)yo();if(Math.random()<0.5)rn(n.x+_e(-0.5,0.5),n.y+_e(-0.5,0.5),_e(-40,0),2,16737928,4,0.3)}else Rt.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),S.lazerler.splice(t,1)}}function tp(e){let t=S;if(t.t+=e,t.sonsuz){if(t.sonsuzBossSayac-=e,!t.boss&&t.sonsuzBossSayac<=0){let r=Object.keys(Kc);Nc(r[(t.sonsuzSeviye-1)%r.length])}}else if(We("ilerlemeDolu").style.width=Math.min(100,100*t.t/t.b.sure).toFixed(1)+"%",!t.bossGeldi&&t.t>=t.b.sure)t.bossGeldi=!0,Nc(t.b.boss);let n=!!t.boss,i=t.b.siklik*t.z.siklik*(t.sonsuz?Math.max(0.45,1-t.sonsuzSeviye*0.07):1);if(!n){if(t.dogmaSayac-=e,t.dogmaSayac<=0)t.dogmaSayac=i*_e(0.7,1.3),Hd();if(t.dizilisSayac-=e,t.dizilisSayac<=0)t.dizilisSayac=_e(11,16)*t.z.siklik,Vd();if(t.kutuSayac-=e,t.kutuSayac<=0)t.kutuSayac=_e(20,28),eh(_e(-5,5),_e(-3,3),-170)}}function np(){let e=ni[(S.sonsuzSeviye-1)%ni.length];S.b=Object.assign({},e,{turler:{avci:3,dalga:3,tank:1+S.sonsuzSeviye*0.3,kamikaze:2,mayin:2,kaya:2}}),vo(S.b),mr(e.muzik),xn()}function ip(){if(!S||S.bitti)return;S.bitti=!0,Sa(),Yc(),Fe("bolum_bitti",{vol:1});let e=Ve[S.profil],t=S.bolumNo+1;if(t>e.acik)e.acik=Math.min(t,ti+1);if(S.puan>e.rekor)e.rekor=S.puan;Ui();let n=S.vurulma===0?3:S.vurulma<=2?2:1,i="★".repeat(n)+"☆".repeat(3-n),r=S.bolumNo>=ti,a=S.puan;if(r)tt("Tebrikler! Beş bölümün hepsini bitirdin ve Karanlık Göz'ü yendin! Galaksi kurtuldu! Puanın "+a+". Sonsuz mod açıldı.",!0,!0),ri("GALAKSİ KURTULDU! "+i,"Puan: "+a+" · Sonsuz mod açıldı!",[{ad:"Sonsuz moda başla",yap:()=>ii(S.profil,1,!0)},{ad:"Ana menü",yap:zt}],zt,!0);else tt("Bölüm tamamlandı! "+n+" yıldız. Puanın "+a+".",!0,!0),ri("BÖLÜM TAMAM! "+i,S.b.ad+" · Puan: "+a,[{ad:"Sonraki bölüm: "+ni[t-1].ad,yap:()=>ii(S.profil,t)},{ad:"Ana menü",yap:zt}],zt,!0)}function rp(){if(S.bitti=!0,Sa(),Yc(),wt.visible=!1,S.sarsinti=1,setTimeout(()=>Fe("oyun_bitti",{vol:1}),700),S.sonsuz&&S.puan>Ve.sonsuzRekor)Ve.sonsuzRekor=S.puan,Ui();let e=Ve[S.profil];if(S.puan>e.rekor)e.rekor=S.puan,Ui();let t=S.profil,n=S.bolumNo,i=S.sonsuz,r=S.puan;setTimeout(()=>{tt("Oyun bitti. Puanın "+r+". Korkma, tekrar deneyebilirsin!",!0,!0),ri("OYUN BİTTİ","Puan: "+r+(i?" · Rekor: "+Ve.sonsuzRekor:""),[{ad:"Tekrar dene",yap:()=>ii(t,n,i)},{ad:"Ana menü",yap:zt}],zt,!0)},1800)}var pa=8,fa=4.6;function ap(e){let t=S.gemi,n=70,i=S.profil==="kucuk"?11:13,r=8,a=0,s=0;if(Ot.sol)a-=1;if(Ot.sag)a+=1;if(Ot.yukari)s+=1;if(Ot.asagi)s-=1;if(t.vx+=a*70*e,t.vy+=s*70*e,!a)t.vx-=t.vx*Math.min(1,8*e);if(!s)t.vy-=t.vy*Math.min(1,8*e);if(t.vx=Pi(t.vx,-i,i),t.vy=Pi(t.vy,-i,i),t.x+=t.vx*e,t.y+=t.vy*e,t.x<-pa||t.x>pa)t.x=Pi(t.x,-pa,pa),t.vx=0;if(t.y<-fa||t.y>fa)t.y=Pi(t.y,-fa,fa),t.vy=0;if(wt.position.set(t.x,t.y,0),wt.rotation.z=-t.vx*0.045,wt.rotation.x=t.vy*0.03,t.dokunulmaz>0)t.dokunulmaz-=e,wt.visible=Math.floor(t.dokunulmaz*12)%2===0;else wt.visible=!0;if(t.kalkan>0){if(t.kalkan-=e,t.kalkan<=0)tt("Kalkan bitti.",!1)}let o=wt.userData.kalkan;if(o.visible=t.kalkan>0,o.visible)o.rotation.y+=e*1.5,o.material.opacity=0.2+0.12*Math.sin(performance.now()/120)+(t.kalkan<3?0.15*Math.sin(performance.now()/50):0);let l=0.45+Math.random()*0.25;if(wt.userData.alevSag.scale.set(l,l,1),wt.userData.alevSol.scale.set(l,l,1),Math.random()<0.8)rn(t.x+0.55,t.y-0.05,1.5,1,4175615,1,0.35,0.2),rn(t.x-0.55,t.y-0.05,1.5,1,4175615,1,0.35,0.2);if(le.motor&&le.motor.kaynak.playbackRate)le.motor.kaynak.playbackRate.value=1+Math.hypot(t.vx,t.vy)*0.015}function sp(e){let t=S?S.gemi:{x:0,y:0},n=t.x*0.6,i=t.y*0.5+2.2;kt.position.x+=(n-kt.position.x)*Math.min(1,4*e),kt.position.y+=(i-kt.position.y)*Math.min(1,4*e),kt.position.z=9.5;let r=0,a=0;if(S&&S.sarsinti>0){S.sarsinti-=e;let s=S.sarsinti*0.6;r=_e(-s,s),a=_e(-s,s)}kt.position.x+=r,kt.position.y+=a,kt.lookAt(t.x*0.35,t.y*0.3,-30)}function zc(e,t){for(let n=0;n<mo;n++)if(yn[n*3+2]+=t*e,yn[n*3+2]>10)yn[n*3+2]-=230,yn[n*3]=_e(-70,70),yn[n*3+1]=_e(-45,45);go.attributes.position.needsUpdate=!0,Li.rotation.z+=e*0.005}function op(e){if(S.yakinUyari-=e,S.yakinUyari>0)return;let t=S.gemi;for(let n of Zt.liste){if(!n.aktif||n.z<-14||n.z>-2)continue;let i=n.x-t.x,r=n.y-t.y;if(i*i+r*r<2){if(S.yakinUyari=0.35,!le.ac||!Ve.efekt)return;let a=qc({x:n.x,y:n.y,z:-3});$e(a,1800,0.05,"square",0.12);return}}}function lp(){if(!S)return;let e=S.can+" can, "+S.bomba+" bomba, puan "+S.puan+". ";if(e+="Silah: "+(S.silah==="tek"?"tek atış":pr[S.silah].ad)+(S.silahSeviye>1?", güçlü":"")+". ",S.fuze>0)e+="Füze "+Math.ceil(S.fuze)+" saniye. ";if(S.gemi.kalkan>0)e+="Kalkan "+Math.ceil(S.gemi.kalkan)+" saniye. ";if(S.boss)e+=S.boss.tanim.ad+" canı yüzde "+Math.round(100*th(S.boss)/S.boss.toplamMax)+".";else if(!S.sonsuz)e+="Bölümün yüzde "+Math.min(100,Math.round(100*S.t/S.b.sure))+" kadarı geçildi.";tt(e,!0,!0)}var Oc=null;function vr(e,t,n=2,i=!1){let r=We("mesaj"),a=We("altMesaj");r.textContent=e,r.style.display="block",r.style.fontSize=i?"6vh":"8vh",a.textContent=t||"",a.style.display=t?"block":"none",clearTimeout(Oc),Oc=setTimeout(()=>{r.style.display="none",a.style.display="none"},n*1000)}var hr=0;function xo(e,t){let n=We("flas");n.style.background=e,hr=t,n.style.opacity=t}function xn(){if(!S)return;We("canlar").textContent="♥".repeat(Math.max(0,Math.min(S.can,10)))+(S.can>10?" ×"+S.can:""),We("bombalar").textContent="Bomba "+"●".repeat(Math.min(S.bomba,9));let e=S.silah==="tek"?"Tek atış":pr[S.silah].ad+(S.silahSeviye>1?" +":"");if(S.fuze>0)e+=" · Füze";if(S.gemi.kalkan>0)e+=" · Kalkan";We("silah").textContent=e,We("puan").textContent=S.puan.toLocaleString("tr-TR"),We("bolumAd").textContent=S.sonsuz?"Sonsuz · Seviye "+S.sonsuzSeviye:"Bölüm "+S.bolumNo+" · "+S.b.ad}var zn=[],Di=0,ho=null;function Aa(){return We("menu").classList.contains("goster")}function Ma(e){return typeof e.ad==="function"?e.ad():e.ad}function ri(e,t,n,i,r){if(zn=n,Di=0,ho=i||null,We("menuBaslik").textContent=e,We("menuAlt").textContent=t||"",dr(),We("menu").classList.add("goster"),We("hud").style.display="none",We("ilerleme").style.display="none",We("bossBar").style.display="none",!r)tt(e+". "+(t?t+". ":"")+Ma(zn[0]),!0,!0);else setTimeout(()=>tt(Ma(zn[0]),!1,!0),2600)}function dr(){let e=We("menuListe");e.innerHTML="",zn.forEach((t,n)=>{let i=document.createElement("div");i.className="secenek"+(n===Di?" secili":""),i.textContent=Ma(t),e.appendChild(i)})}function ih(){We("menu").classList.remove("goster")}function Fc(e){Di=(Di+e+zn.length)%zn.length,Fe("menu_sec",{vol:0.6}),dr(),tt(Ma(zn[Di]),!0,!0)}function cp(){let e=zn[Di];if(!e)return;Fe("menu_tamam",{vol:0.7}),e.yap()}function zt(){Qc(),Sa(),S=null,zi="menu",wt.visible=!1,vo(ni[4]),mr("muzik_menu");let e=Ve.kucuk.acik>ti||Ve.buyuk.acik>ti,t=[{ad:()=>"Küçük pilot · 5 yaş · "+Bc("kucuk"),yap:()=>Hc("kucuk")},{ad:()=>"Büyük pilot · 8 yaş · "+Bc("buyuk"),yap:()=>Hc("buyuk")}];if(e)t.push({ad:()=>"Sonsuz mod · Rekor "+Ve.sonsuzRekor,yap:()=>ii(Ve.buyuk.acik>ti?"buyuk":"kucuk",1,!0)});t.push({ad:"Nasıl oynanır?",yap:hp},{ad:()=>"Sesli anlatım: "+(Ve.anlatim?"Açık":"Kapalı"),yap:()=>{Ve.anlatim=!Ve.anlatim,Ui(),dr(),tt("Sesli anlatım "+(Ve.anlatim?"açık":"kapalı"),!0,!0)}},{ad:()=>"Ses efektleri: "+(Ve.efekt?"Açık":"Kapalı"),yap:()=>{Ve.efekt=!Ve.efekt,Ui(),Lc(),dr(),tt("Ses efektleri "+(Ve.efekt?"açık":"kapalı"),!0,!0)}},{ad:()=>"Müzik: "+(Ve.muzik?"Açık":"Kapalı"),yap:()=>{Ve.muzik=!Ve.muzik,Ui(),Lc(),dr(),tt("Müzik "+(Ve.muzik?"açık":"kapalı"),!0,!0)}}),ri("YILDIZ AKINCISI","Galaksiyi istilacılardan kurtar!",t,()=>bd({cik:!0}))}function Bc(e){let t=Ve[e].acik;return t>ti?"Hepsi bitti":"Bölüm "+t}function Hc(e){let t=Math.min(Ve[e].acik,ti),n=[];n.push({ad:"Devam: Bölüm "+t+" · "+ni[t-1].ad,yap:()=>ii(e,t)});for(let i=1;i<=t;i++)if(i!==t)n.push({ad:"Bölüm "+i+" · "+ni[i-1].ad,yap:()=>ii(e,i)});n.push({ad:"Geri",yap:zt}),ri(e==="kucuk"?"KÜÇÜK PİLOT":"BÜYÜK PİLOT","Rekor: "+Ve[e].rekor,n,zt)}function hp(){ri("NASIL OYNANIR?","Yön tuşlarıyla gemini yukarı, aşağı, sağa ve sola sür. Ateş kendiliğinden yapılır. "+"Renkli kutuları topla: sarı çift atış, yeşil yayılan atış, kırmızı güdümlü füze, mavi kalkan, pembe ek can, beyaz bomba. "+"Ortadaki Tamam tuşu bomba atar ve ekranı temizler. 1 tuşu durumunu söyler. Geri tuşu oyunu durdurur. "+"Her bölümün sonunda dev bir düşman gelir: önce çevresindeki topları, sonra ortadaki parlayan çekirdeği vur.",[{ad:"Anladım",yap:zt}],zt)}function rh(){if(!S||S.bitti)return;S.durdu=!0,Sa(),ri("DURAKLATILDI",(S.sonsuz?"Sonsuz mod":"Bölüm "+S.bolumNo)+" · Puan "+S.puan,[{ad:"Devam et",yap:Vc},{ad:"Bölümü baştan başlat",yap:()=>ii(S.profil,S.bolumNo,S.sonsuz)},{ad:"Ana menü",yap:zt}],Vc)}function Vc(){if(!S)return;if(ih(),S.durdu=!1,We("hud").style.display="flex",S.boss)We("bossBar").style.display="block";else if(!S.sonsuz)We("ilerleme").style.display="block";uo(),tt("Devam",!0,!0)}window.geri=()=>{if(jc(),Aa()){if(ho)Fe("menu_sec"),ho();return}if(zi==="oyun")rh()};document.addEventListener("visibilitychange",()=>{if(document.hidden&&S&&!S.bitti&&!S.durdu&&!Aa())rh()});var Ot={sol:!1,sag:!1,yukari:!1,asagi:!1},ah={sol:0,sag:0,yukari:0,asagi:0};function sh(e){let{key:t,keyCode:n}=e;if(t==="ArrowUp"||n===38||n===19)return"yukari";if(t==="ArrowDown"||n===40||n===20)return"asagi";if(t==="ArrowLeft"||n===37||n===21)return"sol";if(t==="ArrowRight"||n===39||n===22)return"sag";if(t==="Enter"||t===" "||n===13||n===23||n===66)return"tamam";if(t==="Escape"||t==="Backspace"||t==="GoBack"||n===27||n===8)return"geri";if(/^[0-9]$/.test(t))return"r"+t;if(n>=48&&n<=57)return"r"+(n-48);if(n>=96&&n<=105)return"r"+(n-96);return null}document.addEventListener("keydown",(e)=>{let t=sh(e);if(!t)return;if(e.preventDefault(),jc(),t==="geri"){if(!e.repeat)window.geri();return}if(Aa()){if(e.repeat&&t==="tamam")return;if(t==="yukari"||t==="sol")Fc(-1);else if(t==="asagi"||t==="sag")Fc(1);else if(t==="tamam")cp();return}if(zi!=="oyun"||!S||S.bitti)return;if(t in Ot){Ot[t]=!0,ah[t]=performance.now();return}if(t==="tamam"){if(!e.repeat)Yd();return}if(t==="r1")lp()},!0);document.addEventListener("keyup",(e)=>{let t=sh(e);if(t&&t in Ot)Ot[t]=!1},!0);function up(){let e=performance.now();for(let t in Ot)if(Ot[t]&&e-ah[t]>900)Ot[t]=!1}var Gc=performance.now(),no=0,io=0,ro=0;function oh(e){if(S&&zi==="oyun"&&!S.durdu&&!Aa()){if(!S.bitti)up(),ap(e),Gd(e),tp(e),Xd(e),jd(e),$d(e),ep(e),op(e);if(S)Wd(e);zc(e,S?60*S.hiz:30)}else zc(e,18);Fd(e);for(let t of ya.liste){if(!t.aktif)continue;t.t+=e;let n=t.t/t.sure,i=t.boy*(0.3+n*1.4);if(t.nesne.scale.set(i,i,1),t.nesne.material.opacity=Math.max(0,1-n),n>=1)ya.birak(t)}if(hr>0)hr=Math.max(0,hr-e*2.5),We("flas").style.opacity=hr;sp(e)}function dp(e){if(!S)return;if(no+=e,io++,ro+=e,ro<4)return;let t=io/no;if(no=0,io=0,ro=0,t<38&&ma>0.55)ma=Math.max(0.55,ma-0.15),so=Math.max(0.4,so-0.2),po()}function lh(e){let t=Math.min(0.05,Math.max(0,(e-Gc)/1000));Gc=e,oh(t),dp(t),Ni.render(Rt,kt),requestAnimationFrame(lh)}window.__oyun=()=>S;window.__ekran=()=>zi;window.__ilerle=(e,t)=>{if(oh(e),t)Ni.render(Rt,kt)};window.__tus=Ot;We("yukleniyor").style.display="none";zt();requestAnimationFrame(lh);})();
