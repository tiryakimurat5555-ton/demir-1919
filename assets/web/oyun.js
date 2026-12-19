(()=>{var Uc=1,Nc=2,Oc=0;var Ht=2;var Bc=0,Fc=1,Hc=2,Gc=3,Vc=4;var Wc=6,Xc=7;var jc=1000;var Kn=1016;var lo="srgb";var qc="srgb";class pn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,e);e.target=null}}}var Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ka=Math.PI/180,to=180/Math.PI;function Si(){let e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Rt[255&e]+Rt[e>>8&255]+Rt[e>>16&255]+Rt[e>>24&255]+"-"+Rt[255&t]+Rt[t>>8&255]+"-"+Rt[t>>16&15|64]+Rt[t>>24&255]+"-"+Rt[63&i|128]+Rt[i>>8&255]+"-"+Rt[i>>16&255]+Rt[i>>24&255]+Rt[255&n]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function wt(e,t,i){return Math.max(t,Math.min(i,e))}function Iu(e,t){return(e%t+t)%t}function _s(e,t,i){return(1-i)*e+i*t}function ci(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function $e(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error("Invalid component type.")}}class J{constructor(e=0,t=0){J.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Le{constructor(e,t,i,n,r,a,s,o,c){Le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,s,o,c)}set(e,t,i,n,r,a,s,o,c){let l=this.elements;return l[0]=e,l[1]=n,l[2]=s,l[3]=t,l[4]=r,l[5]=o,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],s=i[3],o=i[6],c=i[1],l=i[4],h=i[7],d=i[2],u=i[5],p=i[8],g=n[0],v=n[3],f=n[6],x=n[1],y=n[4],m=n[7],E=n[2],k=n[5],A=n[8];return r[0]=a*g+s*x+o*E,r[3]=a*v+s*y+o*k,r[6]=a*f+s*m+o*A,r[1]=c*g+l*x+h*E,r[4]=c*v+l*y+h*k,r[7]=c*f+l*m+h*A,r[2]=d*g+u*x+p*E,r[5]=d*v+u*y+p*k,r[8]=d*f+u*m+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],s=e[5],o=e[6],c=e[7],l=e[8];return t*a*l-t*s*c-i*r*l+i*s*o+n*r*c-n*a*o}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],s=e[5],o=e[6],c=e[7],l=e[8],h=l*a-s*c,d=s*o-l*r,u=c*r-a*o,p=t*h+i*d+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(n*c-l*i)*g,e[2]=(s*i-n*a)*g,e[3]=d*g,e[4]=(l*t-n*o)*g,e[5]=(n*r-s*t)*g,e[6]=u*g,e[7]=(i*o-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,s){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*s)+a+e,-n*c,n*o,-n*(-c*a+o*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Ms.makeScale(e,t)),this}rotate(e){return this.premultiply(Ms.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ms.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ms=new Le;function Yc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ia(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Pu(){let e=Ia("canvas");return e.style.display="block",e}var kl={};function Sr(e){e in kl||(kl[e]=!0,console.warn(e))}var je={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(e,t,i){return this.enabled!==!1&&t!==i&&t&&i?(this.spaces[t].transfer==="srgb"&&(e.r=Ti(e.r),e.g=Ti(e.g),e.b=Ti(e.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer==="srgb"&&(e.r=Yn(e.r),e.g=Yn(e.g),e.b=Yn(e.b)),e):e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===""?"linear":this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,i){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Ti(e){return e<0.04045?0.0773993808*e:Math.pow(0.9478672986*e+0.0521327014,2.4)}function Yn(e){return e<0.0031308?12.92*e:1.055*Math.pow(e,0.41666)-0.055}var Cl=[0.64,0.33,0.3,0.6,0.15,0.06],Il=[0.2126,0.7152,0.0722],Pl=[0.3127,0.329],zl=new Le().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Ll=new Le().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715),kn;je.define({["srgb-linear"]:{primaries:Cl,whitePoint:Pl,transfer:"linear",toXYZ:zl,fromXYZ:Ll,luminanceCoefficients:Il,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Cl,whitePoint:Pl,transfer:"srgb",toXYZ:zl,fromXYZ:Ll,luminanceCoefficients:Il,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});class Zc{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kn===void 0&&(kn=Ia("canvas")),kn.width=e.width,kn.height=e.height;let i=kn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=kn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",0.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*Ti(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ti(t[i]/255)):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var zu=0;class co{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?r.push(bs(n[a].image)):r.push(bs(n[a]))}else r=bs(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function bs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Zc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lu=0;class zt extends pn{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,s=1023,o=1009,c=zt.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Si(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=o,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null,zt.DEFAULT_MAPPING=300,zt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,i=0,n=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<0.0001?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,a=0.01,s=0.1,o=e.elements,c=o[0],l=o[4],h=o[8],d=o[1],u=o[5],p=o[9],g=o[2],v=o[6],f=o[10];if(Math.abs(l-d)<0.01&&Math.abs(h-g)<0.01&&Math.abs(p-v)<0.01){if(Math.abs(l+d)<0.1&&Math.abs(h+g)<0.1&&Math.abs(p+v)<0.1&&Math.abs(c+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,m=(u+1)/2,E=(f+1)/2,k=(l+d)/4,A=(h+g)/4,P=(p+v)/4;return y>m&&y>E?y<0.01?(i=0,n=0.707106781,r=0.707106781):(i=Math.sqrt(y),n=k/i,r=A/i):m>E?m<0.01?(i=0.707106781,n=0,r=0.707106781):(n=Math.sqrt(m),i=k/n,r=P/n):E<0.01?(i=0.707106781,n=0.707106781,r=0):(r=Math.sqrt(E),i=A/r,n=P/r),this.set(i,n,r,t),this}let x=Math.sqrt((v-p)*(v-p)+(h-g)*(h-g)+(d-l)*(d-l));return Math.abs(x)<0.001&&(x=1),this.x=(v-p)/x,this.y=(h-g)/x,this.z=(d-l)/x,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kc extends pn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new zt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=r.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nt extends Kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ho extends zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qc extends zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,s){let o=i[n+0],c=i[n+1],l=i[n+2],h=i[n+3],d=r[a+0],u=r[a+1],p=r[a+2],g=r[a+3];if(s===0)return e[t+0]=o,e[t+1]=c,e[t+2]=l,void(e[t+3]=h);if(s===1)return e[t+0]=d,e[t+1]=u,e[t+2]=p,void(e[t+3]=g);if(h!==g||o!==d||c!==u||l!==p){let v=1-s,f=o*d+c*u+l*p+h*g,x=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let E=Math.sqrt(y),k=Math.atan2(E,f*x);v=Math.sin(v*k)/E,s=Math.sin(s*k)/E}let m=s*x;if(o=o*v+d*m,c=c*v+u*m,l=l*v+p*m,h=h*v+g*m,v===1-s){let E=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=E,c*=E,l*=E,h*=E}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,r,a){let s=i[n],o=i[n+1],c=i[n+2],l=i[n+3],h=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=s*p+l*h+o*u-c*d,e[t+1]=o*p+l*d+c*h-s*u,e[t+2]=c*p+l*u+s*d-o*h,e[t+3]=l*p-s*h-o*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:i,_y:n,_z:r,_order:a}=e,{cos:s,sin:o}=Math,c=s(i/2),l=s(n/2),h=s(r/2),d=o(i/2),u=o(n/2),p=o(r/2);switch(a){case"XYZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"YXZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"ZXY":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"ZYX":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"YZX":this._x=d*l*h+c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h-d*u*p;break;case"XZY":this._x=d*l*h-c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],s=t[5],o=t[9],c=t[2],l=t[6],h=t[10],d=i+s+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(l-o)*u,this._y=(r-c)*u,this._z=(a-n)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(l-o)/u,this._x=0.25*u,this._y=(n+a)/u,this._z=(r+c)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(r-c)/u,this._x=(n+a)/u,this._y=0.25*u,this._z=(o+l)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(a-n)/u,this._x=(r+c)/u,this._y=(o+l)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:i,_y:n,_z:r,_w:a}=e,{_x:s,_y:o,_z:c,_w:l}=t;return this._x=i*l+a*s+n*c-r*o,this._y=n*l+a*o+r*s-i*c,this._z=r*l+a*c+i*o-n*s,this._w=a*l-i*s-n*o-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,s=a*e._w+i*e._x+n*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let o=1-s*s;if(o<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*n+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(o),l=Math.atan2(c,s),h=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=n*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(e=0,t=0,i=0){S.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,{x:r,y:a,z:s,w:o}=e,c=2*(a*n-s*i),l=2*(s*t-r*n),h=2*(r*i-a*t);return this.x=t+o*c+a*h-s*l,this.y=i+o*l+s*c-r*h,this.z=n+o*h+r*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:i,y:n,z:r}=e,{x:a,y:s,z:o}=t;return this.x=n*o-r*s,this.y=r*a-i*o,this.z=i*s-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ss.copy(this).projectOnVector(e),this.sub(Ss)}reflect(e){return this.sub(Ss.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ss=new S,Dl=new Ei;class wi{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jt.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=r.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Jt):Jt.fromBufferAttribute(r,a),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zr.copy(i.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Kr.subVectors(this.max,pr),Cn.subVectors(e.a,pr),In.subVectors(e.b,pr),Pn.subVectors(e.c,pr),Ui.subVectors(In,Cn),Ni.subVectors(Pn,In),an.subVectors(Cn,Pn);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-an.z,an.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,an.z,0,-an.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-an.y,an.x,0];return!!Ts(t,Cn,In,Pn,Kr)&&(t=[1,0,0,0,1,0,0,0,1],!!Ts(t,Cn,In,Pn,Kr)&&(Qr.crossVectors(Ui,Ni),t=[Qr.x,Qr.y,Qr.z],Ts(t,Cn,In,Pn,Kr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=0.5*this.getSize(Jt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}var yi=[new S,new S,new S,new S,new S,new S,new S,new S],Jt=new S,Zr=new wi,Cn=new S,In=new S,Pn=new S,Ui=new S,Ni=new S,an=new S,pr=new S,Kr=new S,Qr=new S,sn=new S;function Ts(e,t,i,n,r){for(let a=0,s=e.length-3;a<=s;a+=3){sn.fromArray(e,a);let o=r.x*Math.abs(sn.x)+r.y*Math.abs(sn.y)+r.z*Math.abs(sn.z),c=t.dot(sn),l=i.dot(sn),h=n.dot(sn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Du=new wi,fr=new S,Es=new S;class Ai{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Du.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=0.5*(i-this.radius);this.center.addScaledVector(fr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Es.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Es)),this.expandByPoint(fr.copy(e.center).sub(Es))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}var xi=new S,ws=new S,$r=new S,Oi=new S,As=new S,Jr=new S,Rs=new S;class Cr{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ws.copy(e).add(t).multiplyScalar(0.5),$r.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(ws);let r=0.5*e.distanceTo(t),a=-this.direction.dot($r),s=Oi.dot(this.direction),o=-Oi.dot($r),c=Oi.lengthSq(),l=Math.abs(1-a*a),h,d,u,p;if(l>0)if(h=a*o-s,d=a*s-o,p=r*l,h>=0)if(d>=-p)if(d<=p){let g=1/l;h*=g,d*=g,u=h*(h+a*d+2*s)+d*(a*h+d+2*o)+c}else d=r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+c;else d=-r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+c;else d<=-p?(h=Math.max(0,-(-a*r+s)),d=h>0?-r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+c):(h=Math.max(0,-(a*r+s)),d=h>0?r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+s)),u=-h*h+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ws).addScaledVector($r,d),u}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),n=xi.dot(xi)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;return e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,s,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),l>=0?(r=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||s>n?null:((s>i||i!=i)&&(i=s),(o<n||n!=n)&&(n=o),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,n,r){As.subVectors(t,e),Jr.subVectors(i,e),Rs.crossVectors(As,Jr);let a,s=this.direction.dot(Rs);if(s>0){if(n)return null;a=1}else{if(!(s<0))return null;a=-1,s=-s}Oi.subVectors(this.origin,e);let o=a*this.direction.dot(Jr.crossVectors(Oi,Jr));if(o<0)return null;let c=a*this.direction.dot(As.cross(Oi));if(c<0)return null;if(o+c>s)return null;let l=-a*Oi.dot(Rs);return l<0?null:this.at(l/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(e,t,i,n,r,a,s,o,c,l,h,d,u,p,g,v){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,s,o,c,l,h,d,u,p,g,v)}set(e,t,i,n,r,a,s,o,c,l,h,d,u,p,g,v){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=r,f[5]=a,f[9]=s,f[13]=o,f[2]=c,f[6]=l,f[10]=h,f[14]=d,f[3]=u,f[7]=p,f[11]=g,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/zn.setFromMatrixColumn(e,0).length(),r=1/zn.setFromMatrixColumn(e,1).length(),a=1/zn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:i,y:n,z:r}=e,a=Math.cos(i),s=Math.sin(i),o=Math.cos(n),c=Math.sin(n),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*l,u=a*h,p=s*l,g=s*h;t[0]=o*l,t[4]=-o*h,t[8]=c,t[1]=u+p*c,t[5]=d-g*c,t[9]=-s*o,t[2]=g-d*c,t[6]=p+u*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*l,u=o*h,p=c*l,g=c*h;t[0]=d+g*s,t[4]=p*s-u,t[8]=a*c,t[1]=a*h,t[5]=a*l,t[9]=-s,t[2]=u*s-p,t[6]=g+d*s,t[10]=a*o}else if(e.order==="ZXY"){let d=o*l,u=o*h,p=c*l,g=c*h;t[0]=d-g*s,t[4]=-a*h,t[8]=p+u*s,t[1]=u+p*s,t[5]=a*l,t[9]=g-d*s,t[2]=-a*c,t[6]=s,t[10]=a*o}else if(e.order==="ZYX"){let d=a*l,u=a*h,p=s*l,g=s*h;t[0]=o*l,t[4]=p*c-u,t[8]=d*c+g,t[1]=o*h,t[5]=g*c+d,t[9]=u*c-p,t[2]=-c,t[6]=s*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,u=a*c,p=s*o,g=s*c;t[0]=o*l,t[4]=g-d*h,t[8]=p*h+u,t[1]=h,t[5]=a*l,t[9]=-s*l,t[2]=-c*l,t[6]=u*h+p,t[10]=d-g*h}else if(e.order==="XZY"){let d=a*o,u=a*c,p=s*o,g=s*c;t[0]=o*l,t[4]=-h,t[8]=c*l,t[1]=d*h+g,t[5]=a*l,t[9]=u*h-p,t[2]=p*h-u,t[6]=s*l,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uu,e,Nu)}lookAt(e,t,i){let n=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Bi.crossVectors(i,Ot),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=0.0001:Ot.z+=0.0001,Ot.normalize(),Bi.crossVectors(i,Ot)),Bi.normalize(),ea.crossVectors(Ot,Bi),n[0]=Bi.x,n[4]=ea.x,n[8]=Ot.x,n[1]=Bi.y,n[5]=ea.y,n[9]=Ot.y,n[2]=Bi.z,n[6]=ea.z,n[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],s=i[4],o=i[8],c=i[12],l=i[1],h=i[5],d=i[9],u=i[13],p=i[2],g=i[6],v=i[10],f=i[14],x=i[3],y=i[7],m=i[11],E=i[15],k=n[0],A=n[4],P=n[8],j=n[12],z=n[1],G=n[5],X=n[9],B=n[13],te=n[2],F=n[6],ee=n[10],K=n[14],re=n[3],ae=n[7],ge=n[11],ne=n[15];return r[0]=a*k+s*z+o*te+c*re,r[4]=a*A+s*G+o*F+c*ae,r[8]=a*P+s*X+o*ee+c*ge,r[12]=a*j+s*B+o*K+c*ne,r[1]=l*k+h*z+d*te+u*re,r[5]=l*A+h*G+d*F+u*ae,r[9]=l*P+h*X+d*ee+u*ge,r[13]=l*j+h*B+d*K+u*ne,r[2]=p*k+g*z+v*te+f*re,r[6]=p*A+g*G+v*F+f*ae,r[10]=p*P+g*X+v*ee+f*ge,r[14]=p*j+g*B+v*K+f*ne,r[3]=x*k+y*z+m*te+E*re,r[7]=x*A+y*G+m*F+E*ae,r[11]=x*P+y*X+m*ee+E*ge,r[15]=x*j+y*B+m*K+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],s=e[5],o=e[9],c=e[13],l=e[2],h=e[6],d=e[10],u=e[14];return e[3]*(+r*o*h-n*c*h-r*s*d+i*c*d+n*s*u-i*o*u)+e[7]*(+t*o*u-t*c*d+r*a*d-n*a*u+n*c*l-r*o*l)+e[11]*(+t*c*h-t*s*u-r*a*h+i*a*u+r*s*l-i*c*l)+e[15]*(-n*s*l-t*o*h+t*s*d+n*a*h-i*a*d+i*o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],s=e[5],o=e[6],c=e[7],l=e[8],h=e[9],d=e[10],u=e[11],p=e[12],g=e[13],v=e[14],f=e[15],x=h*v*c-g*d*c+g*o*u-s*v*u-h*o*f+s*d*f,y=p*d*c-l*v*c-p*o*u+a*v*u+l*o*f-a*d*f,m=l*g*c-p*h*c+p*s*u-a*g*u-l*s*f+a*h*f,E=p*h*o-l*g*o-p*s*d+a*g*d+l*s*v-a*h*v,k=t*x+i*y+n*m+r*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=x*A,e[1]=(g*d*r-h*v*r-g*n*u+i*v*u+h*n*f-i*d*f)*A,e[2]=(s*v*r-g*o*r+g*n*c-i*v*c-s*n*f+i*o*f)*A,e[3]=(h*o*r-s*d*r-h*n*c+i*d*c+s*n*u-i*o*u)*A,e[4]=y*A,e[5]=(l*v*r-p*d*r+p*n*u-t*v*u-l*n*f+t*d*f)*A,e[6]=(p*o*r-a*v*r-p*n*c+t*v*c+a*n*f-t*o*f)*A,e[7]=(a*d*r-l*o*r+l*n*c-t*d*c-a*n*u+t*o*u)*A,e[8]=m*A,e[9]=(p*h*r-l*g*r-p*i*u+t*g*u+l*i*f-t*h*f)*A,e[10]=(a*g*r-p*s*r+p*i*c-t*g*c-a*i*f+t*s*f)*A,e[11]=(l*s*r-a*h*r-l*i*c+t*h*c+a*i*u-t*s*u)*A,e[12]=E*A,e[13]=(l*g*n-p*h*n+p*i*d-t*g*d-l*i*v+t*h*v)*A,e[14]=(p*s*n-a*g*n-p*i*o+t*g*o+a*i*v-t*s*v)*A,e[15]=(a*h*n-l*s*n+l*i*o-t*h*o-a*i*d+t*s*d)*A,this}scale(e){let t=this.elements,{x:i,y:n,z:r}=e;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,{x:a,y:s,z:o}=e,c=r*a,l=r*s;return this.set(c*a+i,c*s-n*o,c*o+n*s,0,c*s+n*o,l*s+i,l*o-n*a,0,c*o-n*s,l*o+n*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,{_x:r,_y:a,_z:s,_w:o}=t,c=r+r,l=a+a,h=s+s,d=r*c,u=r*l,p=r*h,g=a*l,v=a*h,f=s*h,x=o*c,y=o*l,m=o*h,{x:E,y:k,z:A}=i;return n[0]=(1-(g+f))*E,n[1]=(u+m)*E,n[2]=(p-y)*E,n[3]=0,n[4]=(u-m)*k,n[5]=(1-(d+f))*k,n[6]=(v+x)*k,n[7]=0,n[8]=(p+y)*A,n[9]=(v-x)*A,n[10]=(1-(d+g))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=zn.set(n[0],n[1],n[2]).length(),a=zn.set(n[4],n[5],n[6]).length(),s=zn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],ei.copy(this);let o=1/r,c=1/a,l=1/s;return ei.elements[0]*=o,ei.elements[1]*=o,ei.elements[2]*=o,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=l,ei.elements[9]*=l,ei.elements[10]*=l,t.setFromRotationMatrix(ei),i.x=r,i.y=a,i.z=s,this}makePerspective(e,t,i,n,r,a,s=2000){let o=this.elements,c=2*r/(t-e),l=2*r/(i-n),h=(t+e)/(t-e),d=(i+n)/(i-n),u,p;if(s===2000)u=-(a+r)/(a-r),p=-2*a*r/(a-r);else{if(s!==2001)throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);u=-a/(a-r),p=-a*r/(a-r)}return o[0]=c,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=l,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,n,r,a,s=2000){let o=this.elements,c=1/(t-e),l=1/(i-n),h=1/(a-r),d=(t+e)*c,u=(i+n)*l,p,g;if(s===2000)p=(a+r)*h,g=-2*h;else{if(s!==2001)throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);p=r*h,g=-1*h}return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*l,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=g,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}var zn=new S,ei=new De,Uu=new S(0,0,0),Nu=new S(1,1,1),Bi=new S,ea=new S,Ot=new S,Ul=new De,Nl=new Ei;class ui{constructor(e=0,t=0,i=0,n=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],s=n[8],o=n[1],c=n[5],l=n[9],h=n[2],d=n[6],u=n[10];switch(t){case"XYZ":this._y=Math.asin(wt(s,-1,1)),Math.abs(s)<0.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(l,-1,1)),Math.abs(l)<0.9999999?(this._y=Math.atan2(s,u),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<0.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<0.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(o,-1,1)),Math.abs(o)<0.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(s,u));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<0.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class uo{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}}var Ou=0,Ol=new S,Ln=new Ei,_i=new De,ta=new S,mr=new S,Bu=new S,Fu=new Ei,Bl=new S(1,0,0),Fl=new S(0,1,0),Hl=new S(0,0,1),Gl={type:"added"},Hu={type:"removed"},Dn={type:"childadded",child:null},ks={type:"childremoved",child:null};class ft extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();let e=new S,t=new ui,i=new Ei,n=new S(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new De},normalMatrix:{value:new Le}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.premultiply(Ln),this}rotateX(e){return this.rotateOnAxis(Bl,e)}rotateY(e){return this.rotateOnAxis(Fl,e)}rotateZ(e){return this.rotateOnAxis(Hl,e)}translateOnAxis(e,t){return Ol.copy(e).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bl,e)}translateY(e){return this.translateOnAxis(Fl,e)}translateZ(e){return this.translateOnAxis(Hl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ta.copy(e):ta.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(mr,ta,this.up):_i.lookAt(ta,mr,this.up),this.quaternion.setFromRotationMatrix(_i),n&&(_i.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(_i),this.quaternion.premultiply(Ln.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gl),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hu),ks.child=e,this.dispatchEvent(ks),ks.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gl),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,Bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(s,o){return s[o.uuid]===void 0&&(s[o.uuid]=o.toJSON(e)),o.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((s)=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let o=s.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let h=o[c];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let o=0,c=this.material.length;o<c;o++)s.push(r(e.materials,this.material[o]));n.material=s}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let o=this.animations[s];n.animations.push(r(e.animations,o))}}if(t){let s=a(e.geometries),o=a(e.materials),c=a(e.textures),l=a(e.images),h=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);s.length>0&&(i.geometries=s),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(s){let o=[];for(let c in s){let l=s[c];delete l.metadata,o.push(l)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}}ft.DEFAULT_UP=new S(0,1,0),ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new S,Mi=new S,Cs=new S,bi=new S,Un=new S,Nn=new S,Vl=new S,Is=new S,Ps=new S,zs=new S,Ls=new at,Ds=new at,Us=new at;class Ft{constructor(e=new S,t=new S,i=new S){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ti.subVectors(e,t),n.cross(ti);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){ti.subVectors(n,t),Mi.subVectors(i,t),Cs.subVectors(e,t);let a=ti.dot(ti),s=ti.dot(Mi),o=ti.dot(Cs),c=Mi.dot(Mi),l=Mi.dot(Cs),h=a*c-s*s;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*o-s*l)*d,p=(a*l-s*o)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,bi)!==null&&(bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1)}static getInterpolation(e,t,i,n,r,a,s,o){return this.getBarycoord(e,t,i,n,bi)===null?(o.x=0,o.y=0,("z"in o)&&(o.z=0),("w"in o)&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,bi.x),o.addScaledVector(a,bi.y),o.addScaledVector(s,bi.z),o)}static getInterpolatedAttribute(e,t,i,n,r,a){return Ls.setScalar(0),Ds.setScalar(0),Us.setScalar(0),Ls.fromBufferAttribute(e,t),Ds.fromBufferAttribute(e,i),Us.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Ls,r.x),a.addScaledVector(Ds,r.y),a.addScaledVector(Us,r.z),a}static isFrontFacing(e,t,i,n){return ti.subVectors(i,t),Mi.subVectors(e,t),ti.cross(Mi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),0.5*ti.cross(Mi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ft.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ft.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return Ft.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return Ft.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ft.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,s;Un.subVectors(n,i),Nn.subVectors(r,i),Is.subVectors(e,i);let o=Un.dot(Is),c=Nn.dot(Is);if(o<=0&&c<=0)return t.copy(i);Ps.subVectors(e,n);let l=Un.dot(Ps),h=Nn.dot(Ps);if(l>=0&&h<=l)return t.copy(n);let d=o*h-l*c;if(d<=0&&o>=0&&l<=0)return a=o/(o-l),t.copy(i).addScaledVector(Un,a);zs.subVectors(e,r);let u=Un.dot(zs),p=Nn.dot(zs);if(p>=0&&u<=p)return t.copy(r);let g=u*c-o*p;if(g<=0&&c>=0&&p<=0)return s=c/(c-p),t.copy(i).addScaledVector(Nn,s);let v=l*p-u*h;if(v<=0&&h-l>=0&&u-p>=0)return Vl.subVectors(r,n),s=(h-l)/(h-l+(u-p)),t.copy(n).addScaledVector(Vl,s);let f=1/(v+g+d);return a=g*f,s=d*f,t.copy(i).addScaledVector(Un,a).addScaledVector(Nn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Ns(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<0.16666666666666666?e+6*(t-e)*i:i<0.5?t:i<0.6666666666666666?e+6*(t-e)*(0.6666666666666666-i):e}class Me{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=je.workingColorSpace){if(e=Iu(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=0.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ns(a,r,e+0.3333333333333333),this.g=Ns(a,r,e),this.b=Ns(a,r,e-0.3333333333333333)}return je.toWorkingColorSpace(this,n),this}setStyle(e,t="srgb"){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=$c[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return je.fromWorkingColorSpace(kt.copy(this),e),65536*Math.round(wt(255*kt.r,0,255))+256*Math.round(wt(255*kt.g,0,255))+Math.round(wt(255*kt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(kt.copy(this),t);let{r:i,g:n,b:r}=kt,a=Math.max(i,n,r),s=Math.min(i,n,r),o,c,l=(s+a)/2;if(s===a)o=0,c=0;else{let h=a-s;switch(c=l<=0.5?h/(a+s):h/(2-a-s),a){case i:o=(n-r)/h+(n<r?6:0);break;case n:o=(r-i)/h+2;break;case r:o=(i-n)/h+4}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e="srgb"){je.fromWorkingColorSpace(kt.copy(this),e);let{r:t,g:i,b:n}=kt;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(ia);let i=_s(Fi.h,ia.h,t),n=_s(Fi.s,ia.s,t),r=_s(Fi.l,ia.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var kt=new Me;Me.NAMES=$c;var Gu=0;class Ri extends pn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Si(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let s in r){let o=r[s];delete o.metadata,a.push(o)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tt extends Ri{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var tm=Vu();function Vu(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:i,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var pt=new S,na=new J;class bt{constructor(e,t,i=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$e(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),i=$e(i,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),i=$e(i,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class po extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fo extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ce extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}}var Wu=0,Wt=new De,Os=new ft,On=new S,Bt=new wi,gr=new wi,Mt=new S;class Ze extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new((Yc(e))?fo:po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Le().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return Os.lookAt(e),Os.updateMatrix(),this.applyMatrix4(Os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{for(let i=0,n=t.count;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let i=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let s=t[r];gr.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(Bt.min,gr.min),Bt.expandByPoint(Mt),Mt.addVectors(Bt.max,gr.max),Bt.expandByPoint(Mt)):(Bt.expandByPoint(gr.min),Bt.expandByPoint(gr.max))}Bt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Mt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Mt));if(t)for(let r=0,a=t.length;r<a;r++){let s=t[r],o=this.morphTargetsRelative;for(let c=0,l=s.count;c<l;c++)Mt.fromBufferAttribute(s,c),o&&(On.fromBufferAttribute(e,c),Mt.add(On)),n=Math.max(n,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let{position:i,normal:n,uv:r}=t;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),s=[],o=[];for(let P=0;P<i.count;P++)s[P]=new S,o[P]=new S;let c=new S,l=new S,h=new S,d=new J,u=new J,p=new J,g=new S,v=new S;function f(P,j,z){c.fromBufferAttribute(i,P),l.fromBufferAttribute(i,j),h.fromBufferAttribute(i,z),d.fromBufferAttribute(r,P),u.fromBufferAttribute(r,j),p.fromBufferAttribute(r,z),l.sub(c),h.sub(c),u.sub(d),p.sub(d);let G=1/(u.x*p.y-p.x*u.y);isFinite(G)&&(g.copy(l).multiplyScalar(p.y).addScaledVector(h,-u.y).multiplyScalar(G),v.copy(h).multiplyScalar(u.x).addScaledVector(l,-p.x).multiplyScalar(G),s[P].add(g),s[j].add(g),s[z].add(g),o[P].add(v),o[j].add(v),o[z].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,j=x.length;P<j;++P){let z=x[P],G=z.start;for(let X=G,B=G+z.count;X<B;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let y=new S,m=new S,E=new S,k=new S;function A(P){E.fromBufferAttribute(n,P),k.copy(E);let j=s[P];y.copy(j),y.sub(E.multiplyScalar(E.dot(j))).normalize(),m.crossVectors(k,j);let z=m.dot(o[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,z)}for(let P=0,j=x.length;P<j;++P){let z=x[P],G=z.start;for(let X=G,B=G+z.count;X<B;X+=3)A(e.getX(X+0)),A(e.getX(X+1)),A(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let n=new S,r=new S,a=new S,s=new S,o=new S,c=new S,l=new S,h=new S;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),g=e.getX(d+1),v=e.getX(d+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),l.subVectors(a,r),h.subVectors(n,r),l.cross(h),s.fromBufferAttribute(i,p),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),s.add(l),o.add(l),c.add(l),i.setXYZ(p,s.x,s.y,s.z),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,r),h.subVectors(n,r),l.cross(h),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(s,o){let{array:c,itemSize:l,normalized:h}=s,d=new c.constructor(o.length*l),u=0,p=0;for(let g=0,v=o.length;g<v;g++){u=s.isInterleavedBufferAttribute?o[g]*s.data.stride+s.offset:o[g]*l;for(let f=0;f<l;f++)d[p++]=c[u++]}return new bt(d,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Ze,i=this.index.array,n=this.attributes;for(let s in n){let o=e(n[s],i);t.setAttribute(s,o)}let r=this.morphAttributes;for(let s in r){let o=[],c=r[s];for(let l=0,h=c.length;l<h;l++){let d=e(c[l],i);o.push(d)}t.morphAttributes[s]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,o=a.length;s<o;s++){let c=a[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let n={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];l.push(u.toJSON(e.data))}l.length>0&&(n[o]=l,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let l=n[c];this.setAttribute(c,l.clone(t))}let r=e.morphAttributes;for(let c in r){let l=[],h=r[c];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,l=a.length;c<l;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Wl=new De,on=new Cr,ra=new Ai,Xl=new S,aa=new S,sa=new S,oa=new S,Bs=new S,la=new S,jl=new S,ca=new S;class fe extends ft{constructor(e=new Ze,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(r&&s){la.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let l=s[o],h=r[o];l!==0&&(Bs.fromBufferAttribute(h,e),a?la.addScaledVector(Bs,l):la.addScaledVector(Bs.sub(t),l))}t.add(la)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),on.copy(e.ray).recast(e.near),ra.containsPoint(on.origin)===!1){if(on.intersectSphere(ra,Xl)===null)return;if(on.origin.distanceToSquared(Xl)>(e.far-e.near)**2)return}Wl.copy(r).invert(),on.copy(e.ray).applyMatrix4(Wl),i.boundingBox!==null&&on.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,on)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,s=r.index,o=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,{groups:d,drawRange:u}=r;if(s!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=a[v.materialIndex];for(let x=Math.max(v.start,u.start),y=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));x<y;x+=3)n=ha(this,f,e,i,c,l,h,s.getX(x),s.getX(x+1),s.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=v.materialIndex,t.push(n))}else for(let p=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);p<g;p+=3)n=ha(this,a,e,i,c,l,h,s.getX(p),s.getX(p+1),s.getX(p+2)),n&&(n.faceIndex=Math.floor(p/3),t.push(n));else if(o!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=a[v.materialIndex];for(let x=Math.max(v.start,u.start),y=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));x<y;x+=3)n=ha(this,f,e,i,c,l,h,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=v.materialIndex,t.push(n))}else for(let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);p<g;p+=3)n=ha(this,a,e,i,c,l,h,p,p+1,p+2),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}function ha(e,t,i,n,r,a,s,o,c,l){e.getVertexPosition(o,aa),e.getVertexPosition(c,sa),e.getVertexPosition(l,oa);let h=function(d,u,p,g,v,f,x,y){let m;if(m=u.side===1?g.intersectTriangle(x,f,v,!0,y):g.intersectTriangle(v,f,x,u.side===0,y),m===null)return null;ca.copy(y),ca.applyMatrix4(d.matrixWorld);let E=p.ray.origin.distanceTo(ca);return E<p.near||E>p.far?null:{distance:E,point:ca.clone(),object:d}}(e,t,i,n,aa,sa,oa,jl);if(h){let d=new S;Ft.getBarycoord(jl,aa,sa,oa,d),r&&(h.uv=Ft.getInterpolatedAttribute(r,o,c,l,d,new J)),a&&(h.uv1=Ft.getInterpolatedAttribute(a,o,c,l,d,new J)),s&&(h.normal=Ft.getInterpolatedAttribute(s,o,c,l,d,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new S,materialIndex:0};Ft.getNormal(aa,sa,oa,u.normal),h.face=u,h.barycoord=d}return h}class et extends Ze{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let s=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],l=[],h=[],d=0,u=0;function p(g,v,f,x,y,m,E,k,A,P,j){let z=m/A,G=E/P,X=m/2,B=E/2,te=k/2,F=A+1,ee=P+1,K=0,re=0,ae=new S;for(let ge=0;ge<ee;ge++){let ne=ge*G-B;for(let le=0;le<F;le++){let pe=le*z-X;ae[g]=pe*x,ae[v]=ne*y,ae[f]=te,c.push(ae.x,ae.y,ae.z),ae[g]=0,ae[v]=0,ae[f]=k>0?1:-1,l.push(ae.x,ae.y,ae.z),h.push(le/A),h.push(1-ge/P),K+=1}}for(let ge=0;ge<P;ge++)for(let ne=0;ne<A;ne++){let le=d+ne+F*ge,pe=d+ne+F*(ge+1),ye=d+(ne+1)+F*(ge+1),we=d+(ne+1)+F*ge;o.push(le,pe,we),o.push(pe,ye,we),re+=6}s.addGroup(u,re,j),u+=re,d+=K}p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(o),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zn(e){let t={};for(let i in e){t[i]={};for(let n in e[i]){let r=e[i][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null):t[i][n]=r.clone():Array.isArray(r)?t[i][n]=r.slice():t[i][n]=r}}return t}function Pt(e){let t={};for(let i=0;i<e.length;i++){let n=Zn(e[i]);for(let r in n)t[r]=n[r]}return t}function Jc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var Wi={clone:Zn,merge:Pt};class St extends Ri{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zn(e.uniforms),this.uniformsGroups=function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Na extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=2000}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Hi=new S,ql=new J,Yl=new J;class Ut extends Na{constructor(e=50,t=1,i=0.1,n=2000){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=2*to*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(0.5*ka*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*to*Math.atan(Math.tan(0.5*ka*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,ql,Yl),t.subVectors(Yl,ql)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(0.5*ka*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-0.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=a;r+=a.offsetX*n/o,t-=a.offsetY*i/c,n*=a.width/o,i*=a.height/c}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Bn=-90;class eh extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ut(Bn,1,e,t);n.layers=this.layers,this.add(n);let r=new Ut(Bn,1,e,t);r.layers=this.layers,this.add(r);let a=new Ut(Bn,1,e,t);a.layers=this.layers,this.add(a);let s=new Ut(Bn,1,e,t);s.layers=this.layers,this.add(s);let o=new Ut(Bn,1,e,t);o.layers=this.layers,this.add(o);let c=new Ut(Bn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,s,o]=t;for(let c of t)this.remove(c);if(e===2000)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,s,o,c,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,s),e.setRenderTarget(i,3,n),e.render(t,o),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,l),e.setRenderTarget(h,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class mo extends zt{constructor(e,t,i,n,r,a,s,o,c,l){super(e=e!==void 0?e:[],t=t!==void 0?t:301,i,n,r,a,s,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class th extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new mo(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new et(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new fe(n,r),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new eh(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}var Fs=new S,Xu=new S,ju=new Le;class Gi{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Fs.subVectors(i,t).cross(Xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fs),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ju.getNormalMatrix(e),n=this.coplanarPoint(Fs).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ln=new Ai,ua=new S;class Ir{constructor(e=new Gi,t=new Gi,i=new Gi,n=new Gi,r=new Gi,a=new Gi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(n),s[4].copy(r),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2000){let i=this.planes,n=e.elements,r=n[0],a=n[1],s=n[2],o=n[3],c=n[4],l=n[5],h=n[6],d=n[7],u=n[8],p=n[9],g=n[10],v=n[11],f=n[12],x=n[13],y=n[14],m=n[15];if(i[0].setComponents(o-r,d-c,v-u,m-f).normalize(),i[1].setComponents(o+r,d+c,v+u,m+f).normalize(),i[2].setComponents(o+a,d+l,v+p,m+x).normalize(),i[3].setComponents(o-a,d-l,v-p,m-x).normalize(),i[4].setComponents(o-s,d-h,v-g,m-y).normalize(),t===2000)i[5].setComponents(o+s,d+h,v+g,m+y).normalize();else{if(t!==2001)throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(s,h,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ln.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ln.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ln)}intersectsSprite(e){return ln.center.set(0,0,0),ln.radius=0.7071067811865476,ln.applyMatrix4(e.matrixWorld),this.intersectsSphere(ln)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ua.x=n.normal.x>0?e.max.x:e.min.x,ua.y=n.normal.y>0?e.max.y:e.min.y,ua.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ih(){let e=null,t=!1,i=null,n=null;function r(a,s){i(a,s),n=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&i!==null&&(n=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function qu(e){let t=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),t.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let n=t.get(i);n&&(e.deleteBuffer(n.buffer),t.delete(i))},update:function(i,n){if(i.isInterleavedBufferAttribute&&(i=i.data),i.isGLBufferAttribute){let a=t.get(i);return void((!a||a.version<i.version)&&t.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}let r=t.get(i);if(r===void 0)t.set(i,function(a,s){let{array:o,usage:c}=a,l=o.byteLength,h=e.createBuffer(),d;if(e.bindBuffer(s,h),e.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)d=e.FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=e.SHORT;else if(o instanceof Uint32Array)d=e.UNSIGNED_INT;else if(o instanceof Int32Array)d=e.INT;else if(o instanceof Int8Array)d=e.BYTE;else if(o instanceof Uint8Array)d=e.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=e.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}}(i,n));else if(r.version<i.version){if(r.size!==i.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let{array:c,updateRanges:l}=s;if(e.bindBuffer(o,a),l.length===0)e.bufferSubData(o,0,c);else{l.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<l.length;d++){let u=l[h],p=l[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,l[h]=p)}l.length=h+1;for(let d=0,u=l.length;d<u;d++){let p=l[d];e.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,i,n),r.version=i.version}}}}class Pr extends Ze{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,s=Math.floor(i),o=Math.floor(n),c=s+1,l=o+1,h=e/s,d=t/o,u=[],p=[],g=[],v=[];for(let f=0;f<l;f++){let x=f*d-a;for(let y=0;y<c;y++){let m=y*h-r;p.push(m,-x,0),g.push(0,0,1),v.push(y/s),v.push(1-f/o)}}for(let f=0;f<o;f++)for(let x=0;x<s;x++){let y=x+c*f,m=x+c*(f+1),E=x+1+c*(f+1),k=x+1+c*f;u.push(y,m,k),u.push(m,E,k)}this.setIndex(u),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ue={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new J(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},li={basic:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Me(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Pt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Pt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Me(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Pt([ue.points,ue.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Pt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Pt([ue.common,ue.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Pt([ue.sprite,ue.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Pt([ue.common,ue.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Pt([ue.lights,ue.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};li.physical={uniforms:Pt([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var da={r:0,b:0,g:0},cn=new ui,Yu=new De;function Zu(e,t,i,n,r,a,s){let o=new Me(0),c,l,h=a===!0?0:1,d=null,u=0,p=null;function g(f){let x=f.isScene===!0?f.background:null;if(x&&x.isTexture)x=(f.backgroundBlurriness>0?i:t).get(x);return x}function v(f,x){f.getRGB(da,Jc(e)),n.buffers.color.setClear(da.r,da.g,da.b,x,s)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),h=x,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let x=!1,y=g(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),x=!0);let m=e.xr.getEnvironmentBlendMode();m==="additive"?n.buffers.color.setClear(0,0,0,1,s):m==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(f,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===306)?(l===void 0&&(l=new fe(new et(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Zn(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(m,E,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),cn.copy(x.backgroundRotation),cn.x*=-1,cn.y*=-1,cn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cn.y*=-1,cn.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(cn)),l.material.toneMapped=je.getTransfer(y.colorSpace)!=="srgb",d===y&&u===y.version&&p===e.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=e.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new fe(new Pr(2,2),new St({name:"BackgroundMaterial",uniforms:Zn(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=je.getTransfer(y.colorSpace)!=="srgb",y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===e.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=e.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}}}function Ku(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),n={},r=l(null),a=r,s=!1;function o(x){return e.bindVertexArray(x)}function c(x){return e.deleteVertexArray(x)}function l(x){let y=[],m=[],E=[];for(let k=0;k<i;k++)y[k]=0,m[k]=0,E[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:m,attributeDivisors:E,object:x,attributes:{},index:null}}function h(){let x=a.newAttributes;for(let y=0,m=x.length;y<m;y++)x[y]=0}function d(x){u(x,0)}function u(x,y){let m=a.newAttributes,E=a.enabledAttributes,k=a.attributeDivisors;m[x]=1,E[x]===0&&(e.enableVertexAttribArray(x),E[x]=1),k[x]!==y&&(e.vertexAttribDivisor(x,y),k[x]=y)}function p(){let x=a.newAttributes,y=a.enabledAttributes;for(let m=0,E=y.length;m<E;m++)y[m]!==x[m]&&(e.disableVertexAttribArray(m),y[m]=0)}function g(x,y,m,E,k,A,P){P===!0?e.vertexAttribIPointer(x,y,m,k,A):e.vertexAttribPointer(x,y,m,E,k,A)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(x,y,m,E,k){let A=!1,P=function(j,z,G){let X=G.wireframe===!0,B=n[j.id];B===void 0&&(B={},n[j.id]=B);let te=B[z.id];te===void 0&&(te={},B[z.id]=te);let F=te[X];return F===void 0&&(F=l(e.createVertexArray()),te[X]=F),F}(E,m,y);a!==P&&(a=P,o(a.object)),A=function(j,z,G,X){let B=a.attributes,te=z.attributes,F=0,ee=G.getAttributes();for(let K in ee)if(ee[K].location>=0){let re=B[K],ae=te[K];if(ae===void 0&&(K==="instanceMatrix"&&j.instanceMatrix&&(ae=j.instanceMatrix),K==="instanceColor"&&j.instanceColor&&(ae=j.instanceColor)),re===void 0)return!0;if(re.attribute!==ae)return!0;if(ae&&re.data!==ae.data)return!0;F++}return a.attributesNum!==F||a.index!==X}(x,E,m,k),A&&function(j,z,G,X){let B={},te=z.attributes,F=0,ee=G.getAttributes();for(let K in ee)if(ee[K].location>=0){let re=te[K];re===void 0&&(K==="instanceMatrix"&&j.instanceMatrix&&(re=j.instanceMatrix),K==="instanceColor"&&j.instanceColor&&(re=j.instanceColor));let ae={};ae.attribute=re,re&&re.data&&(ae.data=re.data),B[K]=ae,F++}a.attributes=B,a.attributesNum=F,a.index=X}(x,E,m,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(A||s)&&(s=!1,function(j,z,G,X){h();let B=X.attributes,te=G.getAttributes(),F=z.defaultAttributeValues;for(let ee in te){let K=te[ee];if(K.location>=0){let re=B[ee];if(re===void 0&&(ee==="instanceMatrix"&&j.instanceMatrix&&(re=j.instanceMatrix),ee==="instanceColor"&&j.instanceColor&&(re=j.instanceColor)),re!==void 0){let ae=re.normalized,ge=re.itemSize,ne=t.get(re);if(ne===void 0)continue;let{buffer:le,type:pe,bytesPerElement:ye}=ne,we=pe===e.INT||pe===e.UNSIGNED_INT||re.gpuType===1013;if(re.isInterleavedBufferAttribute){let ie=re.data,R=ie.stride,T=re.offset;if(ie.isInstancedInterleavedBuffer){for(let w=0;w<K.locationSize;w++)u(K.location+w,ie.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let w=0;w<K.locationSize;w++)d(K.location+w);e.bindBuffer(e.ARRAY_BUFFER,le);for(let w=0;w<K.locationSize;w++)g(K.location+w,ge/K.locationSize,pe,ae,R*ye,(T+ge/K.locationSize*w)*ye,we)}else{if(re.isInstancedBufferAttribute){for(let ie=0;ie<K.locationSize;ie++)u(K.location+ie,re.meshPerAttribute);j.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ie=0;ie<K.locationSize;ie++)d(K.location+ie);e.bindBuffer(e.ARRAY_BUFFER,le);for(let ie=0;ie<K.locationSize;ie++)g(K.location+ie,ge/K.locationSize,pe,ae,ge*ye,ge/K.locationSize*ie*ye,we)}}else if(F!==void 0){let ae=F[ee];if(ae!==void 0)switch(ae.length){case 2:e.vertexAttrib2fv(K.location,ae);break;case 3:e.vertexAttrib3fv(K.location,ae);break;case 4:e.vertexAttrib4fv(K.location,ae);break;default:e.vertexAttrib1fv(K.location,ae)}}}}p()}(x,y,m,E),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let x in n){let y=n[x];for(let m in y){let E=y[m];for(let k in E)c(E[k].object),delete E[k];delete y[m]}delete n[x]}},releaseStatesOfGeometry:function(x){if(n[x.id]===void 0)return;let y=n[x.id];for(let m in y){let E=y[m];for(let k in E)c(E[k].object),delete E[k];delete y[m]}delete n[x.id]},releaseStatesOfProgram:function(x){for(let y in n){let m=n[y];if(m[x.id]===void 0)continue;let E=m[x.id];for(let k in E)c(E[k].object),delete E[k];delete m[x.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Qu(e,t,i){let n;function r(a,s,o){o!==0&&(e.drawArraysInstanced(n,a,s,o),i.update(s,n,o))}this.setMode=function(a){n=a},this.render=function(a,s){e.drawArrays(n,a,s),i.update(s,n,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];i.update(c,n,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,a,0,s,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*c[d];i.update(h,n,1)}}}function $u(e,t,i,n){let r;function a(u){if(u==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=i.precision!==void 0?i.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=i.logarithmicDepthBuffer===!0,l=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===1023||n.convert(u)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==1009&&n.convert(u)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==1015&&!p)},precision:s,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function Ju(e){let t=this,i=null,n=0,r=!1,a=!1,s=new Gi,o=new Le,c={value:null,needsUpdate:!1};function l(h,d,u,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=c.value,p!==!0||v===null){let f=u+4*g,x=d.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,m=u;y!==g;++y,m+=4)s.copy(h[y]).applyMatrix4(x,o),s.normal.toArray(v,m),v[m+3]=s.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||r;return r=d,n=h.length,u},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){i=l(h,d,0)},this.setState=function(h,d,u){let{clippingPlanes:p,clipIntersection:g,clipShadows:v}=h,f=e.get(h);if(!r||p===null||p.length===0||a&&!v)a?l(null):function(){c.value!==i&&(c.value=i,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}();else{let x=a?0:n,y=4*x,m=f.clippingState||null;c.value=m,m=l(p,d,y,u);for(let E=0;E!==y;++E)m[E]=i[E];f.clippingState=m,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}}}function ed(e){let t=new WeakMap;function i(r,a){return a===303?r.mapping=301:a===304&&(r.mapping=302),r}function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return i(t.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new th(s.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener("dispose",n),i(o.texture,r.mapping)}return null}}}return r},dispose:function(){t=new WeakMap}}}class zr extends Na{constructor(e=-1,t=1,i=1,n=-1,r=0.1,a=2000){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,s=n+t,o=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,s-=l*this.view.offsetY,o=s-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}var Zl=[0.125,0.215,0.35,0.446,0.526,0.582],vr=20,Hs=new zr,Kl=new Me,Gs=null,Vs=0,Ws=0,Xs=!1,un=(1+Math.sqrt(5))/2,Fn=1/un,Ql=[new S(-un,Fn,0),new S(un,Fn,0),new S(-Fn,0,un),new S(Fn,0,un),new S(0,un,-Fn),new S(0,un,Fn),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];class io{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=0.1,n=100){Gs=this._renderer.getRenderTarget(),Vs=this._renderer.getActiveCubeFace(),Ws=this._renderer.getActiveMipmapLevel(),Xs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gs,Vs,Ws),this._renderer.xr.enabled=Xs,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gs=this._renderer.getRenderTarget(),Vs=this._renderer.getActiveCubeFace(),Ws=this._renderer.getActiveMipmapLevel(),Xs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},n=$l(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let s=[],o=[],c=[],l=a,h=a-4+1+Zl.length;for(let d=0;d<h;d++){let u=Math.pow(2,l);o.push(u);let p=1/u;d>a-4?p=Zl[d-a+4-1]:d===0&&(p=0),c.push(p);let g=1/(u-2),v=-g,f=1+g,x=[v,v,f,v,f,f,v,v,f,f,v,f],y=6,m=6,E=3,k=2,A=1,P=new Float32Array(E*m*y),j=new Float32Array(k*m*y),z=new Float32Array(A*m*y);for(let X=0;X<y;X++){let B=X%3*2/3-1,te=X>2?0:-1,F=[B,te,0,B+0.6666666666666666,te,0,B+0.6666666666666666,te+1,0,B,te,0,B+0.6666666666666666,te+1,0,B,te+1,0];P.set(F,E*m*X),j.set(x,k*m*X);let ee=[X,X,X,X,X,X];z.set(ee,A*m*X)}let G=new Ze;G.setAttribute("position",new bt(P,E)),G.setAttribute("uv",new bt(j,k)),G.setAttribute("faceIndex",new bt(z,A)),s.push(G),l>4&&l--}return{lodPlanes:s,sizeLods:o,sigmas:c}}(r)),this._blurMaterial=function(a,s,o){let c=new Float32Array(vr),l=new S(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/s,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:go(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return n}_compileMaterial(e){let t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,Hs)}_sceneToCubeUV(e,t,i,n){let r=new Ut(90,1,t,i),a=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,{autoClear:c,toneMapping:l}=o;o.getClearColor(Kl),o.toneMapping=0,o.autoClear=!1;let h=new Tt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new fe(new et,h),u=!1,p=e.background;p?p.isColor&&(h.color.copy(p),e.background=null,u=!0):(h.color.copy(Kl),u=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(r.up.set(0,a[g],0),r.lookAt(s[g],0,0)):v===1?(r.up.set(0,0,a[g]),r.lookAt(0,s[g],0)):(r.up.set(0,a[g],0),r.lookAt(0,0,s[g]));let f=this._cubeSize;pa(n,v*f,g>2?f:0,f,f),o.setRenderTarget(n),u&&o.render(d,r),o.render(e,r)}d.geometry.dispose(),d.material.dispose(),o.toneMapping=l,o.autoClear=c,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===301||e.mapping===302;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let s=this._cubeSize;pa(t,0,0,3*s,2*s),i.setRenderTarget(t),i.render(a,Hs)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Ql[(n-r-1)%Ql.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,s){let o=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=new fe(this._lodPlanes[n],c),h=c.uniforms,d=this._sizeLods[i]-1,u=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,p=r/u,g=isFinite(r)?1+Math.floor(3*p):vr;g>vr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let v=[],f=0;for(let m=0;m<vr;++m){let E=m/p,k=Math.exp(-E*E/2);v.push(k),m===0?f+=k:m<g&&(f+=2*k)}for(let m=0;m<v.length;m++)v[m]=v[m]/f;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=v,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:x}=this;h.dTheta.value=u,h.mipInt.value=x-i;let y=this._sizeLods[n];pa(t,3*y*(n>x-4?n-x+4:0),4*(this._cubeSize-y),3*y,2*y),o.setRenderTarget(t),o.render(l,Hs)}}function $l(e,t,i){let n=new Nt(e,t,i);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(e,t,i,n,r){e.viewport.set(t,i,n,r),e.scissor.set(t,i,n,r)}function Jl(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:go(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ec(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function go(){return`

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
	`}function td(e){let t=new WeakMap,i=null;function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===303||a===304,o=a===301||a===302;if(s||o){let c=t.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return i===null&&(i=new io(e)),c=s?i.fromEquirectangular(r,c):i.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,t.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&function(d){let u=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&u++;return u===p}(h)?(i===null&&(i=new io(e)),c=s?i.fromEquirectangular(r):i.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,t.set(r,c),r.addEventListener("dispose",n),c.texture):null}}}return r},dispose:function(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function id(e){let t={};function i(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(n){return i(n)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(n){let r=i(n);return r===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function nd(e,t,i,n){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&t.remove(l.index);for(let d in l.attributes)t.remove(l.attributes[d]);for(let d in l.morphAttributes){let u=l.morphAttributes[d];for(let p=0,g=u.length;p<g;p++)t.remove(u[p])}l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(t.remove(h),a.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,i.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let f=0,x=v.length;f<x;f+=3){let y=v[f+0],m=v[f+1],E=v[f+2];l.push(y,m,m,E,E,y)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let f=0,x=v.length/3-1;f<x;f+=3){let y=f+0,m=f+1,E=f+2;l.push(y,m,m,E,E,y)}}}let p=new((Yc(l))?fo:po)(l,1);p.version=u;let g=a.get(c);g&&t.remove(g),a.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,i.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)t.update(l[d],e.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let u=h[d];for(let p=0,g=u.length;p<g;p++)t.update(u[p],e.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function rd(e,t,i){let n,r,a;function s(o,c,l){l!==0&&(e.drawElementsInstanced(n,c,r,o*a,l),i.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){e.drawElements(n,c,r,o*a),i.update(c,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];i.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)s(o[u]/a,c[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,c,0,r,o,0,h,0,l);let u=0;for(let p=0;p<l;p++)u+=c[p]*h[p];i.update(u,n,1)}}}function ad(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(i,n,r){switch(t.calls++,n){case e.TRIANGLES:t.triangles+=r*(i/3);break;case e.LINES:t.lines+=r*(i/2);break;case e.LINE_STRIP:t.lines+=r*(i-1);break;case e.LINE_LOOP:t.lines+=r*i;break;case e.POINTS:t.points+=r*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function sd(e,t,i){let n=new WeakMap,r=new at;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,d=n.get(s);if(d===void 0||d.count!==h){let j=function(){A.dispose(),n.delete(s),s.removeEventListener("dispose",j)};d!==void 0&&d.texture.dispose();let u=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],x=s.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let m=s.attributes.position.count*y,E=1;m>t.maxTextureSize&&(E=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let k=new Float32Array(m*E*4*h),A=new ho(k,m,E,h);A.type=1015,A.needsUpdate=!0;let P=4*y;for(let z=0;z<h;z++){let G=v[z],X=f[z],B=x[z],te=m*E*4*z;for(let F=0;F<G.count;F++){let ee=F*P;u===!0&&(r.fromBufferAttribute(G,F),k[te+ee+0]=r.x,k[te+ee+1]=r.y,k[te+ee+2]=r.z,k[te+ee+3]=0),p===!0&&(r.fromBufferAttribute(X,F),k[te+ee+4]=r.x,k[te+ee+5]=r.y,k[te+ee+6]=r.z,k[te+ee+7]=0),g===!0&&(r.fromBufferAttribute(B,F),k[te+ee+8]=r.x,k[te+ee+9]=r.y,k[te+ee+10]=r.z,k[te+ee+11]=B.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new J(m,E)},n.set(s,d),s.addEventListener("dispose",j)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",a.morphTexture,i);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(e,"morphTargetBaseInfluence",p),o.getUniforms().setValue(e,"morphTargetInfluences",c)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}}}function od(e,t,i,n){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),i.remove(o.instanceMatrix),o.instanceColor!==null&&i.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,c=s.geometry,l=t.get(s,c);if(r.get(l)!==o&&(t.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(i.update(s.instanceMatrix,e.ARRAY_BUFFER),s.instanceColor!==null&&i.update(s.instanceColor,e.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}class vo extends zt{constructor(e,t,i,n,r,a,s,o,c,l=1026){if(l!==1026&&l!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===1026&&(i=1014),i===void 0&&l===1027&&(i=1020),super(null,n,r,a,s,o,l,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:1003,this.minFilter=o!==void 0?o:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}var nh=new zt,tc=new vo(1,1),rh=new ho,ah=new Qc,sh=new mo,ic=[],nc=[],rc=new Float32Array(16),ac=new Float32Array(9),sc=new Float32Array(4);function Qn(e,t,i){let n=e[0];if(n<=0||n>0)return e;let r=t*i,a=ic[r];if(a===void 0&&(a=new Float32Array(r),ic[r]=a),t!==0){n.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function vt(e,t){if(e.length!==t.length)return!1;for(let i=0,n=e.length;i<n;i++)if(e[i]!==t[i])return!1;return!0}function yt(e,t){for(let i=0,n=t.length;i<n;i++)e[i]=t[i]}function Oa(e,t){let i=nc[t];i===void 0&&(i=new Int32Array(t),nc[t]=i);for(let n=0;n!==t;++n)i[n]=e.allocateTextureUnit();return i}function ld(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function cd(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(vt(i,t))return;e.uniform2fv(this.addr,t),yt(i,t)}}function hd(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)i[0]===t.r&&i[1]===t.g&&i[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(vt(i,t))return;e.uniform3fv(this.addr,t),yt(i,t)}}function ud(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z&&i[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(vt(i,t))return;e.uniform4fv(this.addr,t),yt(i,t)}}function dd(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(vt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),yt(i,t)}else{if(vt(i,n))return;sc.set(n),e.uniformMatrix2fv(this.addr,!1,sc),yt(i,n)}}function pd(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(vt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),yt(i,t)}else{if(vt(i,n))return;ac.set(n),e.uniformMatrix3fv(this.addr,!1,ac),yt(i,n)}}function fd(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(vt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),yt(i,t)}else{if(vt(i,n))return;rc.set(n),e.uniformMatrix4fv(this.addr,!1,rc),yt(i,n)}}function md(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function gd(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(vt(i,t))return;e.uniform2iv(this.addr,t),yt(i,t)}}function vd(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(vt(i,t))return;e.uniform3iv(this.addr,t),yt(i,t)}}function yd(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z&&i[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(vt(i,t))return;e.uniform4iv(this.addr,t),yt(i,t)}}function xd(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function _d(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(vt(i,t))return;e.uniform2uiv(this.addr,t),yt(i,t)}}function Md(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(vt(i,t))return;e.uniform3uiv(this.addr,t),yt(i,t)}}function bd(e,t){let i=this.cache;if(t.x!==void 0)i[0]===t.x&&i[1]===t.y&&i[2]===t.z&&i[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(vt(i,t))return;e.uniform4uiv(this.addr,t),yt(i,t)}}function Sd(e,t,i){let n=this.cache,r=i.allocateTextureUnit(),a;n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r),this.type===e.SAMPLER_2D_SHADOW?(tc.compareFunction=515,a=tc):a=nh,i.setTexture2D(t||a,r)}function Td(e,t,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r),i.setTexture3D(t||ah,r)}function Ed(e,t,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r),i.setTextureCube(t||sh,r)}function wd(e,t,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r),i.setTexture2DArray(t||rh,r)}function Ad(e,t){e.uniform1fv(this.addr,t)}function Rd(e,t){let i=Qn(t,this.size,2);e.uniform2fv(this.addr,i)}function kd(e,t){let i=Qn(t,this.size,3);e.uniform3fv(this.addr,i)}function Cd(e,t){let i=Qn(t,this.size,4);e.uniform4fv(this.addr,i)}function Id(e,t){let i=Qn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Pd(e,t){let i=Qn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function zd(e,t){let i=Qn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Ld(e,t){e.uniform1iv(this.addr,t)}function Dd(e,t){e.uniform2iv(this.addr,t)}function Ud(e,t){e.uniform3iv(this.addr,t)}function Nd(e,t){e.uniform4iv(this.addr,t)}function Od(e,t){e.uniform1uiv(this.addr,t)}function Bd(e,t){e.uniform2uiv(this.addr,t)}function Fd(e,t){e.uniform3uiv(this.addr,t)}function Hd(e,t){e.uniform4uiv(this.addr,t)}function Gd(e,t,i){let n=this.cache,r=t.length,a=Oa(i,r);vt(n,a)||(e.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==r;++s)i.setTexture2D(t[s]||nh,a[s])}function Vd(e,t,i){let n=this.cache,r=t.length,a=Oa(i,r);vt(n,a)||(e.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==r;++s)i.setTexture3D(t[s]||ah,a[s])}function Wd(e,t,i){let n=this.cache,r=t.length,a=Oa(i,r);vt(n,a)||(e.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==r;++s)i.setTextureCube(t[s]||sh,a[s])}function Xd(e,t,i){let n=this.cache,r=t.length,a=Oa(i,r);vt(n,a)||(e.uniform1iv(this.addr,a),yt(n,a));for(let s=0;s!==r;++s)i.setTexture2DArray(t[s]||rh,a[s])}class oh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=function(n){switch(n){case 5126:return ld;case 35664:return cd;case 35665:return hd;case 35666:return ud;case 35674:return dd;case 35675:return pd;case 35676:return fd;case 5124:case 35670:return md;case 35667:case 35671:return gd;case 35668:case 35672:return vd;case 35669:case 35673:return yd;case 5125:return xd;case 36294:return _d;case 36295:return Md;case 36296:return bd;case 35678:case 36198:case 36298:case 36306:case 35682:return Sd;case 35679:case 36299:case 36307:return Td;case 35680:case 36300:case 36308:case 36293:return Ed;case 36289:case 36303:case 36311:case 36292:return wd}}(t.type)}}class lh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(n){switch(n){case 5126:return Ad;case 35664:return Rd;case 35665:return kd;case 35666:return Cd;case 35674:return Id;case 35675:return Pd;case 35676:return zd;case 5124:case 35670:return Ld;case 35667:case 35671:return Dd;case 35668:case 35672:return Ud;case 35669:case 35673:return Nd;case 5125:return Od;case 36294:return Bd;case 36295:return Fd;case 36296:return Hd;case 35678:case 36198:case 36298:case 36306:case 35682:return Gd;case 35679:case 36299:case 36307:return Vd;case 35680:case 36300:case 36308:case 36293:return Wd;case 36289:case 36303:case 36311:case 36292:return Xd}}(t.type)}}class ch{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let s=n[r];s.setValue(e,t[s.id],i)}}}var js=/(\w+)(\])?(\[|\.)?/g;function oc(e,t){e.seq.push(t),e.map[t.id]=t}function jd(e,t,i){let n=e.name,r=n.length;for(js.lastIndex=0;;){let a=js.exec(n),s=js.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){oc(i,l===void 0?new oh(o,e,t):new lh(o,e,t));break}{let h=i.map[o];h===void 0&&(h=new ch(o),oc(i,h)),i=h}}}class Tr{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);jd(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let s=t[r],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}}function lc(e,t,i){let n=e.createShader(t);return e.shaderSource(n,i),e.compileShader(n),n}var qd=0,cc=new Le;function hc(e,t,i){let n=e.getShaderParameter(t,e.COMPILE_STATUS),r=e.getShaderInfoLog(t).trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+r+`

`+function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let g=p+1;h.push(`${g===c?">":" "} ${g}: ${l[p]}`)}return h.join(`
`)}(e.getShaderSource(t),s)}return r}function Yd(e,t){let i=function(n){je._getMatrix(cc,je.workingColorSpace,n);let r=`mat3( ${cc.elements.map((a)=>a.toFixed(4))} )`;switch(je.getTransfer(n)){case"linear":return[r,"LinearTransferOETF"];case"srgb":return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Zd(e,t){let i;switch(t){case 1:i="Linear";break;case 2:i="Reinhard";break;case 3:i="Cineon";break;case 4:i="ACESFilmic";break;case 6:i="AgX";break;case 7:i="Neutral";break;case 5:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var fa=new S;function Kd(){return je.getLuminanceCoefficients(fa),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${fa.x.toFixed(4)}, ${fa.y.toFixed(4)}, ${fa.z.toFixed(4)} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function yr(e){return e!==""}function uc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qd=/^[ \t]*#include +<([\w\d./]+)>/gm;function no(e){return e.replace(Qd,Jd)}var $d=new Map;function Jd(e,t){let i=Oe[t];if(i===void 0){let n=$d.get(t);if(n===void 0)throw Error("Can not resolve #include <"+t+">");i=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return no(i)}var ep=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(e){return e.replace(ep,tp)}function tp(e,t,i,n){let r="";for(let a=parseInt(t);a<parseInt(i);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function fc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function ip(e,t,i,n){let r=e.getContext(),{defines:a,vertexShader:s,fragmentShader:o}=i,c=function(X){let B="SHADOWMAP_TYPE_BASIC";return X.shadowMapType===1?B="SHADOWMAP_TYPE_PCF":X.shadowMapType===2?B="SHADOWMAP_TYPE_PCF_SOFT":X.shadowMapType===3&&(B="SHADOWMAP_TYPE_VSM"),B}(i),l=function(X){let B="ENVMAP_TYPE_CUBE";if(X.envMap)switch(X.envMapMode){case 301:case 302:B="ENVMAP_TYPE_CUBE";break;case 306:B="ENVMAP_TYPE_CUBE_UV"}return B}(i),h=function(X){let B="ENVMAP_MODE_REFLECTION";return X.envMap&&X.envMapMode===302&&(B="ENVMAP_MODE_REFRACTION"),B}(i),d=function(X){let B="ENVMAP_BLENDING_NONE";if(X.envMap)switch(X.combine){case 0:B="ENVMAP_BLENDING_MULTIPLY";break;case 1:B="ENVMAP_BLENDING_MIX";break;case 2:B="ENVMAP_BLENDING_ADD"}return B}(i),u=function(X){let B=X.envMapCubeUVHeight;if(B===null)return null;let te=Math.log2(B)-2,F=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,te),112)),texelHeight:F,maxMip:te}}(i),p=function(X){return[X.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",X.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}(i),g=function(X){let B=[];for(let te in X){let F=X[te];F!==!1&&B.push("#define "+te+" "+F)}return B.join(`
`)}(a),v=r.createProgram(),f,x,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(yr).join(`
`),f.length>0&&(f+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(yr).join(`
`),x.length>0&&(x+=`
`)):(f=[fc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),x=[fc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+l:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==0?"#define TONE_MAPPING":"",i.toneMapping!==0?Oe.tonemapping_pars_fragment:"",i.toneMapping!==0?Zd("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Yd("linearToOutputTexel",i.outputColorSpace),Kd(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yr).join(`
`)),s=no(s),s=uc(s,i),s=dc(s,i),o=no(o),o=uc(o,i),o=dc(o,i),s=pc(s),o=pc(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let m=y+f+s,E=y+x+o,k=lc(r,r.VERTEX_SHADER,m),A=lc(r,r.FRAGMENT_SHADER,E);function P(X){if(e.debug.checkShaderErrors){let B=r.getProgramInfoLog(v).trim(),te=r.getShaderInfoLog(k).trim(),F=r.getShaderInfoLog(A).trim(),ee=!0,K=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ee=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,v,k,A);else{let re=hc(r,k,"vertex"),ae=hc(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+B+`
`+re+`
`+ae)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):te!==""&&F!==""||(K=!1);K&&(X.diagnostics={runnable:ee,programLog:B,vertexShader:{log:te,prefix:f},fragmentShader:{log:F,prefix:x}})}r.deleteShader(k),r.deleteShader(A),j=new Tr(r,v),z=function(B,te){let F={},ee=B.getProgramParameter(te,B.ACTIVE_ATTRIBUTES);for(let K=0;K<ee;K++){let re=B.getActiveAttrib(te,K),ae=re.name,ge=1;re.type===B.FLOAT_MAT2&&(ge=2),re.type===B.FLOAT_MAT3&&(ge=3),re.type===B.FLOAT_MAT4&&(ge=4),F[ae]={type:re.type,location:B.getAttribLocation(te,ae),locationSize:ge}}return F}(r,v)}let j,z;r.attachShader(v,k),r.attachShader(v,A),i.index0AttributeName!==void 0?r.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return j===void 0&&P(this),j},this.getAttributes=function(){return z===void 0&&P(this),z};let G=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(v,37297)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=qd++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=k,this.fragmentShader=A,this}var np=0;class hh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:i}=e,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uh(e),t.set(e,i)),i}}class uh{constructor(e){this.id=np++,this.code=e,this.usedTimes=0}}function rp(e,t,i,n,r,a,s){let o=new uo,c=new hh,l=new Set,h=[],{logarithmicDepthBuffer:d,vertexTextures:u,precision:p}=r,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,x,y,m,E){let k=m.fog,A=E.geometry,P=f.isMeshStandardMaterial?m.environment:null,j=(f.isMeshStandardMaterial?i:t).get(f.envMap||P),z=j&&j.mapping===306?j.image.height:null,G=g[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let X=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,B=X!==void 0?X.length:0,te,F,ee,K,re=0;if(A.morphAttributes.position!==void 0&&(re=1),A.morphAttributes.normal!==void 0&&(re=2),A.morphAttributes.color!==void 0&&(re=3),G){let hr=li[G];te=hr.vertexShader,F=hr.fragmentShader}else te=f.vertexShader,F=f.fragmentShader,c.update(f),ee=c.getVertexShaderID(f),K=c.getFragmentShaderID(f);let ae=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),ne=E.isInstancedMesh===!0,le=E.isBatchedMesh===!0,pe=!!f.map,ye=!!f.matcap,we=!!j,ie=!!f.aoMap,R=!!f.lightMap,T=!!f.bumpMap,w=!!f.normalMap,L=!!f.displacementMap,C=!!f.emissiveMap,D=!!f.metalnessMap,M=!!f.roughnessMap,I=f.anisotropy>0,U=f.clearcoat>0,Y=f.dispersion>0,V=f.iridescence>0,W=f.sheen>0,se=f.transmission>0,he=I&&!!f.anisotropyMap,de=U&&!!f.clearcoatMap,ve=U&&!!f.clearcoatNormalMap,Te=U&&!!f.clearcoatRoughnessMap,Ie=V&&!!f.iridescenceMap,Fe=V&&!!f.iridescenceThicknessMap,Ye=W&&!!f.sheenColorMap,Se=W&&!!f.sheenRoughnessMap,Ke=!!f.specularMap,qe=!!f.specularColorMap,ct=!!f.specularIntensityMap,xe=se&&!!f.transmissionMap,it=se&&!!f.thicknessMap,Je=!!f.gradientMap,An=!!f.alphaMap,Zt=f.alphaTest>0,vi=!!f.alphaHash,Ji=!!f.extensions,N=0;f.toneMapped&&(ae!==null&&ae.isXRRenderTarget!==!0||(N=e.toneMapping));let en={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:te,fragmentShader:F,defines:f.defines,customVertexShaderID:ee,customFragmentShaderID:K,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:le,batchingColor:le&&E._colorsTexture!==null,instancing:ne,instancingColor:ne&&E.instanceColor!==null,instancingMorph:ne&&E.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?e.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:"srgb-linear",alphaToCoverage:!!f.alphaToCoverage,map:pe,matcap:ye,envMap:we,envMapMode:we&&j.mapping,envMapCubeUVHeight:z,aoMap:ie,lightMap:R,bumpMap:T,normalMap:w,displacementMap:u&&L,emissiveMap:C,normalMapObjectSpace:w&&f.normalMapType===1,normalMapTangentSpace:w&&f.normalMapType===0,metalnessMap:D,roughnessMap:M,anisotropy:I,anisotropyMap:he,clearcoat:U,clearcoatMap:de,clearcoatNormalMap:ve,clearcoatRoughnessMap:Te,dispersion:Y,iridescence:V,iridescenceMap:Ie,iridescenceThicknessMap:Fe,sheen:W,sheenColorMap:Ye,sheenRoughnessMap:Se,specularMap:Ke,specularColorMap:qe,specularIntensityMap:ct,transmission:se,transmissionMap:xe,thicknessMap:it,gradientMap:Je,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:An,alphaTest:Zt,alphaHash:vi,combine:f.combine,mapUv:pe&&v(f.map.channel),aoMapUv:ie&&v(f.aoMap.channel),lightMapUv:R&&v(f.lightMap.channel),bumpMapUv:T&&v(f.bumpMap.channel),normalMapUv:w&&v(f.normalMap.channel),displacementMapUv:L&&v(f.displacementMap.channel),emissiveMapUv:C&&v(f.emissiveMap.channel),metalnessMapUv:D&&v(f.metalnessMap.channel),roughnessMapUv:M&&v(f.roughnessMap.channel),anisotropyMapUv:he&&v(f.anisotropyMap.channel),clearcoatMapUv:de&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:ve&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(f.sheenRoughnessMap.channel),specularMapUv:Ke&&v(f.specularMap.channel),specularColorMapUv:qe&&v(f.specularColorMap.channel),specularIntensityMapUv:ct&&v(f.specularIntensityMap.channel),transmissionMapUv:xe&&v(f.transmissionMap.channel),thicknessMapUv:it&&v(f.thicknessMap.channel),alphaMapUv:An&&v(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(w||I),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!A.attributes.uv&&(pe||An),fog:!!k,useFog:f.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ge,skinning:E.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:re,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:N,decodeVideoTexture:pe&&f.map.isVideoTexture===!0&&je.getTransfer(f.map.colorSpace)==="srgb",decodeVideoTextureEmissive:C&&f.emissiveMap.isVideoTexture===!0&&je.getTransfer(f.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ji&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ji&&f.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)x.push(y),x.push(f.defines[y]);return f.isRawShaderMaterial===!1&&(function(y,m){y.push(m.precision),y.push(m.outputColorSpace),y.push(m.envMapMode),y.push(m.envMapCubeUVHeight),y.push(m.mapUv),y.push(m.alphaMapUv),y.push(m.lightMapUv),y.push(m.aoMapUv),y.push(m.bumpMapUv),y.push(m.normalMapUv),y.push(m.displacementMapUv),y.push(m.emissiveMapUv),y.push(m.metalnessMapUv),y.push(m.roughnessMapUv),y.push(m.anisotropyMapUv),y.push(m.clearcoatMapUv),y.push(m.clearcoatNormalMapUv),y.push(m.clearcoatRoughnessMapUv),y.push(m.iridescenceMapUv),y.push(m.iridescenceThicknessMapUv),y.push(m.sheenColorMapUv),y.push(m.sheenRoughnessMapUv),y.push(m.specularMapUv),y.push(m.specularColorMapUv),y.push(m.specularIntensityMapUv),y.push(m.transmissionMapUv),y.push(m.thicknessMapUv),y.push(m.combine),y.push(m.fogExp2),y.push(m.sizeAttenuation),y.push(m.morphTargetsCount),y.push(m.morphAttributeCount),y.push(m.numDirLights),y.push(m.numPointLights),y.push(m.numSpotLights),y.push(m.numSpotLightMaps),y.push(m.numHemiLights),y.push(m.numRectAreaLights),y.push(m.numDirLightShadows),y.push(m.numPointLightShadows),y.push(m.numSpotLightShadows),y.push(m.numSpotLightShadowsWithMaps),y.push(m.numLightProbes),y.push(m.shadowMapType),y.push(m.toneMapping),y.push(m.numClippingPlanes),y.push(m.numClipIntersection),y.push(m.depthPacking)}(x,f),function(y,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reverseDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),y.push(o.mask)}(x,f),x.push(e.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=g[f.type],y;if(x){let m=li[x];y=Wi.clone(m.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,x){let y;for(let m=0,E=h.length;m<E;m++){let k=h[m];if(k.cacheKey===x){y=k,++y.usedTimes;break}}return y===void 0&&(y=new ip(e,x,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let x=h.indexOf(f);h[x]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function ap(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let i=e.get(t);return i===void 0&&(i={},e.set(t,i)),i},remove:function(t){e.delete(t)},update:function(t,i,n){e.get(t)[i]=n},dispose:function(){e=new WeakMap}}}function sp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function mc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function gc(){let e=[],t=0,i=[],n=[],r=[];function a(s,o,c,l,h,d){let u=e[t];return u===void 0?(u={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:d},e[t]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=s.renderOrder,u.z=h,u.group=d),t++,u}return{opaque:i,transmissive:n,transparent:r,init:function(){t=0,i.length=0,n.length=0,r.length=0},push:function(s,o,c,l,h,d){let u=a(s,o,c,l,h,d);c.transmission>0?n.push(u):c.transparent===!0?r.push(u):i.push(u)},unshift:function(s,o,c,l,h,d){let u=a(s,o,c,l,h,d);c.transmission>0?n.unshift(u):c.transparent===!0?r.unshift(u):i.unshift(u)},finish:function(){for(let s=t,o=e.length;s<o;s++){let c=e[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){i.length>1&&i.sort(s||sp),n.length>1&&n.sort(o||mc),r.length>1&&r.sort(o||mc)}}}function op(){let e=new WeakMap;return{get:function(t,i){let n=e.get(t),r;return n===void 0?(r=new gc,e.set(t,[r])):i>=n.length?(r=new gc,n.push(r)):r=n[i],r},dispose:function(){e=new WeakMap}}}function lp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new S,color:new Me};break;case"SpotLight":i={position:new S,direction:new S,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new S,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new S,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new S,halfWidth:new S,halfHeight:new S}}return e[t.id]=i,i}}}var cp=0;function hp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function up(e){let t=new lp,i=function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1000}}return o[c.id]=l,l}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new S);let r=new S,a=new De,s=new De;return{setup:function(o){let c=0,l=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,u=0,p=0,g=0,v=0,f=0,x=0,y=0,m=0,E=0,k=0;o.sort(hp);for(let P=0,j=o.length;P<j;P++){let z=o[P],{color:G,intensity:X,distance:B}=z,te=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)c+=G.r*X,l+=G.g*X,h+=G.b*X;else if(z.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(z.sh.coefficients[F],X);k++}else if(z.isDirectionalLight){let F=t.get(z);if(F.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ee=z.shadow,K=i.get(z);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=te,n.directionalShadowMatrix[d]=z.shadow.matrix,f++}n.directional[d]=F,d++}else if(z.isSpotLight){let F=t.get(z);F.position.setFromMatrixPosition(z.matrixWorld),F.color.copy(G).multiplyScalar(X),F.distance=B,F.coneCos=Math.cos(z.angle),F.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),F.decay=z.decay,n.spot[p]=F;let ee=z.shadow;if(z.map&&(n.spotLightMap[m]=z.map,m++,ee.updateMatrices(z),z.castShadow&&E++),n.spotLightMatrix[p]=ee.matrix,z.castShadow){let K=i.get(z);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,n.spotShadow[p]=K,n.spotShadowMap[p]=te,y++}p++}else if(z.isRectAreaLight){let F=t.get(z);F.color.copy(G).multiplyScalar(X),F.halfWidth.set(0.5*z.width,0,0),F.halfHeight.set(0,0.5*z.height,0),n.rectArea[g]=F,g++}else if(z.isPointLight){let F=t.get(z);if(F.color.copy(z.color).multiplyScalar(z.intensity),F.distance=z.distance,F.decay=z.decay,z.castShadow){let ee=z.shadow,K=i.get(z);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,K.shadowCameraNear=ee.camera.near,K.shadowCameraFar=ee.camera.far,n.pointShadow[u]=K,n.pointShadowMap[u]=te,n.pointShadowMatrix[u]=z.shadow.matrix,x++}n.point[u]=F,u++}else if(z.isHemisphereLight){let F=t.get(z);F.skyColor.copy(z.color).multiplyScalar(X),F.groundColor.copy(z.groundColor).multiplyScalar(X),n.hemi[v]=F,v++}}g>0&&(e.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let A=n.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===p&&A.rectAreaLength===g&&A.hemiLength===v&&A.numDirectionalShadows===f&&A.numPointShadows===x&&A.numSpotShadows===y&&A.numSpotMaps===m&&A.numLightProbes===k||(n.directional.length=d,n.spot.length=p,n.rectArea.length=g,n.point.length=u,n.hemi.length=v,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+m-E,n.spotLightMap.length=m,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=k,A.directionalLength=d,A.pointLength=u,A.spotLength=p,A.rectAreaLength=g,A.hemiLength=v,A.numDirectionalShadows=f,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=m,A.numLightProbes=k,n.version=cp++)},setupView:function(o,c){let l=0,h=0,d=0,u=0,p=0,g=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let x=o[v];if(x.isDirectionalLight){let y=n.directional[l];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),l++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=n.rectArea[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),s.identity(),a.copy(x.matrixWorld),a.premultiply(g),s.extractRotation(a),y.halfWidth.set(0.5*x.width,0,0),y.halfHeight.set(0,0.5*x.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),u++}else if(x.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),p++}}},state:n}}function vc(e){let t=new up(e),i=[],n=[],r={lightsArray:i,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,i.length=0,n.length=0},state:r,setupLights:function(){t.setup(i)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){n.push(a)}}}function dp(e){let t=new WeakMap;return{get:function(i,n=0){let r=t.get(i),a;return r===void 0?(a=new vc(e),t.set(i,[a])):n>=r.length?(a=new vc(e),r.push(a)):a=r[n],a},dispose:function(){t=new WeakMap}}}class dh extends Ri{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ph extends Ri{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function pp(e,t,i){let n=new Ir,r=new J,a=new J,s=new at,o=new dh({depthPacking:3201}),c=new ph,l={},h=i.maxTextureSize,d={[0]:1,[1]:0,[2]:2},u=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new bt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new fe(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;function y(A,P){let j=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Nt(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(P,null,j,u,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(P,null,j,p,v,null)}function m(A,P,j,z){let G=null,X=j.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)G=X;else if(G=j.isPointLight===!0?c:o,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let B=G.uuid,te=P.uuid,F=l[B];F===void 0&&(F={},l[B]=F);let ee=F[te];ee===void 0&&(ee=G.clone(),F[te]=ee,P.addEventListener("dispose",k)),G=ee}if(G.visible=P.visible,G.wireframe=P.wireframe,G.side=z===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:d[P.side],G.alphaMap=P.alphaMap,G.alphaTest=P.alphaTest,G.map=P.map,G.clipShadows=P.clipShadows,G.clippingPlanes=P.clippingPlanes,G.clipIntersection=P.clipIntersection,G.displacementMap=P.displacementMap,G.displacementScale=P.displacementScale,G.displacementBias=P.displacementBias,G.wireframeLinewidth=P.wireframeLinewidth,G.linewidth=P.linewidth,j.isPointLight===!0&&G.isMeshDistanceMaterial===!0)e.properties.get(G).light=j;return G}function E(A,P,j,z,G){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld);let B=t.update(A),te=A.material;if(Array.isArray(te)){let F=B.groups;for(let ee=0,K=F.length;ee<K;ee++){let re=F[ee],ae=te[re.materialIndex];if(ae&&ae.visible){let ge=m(A,ae,z,G);A.onBeforeShadow(e,A,P,j,B,ge,re),e.renderBufferDirect(j,null,B,ge,A,re),A.onAfterShadow(e,A,P,j,B,ge,re)}}}else if(te.visible){let F=m(A,te,z,G);A.onBeforeShadow(e,A,P,j,B,F,null),e.renderBufferDirect(j,null,B,F,A,null),A.onAfterShadow(e,A,P,j,B,F,null)}}let X=A.children;for(let B=0,te=X.length;B<te;B++)E(X[B],P,j,z,G)}function k(A){A.target.removeEventListener("dispose",k);for(let P in l){let j=l[P],z=A.target.uuid;if(z in j)j[z].dispose(),delete j[z]}}this.render=function(A,P,j){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(A.length===0)return;let z=e.getRenderTarget(),G=e.getActiveCubeFace(),X=e.getActiveMipmapLevel(),B=e.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let te=x!==3&&this.type===3,F=x===3&&this.type!==3;for(let ee=0,K=A.length;ee<K;ee++){let re=A[ee],ae=re.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let ge=ae.getFrameExtents();if(r.multiply(ge),a.copy(ae.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ge.x),r.x=a.x*ge.x,ae.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ge.y),r.y=a.y*ge.y,ae.mapSize.y=a.y)),ae.map===null||te===!0||F===!0){let le=this.type!==3?{minFilter:1003,magFilter:1003}:{};ae.map!==null&&ae.map.dispose(),ae.map=new Nt(r.x,r.y,le),ae.map.texture.name=re.name+".shadowMap",ae.camera.updateProjectionMatrix()}e.setRenderTarget(ae.map),e.clear();let ne=ae.getViewportCount();for(let le=0;le<ne;le++){let pe=ae.getViewport(le);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),B.viewport(s),ae.updateMatrices(re,le),n=ae.getFrustum(),E(P,j,ae.camera,re,this.type)}ae.isPointLightShadow!==!0&&this.type===3&&y(ae,j),ae.needsUpdate=!1}x=this.type,f.needsUpdate=!1,e.setRenderTarget(z,G,X)}}var fp={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function mp(e,t){let i=new function(){let M=!1,I=new at,U=null,Y=new at(0,0,0,0);return{setMask:function(V){U===V||M||(e.colorMask(V,V,V,V),U=V)},setLocked:function(V){M=V},setClear:function(V,W,se,he,de){de===!0&&(V*=he,W*=he,se*=he),I.set(V,W,se,he),Y.equals(I)===!1&&(e.clearColor(V,W,se,he),Y.copy(I))},reset:function(){M=!1,U=null,Y.set(-1,0,0,0)}}},n=new function(){let M=!1,I=!1,U=null,Y=null,V=null;return{setReversed:function(W){if(I!==W){let se=t.get("EXT_clip_control");I?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let he=V;V=null,this.setClear(he)}I=W},getReversed:function(){return I},setTest:function(W){W?we(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(W){U===W||M||(e.depthMask(W),U=W)},setFunc:function(W){if(I&&(W=fp[W]),Y!==W){switch(W){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}Y=W}},setLocked:function(W){M=W},setClear:function(W){V!==W&&(I&&(W=1-W),e.clearDepth(W),V=W)},reset:function(){M=!1,U=null,Y=null,V=null,I=!1}}},r=new function(){let M=!1,I=null,U=null,Y=null,V=null,W=null,se=null,he=null,de=null;return{setTest:function(ve){M||(ve?we(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(ve){I===ve||M||(e.stencilMask(ve),I=ve)},setFunc:function(ve,Te,Ie){U===ve&&Y===Te&&V===Ie||(e.stencilFunc(ve,Te,Ie),U=ve,Y=Te,V=Ie)},setOp:function(ve,Te,Ie){W===ve&&se===Te&&he===Ie||(e.stencilOp(ve,Te,Ie),W=ve,se=Te,he=Ie)},setLocked:function(ve){M=ve},setClear:function(ve){de!==ve&&(e.clearStencil(ve),de=ve)},reset:function(){M=!1,I=null,U=null,Y=null,V=null,W=null,se=null,he=null,de=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,g=null,v=null,f=null,x=null,y=null,m=null,E=new Me(0,0,0),k=0,A=!1,P=null,j=null,z=null,G=null,X=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,F=0,ee=e.getParameter(e.VERSION);ee.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(ee)[1]),te=F>=1):ee.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),te=F>=2);let K=null,re={},ae=e.getParameter(e.SCISSOR_BOX),ge=e.getParameter(e.VIEWPORT),ne=new at().fromArray(ae),le=new at().fromArray(ge);function pe(M,I,U,Y){let V=new Uint8Array(4),W=e.createTexture();e.bindTexture(M,W),e.texParameteri(M,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let se=0;se<U;se++)M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY?e.texImage3D(I,0,e.RGBA,1,1,Y,0,e.RGBA,e.UNSIGNED_BYTE,V):e.texImage2D(I+se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,V);return W}let ye={};function we(M){o[M]!==!0&&(e.enable(M),o[M]=!0)}function ie(M){o[M]!==!1&&(e.disable(M),o[M]=!1)}ye[e.TEXTURE_2D]=pe(e.TEXTURE_2D,e.TEXTURE_2D,1),ye[e.TEXTURE_CUBE_MAP]=pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[e.TEXTURE_2D_ARRAY]=pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ye[e.TEXTURE_3D]=pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),n.setClear(1),r.setClear(0),we(e.DEPTH_TEST),n.setFunc(3),L(!1),C(1),we(e.CULL_FACE),w(0);let R={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let T={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function w(M,I,U,Y,V,W,se,he,de,ve){if(M!==0){if(u===!1&&(we(e.BLEND),u=!0),M===5)V=V||I,W=W||U,se=se||Y,I===g&&V===x||(e.blendEquationSeparate(R[I],R[V]),g=I,x=V),U===v&&Y===f&&W===y&&se===m||(e.blendFuncSeparate(T[U],T[Y],T[W],T[se]),v=U,f=Y,y=W,m=se),he.equals(E)!==!1&&de===k||(e.blendColor(he.r,he.g,he.b,de),E.copy(he),k=de),p=M,A=!1;else if(M!==p||ve!==A){if(g===100&&x===100||(e.blendEquation(e.FUNC_ADD),g=100,x=100),ve)switch(M){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}v=null,f=null,y=null,m=null,E.set(0,0,0),k=0,p=M,A=ve}}else u===!0&&(ie(e.BLEND),u=!1)}function L(M){P!==M&&(M?e.frontFace(e.CW):e.frontFace(e.CCW),P=M)}function C(M){M!==0?(we(e.CULL_FACE),M!==j&&(M===1?e.cullFace(e.BACK):M===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ie(e.CULL_FACE),j=M}function D(M,I,U){M?(we(e.POLYGON_OFFSET_FILL),G===I&&X===U||(e.polygonOffset(I,U),G=I,X=U)):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:n,stencil:r},enable:we,disable:ie,bindFramebuffer:function(M,I){return c[M]!==I&&(e.bindFramebuffer(M,I),c[M]=I,M===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=I),M===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let U=h,Y=!1;if(M){U=l.get(I),U===void 0&&(U=[],l.set(I,U));let V=M.textures;if(U.length!==V.length||U[0]!==e.COLOR_ATTACHMENT0){for(let W=0,se=V.length;W<se;W++)U[W]=e.COLOR_ATTACHMENT0+W;U.length=V.length,Y=!0}}else U[0]!==e.BACK&&(U[0]=e.BACK,Y=!0);Y&&e.drawBuffers(U)},useProgram:function(M){return d!==M&&(e.useProgram(M),d=M,!0)},setBlending:w,setMaterial:function(M,I){M.side===2?ie(e.CULL_FACE):we(e.CULL_FACE);let U=M.side===1;I&&(U=!U),L(U),M.blending===1&&M.transparent===!1?w(0):w(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),i.setMask(M.colorWrite);let Y=M.stencilWrite;r.setTest(Y),Y&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),D(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?we(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:C,setLineWidth:function(M){M!==z&&(te&&e.lineWidth(M),z=M)},setPolygonOffset:D,setScissorTest:function(M){M?we(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=e.TEXTURE0+B-1),K!==M&&(e.activeTexture(M),K=M)},bindTexture:function(M,I,U){U===void 0&&(U=K===null?e.TEXTURE0+B-1:K);let Y=re[U];Y===void 0&&(Y={type:void 0,texture:void 0},re[U]=Y),Y.type===M&&Y.texture===I||(K!==U&&(e.activeTexture(U),K=U),e.bindTexture(M,I||ye[M]),Y.type=M,Y.texture=I)},unbindTexture:function(){let M=re[K];M!==void 0&&M.type!==void 0&&(e.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,I){let U=s.get(I);U===void 0&&(U=new WeakMap,s.set(I,U));let Y=U.get(M);Y===void 0&&(Y=e.getUniformBlockIndex(I,M.name),U.set(M,Y))},uniformBlockBinding:function(M,I){let U=s.get(I).get(M);a.get(I)!==U&&(e.uniformBlockBinding(I,U,M.__bindingPointIndex),a.set(I,U))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){ne.equals(M)===!1&&(e.scissor(M.x,M.y,M.z,M.w),ne.copy(M))},viewport:function(M){le.equals(M)===!1&&(e.viewport(M.x,M.y,M.z,M.w),le.copy(M))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),o={},K=null,re={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,g=null,v=null,f=null,x=null,y=null,m=null,E=new Me(0,0,0),k=0,A=!1,P=null,j=null,z=null,G=null,X=null,ne.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),i.reset(),n.reset(),r.reset()}}}function yc(e,t,i,n){let r=function(a){switch(a){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${a}.`)}(n);switch(i){case 1021:case 1024:return e*t;case 1025:return e*t*2;case 1028:case 1029:return e*t/r.components*r.byteLength;case 1030:case 1031:return e*t*2/r.components*r.byteLength;case 1022:return e*t*3/r.components*r.byteLength;case 1023:case 1033:return e*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function gp(e,t,i,n,r,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new J,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function g(R,T){return p?new OffscreenCanvas(R,T):Ia("canvas")}function v(R,T,w){let L=1,C=ie(R);if((C.width>w||C.height>w)&&(L=w/Math.max(C.width,C.height)),L<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let D=Math.floor(L*C.width),M=Math.floor(L*C.height);d===void 0&&(d=g(D,M));let I=T?g(D,M):d;return I.width=D,I.height=M,I.getContext("2d").drawImage(R,0,0,D,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+D+"x"+M+")."),I}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),R}return R}function f(R){return R.generateMipmaps}function x(R){e.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(R,T,w,L,C=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let D=T;if(T===e.RED&&(w===e.FLOAT&&(D=e.R32F),w===e.HALF_FLOAT&&(D=e.R16F),w===e.UNSIGNED_BYTE&&(D=e.R8)),T===e.RED_INTEGER&&(w===e.UNSIGNED_BYTE&&(D=e.R8UI),w===e.UNSIGNED_SHORT&&(D=e.R16UI),w===e.UNSIGNED_INT&&(D=e.R32UI),w===e.BYTE&&(D=e.R8I),w===e.SHORT&&(D=e.R16I),w===e.INT&&(D=e.R32I)),T===e.RG&&(w===e.FLOAT&&(D=e.RG32F),w===e.HALF_FLOAT&&(D=e.RG16F),w===e.UNSIGNED_BYTE&&(D=e.RG8)),T===e.RG_INTEGER&&(w===e.UNSIGNED_BYTE&&(D=e.RG8UI),w===e.UNSIGNED_SHORT&&(D=e.RG16UI),w===e.UNSIGNED_INT&&(D=e.RG32UI),w===e.BYTE&&(D=e.RG8I),w===e.SHORT&&(D=e.RG16I),w===e.INT&&(D=e.RG32I)),T===e.RGB_INTEGER&&(w===e.UNSIGNED_BYTE&&(D=e.RGB8UI),w===e.UNSIGNED_SHORT&&(D=e.RGB16UI),w===e.UNSIGNED_INT&&(D=e.RGB32UI),w===e.BYTE&&(D=e.RGB8I),w===e.SHORT&&(D=e.RGB16I),w===e.INT&&(D=e.RGB32I)),T===e.RGBA_INTEGER&&(w===e.UNSIGNED_BYTE&&(D=e.RGBA8UI),w===e.UNSIGNED_SHORT&&(D=e.RGBA16UI),w===e.UNSIGNED_INT&&(D=e.RGBA32UI),w===e.BYTE&&(D=e.RGBA8I),w===e.SHORT&&(D=e.RGBA16I),w===e.INT&&(D=e.RGBA32I)),T===e.RGB&&w===e.UNSIGNED_INT_5_9_9_9_REV&&(D=e.RGB9_E5),T===e.RGBA){let M=C?"linear":je.getTransfer(L);w===e.FLOAT&&(D=e.RGBA32F),w===e.HALF_FLOAT&&(D=e.RGBA16F),w===e.UNSIGNED_BYTE&&(D=M==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),w===e.UNSIGNED_SHORT_4_4_4_4&&(D=e.RGBA4),w===e.UNSIGNED_SHORT_5_5_5_1&&(D=e.RGB5_A1)}return D!==e.R16F&&D!==e.R32F&&D!==e.RG16F&&D!==e.RG32F&&D!==e.RGBA16F&&D!==e.RGBA32F||t.get("EXT_color_buffer_float"),D}function E(R,T){let w;return R?T===null||T===1014||T===1020?w=e.DEPTH24_STENCIL8:T===1015?w=e.DEPTH32F_STENCIL8:T===1012&&(w=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===1014||T===1020?w=e.DEPTH_COMPONENT24:T===1015?w=e.DEPTH_COMPONENT32F:T===1012&&(w=e.DEPTH_COMPONENT16),w}function k(R,T){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function A(R){let T=R.target;T.removeEventListener("dispose",A),function(w){let L=n.get(w);if(L.__webglInit===void 0)return;let C=w.source,D=u.get(C);if(D){let M=D[L.__cacheKey];M.usedTimes--,M.usedTimes===0&&j(w),Object.keys(D).length===0&&u.delete(C)}n.remove(w)}(T),T.isVideoTexture&&h.delete(T)}function P(R){let T=R.target;T.removeEventListener("dispose",P),function(w){let L=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(L.__webglFramebuffer[D]))for(let M=0;M<L.__webglFramebuffer[D].length;M++)e.deleteFramebuffer(L.__webglFramebuffer[D][M]);else e.deleteFramebuffer(L.__webglFramebuffer[D]);L.__webglDepthbuffer&&e.deleteRenderbuffer(L.__webglDepthbuffer[D])}else{if(Array.isArray(L.__webglFramebuffer))for(let D=0;D<L.__webglFramebuffer.length;D++)e.deleteFramebuffer(L.__webglFramebuffer[D]);else e.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&e.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&e.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let D=0;D<L.__webglColorRenderbuffer.length;D++)L.__webglColorRenderbuffer[D]&&e.deleteRenderbuffer(L.__webglColorRenderbuffer[D]);L.__webglDepthRenderbuffer&&e.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let C=w.textures;for(let D=0,M=C.length;D<M;D++){let I=n.get(C[D]);I.__webglTexture&&(e.deleteTexture(I.__webglTexture),s.memory.textures--),n.remove(C[D])}n.remove(w)}(T)}function j(R){let T=n.get(R);e.deleteTexture(T.__webglTexture);let w=R.source;delete u.get(w)[T.__cacheKey],s.memory.textures--}let z=0;function G(R,T){let w=n.get(R);if(R.isVideoTexture&&function(L){let C=s.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&w.__version!==R.version){let L=R.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void K(w,R,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}i.bindTexture(e.TEXTURE_2D,w.__webglTexture,e.TEXTURE0+T)}let X={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},B={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},te={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function F(R,T){if(T.type!==1015||t.has("OES_texture_float_linear")!==!1||T.magFilter!==1006&&T.magFilter!==1007&&T.magFilter!==1005&&T.magFilter!==1008&&T.minFilter!==1006&&T.minFilter!==1007&&T.minFilter!==1005&&T.minFilter!==1008||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,X[T.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,X[T.wrapT]),R!==e.TEXTURE_3D&&R!==e.TEXTURE_2D_ARRAY||e.texParameteri(R,e.TEXTURE_WRAP_R,X[T.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,B[T.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,B[T.minFilter]),T.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003)return;if(T.minFilter!==1005&&T.minFilter!==1008)return;if(T.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let w=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ee(R,T){let w=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",A));let L=T.source,C=u.get(L);C===void 0&&(C={},u.set(L,C));let D=function(M){let I=[];return I.push(M.wrapS),I.push(M.wrapT),I.push(M.wrapR||0),I.push(M.magFilter),I.push(M.minFilter),I.push(M.anisotropy),I.push(M.internalFormat),I.push(M.format),I.push(M.type),I.push(M.generateMipmaps),I.push(M.premultiplyAlpha),I.push(M.flipY),I.push(M.unpackAlignment),I.push(M.colorSpace),I.join()}(T);if(D!==R.__cacheKey){C[D]===void 0&&(C[D]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,w=!0),C[D].usedTimes++;let M=C[R.__cacheKey];M!==void 0&&(C[R.__cacheKey].usedTimes--,M.usedTimes===0&&j(T)),R.__cacheKey=D,R.__webglTexture=C[D].texture}return w}function K(R,T,w){let L=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(L=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(L=e.TEXTURE_3D);let C=ee(R,T),D=T.source;i.bindTexture(L,R.__webglTexture,e.TEXTURE0+w);let M=n.get(D);if(D.version!==M.__version||C===!0){i.activeTexture(e.TEXTURE0+w);let I=je.getPrimaries(je.workingColorSpace),U=T.colorSpace===""?null:je.getPrimaries(T.colorSpace),Y=T.colorSpace===""||I===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let V=v(T.image,!1,r.maxTextureSize);V=we(T,V);let W=a.convert(T.format,T.colorSpace),se=a.convert(T.type),he,de=m(T.internalFormat,W,se,T.colorSpace,T.isVideoTexture);F(L,T);let ve=T.mipmaps,Te=T.isVideoTexture!==!0,Ie=M.__version===void 0||C===!0,Fe=D.dataReady,Ye=k(T,V);if(T.isDepthTexture)de=E(T.format===1027,T.type),Ie&&(Te?i.texStorage2D(e.TEXTURE_2D,1,de,V.width,V.height):i.texImage2D(e.TEXTURE_2D,0,de,V.width,V.height,0,W,se,null));else if(T.isDataTexture)if(ve.length>0){Te&&Ie&&i.texStorage2D(e.TEXTURE_2D,Ye,de,ve[0].width,ve[0].height);for(let Se=0,Ke=ve.length;Se<Ke;Se++)he=ve[Se],Te?Fe&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,he.width,he.height,W,se,he.data):i.texImage2D(e.TEXTURE_2D,Se,de,he.width,he.height,0,W,se,he.data);T.generateMipmaps=!1}else Te?(Ie&&i.texStorage2D(e.TEXTURE_2D,Ye,de,V.width,V.height),Fe&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,V.width,V.height,W,se,V.data)):i.texImage2D(e.TEXTURE_2D,0,de,V.width,V.height,0,W,se,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&Ie&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,de,ve[0].width,ve[0].height,V.depth);for(let Se=0,Ke=ve.length;Se<Ke;Se++)if(he=ve[Se],T.format!==1023)if(W!==null)if(Te){if(Fe)if(T.layerUpdates.size>0){let qe=yc(he.width,he.height,T.format,T.type);for(let ct of T.layerUpdates){let xe=he.data.subarray(ct*qe/he.data.BYTES_PER_ELEMENT,(ct+1)*qe/he.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,ct,he.width,he.height,1,W,xe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,he.width,he.height,V.depth,W,he.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Se,de,he.width,he.height,V.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Fe&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,he.width,he.height,V.depth,W,se,he.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Se,de,he.width,he.height,V.depth,0,W,se,he.data)}else{Te&&Ie&&i.texStorage2D(e.TEXTURE_2D,Ye,de,ve[0].width,ve[0].height);for(let Se=0,Ke=ve.length;Se<Ke;Se++)he=ve[Se],T.format!==1023?W!==null?Te?Fe&&i.compressedTexSubImage2D(e.TEXTURE_2D,Se,0,0,he.width,he.height,W,he.data):i.compressedTexImage2D(e.TEXTURE_2D,Se,de,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Fe&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,he.width,he.height,W,se,he.data):i.texImage2D(e.TEXTURE_2D,Se,de,he.width,he.height,0,W,se,he.data)}else if(T.isDataArrayTexture)if(Te){if(Ie&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,de,V.width,V.height,V.depth),Fe)if(T.layerUpdates.size>0){let Se=yc(V.width,V.height,T.format,T.type);for(let Ke of T.layerUpdates){let qe=V.data.subarray(Ke*Se/V.data.BYTES_PER_ELEMENT,(Ke+1)*Se/V.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ke,V.width,V.height,1,W,se,qe)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,W,se,V.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,de,V.width,V.height,V.depth,0,W,se,V.data);else if(T.isData3DTexture)Te?(Ie&&i.texStorage3D(e.TEXTURE_3D,Ye,de,V.width,V.height,V.depth),Fe&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,W,se,V.data)):i.texImage3D(e.TEXTURE_3D,0,de,V.width,V.height,V.depth,0,W,se,V.data);else if(T.isFramebufferTexture){if(Ie)if(Te)i.texStorage2D(e.TEXTURE_2D,Ye,de,V.width,V.height);else{let Se=V.width,Ke=V.height;for(let qe=0;qe<Ye;qe++)i.texImage2D(e.TEXTURE_2D,qe,de,Se,Ke,0,W,se,null),Se>>=1,Ke>>=1}}else if(ve.length>0){if(Te&&Ie){let Se=ie(ve[0]);i.texStorage2D(e.TEXTURE_2D,Ye,de,Se.width,Se.height)}for(let Se=0,Ke=ve.length;Se<Ke;Se++)he=ve[Se],Te?Fe&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,W,se,he):i.texImage2D(e.TEXTURE_2D,Se,de,W,se,he);T.generateMipmaps=!1}else if(Te){if(Ie){let Se=ie(V);i.texStorage2D(e.TEXTURE_2D,Ye,de,Se.width,Se.height)}Fe&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,W,se,V)}else i.texImage2D(e.TEXTURE_2D,0,de,W,se,V);f(T)&&x(L),M.__version=D.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function re(R,T,w,L,C,D){let M=a.convert(w.format,w.colorSpace),I=a.convert(w.type),U=m(w.internalFormat,M,I,w.colorSpace),Y=n.get(T),V=n.get(w);if(V.__renderTarget=T,!Y.__hasExternalTextures){let W=Math.max(1,T.width>>D),se=Math.max(1,T.height>>D);C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?i.texImage3D(C,D,U,W,se,T.depth,0,M,I,null):i.texImage2D(C,D,U,W,se,0,M,I,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),ye(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,L,C,V.__webglTexture,0,pe(T)):(C===e.TEXTURE_2D||C>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,L,C,V.__webglTexture,D),i.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(R,T,w){if(e.bindRenderbuffer(e.RENDERBUFFER,R),T.depthBuffer){let L=T.depthTexture,C=L&&L.isDepthTexture?L.type:null,D=E(T.stencilBuffer,C),M=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,I=pe(T);ye(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I,D,T.width,T.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,I,D,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,D,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,M,e.RENDERBUFFER,R)}else{let L=T.textures;for(let C=0;C<L.length;C++){let D=L[C],M=a.convert(D.format,D.colorSpace),I=a.convert(D.type),U=m(D.internalFormat,M,I,D.colorSpace),Y=pe(T);w&&ye(T)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,U,T.width,T.height):ye(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Y,U,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,U,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(R){let T=n.get(R),w=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let L=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),L){let C=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,L.removeEventListener("dispose",C)};L.addEventListener("dispose",C),T.__depthDisposeCallback=C}T.__boundDepthTexture=L}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(w)throw Error("target.depthTexture not supported in Cube render targets");(function(L,C){if(C&&C.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,L),!C.depthTexture||!C.depthTexture.isDepthTexture)throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(C.depthTexture);D.__renderTarget=C,D.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let M=D.__webglTexture,I=pe(C);if(C.depthTexture.format===1026)ye(C)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,M,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,M,0);else{if(C.depthTexture.format!==1027)throw Error("Unknown depthTexture format");ye(C)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,M,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,M,0)}})(T.__webglFramebuffer,R)}else if(w){T.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[L]),T.__webglDepthbuffer[L]===void 0)T.__webglDepthbuffer[L]=e.createRenderbuffer(),ae(T.__webglDepthbuffer[L],R,!1);else{let C=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer[L];e.bindRenderbuffer(e.RENDERBUFFER,D),e.framebufferRenderbuffer(e.FRAMEBUFFER,C,e.RENDERBUFFER,D)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),ae(T.__webglDepthbuffer,R,!1);else{let L=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,C=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,C),e.framebufferRenderbuffer(e.FRAMEBUFFER,L,e.RENDERBUFFER,C)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let ne=[],le=[];function pe(R){return Math.min(r.maxSamples,R.samples)}function ye(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(R,T){let{colorSpace:w,format:L,type:C}=R;return R.isCompressedTexture===!0||R.isVideoTexture===!0||w!=="srgb-linear"&&w!==""&&(je.getTransfer(w)==="srgb"?L===1023&&C===1009||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",w)),T}function ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=function(){let R=z;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),z+=1,R},this.resetTextureUnits=function(){z=0},this.setTexture2D=G,this.setTexture2DArray=function(R,T){let w=n.get(R);R.version>0&&w.__version!==R.version?K(w,R,T):i.bindTexture(e.TEXTURE_2D_ARRAY,w.__webglTexture,e.TEXTURE0+T)},this.setTexture3D=function(R,T){let w=n.get(R);R.version>0&&w.__version!==R.version?K(w,R,T):i.bindTexture(e.TEXTURE_3D,w.__webglTexture,e.TEXTURE0+T)},this.setTextureCube=function(R,T){let w=n.get(R);R.version>0&&w.__version!==R.version?function(L,C,D){if(C.image.length!==6)return;let M=ee(L,C),I=C.source;i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+D);let U=n.get(I);if(I.version!==U.__version||M===!0){i.activeTexture(e.TEXTURE0+D);let Y=je.getPrimaries(je.workingColorSpace),V=C.colorSpace===""?null:je.getPrimaries(C.colorSpace),W=C.colorSpace===""||Y===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let se=C.isCompressedTexture||C.image[0].isCompressedTexture,he=C.image[0]&&C.image[0].isDataTexture,de=[];for(let xe=0;xe<6;xe++)de[xe]=se||he?he?C.image[xe].image:C.image[xe]:v(C.image[xe],!0,r.maxCubemapSize),de[xe]=we(C,de[xe]);let ve=de[0],Te=a.convert(C.format,C.colorSpace),Ie=a.convert(C.type),Fe=m(C.internalFormat,Te,Ie,C.colorSpace),Ye=C.isVideoTexture!==!0,Se=U.__version===void 0||M===!0,Ke=I.dataReady,qe,ct=k(C,ve);if(F(e.TEXTURE_CUBE_MAP,C),se){Ye&&Se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ct,Fe,ve.width,ve.height);for(let xe=0;xe<6;xe++){qe=de[xe].mipmaps;for(let it=0;it<qe.length;it++){let Je=qe[it];C.format!==1023?Te!==null?Ye?Ke&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Je.width,Je.height,Te,Je.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,Fe,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Je.width,Je.height,Te,Ie,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,Fe,Je.width,Je.height,0,Te,Ie,Je.data)}}}else{if(qe=C.mipmaps,Ye&&Se){qe.length>0&&ct++;let xe=ie(de[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ct,Fe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(he){Ye?Ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,de[xe].width,de[xe].height,Te,Ie,de[xe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Fe,de[xe].width,de[xe].height,0,Te,Ie,de[xe].data);for(let it=0;it<qe.length;it++){let Je=qe[it].image[xe].image;Ye?Ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,Je.width,Je.height,Te,Ie,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,Fe,Je.width,Je.height,0,Te,Ie,Je.data)}}else{Ye?Ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Te,Ie,de[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Fe,Te,Ie,de[xe]);for(let it=0;it<qe.length;it++){let Je=qe[it];Ye?Ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,Te,Ie,Je.image[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,Fe,Te,Ie,Je.image[xe])}}}f(C)&&x(e.TEXTURE_CUBE_MAP),U.__version=I.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}(w,R,T):i.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+T)},this.rebindTextures=function(R,T,w){let L=n.get(R);T!==void 0&&re(L.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),w!==void 0&&ge(R)},this.setupRenderTarget=function(R){let T=R.texture,w=n.get(R),L=n.get(T);R.addEventListener("dispose",P);let C=R.textures,D=R.isWebGLCubeRenderTarget===!0,M=C.length>1;if(M||(L.__webglTexture===void 0&&(L.__webglTexture=e.createTexture()),L.__version=T.version,s.memory.textures++),D){w.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){w.__webglFramebuffer[I]=[];for(let U=0;U<T.mipmaps.length;U++)w.__webglFramebuffer[I][U]=e.createFramebuffer()}else w.__webglFramebuffer[I]=e.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){w.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)w.__webglFramebuffer[I]=e.createFramebuffer()}else w.__webglFramebuffer=e.createFramebuffer();if(M)for(let I=0,U=C.length;I<U;I++){let Y=n.get(C[I]);Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&ye(R)===!1){w.__webglMultisampledFramebuffer=e.createFramebuffer(),w.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let I=0;I<C.length;I++){let U=C[I];w.__webglColorRenderbuffer[I]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w.__webglColorRenderbuffer[I]);let Y=a.convert(U.format,U.colorSpace),V=a.convert(U.type),W=m(U.internalFormat,Y,V,U.colorSpace,R.isXRRenderTarget===!0),se=pe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,se,W,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+I,e.RENDERBUFFER,w.__webglColorRenderbuffer[I])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(w.__webglDepthRenderbuffer=e.createRenderbuffer(),ae(w.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(D){i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture),F(e.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let U=0;U<T.mipmaps.length;U++)re(w.__webglFramebuffer[I][U],R,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,U);else re(w.__webglFramebuffer[I],R,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);f(T)&&x(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(M){for(let I=0,U=C.length;I<U;I++){let Y=C[I],V=n.get(Y);i.bindTexture(e.TEXTURE_2D,V.__webglTexture),F(e.TEXTURE_2D,Y),re(w.__webglFramebuffer,R,Y,e.COLOR_ATTACHMENT0+I,e.TEXTURE_2D,0),f(Y)&&x(e.TEXTURE_2D)}i.unbindTexture()}else{let I=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(I,L.__webglTexture),F(I,T),T.mipmaps&&T.mipmaps.length>0)for(let U=0;U<T.mipmaps.length;U++)re(w.__webglFramebuffer[U],R,T,e.COLOR_ATTACHMENT0,I,U);else re(w.__webglFramebuffer,R,T,e.COLOR_ATTACHMENT0,I,0);f(T)&&x(I),i.unbindTexture()}R.depthBuffer&&ge(R)},this.updateRenderTargetMipmap=function(R){let T=R.textures;for(let w=0,L=T.length;w<L;w++){let C=T[w];if(f(C)){let D=y(R),M=n.get(C).__webglTexture;i.bindTexture(D,M),x(D),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(ye(R)===!1){let{textures:T,width:w,height:L}=R,C=e.COLOR_BUFFER_BIT,D=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,M=n.get(R),I=T.length>1;if(I)for(let U=0;U<T.length;U++)i.bindFramebuffer(e.FRAMEBUFFER,M.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let U=0;U<T.length;U++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(C|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(C|=e.STENCIL_BUFFER_BIT)),I){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,M.__webglColorRenderbuffer[U]);let Y=n.get(T[U]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Y,0)}e.blitFramebuffer(0,0,w,L,0,0,w,L,C,e.NEAREST),c===!0&&(ne.length=0,le.length=0,ne.push(e.COLOR_ATTACHMENT0+U),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ne.push(D),le.push(D),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ne))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),I)for(let U=0;U<T.length;U++){i.bindFramebuffer(e.FRAMEBUFFER,M.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,M.__webglColorRenderbuffer[U]);let Y=n.get(T[U]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.TEXTURE_2D,Y,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let T=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ye}function vp(e,t){return{convert:function(i,n=""){let r,a=je.getTransfer(n);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1024)return e.LUMINANCE;if(i===1025)return e.LUMINANCE_ALPHA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a==="srgb"){if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=t.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===35840||i===35841||i===35842||i===35843){if(r=t.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===36196||i===37492||i===37496){if(r=t.get("WEBGL_compressed_texture_etc"),r===null)return null;if(i===36196||i===37492)return a==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821){if(r=t.get("WEBGL_compressed_texture_astc"),r===null)return null;if(i===37808)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===36492||i===36494||i===36495){if(r=t.get("EXT_texture_compression_bptc"),r===null)return null;if(i===36492)return a==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===36284||i===36285||i===36286){if(r=t.get("EXT_texture_compression_rgtc"),r===null)return null;if(i===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===1020?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}}}class fh extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class gt extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}var yp={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,s=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),f=this._getHandJoint(c,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=0.02,p=0.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return s!==null&&(s.visible=n!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class mh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new zt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new St({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gh extends pn{constructor(e,t){super();let i=this,n=null,r=1,a=null,s="local-floor",o=1,c=null,l=null,h=null,d=null,u=null,p=null,g=new mh,v=t.getContextAttributes(),f=null,x=null,y=[],m=[],E=new J,k=null,A=new Ut;A.viewport=new at;let P=new Ut;P.viewport=new at;let j=[A,P],z=new fh,G=null,X=null;function B(ne){let le=m.indexOf(ne.inputSource);if(le===-1)return;let pe=y[le];pe!==void 0&&(pe.update(ne.inputSource,ne.frame,c||a),pe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function te(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",te),n.removeEventListener("inputsourceschange",F);for(let ne=0;ne<y.length;ne++){let le=m[ne];le!==null&&(m[ne]=null,y[ne].disconnect(le))}G=null,X=null,g.reset(),e.setRenderTarget(f),u=null,d=null,h=null,n=null,x=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function F(ne){for(let le=0;le<ne.removed.length;le++){let pe=ne.removed[le],ye=m.indexOf(pe);ye>=0&&(m[ye]=null,y[ye].disconnect(pe))}for(let le=0;le<ne.added.length;le++){let pe=ne.added[le],ye=m.indexOf(pe);if(ye===-1){for(let ie=0;ie<y.length;ie++){if(ie>=m.length){m.push(pe),ye=ie;break}if(m[ie]===null){m[ie]=pe,ye=ie;break}}if(ye===-1)break}let we=y[ye];we&&we.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let le=y[ne];return le===void 0&&(le=new Ca,y[ne]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ne){let le=y[ne];return le===void 0&&(le=new Ca,y[ne]=le),le.getGripSpace()},this.getHand=function(ne){let le=y[ne];return le===void 0&&(le=new Ca,y[ne]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){s=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(ne){if(n=ne,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",te),n.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(E),n.renderState.layers===void 0){let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,t,le),n.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Nt(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let le=null,pe=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?1027:1026,pe=v.stencil?1020:1014);let we={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=new XRWebGLBinding(n,t),d=h.createProjectionLayer(we),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Nt(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new vo(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await n.requestReferenceSpace(s),ge.setContext(n),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let ee=new S,K=new S;function re(ne,le){le===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(le.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(n===null)return;let{near:le,far:pe}=ne;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),z.near=P.near=A.near=le,z.far=P.far=A.far=pe,G===z.near&&X===z.far||(n.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,X=z.far),A.layers.mask=2|ne.layers.mask,P.layers.mask=4|ne.layers.mask,z.layers.mask=A.layers.mask|P.layers.mask;let ye=ne.parent,we=z.cameras;re(z,ye);for(let ie=0;ie<we.length;ie++)re(we[ie],ye);we.length===2?function(ie,R,T){ee.setFromMatrixPosition(R.matrixWorld),K.setFromMatrixPosition(T.matrixWorld);let w=ee.distanceTo(K),L=R.projectionMatrix.elements,C=T.projectionMatrix.elements,D=L[14]/(L[10]-1),M=L[14]/(L[10]+1),I=(L[9]+1)/L[5],U=(L[9]-1)/L[5],Y=(L[8]-1)/L[0],V=(C[8]+1)/C[0],W=D*Y,se=D*V,he=w/(-Y+V),de=he*-Y;if(R.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(de),ie.translateZ(he),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),L[10]===-1)ie.projectionMatrix.copy(R.projectionMatrix),ie.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let ve=D+he,Te=M+he,Ie=W-de,Fe=se+(w-de),Ye=I*M/Te*ve,Se=U*M/Te*ve;ie.projectionMatrix.makePerspective(Ie,Fe,Ye,Se,ve,Te),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}(z,A,P):z.projectionMatrix.copy(A.projectionMatrix),function(ie,R,T){T===null?ie.matrix.copy(R.matrixWorld):(ie.matrix.copy(T.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(R.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(R.projectionMatrix),ie.projectionMatrixInverse.copy(R.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=2*to*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}(ne,z,ye)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||u!==null)return o},this.setFoveation=function(ne){o=ne,d!==null&&(d.fixedFoveation=ne),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)};let ae=null,ge=new ih;ge.setAnimationLoop(function(ne,le){if(l=le.getViewerPose(c||a),p=le,l!==null){let pe=l.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let ye=!1;pe.length!==z.cameras.length&&(z.cameras.length=0,ye=!0);for(let ie=0;ie<pe.length;ie++){let R=pe[ie],T=null;if(u!==null)T=u.getViewport(R);else{let L=h.getViewSubImage(d,R);T=L.viewport,ie===0&&(e.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(x))}let w=j[ie];w===void 0&&(w=new Ut,w.layers.enable(ie),w.viewport=new at,j[ie]=w),w.matrix.fromArray(R.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(R.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(T.x,T.y,T.width,T.height),ie===0&&(z.matrix.copy(w.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ye===!0&&z.cameras.push(w)}let we=n.enabledFeatures;if(we&&we.includes("depth-sensing")){let ie=h.getDepthInformation(pe[0]);ie&&ie.isValid&&ie.texture&&g.init(e,ie,n.renderState)}}for(let pe=0;pe<y.length;pe++){let ye=m[pe],we=y[pe];ye!==null&&we!==void 0&&we.update(ye,le,c||a)}ae&&ae(ne,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null}),this.setAnimationLoop=function(ne){ae=ne},this.dispose=function(){}}}var hn=new ui,xp=new De;function _p(e,t){function i(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,i(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,i(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,i(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===1&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,i(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===1&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,i(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,i(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,i(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=t.get(a),{envMap:o,envMapRotation:c}=s;o&&(r.envMap.value=o,hn.copy(c),hn.x*=-1,hn.y*=-1,hn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(hn.y*=-1,hn.z*=-1),r.envMapRotation.value.setFromMatrix4(xp.makeRotationFromEuler(hn)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,i(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,i(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Jc(e)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(r,a):a.isMeshToonMaterial?(n(r,a),function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)}(r,a)):a.isMeshPhongMaterial?(n(r,a),function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,0.0001)}(r,a)):a.isMeshStandardMaterial?(n(r,a),function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,i(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,i(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)}(r,a),a.isMeshPhysicalMaterial&&function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,i(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,i(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,i(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,i(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,i(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,i(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,i(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,i(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,i(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,i(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,i(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,i(h.specularIntensityMap,l.specularIntensityMapTransform))}(r,a,c)):a.isMeshMatcapMaterial?(n(r,a),function(l,h){h.matcap&&(l.matcap.value=h.matcap)}(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),function(l,h){let d=t.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far}(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,i(h.map,l.mapTransform))}(r,a),a.isLineDashedMaterial&&function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale}(r,a)):a.isPointsMaterial?function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=0.5*u,h.map&&(l.map.value=h.map,i(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,i(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)}(r,a,s,o):a.isSpriteMaterial?function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,i(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,i(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)}(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function Mp(e,t,i,n){let r={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,u,p,g){let v=d.value,f=u+"_"+p;if(g[f]===void 0)return g[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let x=g[f];if(typeof v=="number"||typeof v=="boolean"){if(x!==v)return g[f]=v,!0}else if(x.equals(v)===!1)return x.copy(v),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=s.indexOf(u.__bindingPointIndex);s.splice(p,1),e.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&(function(f){let x=f.uniforms,y=0,m=16;for(let k=0,A=x.length;k<A;k++){let P=Array.isArray(x[k])?x[k]:[x[k]];for(let j=0,z=P.length;j<z;j++){let G=P[j],X=Array.isArray(G.value)?G.value:[G.value];for(let B=0,te=X.length;B<te;B++){let F=l(X[B]),ee=y%m,K=ee%F.boundary,re=ee+K;y+=K,re!==0&&m-re<F.storage&&(y+=m-re),G.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=F.storage}}}let E=y%m;E>0&&(y+=m-E),f.__size=y,f.__cache={}}(d),p=function(f){let x=function(){for(let k=0;k<o;k++)if(s.indexOf(k)===-1)return s.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();f.__bindingPointIndex=x;let y=e.createBuffer(),{__size:m,usage:E}=f;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,m,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,y),y}(d),r[d.id]=p,d.addEventListener("dispose",h));let g=u.program;n.updateUBOMapping(d,g);let v=t.render.frame;a[d.id]!==v&&(function(f){let x=r[f.id],{uniforms:y,__cache:m}=f;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,k=y.length;E<k;E++){let A=Array.isArray(y[E])?y[E]:[y[E]];for(let P=0,j=A.length;P<j;P++){let z=A[P];if(c(z,E,P,m)===!0){let G=z.__offset,X=Array.isArray(z.value)?z.value:[z.value],B=0;for(let te=0;te<X.length;te++){let F=X[te],ee=l(F);typeof F=="number"||typeof F=="boolean"?(z.__data[0]=F,e.bufferSubData(e.UNIFORM_BUFFER,G+B,z.__data)):F.isMatrix3?(z.__data[0]=F.elements[0],z.__data[1]=F.elements[1],z.__data[2]=F.elements[2],z.__data[3]=0,z.__data[4]=F.elements[3],z.__data[5]=F.elements[4],z.__data[6]=F.elements[5],z.__data[7]=0,z.__data[8]=F.elements[6],z.__data[9]=F.elements[7],z.__data[10]=F.elements[8],z.__data[11]=0):(F.toArray(z.__data,B),B+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,G,z.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(d),a[d.id]=v)},dispose:function(){for(let d in r)e.deleteBuffer(r[d]);s=[],r={},a={}}}}class yo{constructor(e={}){let{canvas:t=Pu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e,u;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),g=new Int32Array(4),v=null,f=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let m=this,E=!1,k=0,A=0,P=null,j=-1,z=null,G=new at,X=new at,B=null,te=new Me(0),F=0,{width:ee,height:K}=t,re=1,ae=null,ge=null,ne=new at(0,0,ee,K),le=new at(0,0,ee,K),pe=!1,ye=new Ir,we=!1,ie=!1,R=new De,T=new De,w=new S,L=new at,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function M(){return P===null?re:1}let I,U,Y,V,W,se,he,de,ve,Te,Ie,Fe,Ye,Se,Ke,qe,ct,xe,it,Je,An,Zt,vi,Ji,N=i;function en(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:n,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",pl,!1),t.addEventListener("webglcontextrestored",fl,!1),t.addEventListener("webglcontextcreationerror",ml,!1),N===null){if(N=en("webgl2",b),N===null)throw en("webgl2")?Error("Error creating WebGL context with your selected attributes."):Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}function hr(){I=new id(N),I.init(),Zt=new vp(N,I),U=new $u(N,I,e,Zt),Y=new mp(N,I),U.reverseDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),V=new ad(N),W=new ap,se=new gp(N,I,Y,W,U,Zt,V),he=new ed(m),de=new td(m),ve=new qu(N),vi=new Ku(N,ve),Te=new nd(N,ve,V,vi),Ie=new od(N,Te,ve,V),it=new sd(N,U,se),qe=new Ju(W),Fe=new rp(m,he,de,I,U,vi,qe),Ye=new _p(m,W),Se=new op,Ke=new dp(I),xe=new Zu(m,he,de,Y,Ie,u,o),ct=new pp(m,Ie,U),Ji=new Mp(N,V,U,Y),Je=new Qu(N,I,V),An=new rd(N,I,V),V.programs=Fe.programs,m.capabilities=U,m.extensions=I,m.properties=W,m.renderLists=Se,m.shadowMap=ct,m.state=Y,m.info=V}hr();let _t=new gh(m,N);function pl(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fl(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=V.autoReset,O=ct.enabled,q=ct.autoUpdate,Q=ct.needsUpdate,H=ct.type;hr(),V.autoReset=b,ct.enabled=O,ct.autoUpdate=q,ct.needsUpdate=Q,ct.type=H}function ml(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function gl(b){let O=b.target;O.removeEventListener("dispose",gl),function(q){(function(Q){let H=W.get(Q).programs;H!==void 0&&(H.forEach(function(oe){Fe.releaseProgram(oe)}),Q.isShaderMaterial&&Fe.releaseShaderCache(Q))})(q),W.remove(q)}(O)}function vl(b,O,q){b.transparent===!0&&b.side===2&&b.forceSinglePass===!1?(b.side=1,b.needsUpdate=!0,Yr(b,O,q),b.side=0,b.needsUpdate=!0,Yr(b,O,q),b.side=2):Yr(b,O,q)}this.xr=_t,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=I.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=I.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(b){b!==void 0&&(re=b,this.setSize(ee,K,!1))},this.getSize=function(b){return b.set(ee,K)},this.setSize=function(b,O,q=!0){_t.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=b,K=O,t.width=Math.floor(b*re),t.height=Math.floor(O*re),q===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O))},this.getDrawingBufferSize=function(b){return b.set(ee*re,K*re).floor()},this.setDrawingBufferSize=function(b,O,q){ee=b,K=O,re=q,t.width=Math.floor(b*q),t.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(G)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,O,q,Q){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,O,q,Q),Y.viewport(G.copy(ne).multiplyScalar(re).round())},this.getScissor=function(b){return b.copy(le)},this.setScissor=function(b,O,q,Q){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,O,q,Q),Y.scissor(X.copy(le).multiplyScalar(re).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(b){Y.setScissorTest(pe=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){ge=b},this.getClearColor=function(b){return b.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(b=!0,O=!0,q=!0){let Q=0;if(b){let H=!1;if(P!==null){let oe=P.texture.format;H=oe===1033||oe===1031||oe===1029}if(H){let oe=P.texture.type,me=oe===1009||oe===1014||oe===1012||oe===1020||oe===1017||oe===1018,_e=xe.getClearColor(),Re=xe.getClearAlpha(),{r:ze,g:Ne,b:ke}=_e;me?(p[0]=ze,p[1]=Ne,p[2]=ke,p[3]=Re,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=ze,g[1]=Ne,g[2]=ke,g[3]=Re,N.clearBufferiv(N.COLOR,0,g))}else Q|=N.COLOR_BUFFER_BIT}O&&(Q|=N.DEPTH_BUFFER_BIT),q&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pl,!1),t.removeEventListener("webglcontextrestored",fl,!1),t.removeEventListener("webglcontextcreationerror",ml,!1),Se.dispose(),Ke.dispose(),W.dispose(),he.dispose(),de.dispose(),Ie.dispose(),vi.dispose(),Ji.dispose(),Fe.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",yl),_t.removeEventListener("sessionend",xl),tn.stop()},this.renderBufferDirect=function(b,O,q,Q,H,oe){O===null&&(O=C);let me=H.isMesh&&H.matrixWorld.determinant()<0,_e=function(Xe,Ct,Et,Be,Pe){Ct.isScene!==!0&&(Ct=C),se.resetTextureUnits();let Kt=Ct.fog,fs=Be.isMeshStandardMaterial?Ct.environment:null,ur=P===null?m.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",Rn=(Be.isMeshStandardMaterial?de:he).get(Be.envMap||fs),ms=Be.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,gs=!!Et.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),vs=!!Et.morphAttributes.position,Li=!!Et.morphAttributes.normal,Ru=!!Et.morphAttributes.color,El=0;Be.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(El=m.toneMapping));let wl=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,ku=wl!==void 0?wl.length:0,Ge=W.get(Be),Cu=f.state.lights;if(we===!0&&(ie===!0||Xe!==z)){let Vt=Xe===z&&Be.id===j;qe.setState(Be,Xe,Vt)}let Qt=!1;Be.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Cu.state.version||Ge.outputColorSpace!==ur||Pe.isBatchedMesh&&Ge.batching===!1?Qt=!0:Pe.isBatchedMesh||Ge.batching!==!0?Pe.isBatchedMesh&&Ge.batchingColor===!0&&Pe.colorTexture===null||Pe.isBatchedMesh&&Ge.batchingColor===!1&&Pe.colorTexture!==null||Pe.isInstancedMesh&&Ge.instancing===!1?Qt=!0:Pe.isInstancedMesh||Ge.instancing!==!0?Pe.isSkinnedMesh&&Ge.skinning===!1?Qt=!0:Pe.isSkinnedMesh||Ge.skinning!==!0?Pe.isInstancedMesh&&Ge.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&Ge.instancingColor===!1&&Pe.instanceColor!==null||Pe.isInstancedMesh&&Ge.instancingMorph===!0&&Pe.morphTexture===null||Pe.isInstancedMesh&&Ge.instancingMorph===!1&&Pe.morphTexture!==null||Ge.envMap!==Rn||Be.fog===!0&&Ge.fog!==Kt?Qt=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===qe.numPlanes&&Ge.numIntersection===qe.numIntersection?(Ge.vertexAlphas!==ms||Ge.vertexTangents!==gs||Ge.morphTargets!==vs||Ge.morphNormals!==Li||Ge.morphColors!==Ru||Ge.toneMapping!==El||Ge.morphTargetsCount!==ku)&&(Qt=!0):Qt=!0:Qt=!0:Qt=!0:Qt=!0:(Qt=!0,Ge.__version=Be.version);let nn=Ge.currentProgram;Qt===!0&&(nn=Yr(Be,Ct,Pe));let Al=!1,dr=!1,ys=!1,dt=nn.getUniforms(),Di=Ge.uniforms;if(Y.useProgram(nn.program)&&(Al=!0,dr=!0,ys=!0),Be.id!==j&&(j=Be.id,dr=!0),Al||z!==Xe){Y.buffers.depth.getReversed()?(R.copy(Xe.projectionMatrix),function(rn){let rt=rn.elements;rt[2]=0.5*rt[2]+0.5*rt[3],rt[6]=0.5*rt[6]+0.5*rt[7],rt[10]=0.5*rt[10]+0.5*rt[11],rt[14]=0.5*rt[14]+0.5*rt[15]}(R),function(rn){let rt=rn.elements;rt[11]===-1?(rt[10]=-rt[10]-1,rt[14]=-rt[14]):(rt[10]=-rt[10],rt[14]=1-rt[14])}(R),dt.setValue(N,"projectionMatrix",R)):dt.setValue(N,"projectionMatrix",Xe.projectionMatrix),dt.setValue(N,"viewMatrix",Xe.matrixWorldInverse);let Vt=dt.map.cameraPosition;Vt!==void 0&&Vt.setValue(N,w.setFromMatrixPosition(Xe.matrixWorld)),U.logarithmicDepthBuffer&&dt.setValue(N,"logDepthBufFC",2/(Math.log(Xe.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&dt.setValue(N,"isOrthographic",Xe.isOrthographicCamera===!0),z!==Xe&&(z=Xe,dr=!0,ys=!0)}if(Pe.isSkinnedMesh){dt.setOptional(N,Pe,"bindMatrix"),dt.setOptional(N,Pe,"bindMatrixInverse");let Vt=Pe.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),dt.setValue(N,"boneTexture",Vt.boneTexture,se))}Pe.isBatchedMesh&&(dt.setOptional(N,Pe,"batchingTexture"),dt.setValue(N,"batchingTexture",Pe._matricesTexture,se),dt.setOptional(N,Pe,"batchingIdTexture"),dt.setValue(N,"batchingIdTexture",Pe._indirectTexture,se),dt.setOptional(N,Pe,"batchingColorTexture"),Pe._colorsTexture!==null&&dt.setValue(N,"batchingColorTexture",Pe._colorsTexture,se));let xs=Et.morphAttributes;xs.position===void 0&&xs.normal===void 0&&xs.color===void 0||it.update(Pe,Et,nn),(dr||Ge.receiveShadow!==Pe.receiveShadow)&&(Ge.receiveShadow=Pe.receiveShadow,dt.setValue(N,"receiveShadow",Pe.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(Di.envMap.value=Rn,Di.flipEnvMap.value=Rn.isCubeTexture&&Rn.isRenderTargetTexture===!1?-1:1),Be.isMeshStandardMaterial&&Be.envMap===null&&Ct.environment!==null&&(Di.envMapIntensity.value=Ct.environmentIntensity),dr&&(dt.setValue(N,"toneMappingExposure",m.toneMappingExposure),Ge.needsLights&&($t=ys,(oi=Di).ambientLightColor.needsUpdate=$t,oi.lightProbe.needsUpdate=$t,oi.directionalLights.needsUpdate=$t,oi.directionalLightShadows.needsUpdate=$t,oi.pointLights.needsUpdate=$t,oi.pointLightShadows.needsUpdate=$t,oi.spotLights.needsUpdate=$t,oi.spotLightShadows.needsUpdate=$t,oi.rectAreaLights.needsUpdate=$t,oi.hemisphereLights.needsUpdate=$t),Kt&&Be.fog===!0&&Ye.refreshFogUniforms(Di,Kt),Ye.refreshMaterialUniforms(Di,Be,re,K,f.state.transmissionRenderTarget[Xe.id]),Tr.upload(N,Sl(Ge),Di,se));var oi,$t;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(Tr.upload(N,Sl(Ge),Di,se),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&dt.setValue(N,"center",Pe.center),dt.setValue(N,"modelViewMatrix",Pe.modelViewMatrix),dt.setValue(N,"normalMatrix",Pe.normalMatrix),dt.setValue(N,"modelMatrix",Pe.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let Vt=Be.uniformsGroups;for(let rn=0,rt=Vt.length;rn<rt;rn++){let Rl=Vt[rn];Ji.update(Rl,nn),Ji.bind(Rl,nn)}}return nn}(b,O,q,Q,H);Y.setMaterial(Q,me);let Re=q.index,ze=1;if(Q.wireframe===!0){if(Re=Te.getWireframeAttribute(q),Re===void 0)return;ze=2}let Ne=q.drawRange,ke=q.attributes.position,He=Ne.start*ze,ht=(Ne.start+Ne.count)*ze;oe!==null&&(He=Math.max(He,oe.start*ze),ht=Math.min(ht,(oe.start+oe.count)*ze)),Re!==null?(He=Math.max(He,0),ht=Math.min(ht,Re.count)):ke!=null&&(He=Math.max(He,0),ht=Math.min(ht,ke.count));let tt=ht-He;if(tt<0||tt===1/0)return;let mt;vi.setup(H,Q,_e,q,Re);let nt=Je;if(Re!==null&&(mt=ve.get(Re),nt=An,nt.setIndex(mt)),H.isMesh)Q.wireframe===!0?(Y.setLineWidth(Q.wireframeLinewidth*M()),nt.setMode(N.LINES)):nt.setMode(N.TRIANGLES);else if(H.isLine){let Xe=Q.linewidth;Xe===void 0&&(Xe=1),Y.setLineWidth(Xe*M()),H.isLineSegments?nt.setMode(N.LINES):H.isLineLoop?nt.setMode(N.LINE_LOOP):nt.setMode(N.LINE_STRIP)}else H.isPoints?nt.setMode(N.POINTS):H.isSprite&&nt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)nt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))nt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let{_multiDrawStarts:Xe,_multiDrawCounts:Ct,_multiDrawCount:Et}=H,Be=Re?ve.get(Re).bytesPerElement:1,Pe=W.get(Q).currentProgram.getUniforms();for(let Kt=0;Kt<Et;Kt++)Pe.setValue(N,"_gl_DrawID",Kt),nt.render(Xe[Kt]/Be,Ct[Kt])}else if(H.isInstancedMesh)nt.renderInstances(He,tt,H.count);else if(q.isInstancedBufferGeometry){let Xe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ct=Math.min(q.instanceCount,Xe);nt.renderInstances(He,tt,Ct)}else nt.render(He,tt)},this.compile=function(b,O,q=null){q===null&&(q=b),f=Ke.get(q),f.init(O),y.push(f),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),b!==q&&b.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let Q=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let oe=H.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let _e=oe[me];vl(_e,q,H),Q.add(_e)}else vl(oe,q,H),Q.add(oe)}),y.pop(),f=null,Q},this.compileAsync=function(b,O,q=null){let Q=this.compile(b,O,q);return new Promise((H)=>{function oe(){Q.forEach(function(me){W.get(me).currentProgram.isReady()&&Q.delete(me)}),Q.size!==0?setTimeout(oe,10):H(b)}I.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ds=null;function yl(){tn.stop()}function xl(){tn.start()}let tn=new ih;function ps(b,O,q,Q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ye.intersectsSprite(b)){Q&&L.setFromMatrixPosition(b.matrixWorld).applyMatrix4(T);let oe=Ie.update(b),me=b.material;me.visible&&v.push(b,oe,me,q,L.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ye.intersectsObject(b))){let oe=Ie.update(b),me=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),L.copy(b.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),L.copy(oe.boundingSphere.center)),L.applyMatrix4(b.matrixWorld).applyMatrix4(T)),Array.isArray(me)){let _e=oe.groups;for(let Re=0,ze=_e.length;Re<ze;Re++){let Ne=_e[Re],ke=me[Ne.materialIndex];ke&&ke.visible&&v.push(b,oe,ke,q,L.z,Ne)}}else me.visible&&v.push(b,oe,me,q,L.z,null)}}let H=b.children;for(let oe=0,me=H.length;oe<me;oe++)ps(H[oe],O,q,Q)}function _l(b,O,q,Q){let{opaque:H,transmissive:oe,transparent:me}=b;f.setupLightsView(q),we===!0&&qe.setGlobalState(m.clippingPlanes,q),Q&&Y.viewport(G.copy(Q)),H.length>0&&qr(H,O,q),oe.length>0&&qr(oe,O,q),me.length>0&&qr(me,O,q),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Ml(b,O,q,Q){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new Nt(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let H=f.state.transmissionRenderTarget[Q.id],oe=Q.viewport||G;H.setSize(oe.z,oe.w);let me=m.getRenderTarget();m.setRenderTarget(H),m.getClearColor(te),F=m.getClearAlpha(),F<1&&m.setClearColor(16777215,0.5),m.clear(),D&&xe.render(q);let _e=m.toneMapping;m.toneMapping=0;let Re=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),we===!0&&qe.setGlobalState(m.clippingPlanes,Q),qr(b,q,Q),se.updateMultisampleRenderTarget(H),se.updateRenderTargetMipmap(H),I.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ne=0,ke=O.length;Ne<ke;Ne++){let He=O[Ne],{object:ht,geometry:tt,material:mt,group:nt}=He;if(mt.side===2&&ht.layers.test(Q.layers)){let Xe=mt.side;mt.side=1,mt.needsUpdate=!0,bl(ht,q,Q,tt,mt,nt),mt.side=Xe,mt.needsUpdate=!0,ze=!0}}ze===!0&&(se.updateMultisampleRenderTarget(H),se.updateRenderTargetMipmap(H))}m.setRenderTarget(me),m.setClearColor(te,F),Re!==void 0&&(Q.viewport=Re),m.toneMapping=_e}function qr(b,O,q){let Q=O.isScene===!0?O.overrideMaterial:null;for(let H=0,oe=b.length;H<oe;H++){let me=b[H],{object:_e,geometry:Re}=me,ze=Q===null?me.material:Q,Ne=me.group;_e.layers.test(q.layers)&&bl(_e,O,q,Re,ze,Ne)}}function bl(b,O,q,Q,H,oe){b.onBeforeRender(m,O,q,Q,H,oe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(m,O,q,Q,b,oe),H.transparent===!0&&H.side===2&&H.forceSinglePass===!1?(H.side=1,H.needsUpdate=!0,m.renderBufferDirect(q,O,Q,H,b,oe),H.side=0,H.needsUpdate=!0,m.renderBufferDirect(q,O,Q,H,b,oe),H.side=2):m.renderBufferDirect(q,O,Q,H,b,oe),b.onAfterRender(m,O,q,Q,H,oe)}function Yr(b,O,q){O.isScene!==!0&&(O=C);let Q=W.get(b),H=f.state.lights,oe=f.state.shadowsArray,me=H.state.version,_e=Fe.getParameters(b,H.state,oe,O,q),Re=Fe.getProgramCacheKey(_e),ze=Q.programs;Q.environment=b.isMeshStandardMaterial?O.environment:null,Q.fog=O.fog,Q.envMap=(b.isMeshStandardMaterial?de:he).get(b.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",gl),ze=new Map,Q.programs=ze);let Ne=ze.get(Re);if(Ne!==void 0){if(Q.currentProgram===Ne&&Q.lightsStateVersion===me)return Tl(b,_e),Ne}else _e.uniforms=Fe.getUniforms(b),b.onBeforeCompile(_e,m),Ne=Fe.acquireProgram(_e,Re),ze.set(Re,Ne),Q.uniforms=_e.uniforms;let ke=Q.uniforms;return(b.isShaderMaterial||b.isRawShaderMaterial)&&b.clipping!==!0||(ke.clippingPlanes=qe.uniform),Tl(b,_e),Q.needsLights=function(He){return He.isMeshLambertMaterial||He.isMeshToonMaterial||He.isMeshPhongMaterial||He.isMeshStandardMaterial||He.isShadowMaterial||He.isShaderMaterial&&He.lights===!0}(b),Q.lightsStateVersion=me,Q.needsLights&&(ke.ambientLightColor.value=H.state.ambient,ke.lightProbe.value=H.state.probe,ke.directionalLights.value=H.state.directional,ke.directionalLightShadows.value=H.state.directionalShadow,ke.spotLights.value=H.state.spot,ke.spotLightShadows.value=H.state.spotShadow,ke.rectAreaLights.value=H.state.rectArea,ke.ltc_1.value=H.state.rectAreaLTC1,ke.ltc_2.value=H.state.rectAreaLTC2,ke.pointLights.value=H.state.point,ke.pointLightShadows.value=H.state.pointShadow,ke.hemisphereLights.value=H.state.hemi,ke.directionalShadowMap.value=H.state.directionalShadowMap,ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ke.spotShadowMap.value=H.state.spotShadowMap,ke.spotLightMatrix.value=H.state.spotLightMatrix,ke.spotLightMap.value=H.state.spotLightMap,ke.pointShadowMap.value=H.state.pointShadowMap,ke.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=Ne,Q.uniformsList=null,Ne}function Sl(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Tr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Tl(b,O){let q=W.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}tn.setAnimationLoop(function(b){ds&&ds(b)}),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(b){ds=b,_t.setAnimationLoop(b),b===null?tn.stop():tn.start()},_t.addEventListener("sessionstart",yl),_t.addEventListener("sessionend",xl),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(O),O=_t.getCamera()),b.isScene===!0&&b.onBeforeRender(m,b,O,P),f=Ke.get(b,y.length),f.init(O),y.push(f),T.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ye.setFromProjectionMatrix(T),ie=this.localClippingEnabled,we=qe.init(this.clippingPlanes,ie),v=Se.get(b,x.length),v.init(),x.push(v),_t.enabled===!0&&_t.isPresenting===!0){let oe=m.xr.getDepthSensingMesh();oe!==null&&ps(oe,O,-1/0,m.sortObjects)}ps(b,O,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(ae,ge),D=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,D&&xe.addToRenderList(v,b),this.info.render.frame++,we===!0&&qe.beginShadows();let q=f.state.shadowsArray;ct.render(q,b,O),we===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=v.opaque,H=v.transmissive;if(f.setupLights(),O.isArrayCamera){let oe=O.cameras;if(H.length>0)for(let me=0,_e=oe.length;me<_e;me++)Ml(Q,H,b,oe[me]);D&&xe.render(b);for(let me=0,_e=oe.length;me<_e;me++){let Re=oe[me];_l(v,b,Re,Re.viewport)}}else H.length>0&&Ml(Q,H,b,O),D&&xe.render(b),_l(v,b,O);P!==null&&(se.updateMultisampleRenderTarget(P),se.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(m,b,O),vi.resetDefaultState(),j=-1,z=null,y.pop(),y.length>0?(f=y[y.length-1],we===!0&&qe.setGlobalState(m.clippingPlanes,f.state.camera)):f=null,x.pop(),v=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,O,q){W.get(b.texture).__webglTexture=O,W.get(b.depthTexture).__webglTexture=q;let Q=W.get(b);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=q===void 0,Q.__autoAllocateDepthBuffer||I.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){let q=W.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,q=0){P=b,k=O,A=q;let Q=!0,H=null,oe=!1,me=!1;if(b){let _e=W.get(b);if(_e.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(_e.__webglFramebuffer===void 0)se.setupRenderTarget(b);else if(_e.__hasExternalTextures)se.rebindTextures(b,W.get(b.texture).__webglTexture,W.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ne=b.depthTexture;if(_e.__boundDepthTexture!==Ne){if(Ne!==null&&W.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(b)}}let Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(me=!0);let ze=W.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(H=Array.isArray(ze[O])?ze[O][q]:ze[O],oe=!0):H=b.samples>0&&se.useMultisampledRTT(b)===!1?W.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?ze[q]:ze,G.copy(b.viewport),X.copy(b.scissor),B=b.scissorTest}else G.copy(ne).multiplyScalar(re).floor(),X.copy(le).multiplyScalar(re).floor(),B=pe;if(Y.bindFramebuffer(N.FRAMEBUFFER,H)&&Q&&Y.drawBuffers(b,H),Y.viewport(G),Y.scissor(X),Y.setScissorTest(B),oe){let _e=W.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,q)}else if(me){let _e=W.get(b.texture),Re=O||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.__webglTexture,q||0,Re)}j=-1},this.readRenderTargetPixels=function(b,O,q,Q,H,oe,me){if(!b||!b.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e){Y.bindFramebuffer(N.FRAMEBUFFER,_e);try{let Re=b.texture,{format:ze,type:Ne}=Re;if(!U.textureFormatReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");O>=0&&O<=b.width-Q&&q>=0&&q<=b.height-H&&N.readPixels(O,q,Q,H,Zt.convert(ze),Zt.convert(Ne),oe)}finally{let Re=P!==null?W.get(P).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,Q,H,oe,me){if(!b||!b.isWebGLRenderTarget)throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e){let Re=b.texture,{format:ze,type:Ne}=Re;if(!U.textureFormatReadable(ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-Q&&q>=0&&q<=b.height-H){Y.bindFramebuffer(N.FRAMEBUFFER,_e);let ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.bufferData(N.PIXEL_PACK_BUFFER,oe.byteLength,N.STREAM_READ),N.readPixels(O,q,Q,H,Zt.convert(ze),Zt.convert(Ne),0);let He=P!==null?W.get(P).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,He);let ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(tt,mt,nt){return new Promise(function(Xe,Ct){setTimeout(function Et(){switch(tt.clientWaitSync(mt,tt.SYNC_FLUSH_COMMANDS_BIT,0)){case tt.WAIT_FAILED:Ct();break;case tt.TIMEOUT_EXPIRED:setTimeout(Et,nt);break;default:Xe()}},nt)})}(N,ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,oe),N.deleteBuffer(ke),N.deleteSync(ht),oe}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,q=0){b.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);let Q=Math.pow(2,-q),H=Math.floor(b.image.width*Q),oe=Math.floor(b.image.height*Q),me=O!==null?O.x:0,_e=O!==null?O.y:0;se.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,me,_e,H,oe),Y.unbindTexture()},this.copyTextureToTexture=function(b,O,q=null,Q=null,H=0){let oe,me,_e,Re,ze,Ne,ke,He,ht;b.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,b=arguments[1],O=arguments[2],H=arguments[3]||0,q=null);let tt=b.isCompressedTexture?b.mipmaps[H]:b.image;q!==null?(oe=q.max.x-q.min.x,me=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Re=q.min.x,ze=q.min.y,Ne=q.isBox3?q.min.z:0):(oe=tt.width,me=tt.height,_e=tt.depth||1,Re=0,ze=0,Ne=0),Q!==null?(ke=Q.x,He=Q.y,ht=Q.z):(ke=0,He=0,ht=0);let mt=Zt.convert(O.format),nt=Zt.convert(O.type),Xe;O.isData3DTexture?(se.setTexture3D(O,0),Xe=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(se.setTexture2DArray(O,0),Xe=N.TEXTURE_2D_ARRAY):(se.setTexture2D(O,0),Xe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let Ct=N.getParameter(N.UNPACK_ROW_LENGTH),Et=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Be=N.getParameter(N.UNPACK_SKIP_PIXELS),Pe=N.getParameter(N.UNPACK_SKIP_ROWS),Kt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),N.pixelStorei(N.UNPACK_SKIP_ROWS,ze),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ne);let fs=b.isDataArrayTexture||b.isData3DTexture,ur=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Rn=W.get(b),ms=W.get(O),gs=W.get(Rn.__renderTarget),vs=W.get(ms.__renderTarget);Y.bindFramebuffer(N.READ_FRAMEBUFFER,gs.__webglFramebuffer),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,vs.__webglFramebuffer);for(let Li=0;Li<_e;Li++)fs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,W.get(b).__webglTexture,H,Ne+Li),b.isDepthTexture?(ur&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,W.get(O).__webglTexture,H,ht+Li),N.blitFramebuffer(Re,ze,oe,me,ke,He,oe,me,N.DEPTH_BUFFER_BIT,N.NEAREST)):ur?N.copyTexSubImage3D(Xe,H,ke,He,ht+Li,Re,ze,oe,me):N.copyTexSubImage2D(Xe,H,ke,He,ht+Li,Re,ze,oe,me);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ur?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Xe,H,ke,He,ht,oe,me,_e,mt,nt,tt.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Xe,H,ke,He,ht,oe,me,_e,mt,tt.data):N.texSubImage3D(Xe,H,ke,He,ht,oe,me,_e,mt,nt,tt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,ke,He,oe,me,mt,nt,tt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,ke,He,tt.width,tt.height,mt,tt.data):N.texSubImage2D(N.TEXTURE_2D,H,ke,He,oe,me,mt,nt,tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ct),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Et),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Be),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Kt),H===0&&O.generateMipmaps&&N.generateMipmap(Xe),Y.unbindTexture()},this.copyTextureToTexture3D=function(b,O,q=null,Q=null,H=0){return b.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Q=arguments[1]||null,b=arguments[2],O=arguments[3],H=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,q,Q,H)},this.initRenderTarget=function(b){W.get(b).__webglFramebuffer===void 0&&se.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?se.setTextureCube(b,0):b.isData3DTexture?se.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?se.setTexture2DArray(b,0):se.setTexture2D(b,0),Y.unbindTexture()},this.resetState=function(){k=0,A=0,P=null,Y.reset(),vi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}class Ba{constructor(e,t=1,i=1000){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new Ba(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xo extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var It=new S;class Pa{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$e(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),i=$e(i,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),i=$e(i,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xi extends Ri{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Hn,xr=new S,Gn=new S,Vn=new S,Wn=new J,_r=new J,yh=new De,ma=new S,Mr=new S,ga=new S,xc=new J,qs=new J,_c=new J;class fn extends ft{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Hn===void 0){Hn=new Ze;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),i=new vh(t,5);Hn.setIndex([0,1,2,0,2,3]),Hn.setAttribute("position",new Pa(i,3,0,!1)),Hn.setAttribute("uv",new Pa(i,2,3,!1))}this.geometry=Hn,this.material=e,this.center=new J(0.5,0.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gn.setFromMatrixScale(this.matrixWorld),yh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gn.multiplyScalar(-Vn.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;va(ma.set(-0.5,-0.5,0),Vn,a,Gn,n,r),va(Mr.set(0.5,-0.5,0),Vn,a,Gn,n,r),va(ga.set(0.5,0.5,0),Vn,a,Gn,n,r),xc.set(0,0),qs.set(1,0),_c.set(1,1);let s=e.ray.intersectTriangle(ma,Mr,ga,!1,xr);if(s===null&&(va(Mr.set(-0.5,0.5,0),Vn,a,Gn,n,r),qs.set(0,1),s=e.ray.intersectTriangle(ma,ga,Mr,!1,xr),s===null))return;let o=e.ray.origin.distanceTo(xr);o<e.near||o>e.far||t.push({distance:o,point:xr.clone(),uv:Ft.getInterpolation(xr,ma,Mr,ga,xc,qs,_c,new J),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function va(e,t,i,n,r,a){Wn.subVectors(e,i).addScalar(0.5).multiply(n),r!==void 0?(_r.x=a*Wn.x-r*Wn.y,_r.y=r*Wn.x+a*Wn.y):_r.copy(Wn),e.copy(t),e.x+=_r.x,e.y+=_r.y,e.applyMatrix4(yh)}var im=new S,nm=new S;var rm=new S,am=new at,sm=new at,om=new S,lm=new De,cm=new S,hm=new Ai,um=new De,dm=new Cr;var pm=new De,fm=new De;var mm=new De,gm=new De;var vm=new wi,ym=new De,xm=new fe,_m=new Ai;class xh{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let s=r[this.index];a.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=n}reset(){this.list.length=0,this.index=0}}var Mm=new De,bm=new Me(1,1,1),Sm=new Ir,Tm=new wi,Em=new Ai,wm=new S,Am=new S,Rm=new S,km=new xh,Cm=new fe;class Lr extends Ri{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var za=new S,La=new S,Mc=new De,br=new Cr,ya=new Ai,Ys=new S,bc=new S;class Fa extends ft{constructor(e=new Ze,t=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)za.fromBufferAttribute(t,n-1),La.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=za.distanceTo(La);e.setAttribute("lineDistance",new Ce(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(n),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Mc.copy(n).invert(),br.copy(e.ray).applyMatrix4(Mc);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,c=this.isLineSegments?2:1,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,g=u-1;p<g;p+=c){let v=l.getX(p),f=l.getX(p+1),x=xa(this,e,br,o,v,f);x&&t.push(x)}if(this.isLineLoop){let p=l.getX(u-1),g=l.getX(d),v=xa(this,e,br,o,p,g);v&&t.push(v)}}else{let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=d,g=u-1;p<g;p+=c){let v=xa(this,e,br,o,p,p+1);v&&t.push(v)}if(this.isLineLoop){let p=xa(this,e,br,o,u-1,d);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}}function xa(e,t,i,n,r,a){let s=e.geometry.attributes.position;if(za.fromBufferAttribute(s,r),La.fromBufferAttribute(s,a),i.distanceSqToSegment(za,La,Ys,bc)>n)return;Ys.applyMatrix4(e.matrixWorld);let o=t.ray.origin.distanceTo(Ys);return o<t.near||o>t.far?void 0:{distance:o,point:bc.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}var Sc=new S,Tc=new S;class _o extends Fa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Sc.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Sc.distanceTo(Tc);e.setAttribute("lineDistance",new Ce(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dr extends Ri{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ec=new De,ro=new Cr,_a=new Ai,Ma=new S;class Ha extends ft{constructor(e=new Ze,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(n),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Ec.copy(n).invert(),ro.copy(e.ray).applyMatrix4(Ec);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,c=i.index,l=i.attributes.position;if(c!==null)for(let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);h<d;h++){let u=c.getX(h);Ma.fromBufferAttribute(l,u),wc(Ma,u,o,n,e,t,this)}else for(let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);h<d;h++)Ma.fromBufferAttribute(l,h),wc(Ma,h,o,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}}function wc(e,t,i,n,r,a,s){let o=ro.distanceSqToPoint(e);if(o<i){let c=new S;ro.closestPointToPoint(e,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}class Mo extends zt{constructor(e,t,i,n,r,a,s,o,c){super(e,t,i,n,r,a,s,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let s,o=0,c=r-1;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),s=i[n]-a,s<0)o=n+1;else{if(!(s>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(r-1);let l=i[n];return(n+(a-l)/(i[n+1]-l))/(r-1)}getTangent(e,t){let n=e-0.0001,r=e+0.0001;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),s=this.getPoint(r),o=t||(a.isVector2?new J:new S);return o.copy(s).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new S,n=[],r=[],a=[],s=new S,o=new De;for(let u=0;u<=e;u++){let p=u/e;n[u]=this.getTangentAt(p,new S)}r[0]=new S,a[0]=new S;let c=Number.MAX_VALUE,l=Math.abs(n[0].x),h=Math.abs(n[0].y),d=Math.abs(n[0].z);l<=c&&(c=l,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),s.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],s),a[0].crossVectors(n[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),s.crossVectors(n[u-1],n[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(wt(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(s,p))}a[u].crossVectors(n[u],r[u])}if(t===!0){let u=Math.acos(wt(r[0].dot(r[e]),-1,1));u/=e,n[0].dot(s.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(n[p],u*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ga extends ii{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new J){let i=t,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let s=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=c-this.aY;o=d*l-u*h+this.aX,c=d*h+u*l+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _h extends Ga{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bo(){let e=0,t=0,i=0,n=0;function r(a,s,o,c){e=a,t=o,i=-3*a+3*s-2*o-c,n=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,d){let u=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+d)+(c-o)/d;u*=h,p*=h,r(s,o,u,p)},calc:function(a){let s=a*a;return e+t*a+i*s+n*(s*a)}}}var ba=new S,Zs=new bo,Ks=new bo,Qs=new bo;class Mh extends ii{constructor(e=[],t=!1,i="centripetal",n=0.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new S){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,s,o,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:l===0&&c===r-1&&(c=r-2,l=1),this.closed||c>0?s=n[(c-1)%r]:(ba.subVectors(n[0],n[1]).add(n[0]),s=ba);let h=n[c%r],d=n[(c+1)%r];if(this.closed||c+2<r?o=n[(c+2)%r]:(ba.subVectors(n[r-1],n[r-2]).add(n[r-1]),o=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,p=Math.pow(s.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(o),u);g<0.0001&&(g=1),p<0.0001&&(p=g),v<0.0001&&(v=g),Zs.initNonuniformCatmullRom(s.x,h.x,d.x,o.x,p,g,v),Ks.initNonuniformCatmullRom(s.y,h.y,d.y,o.y,p,g,v),Qs.initNonuniformCatmullRom(s.z,h.z,d.z,o.z,p,g,v)}else this.curveType==="catmullrom"&&(Zs.initCatmullRom(s.x,h.x,d.x,o.x,this.tension),Ks.initCatmullRom(s.y,h.y,d.y,o.y,this.tension),Qs.initCatmullRom(s.z,h.z,d.z,o.z,this.tension));return i.set(Zs.calc(l),Ks.calc(l),Qs.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new S().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ac(e,t,i,n,r){let a=0.5*(n-t),s=0.5*(r-i),o=e*e;return(2*i-2*n+a+s)*(e*o)+(-3*i+3*n-2*a-s)*o+a*e+i}function Er(e,t,i,n){return function(r,a){let s=1-r;return s*s*a}(e,t)+function(r,a){return 2*(1-r)*r*a}(e,i)+function(r,a){return r*r*a}(e,n)}function wr(e,t,i,n,r){return function(a,s){let o=1-a;return o*o*o*s}(e,t)+function(a,s){let o=1-a;return 3*o*o*a*s}(e,i)+function(a,s){return 3*(1-a)*a*a*s}(e,n)+function(a,s){return a*a*a*s}(e,r)}class So extends ii{constructor(e=new J,t=new J,i=new J,n=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new J){let i=t,n=this.v0,r=this.v1,a=this.v2,s=this.v3;return i.set(wr(e,n.x,r.x,a.x,s.x),wr(e,n.y,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bh extends ii{constructor(e=new S,t=new S,i=new S,n=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new S){let i=t,n=this.v0,r=this.v1,a=this.v2,s=this.v3;return i.set(wr(e,n.x,r.x,a.x,s.x),wr(e,n.y,r.y,a.y,s.y),wr(e,n.z,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class To extends ii{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new J){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sh extends ii{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eo extends ii{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,n.x,r.x,a.x),Er(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wo extends ii{constructor(e=new S,t=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new S){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,n.x,r.x,a.x),Er(e,n.y,r.y,a.y),Er(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ao extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new J){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),s=r-a,o=n[a===0?a:a-1],c=n[a],l=n[a>n.length-2?n.length-1:a+1],h=n[a>n.length-3?n.length-1:a+2];return i.set(Ac(s,o.x,c.x,l.x,h.x),Ac(s,o.y,c.y,l.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}}var Da=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:Mh,CubicBezierCurve:So,CubicBezierCurve3:bh,EllipseCurve:Ga,LineCurve:To,LineCurve3:Sh,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:wo,SplineCurve:Ao});class Th extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,s=this.curves[r],o=s.getLength(),c=o===0?0:1-a/o;return s.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],s=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(s);for(let c=0;c<o.length;c++){let l=o[c];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Da[n.type]().fromJSON(n))}return this}}class Ua extends Th{constructor(e){super(),this.type="Path",this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new To(this.currentPoint.clone(),new J(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new Eo(this.currentPoint.clone(),new J(e,t),new J(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let s=new So(this.currentPoint.clone(),new J(e,t),new J(i,n),new J(r,a));return this.curves.push(s),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ao(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,s,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,i,n,r,a,s,o),this}absellipse(e,t,i,n,r,a,s,o){let c=new Ga(e,t,i,n,r,a,s,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Va extends Ze{constructor(e=[new J(0,-0.5),new J(0.5,0),new J(0,0.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=wt(n,0,2*Math.PI);let r=[],a=[],s=[],o=[],c=[],l=1/t,h=new S,d=new J,u=new S,p=new S,g=new S,v=0,f=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:v=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,u.x=1*f,u.y=-v,u.z=0*f,g.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:o.push(g.x,g.y,g.z);break;default:v=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,u.x=1*f,u.y=-v,u.z=0*f,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),o.push(u.x,u.y,u.z),g.copy(p)}for(let x=0;x<=t;x++){let y=i+x*l*n,m=Math.sin(y),E=Math.cos(y);for(let k=0;k<=e.length-1;k++){h.x=e[k].x*m,h.y=e[k].y,h.z=e[k].x*E,a.push(h.x,h.y,h.z),d.x=x/t,d.y=k/(e.length-1),s.push(d.x,d.y);let A=o[3*k+0]*m,P=o[3*k+1],j=o[3*k+0]*E;c.push(A,P,j)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let m=y+x*e.length,E=m,k=m+e.length,A=m+e.length+1,P=m+1;r.push(E,k,P),r.push(A,P,k)}this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(s,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.points,e.segments,e.phiStart,e.phiLength)}}class Ro extends Va{constructor(e=1,t=1,i=4,n=8){let r=new Ua;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,0.5*Math.PI),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new Ro(e.radius,e.length,e.capSegments,e.radialSegments)}}class $n extends Ze{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],s=[],o=[],c=new S,l=new J;a.push(0,0,0),s.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=i+h/t*n;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),s.push(0,0,1),l.x=(a[d]/e+1)/2,l.y=(a[d+1]/e+1)/2,o.push(l.x,l.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Lt extends Ze{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o};let c=this;n=Math.floor(n),r=Math.floor(r);let l=[],h=[],d=[],u=[],p=0,g=[],v=i/2,f=0;function x(y){let m=p,E=new J,k=new S,A=0,P=y===!0?e:t,j=y===!0?1:-1;for(let G=1;G<=n;G++)h.push(0,v*j,0),d.push(0,j,0),u.push(0.5,0.5),p++;let z=p;for(let G=0;G<=n;G++){let X=G/n*o+s,B=Math.cos(X),te=Math.sin(X);k.x=P*te,k.y=v*j,k.z=P*B,h.push(k.x,k.y,k.z),d.push(0,j,0),E.x=0.5*B+0.5,E.y=0.5*te*j+0.5,u.push(E.x,E.y),p++}for(let G=0;G<n;G++){let X=m+G,B=z+G;y===!0?l.push(B,B+1,X):l.push(B+1,B,X),A+=3}c.addGroup(f,A,y===!0?1:2),f+=A}(function(){let y=new S,m=new S,E=0,k=(t-e)/i;for(let A=0;A<=r;A++){let P=[],j=A/r,z=j*(t-e)+e;for(let G=0;G<=n;G++){let X=G/n,B=X*o+s,te=Math.sin(B),F=Math.cos(B);m.x=z*te,m.y=-j*i+v,m.z=z*F,h.push(m.x,m.y,m.z),y.set(te,k,F).normalize(),d.push(y.x,y.y,y.z),u.push(X,1-j),P.push(p++)}g.push(P)}for(let A=0;A<n;A++)for(let P=0;P<r;P++){let j=g[P][A],z=g[P+1][A],G=g[P+1][A+1],X=g[P][A+1];(e>0||P!==0)&&(l.push(j,z,X),E+=3),(t>0||P!==r-1)&&(l.push(z,G,X),E+=3)}c.addGroup(f,E,0),f+=E})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(l),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ni extends Lt{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,s=2*Math.PI){super(0,e,t,i,n,r,a,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:s}}static fromJSON(e){return new ni(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mn extends Ze{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function s(d,u,p,g){let v=g+1,f=[];for(let x=0;x<=v;x++){f[x]=[];let y=d.clone().lerp(p,x/v),m=u.clone().lerp(p,x/v),E=v-x;for(let k=0;k<=E;k++)f[x][k]=k===0&&x===v?y:y.clone().lerp(m,k/E)}for(let x=0;x<v;x++)for(let y=0;y<2*(v-x)-1;y++){let m=Math.floor(y/2);y%2==0?(o(f[x][m+1]),o(f[x+1][m]),o(f[x][m])):(o(f[x][m+1]),o(f[x+1][m+1]),o(f[x+1][m]))}}function o(d){r.push(d.x,d.y,d.z)}function c(d,u){let p=3*d;u.x=e[p+0],u.y=e[p+1],u.z=e[p+2]}function l(d,u,p,g){g<0&&d.x===1&&(a[u]=d.x-1),p.x===0&&p.z===0&&(a[u]=g/2/Math.PI+0.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let u=new S,p=new S,g=new S;for(let v=0;v<t.length;v+=3)c(t[v+0],u),c(t[v+1],p),c(t[v+2],g),s(u,p,g,d)})(n),function(d){let u=new S;for(let p=0;p<r.length;p+=3)u.x=r[p+0],u.y=r[p+1],u.z=r[p+2],u.normalize().multiplyScalar(d),r[p+0]=u.x,r[p+1]=u.y,r[p+2]=u.z}(i),function(){let d=new S;for(let p=0;p<r.length;p+=3){d.x=r[p+0],d.y=r[p+1],d.z=r[p+2];let g=h(d)/2/Math.PI+0.5,v=(u=d,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+0.5);a.push(g,1-v)}var u;(function(){let p=new S,g=new S,v=new S,f=new S,x=new J,y=new J,m=new J;for(let E=0,k=0;E<r.length;E+=9,k+=6){p.set(r[E+0],r[E+1],r[E+2]),g.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),x.set(a[k+0],a[k+1]),y.set(a[k+2],a[k+3]),m.set(a[k+4],a[k+5]),f.copy(p).add(g).add(v).divideScalar(3);let A=h(f);l(x,k+0,p,A),l(y,k+2,g,A),l(m,k+4,v,A)}})(),function(){for(let p=0;p<a.length;p+=6){let g=a[p+0],v=a[p+2],f=a[p+4],x=Math.max(g,v,f),y=Math.min(g,v,f);x>0.9&&y<0.1&&(g<0.2&&(a[p+0]+=1),v<0.2&&(a[p+2]+=1),f<0.2&&(a[p+4]+=1))}}()}(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.vertices,e.indices,e.radius,e.details)}}class gn extends mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gn(e.radius,e.detail)}}var Sa=new S,Ta=new S,$s=new S,Ea=new Ft;class Eh extends Ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(ka*t),a=e.getIndex(),s=e.getAttribute("position"),o=a?a.count:s.count,c=[0,0,0],l=["a","b","c"],h=[,,,],d={},u=[];for(let p=0;p<o;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:v,c:f}=Ea;if(g.fromBufferAttribute(s,c[0]),v.fromBufferAttribute(s,c[1]),f.fromBufferAttribute(s,c[2]),Ea.getNormal($s),h[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,h[1]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,h[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let x=0;x<3;x++){let y=(x+1)%3,m=h[x],E=h[y],k=Ea[l[x]],A=Ea[l[y]],P=`${m}_${E}`,j=`${E}_${m}`;j in d&&d[j]?($s.dot(d[j].normal)<=r&&(u.push(k.x,k.y,k.z),u.push(A.x,A.y,A.z)),d[j]=null):(P in d)||(d[P]={index0:c[x],index1:c[y],normal:$s.clone()})}}for(let p in d)if(d[p]){let{index0:g,index1:v}=d[p];Sa.fromBufferAttribute(s,g),Ta.fromBufferAttribute(s,v),u.push(Sa.x,Sa.y,Sa.z),u.push(Ta.x,Ta.y,Ta.z)}this.setAttribute("position",new Ce(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ko extends Ua{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Ua().fromJSON(n))}return this}}var bp=function(e,t,i=2){let n=t&&t.length,r=n?t[0]*i:e.length,a=Rc(e,0,r,i,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l,h,d,u,p;if(n&&(a=function(g,v,f,x){let y=[],m,E,k,A,P;for(m=0,E=v.length;m<E;m++)k=v[m]*x,A=m<E-1?v[m+1]*x:g.length,P=Rc(g,k,A,x,!1),P===P.next&&(P.steiner=!0),y.push(Cp(P));for(y.sort(Ap),m=0;m<y.length;m++)f=Rp(y[m],f);return f}(e,t,a,i)),e.length>80*i){o=l=e[0],c=h=e[1];for(let g=i;g<r;g+=i)d=e[g],u=e[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Ar(a,s,i,o,c,p,0),s};function Rc(e,t,i,n,r){let a,s;if(r===function(o,c,l,h){let d=0;for(let u=c,p=l-h;u<l;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d}(e,t,i,n)>0)for(a=t;a<i;a+=n)s=kc(a,e[a],e[a+1],s);else for(a=i-n;a>=t;a-=n)s=kc(a,e[a],e[a+1],s);return s&&Wa(s,s.next)&&(kr(s),s=s.next),s}function dn(e,t){if(!e)return e;t||(t=e);let i,n=e;do if(i=!1,n.steiner||!Wa(n,n.next)&&st(n.prev,n,n.next)!==0)n=n.next;else{if(kr(n),n=t=n.prev,n===n.next)break;i=!0}while(i||n!==t);return t}function Ar(e,t,i,n,r,a,s){if(!e)return;!s&&a&&function(h,d,u,p){let g=h;do g.z===0&&(g.z=ao(g.x,g.y,d,u,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,function(v){let f,x,y,m,E,k,A,P,j=1;do{for(x=v,v=null,E=null,k=0;x;){for(k++,y=x,A=0,f=0;f<j&&(A++,y=y.nextZ,y);f++);for(P=j;A>0||P>0&&y;)A!==0&&(P===0||!y||x.z<=y.z)?(m=x,x=x.nextZ,A--):(m=y,y=y.nextZ,P--),E?E.nextZ=m:v=m,m.prevZ=E,E=m;x=y}E.nextZ=null,j*=2}while(k>1)}(g)}(e,n,r,a);let o,c,l=e;for(;e.prev!==e.next;)if(o=e.prev,c=e.next,a?Tp(e,n,r,a):Sp(e))t.push(o.i/i|0),t.push(e.i/i|0),t.push(c.i/i|0),kr(e),e=c.next,l=c.next;else if((e=c)===l){s?s===1?Ar(e=Ep(dn(e),t,i),t,i,n,r,a,2):s===2&&wp(e,t,i,n,r,a):Ar(dn(e),t,i,n,r,a,1);break}}function Sp(e){let t=e.prev,i=e,n=e.next;if(st(t,i,n)>=0)return!1;let r=t.x,a=i.x,s=n.x,o=t.y,c=i.y,l=n.y,h=r<a?r<s?r:s:a<s?a:s,d=o<c?o<l?o:l:c<l?c:l,u=r>a?r>s?r:s:a>s?a:s,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&qn(r,o,a,c,s,l,g.x,g.y)&&st(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tp(e,t,i,n){let r=e.prev,a=e,s=e.next;if(st(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,d=a.y,u=s.y,p=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,v=o>c?o>l?o:l:c>l?c:l,f=h>d?h>u?h:u:d>u?d:u,x=ao(p,g,t,i,n),y=ao(v,f,t,i,n),{prevZ:m,nextZ:E}=e;for(;m&&m.z>=x&&E&&E.z<=y;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==r&&m!==s&&qn(o,h,c,d,l,u,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;if(m=m.prevZ,E.x>=p&&E.x<=v&&E.y>=g&&E.y<=f&&E!==r&&E!==s&&qn(o,h,c,d,l,u,E.x,E.y)&&st(E.prev,E,E.next)>=0)return!1;E=E.nextZ}for(;m&&m.z>=x;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==r&&m!==s&&qn(o,h,c,d,l,u,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;E&&E.z<=y;){if(E.x>=p&&E.x<=v&&E.y>=g&&E.y<=f&&E!==r&&E!==s&&qn(o,h,c,d,l,u,E.x,E.y)&&st(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Ep(e,t,i){let n=e;do{let r=n.prev,a=n.next.next;!Wa(r,a)&&wh(r,n,n.next,a)&&Rr(r,a)&&Rr(a,r)&&(t.push(r.i/i|0),t.push(n.i/i|0),t.push(a.i/i|0),kr(n),kr(n.next),n=e=a),n=n.next}while(n!==e);return dn(n)}function wp(e,t,i,n,r,a){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Ip(s,o)){let c=Ah(s,o);return s=dn(s,s.next),c=dn(c,c.next),Ar(s,t,i,n,r,a,0),void Ar(c,t,i,n,r,a,0)}o=o.next}s=s.next}while(s!==e)}function Ap(e,t){return e.x-t.x}function Rp(e,t){let i=function(r,a){let s,o=a,c=-1/0,{x:l,y:h}=r;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,s=o.x<o.next.x?o:o.next,f===l))return s}o=o.next}while(o!==a);if(!s)return null;let d=s,u=s.x,p=s.y,g,v=1/0;o=s;do l>=o.x&&o.x>=u&&l!==o.x&&qn(h<p?l:c,h,u,p,h<p?c:l,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(l-o.x),Rr(o,r)&&(g<v||g===v&&(o.x>s.x||o.x===s.x&&kp(s,o)))&&(s=o,v=g)),o=o.next;while(o!==d);return s}(e,t);if(!i)return t;let n=Ah(i,e);return dn(n,n.next),dn(i,i.next)}function kp(e,t){return st(e.prev,e,t.prev)<0&&st(t.next,e,e.next)<0}function ao(e,t,i,n,r){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Cp(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function qn(e,t,i,n,r,a,s,o){return(r-s)*(t-o)>=(e-s)*(a-o)&&(e-s)*(n-o)>=(i-s)*(t-o)&&(i-s)*(a-o)>=(r-s)*(n-o)}function Ip(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(i,n){let r=i;do{if(r.i!==i.i&&r.next.i!==i.i&&r.i!==n.i&&r.next.i!==n.i&&wh(r,r.next,i,n))return!0;r=r.next}while(r!==i);return!1}(e,t)&&(Rr(e,t)&&Rr(t,e)&&function(i,n){let r=i,a=!1,s=(i.x+n.x)/2,o=(i.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==i);return a}(e,t)&&(st(e.prev,e,t.prev)||st(e,t.prev,t))||Wa(e,t)&&st(e.prev,e,e.next)>0&&st(t.prev,t,t.next)>0)}function st(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Wa(e,t){return e.x===t.x&&e.y===t.y}function wh(e,t,i,n){let r=Aa(st(e,t,i)),a=Aa(st(e,t,n)),s=Aa(st(i,n,e)),o=Aa(st(i,n,t));return r!==a&&s!==o||(!(r!==0||!wa(e,i,t))||(!(a!==0||!wa(e,n,t))||(!(s!==0||!wa(i,e,n))||!(o!==0||!wa(i,t,n)))))}function wa(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Aa(e){return e>0?1:e<0?-1:0}function Rr(e,t){return st(e.prev,e,e.next)<0?st(e,t,e.next)>=0&&st(e,e.prev,t)>=0:st(e,t,e.prev)<0||st(e,e.next,t)<0}function Ah(e,t){let i=new so(e.i,e.x,e.y),n=new so(t.i,t.x,t.y),r=e.next,a=t.prev;return e.next=t,t.prev=e,i.next=r,r.prev=i,n.next=i,i.prev=n,a.next=n,n.prev=a,n}function kc(e,t,i,n){let r=new so(e,t,i);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function kr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function so(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Vi{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return 0.5*i}static isClockWise(e){return Vi.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Cc(e),Ic(i,e);let a=e.length;t.forEach(Cc);for(let o=0;o<t.length;o++)n.push(a),a+=t[o].length,Ic(i,t[o]);let s=bp(i,n);for(let o=0;o<s.length;o+=3)r.push(s.slice(o,o+3));return r}}function Cc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ic(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}class Co extends Ze{constructor(e=new ko([new J(0.5,0.5),new J(-0.5,0.5),new J(-0.5,-0.5),new J(0.5,-0.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let s=0,o=e.length;s<o;s++)a(e[s]);function a(s){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,p=t.bevelSize!==void 0?t.bevelSize:u-0.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Pp,y,m,E,k,A,P=!1;f&&(y=f.getSpacedPoints(l),P=!0,d=!1,m=f.computeFrenetFrames(l,!1),E=new S,k=new S,A=new S),d||(v=0,u=0,p=0,g=0);let j=s.extractPoints(c),{shape:z,holes:G}=j;if(!Vi.isClockWise(z)){z=z.reverse();for(let w=0,L=G.length;w<L;w++){let C=G[w];Vi.isClockWise(C)&&(G[w]=C.reverse())}}let X=Vi.triangulateShape(z,G),B=z;for(let w=0,L=G.length;w<L;w++){let C=G[w];z=z.concat(C)}function te(w,L,C){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(L,C)}let F=z.length,ee=X.length;function K(w,L,C){let D,M,I,U=w.x-L.x,Y=w.y-L.y,V=C.x-w.x,W=C.y-w.y,se=U*U+Y*Y,he=U*W-Y*V;if(Math.abs(he)>Number.EPSILON){let de=Math.sqrt(se),ve=Math.sqrt(V*V+W*W),Te=L.x-Y/de,Ie=L.y+U/de,Fe=((C.x-W/ve-Te)*W-(C.y+V/ve-Ie)*V)/(U*W-Y*V);D=Te+U*Fe-w.x,M=Ie+Y*Fe-w.y;let Ye=D*D+M*M;if(Ye<=2)return new J(D,M);I=Math.sqrt(Ye/2)}else{let de=!1;U>Number.EPSILON?V>Number.EPSILON&&(de=!0):U<-Number.EPSILON?V<-Number.EPSILON&&(de=!0):Math.sign(Y)===Math.sign(W)&&(de=!0),de?(D=-Y,M=U,I=Math.sqrt(se)):(D=U,M=Y,I=Math.sqrt(se/2))}return new J(D/I,M/I)}let re=[];for(let w=0,L=B.length,C=L-1,D=w+1;w<L;w++,C++,D++)C===L&&(C=0),D===L&&(D=0),re[w]=K(B[w],B[C],B[D]);let ae=[],ge,ne=re.concat();for(let w=0,L=G.length;w<L;w++){let C=G[w];ge=[];for(let D=0,M=C.length,I=M-1,U=D+1;D<M;D++,I++,U++)I===M&&(I=0),U===M&&(U=0),ge[D]=K(C[D],C[I],C[U]);ae.push(ge),ne=ne.concat(ge)}for(let w=0;w<v;w++){let L=w/v,C=u*Math.cos(L*Math.PI/2),D=p*Math.sin(L*Math.PI/2)+g;for(let M=0,I=B.length;M<I;M++){let U=te(B[M],re[M],D);ye(U.x,U.y,-C)}for(let M=0,I=G.length;M<I;M++){let U=G[M];ge=ae[M];for(let Y=0,V=U.length;Y<V;Y++){let W=te(U[Y],ge[Y],D);ye(W.x,W.y,-C)}}}let le=p+g;for(let w=0;w<F;w++){let L=d?te(z[w],ne[w],le):z[w];P?(k.copy(m.normals[0]).multiplyScalar(L.x),E.copy(m.binormals[0]).multiplyScalar(L.y),A.copy(y[0]).add(k).add(E),ye(A.x,A.y,A.z)):ye(L.x,L.y,0)}for(let w=1;w<=l;w++)for(let L=0;L<F;L++){let C=d?te(z[L],ne[L],le):z[L];P?(k.copy(m.normals[w]).multiplyScalar(C.x),E.copy(m.binormals[w]).multiplyScalar(C.y),A.copy(y[w]).add(k).add(E),ye(A.x,A.y,A.z)):ye(C.x,C.y,h/l*w)}for(let w=v-1;w>=0;w--){let L=w/v,C=u*Math.cos(L*Math.PI/2),D=p*Math.sin(L*Math.PI/2)+g;for(let M=0,I=B.length;M<I;M++){let U=te(B[M],re[M],D);ye(U.x,U.y,h+C)}for(let M=0,I=G.length;M<I;M++){let U=G[M];ge=ae[M];for(let Y=0,V=U.length;Y<V;Y++){let W=te(U[Y],ge[Y],D);P?ye(W.x,W.y+y[l-1].y,y[l-1].x+C):ye(W.x,W.y,h+C)}}}function pe(w,L){let C=w.length;for(;--C>=0;){let D=C,M=C-1;M<0&&(M=w.length-1);for(let I=0,U=l+2*v;I<U;I++){let Y=F*I,V=F*(I+1);ie(L+D+Y,L+M+Y,L+M+V,L+D+V)}}}function ye(w,L,C){o.push(w),o.push(L),o.push(C)}function we(w,L,C){R(w),R(L),R(C);let D=n.length/3,M=x.generateTopUV(i,n,D-3,D-2,D-1);T(M[0]),T(M[1]),T(M[2])}function ie(w,L,C,D){R(w),R(L),R(D),R(L),R(C),R(D);let M=n.length/3,I=x.generateSideWallUV(i,n,M-6,M-3,M-2,M-1);T(I[0]),T(I[1]),T(I[3]),T(I[1]),T(I[2]),T(I[3])}function R(w){n.push(o[3*w+0]),n.push(o[3*w+1]),n.push(o[3*w+2])}function T(w){r.push(w.x),r.push(w.y)}(function(){let w=n.length/3;if(d){let L=0,C=F*L;for(let D=0;D<ee;D++){let M=X[D];we(M[2]+C,M[1]+C,M[0]+C)}L=l+2*v,C=F*L;for(let D=0;D<ee;D++){let M=X[D];we(M[0]+C,M[1]+C,M[2]+C)}}else{for(let L=0;L<ee;L++){let C=X[L];we(C[2],C[1],C[0])}for(let L=0;L<ee;L++){let C=X[L];we(C[0]+F*l,C[1]+F*l,C[2]+F*l)}}i.addGroup(w,n.length/3-w,0)})(),function(){let w=n.length/3,L=0;pe(B,L),L+=B.length;for(let C=0,D=G.length;C<D;C++){let M=G[C];pe(M,L),L+=M.length}i.addGroup(w,n.length/3-w,1)}()}this.setAttribute("position",new Ce(n,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Da[n.type]().fromJSON(n)),new Co(i,e.options)}}var Pp={generateTopUV:function(e,t,i,n,r){let a=t[3*i],s=t[3*i+1],o=t[3*n],c=t[3*n+1],l=t[3*r],h=t[3*r+1];return[new J(a,s),new J(o,c),new J(l,h)]},generateSideWallUV:function(e,t,i,n,r,a){let s=t[3*i],o=t[3*i+1],c=t[3*i+2],l=t[3*n],h=t[3*n+1],d=t[3*n+2],u=t[3*r],p=t[3*r+1],g=t[3*r+2],v=t[3*a],f=t[3*a+1],x=t[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new J(s,1-c),new J(l,1-d),new J(u,1-g),new J(v,1-x)]:[new J(o,1-c),new J(h,1-d),new J(p,1-g),new J(f,1-x)]}};class ji extends mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ji(e.radius,e.detail)}}class ri extends mn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ri(e.radius,e.detail)}}class Ur extends Ze{constructor(e=0.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],o=[],c=[],l=[],h=e,d=(t-e)/(n=Math.max(1,n)),u=new S,p=new J;for(let g=0;g<=n;g++){for(let v=0;v<=i;v++){let f=r+v/i*a;u.x=h*Math.cos(f),u.y=h*Math.sin(f),o.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,l.push(p.x,p.y)}h+=d}for(let g=0;g<n;g++){let v=g*(i+1);for(let f=0;f<i;f++){let x=f+v,y=x,m=x+i+1,E=x+i+2,k=x+1;s.push(y,m,k),s.push(m,E,k)}}this.setIndex(s),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Io extends Ze{constructor(e=new ko([new J(0,0.5),new J(-0.5,-0.5),new J(0.5,-0.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],s=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(s,o,l),s+=o,o=0;function c(l){let h=n.length/3,d=l.extractPoints(t),{shape:u,holes:p}=d;Vi.isClockWise(u)===!1&&(u=u.reverse());for(let v=0,f=p.length;v<f;v++){let x=p[v];Vi.isClockWise(x)===!0&&(p[v]=x.reverse())}let g=Vi.triangulateShape(u,p);for(let v=0,f=p.length;v<f;v++){let x=p[v];u=u.concat(x)}for(let v=0,f=u.length;v<f;v++){let x=u[v];n.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let v=0,f=g.length;v<f;v++){let x=g[v],y=x[0]+h,m=x[1]+h,E=x[2]+h;i.push(y,m,E),o+=3}}this.setIndex(i),this.setAttribute("position",new Ce(n,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i}(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new Io(i,e.curveSegments)}}class At extends Ze{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+s,Math.PI),c=0,l=[],h=new S,d=new S,u=[],p=[],g=[],v=[];for(let f=0;f<=i;f++){let x=[],y=f/i,m=0;f===0&&a===0?m=0.5/t:f===i&&o===Math.PI&&(m=-0.5/t);for(let E=0;E<=t;E++){let k=E/t;h.x=-e*Math.cos(n+k*r)*Math.sin(a+y*s),h.y=e*Math.cos(a+y*s),h.z=e*Math.sin(n+k*r)*Math.sin(a+y*s),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),v.push(k+m,1-y),x.push(c++)}l.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){let y=l[f][x+1],m=l[f][x],E=l[f+1][x],k=l[f+1][x+1];(f!==0||a>0)&&u.push(y,m,k),(f!==i-1||o<Math.PI)&&u.push(m,E,k)}this.setIndex(u),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nr extends mn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nr(e.radius,e.detail)}}class qi extends Ze{constructor(e=1,t=0.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],s=[],o=[],c=[],l=new S,h=new S,d=new S;for(let u=0;u<=i;u++)for(let p=0;p<=n;p++){let g=p/n*r,v=u/i*Math.PI*2;h.x=(e+t*Math.cos(v))*Math.cos(g),h.y=(e+t*Math.cos(v))*Math.sin(g),h.z=t*Math.sin(v),s.push(h.x,h.y,h.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),d.subVectors(h,l).normalize(),o.push(d.x,d.y,d.z),c.push(p/n),c.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=n;p++){let g=(n+1)*u+p-1,v=(n+1)*(u-1)+p-1,f=(n+1)*(u-1)+p,x=(n+1)*u+p;a.push(g,v,x),a.push(v,f,x)}this.setIndex(a),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Jn extends Ze{constructor(e=1,t=0.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let s=[],o=[],c=[],l=[],h=new S,d=new S,u=new S,p=new S,g=new S,v=new S,f=new S;for(let y=0;y<=i;++y){let m=y/i*r*Math.PI*2;x(m,r,a,e,u),x(m+0.01,r,a,e,p),v.subVectors(p,u),f.addVectors(p,u),g.crossVectors(v,f),f.crossVectors(g,v),g.normalize(),f.normalize();for(let E=0;E<=n;++E){let k=E/n*Math.PI*2,A=-t*Math.cos(k),P=t*Math.sin(k);h.x=u.x+(A*f.x+P*g.x),h.y=u.y+(A*f.y+P*g.y),h.z=u.z+(A*f.z+P*g.z),o.push(h.x,h.y,h.z),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(y/i),l.push(E/n)}}for(let y=1;y<=i;y++)for(let m=1;m<=n;m++){let E=(n+1)*(y-1)+(m-1),k=(n+1)*y+(m-1),A=(n+1)*y+m,P=(n+1)*(y-1)+m;s.push(E,k,P),s.push(k,A,P)}function x(y,m,E,k,A){let P=Math.cos(y),j=Math.sin(y),z=E/m*y,G=Math.cos(z);A.x=k*(2+G)*0.5*P,A.y=k*(2+G)*j*0.5,A.z=k*Math.sin(z)*0.5}this.setIndex(s),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Po extends Ze{constructor(e=new wo(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let s=new S,o=new S,c=new J,l=new S,h=[],d=[],u=[],p=[];function g(v){l=e.getPointAt(v/t,l);let f=a.normals[v],x=a.binormals[v];for(let y=0;y<=n;y++){let m=y/n*Math.PI*2,E=Math.sin(m),k=-Math.cos(m);o.x=k*f.x+E*x.x,o.y=k*f.y+E*x.y,o.z=k*f.z+E*x.z,o.normalize(),d.push(o.x,o.y,o.z),s.x=l.x+i*o.x,s.y=l.y+i*o.y,s.z=l.z+i*o.z,h.push(s.x,s.y,s.z)}}(function(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),function(){for(let v=0;v<=t;v++)for(let f=0;f<=n;f++)c.x=v/t,c.y=f/n,u.push(c.x,c.y)}(),function(){for(let v=1;v<=t;v++)for(let f=1;f<=n;f++){let x=(n+1)*(v-1)+(f-1),y=(n+1)*v+(f-1),m=(n+1)*v+f,E=(n+1)*(v-1)+f;p.push(x,y,E),p.push(y,m,E)}}()})(),this.setIndex(p),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Po(new Da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Rh extends Ze{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new S,r=new S;if(e.index!==null){let a=e.attributes.position,{index:s,groups:o}=e;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let c=0,l=o.length;c<l;++c){let h=o[c],d=h.start;for(let u=d,p=d+h.count;u<p;u+=3)for(let g=0;g<3;g++){let v=s.getX(u+g),f=s.getX(u+(g+1)%3);n.fromBufferAttribute(a,v),r.fromBufferAttribute(a,f),Pc(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let s=0,o=a.count/3;s<o;s++)for(let c=0;c<3;c++){let l=3*s+c,h=3*s+(c+1)%3;n.fromBufferAttribute(a,l),r.fromBufferAttribute(a,h),Pc(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Pc(e,t,i){let n=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(n)!==!0&&i.has(r)!==!0&&(i.add(n),i.add(r),!0)}var Im=Object.freeze({__proto__:null,BoxGeometry:et,CapsuleGeometry:Ro,CircleGeometry:$n,ConeGeometry:ni,CylinderGeometry:Lt,DodecahedronGeometry:gn,EdgesGeometry:Eh,ExtrudeGeometry:Co,IcosahedronGeometry:ji,LatheGeometry:Va,OctahedronGeometry:ri,PlaneGeometry:Pr,PolyhedronGeometry:mn,RingGeometry:Ur,ShapeGeometry:Io,SphereGeometry:At,TetrahedronGeometry:Nr,TorusGeometry:qi,TorusKnotGeometry:Jn,TubeGeometry:Po,WireframeGeometry:Rh});class zo extends St{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class er extends Ri{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Ra(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function zp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Or{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let s=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=r)break t;{let s=t[1];e<s&&(i=2,r=s);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0}}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class kh extends Or{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,s=n[r],o=n[a];if(s===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,s=2*t-i;break;case 2402:r=n.length-2,s=t+n[r]-n[r+1];break;default:r=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,o=2*i-t;break;case 2402:a=1,o=i+n[1]-n[0];break;default:a=e-1,o=t}let c=0.5*(i-t),l=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(o-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(n-t),g=p*p,v=g*p,f=-d*v+2*d*g-d*p,x=(1+d)*v+(-1.5-2*d)*g+(-0.5+d)*p+1,y=(-1-u)*v+(1.5+u)*g+0.5*p,m=u*v-u*g;for(let E=0;E!==s;++E)r[E]=f*a[l+E]+x*a[c+E]+y*a[o+E]+m*a[h+E];return r}}class Ch extends Or{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=(i-t)/(n-t),h=1-l;for(let d=0;d!==s;++d)r[d]=a[c+d]*h+a[o+d]*l;return r}}class Ih extends Or{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class hi{constructor(e,t,i,n){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let s=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==r;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(n!==void 0&&zp(n))for(let s=0,o=n.length;s!==o;++s){let c=n[s];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===2302,r=e.length-1,a=1;for(let s=1;s<r;++s){let o=!1,c=e[s];if(c!==e[s+1]&&(s!==1||c!==e[0]))if(n)o=!0;else{let l=s*i,h=l-i,d=l+i;for(let u=0;u!==i;++u){let p=t[l+u];if(p!==t[h+u]||p!==t[d+u]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let l=s*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[l+d]}++a}}if(r>0){e[a]=e[r];for(let s=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[s+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}hi.prototype.TimeBufferType=Float32Array,hi.prototype.ValueBufferType=Float32Array,hi.prototype.DefaultInterpolation=2301;class Xn extends hi{constructor(e,t,i){super(e,t,i)}}Xn.prototype.ValueTypeName="bool",Xn.prototype.ValueBufferType=Array,Xn.prototype.DefaultInterpolation=2300,Xn.prototype.InterpolantFactoryMethodLinear=void 0,Xn.prototype.InterpolantFactoryMethodSmooth=void 0;class Ph extends hi{}Ph.prototype.ValueTypeName="color";class zh extends hi{}zh.prototype.ValueTypeName="number";class Lh extends Or{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(i-t)/(n-t),c=e*s;for(let l=c+s;c!==l;c+=4)Ei.slerpFlat(r,0,a,c-s,a,c,o);return r}}class oo extends hi{InterpolantFactoryMethodLinear(e){return new Lh(this.times,this.values,this.getValueSize(),e)}}oo.prototype.ValueTypeName="quaternion",oo.prototype.InterpolantFactoryMethodSmooth=void 0;class jn extends hi{constructor(e,t,i){super(e,t,i)}}jn.prototype.ValueTypeName="string",jn.prototype.ValueBufferType=Array,jn.prototype.DefaultInterpolation=2300,jn.prototype.InterpolantFactoryMethodLinear=void 0,jn.prototype.InterpolantFactoryMethodSmooth=void 0;class Dh extends hi{}Dh.prototype.ValueTypeName="vector";class Uh{constructor(e,t,i){let n=this,r,a=!1,s=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(l){o++,a===!1&&n.onStart!==void 0&&n.onStart(l,s,o),a=!0},this.itemEnd=function(l){s++,n.onProgress!==void 0&&n.onProgress(l,s,o),s===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(l){n.onError!==void 0&&n.onError(l)},this.resolveURL=function(l){return r?r(l):l},this.setURLModifier=function(l){return r=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null}}}var Lp=new Uh;class Nh{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Nh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Lo extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Do extends Lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}var Js=new De,zc=new S,Lc=new S;class Oh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(zc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),Js.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Js),i.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),i.multiply(Js)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Pm=new De,zm=new S,Lm=new S;class Bh extends Oh{constructor(){super(new zr(-5,5,5,-5,0.5,500)),this.isDirectionalLightShadow=!0}}class Uo extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}var Dm=new De,Um=new De,Nm=new De;class No{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Dc();e=(t-this.oldTime)/1000,this.oldTime=t,this.elapsedTime+=e}return e}}function Dc(){return performance.now()}var Om=new S,Bm=new Ei,Fm=new S,Hm=new S;var Gm=new S,Vm=new Ei,Wm=new S,Xm=new S;var Oo="\\[\\]\\.:\\/",Dp=new RegExp("["+Oo+"]","g"),eo="[^"+Oo+"]",Up="[^"+Oo.replace("\\.","")+"]",Np=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",eo)+/(WCOD+)?/.source.replace("WCOD",Up)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eo)+"$"),Op=["material","materials","bones","map"];class Qe{constructor(e,t,i){this.path=t,this.parsedPath=i||Qe.parseTrackName(t),this.node=Qe.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Qe.Composite(e,t,i):new Qe(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Op.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let s=r[a];if(s.name===t||s.uuid===t)return s;let o=i(s.children);if(o)return o}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:i,propertyName:n,propertyIndex:r}=t;if(e||(e=Qe.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Qe.Composite=class{constructor(e,t,i){let n=i||Qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray],Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jm=new Float32Array(1);var qm=new De;var Ym=new J;var Zm=new S,Km=new S;var Qm=new S;var $m=new S,Jm=new De,e0=new De;var t0=new S,i0=new Me,n0=new Me;var r0=new S,a0=new S,s0=new S;var o0=new S,l0=new Na;var c0=new wi;var h0=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Xa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Xt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Fp=new zr(-1,1,1,-1,0,1);class Fh extends Ze{constructor(){super();this.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ce([0,2,0,0,2,0],2))}}var Hp=new Fh;class vn{constructor(e){this._mesh=new fe(Hp,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fp)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bo extends Xt{constructor(e,t){super();if(this.textureID=t!==void 0?t:"tDiffuse",e instanceof St)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Wi.clone(e.uniforms),this.material=new St({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this.fsQuad=new vn(this.material)}render(e,t,i){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=i.texture;if(this.fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this.fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this.fsQuad.render(e)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ja extends Xt{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,s;if(this.inverse)a=0,s=1;else a=1,s=0;if(r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(s),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class Fo extends Xt{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ho{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new J);this._width=i.width,this._height=i.height,t=new Nt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bo(Xa),this.copyPass.material.blending=Oc,this.clock=new No}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(e===void 0)e=this.clock.getDelta();let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled===!1)continue;if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let s=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}if(ja!==void 0){if(a instanceof ja)i=!0;else if(a instanceof Fo)i=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new J);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Go extends Xt{constructor(e,t,i=null,n=null,r=null){super();this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;if(this.overrideMaterial!==null)a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(r);if(this.overrideMaterial!==null)this.scene.overrideMaterial=a;e.autoClear=n}}var Hh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class yn extends Xt{constructor(e,t,i,n){super();this.strength=t!==void 0?t:1,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new J(e.x,e.y):new J(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Nt(r,a,{type:Kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Nt(r,a,{type:Kn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Nt(r,a,{type:Kn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let s=Hh;this.highPassUniforms=Wi.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new St({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let o=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new J(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let c=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=Xa;this.copyUniforms=Wi.clone(l.uniforms),this.blendMaterial=new St({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:Ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new Tt,this.fsQuad=new vn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new J(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),r)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e);this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let s=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this.fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[o].uniforms.direction.value=yn.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=yn.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this.fsQuad.render(e),s=this.renderTargetsVertical[o];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this.fsQuad.render(e);else e.setRenderTarget(i),this.fsQuad.render(e);e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(0.39894*Math.exp(-0.5*i*i/(e*e))/e);return new St({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new J(0.5,0.5)},direction:{value:new J(0.5,0.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new St({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}yn.BlurDirectionX=new J(1,0);yn.BlurDirectionY=new J(0,1);var Gh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Vo extends Xt{constructor(){super();let e=Gh;this.uniforms=Wi.clone(e.uniforms),this.material=new zo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){if(this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},je.getTransfer(this._outputColorSpace)===qc)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Fc)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Hc)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Gc)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Vc)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Wc)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Xc)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this.fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this.fsQuad.render(e)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}var iu="yildizAkincisi.v1",rr=30,Wo=10;function Ja(){return{acik:1,rekor:0,altin:0,yildiz:{},gelisim:{lazer:0,atis:0,zirh:0,bomba:0,kalkan:0,miknatis:0,fuze:0},gemiler:["akinci"],gemi:"akinci"}}var Ee={kucuk:Ja(),buyuk:Ja(),sonsuzRekor:0,efekt:!0,muzik:!0,anlatim:!0};try{let e=JSON.parse(localStorage.getItem(iu)||"null");if(e&&e.kucuk&&e.buyuk){for(let t of["kucuk","buyuk"]){let i=Ja();e[t]=Object.assign(i,e[t]),e[t].gelisim=Object.assign(Ja().gelisim,e[t].gelisim||{})}Ee=Object.assign(Ee,e)}}catch(e){}var Ki={akinci:{ad:"Akıncı",fiyat:0,can:0,hiz:1,atesHiz:1,silah:"tek",kalkan:0,renk:5205503,uc:16729190,aciklama:"Dengeli başlangıç gemisi."},simsek:{ad:"Şimşek",fiyat:1500,can:-1,hiz:1.3,atesHiz:1.25,silah:"tek",kalkan:0,renk:16761370,uc:16777215,aciklama:"Çok hızlı uçar ve hızlı ateş eder, ama bir canı eksiktir."},kale:{ad:"Kale",fiyat:2500,can:2,hiz:0.85,atesHiz:0.9,silah:"cift",kalkan:8,renk:3458934,uc:10289096,aciklama:"Ağır zırhlı. İki can fazladır, çift atış ve kalkanla başlar, ama yavaştır."},yildiz:{ad:"Yıldız",fiyat:4000,can:1,hiz:1.15,atesHiz:1.15,silah:"yayilim",kalkan:4,renk:16736200,uc:16769126,aciklama:"Efsane gemi. Yayılan atışla başlar, hızlıdır, bir can fazladır."}},Gp=["akinci","simsek","kale","yildiz"],Vp=[{id:"lazer",ad:"Lazer gücü",fiyat:[200,400,700,1100,1600],aciklama:"Her seviye lazerleri yüzde 20 güçlendirir."},{id:"atis",ad:"Atış hızı",fiyat:[200,400,700,1100,1600],aciklama:"Her seviye daha sık ateş eder."},{id:"zirh",ad:"Zırh",fiyat:[500,1000,1800],aciklama:"Her seviye bir ek canla başlarsın."},{id:"bomba",ad:"Bomba deposu",fiyat:[300,600,1000],aciklama:"Her seviye bir bomba fazla taşırsın."},{id:"kalkan",ad:"Kalkan üreteci",fiyat:[400,800,1400],aciklama:"Kalkanlar 4 saniye daha uzun sürer. Son seviyede her bölüme kalkanla başlarsın."},{id:"miknatis",ad:"Mıknatıs",fiyat:[250,500,900],aciklama:"Altınları ve kutuları daha uzaktan çeker."},{id:"fuze",ad:"Füze rampası",fiyat:[600,1200,2000],aciklama:"Füzeler uzun sürer ve sık atılır. Son seviyede gemin her zaman füze atar."}];function nl(e,t){return Ee[e].gelisim[t]||0}function Pi(){try{localStorage.setItem(iu,JSON.stringify(Ee))}catch(e){}}window.onerror=(e)=>{try{document.body.setAttribute("data-hata",(document.body.getAttribute("data-hata")||"")+e+" | ")}catch(t){}};var Ve=(e)=>document.getElementById(e),Z=(e,t)=>e+Math.random()*(t-e),Wp=(e,t)=>Math.floor(Z(e,t+1)),ir=(e,t,i)=>Math.max(t,Math.min(i,e));function nu(e){let t=0;for(let n in e)t+=e[n];let i=Math.random()*t;for(let n in e)if(i-=e[n],i<=0)return n;return Object.keys(e)[0]}var Vh=0;function We(e,t=!0,i=!1){if(!Ee.anlatim||!e)return;let n=performance.now();if(!i&&!t&&n-Vh<900)return;Vh=n;try{if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify({soyle:e,kes:t}));else if(window.speechSynthesis){if(t)speechSynthesis.cancel();let r=new SpeechSynthesisUtterance(e);r.lang="tr-TR",speechSynthesis.speak(r)}}catch(r){}}function Xp(){if(Ee.anlatim)We("Sesli anlatım kapalı. Açmak için sıfıra bas.",!0,!0),Ee.anlatim=!1,be("menu_sec",{vol:0.8});else Ee.anlatim=!0,be("menu_tamam",{vol:0.8}),We("Sesli anlatım açık.",!0,!0);if(Pi(),cr())Zi()}function jp(e){try{window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify(e))}catch(t){}}var qp=["lazer","lazer_guclu","fuze","patlama_kucuk","patlama_buyuk","patlama_boss","isabet","vuruldu","kalkan","kalkan_vurus","guc","can","bomba","dusman_ates","siren","boss_kukreme","gelis","kaya_kirilma","menu_sec","menu_tamam","bolum_bitti","oyun_bitti","motor","lazer_uyari","lazer_isin","altin","satin_al","yetersiz","duvar_uyari","duvar_gecti","isinlanma","simsek","bolunme","keskin_sarj","sinek","yildiz","halka_yenilenme"],Yp=["muzik_menu","muzik_hangar","muzik_1","muzik_2","muzik_3","muzik_4","muzik_5","muzik_6","muzik_7","muzik_8","muzik_9","muzik_10","muzik_boss","muzik_son_boss"],ce={ac:null,ana:null,efekt:null,muzik:null,tampon:{},aktif:0,muzikAd:null,muzikKaynak:null,muzikKazanc:null,motor:null};function ru(){if(ce.ac){if(ce.ac.state==="suspended")ce.ac.resume().catch(()=>{});return}try{let e=window.AudioContext||window.webkitAudioContext;ce.ac=new e,ce.ana=ce.ac.createGain(),ce.ana.gain.value=0.9;let t=ce.ac.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,ce.ana.connect(t),t.connect(ce.ac.destination),ce.efekt=ce.ac.createGain(),ce.efekt.gain.value=Ee.efekt?1:0,ce.efekt.connect(ce.ana),ce.muzik=ce.ac.createGain(),ce.muzik.gain.value=Ee.muzik?0.55:0,ce.muzik.connect(ce.ana);for(let i of qp.concat(Yp))Zp(i)}catch(e){ce.ac=null}}function Zp(e){try{let t=new XMLHttpRequest;t.open("GET","ses/"+e+".mp3"),t.responseType="arraybuffer",t.onload=()=>{if((t.status===200||t.status===0)&&t.response&&t.response.byteLength>100)ce.ac.decodeAudioData(t.response,(i)=>{if(ce.tampon[e]=i,e===ce.bekleyenMuzik)En(e,!0);if(e==="motor"&&ce.motorIstek)al()},()=>{})},t.onerror=()=>{},t.send()}catch(t){}}function Wh(){if(!ce.ac)return;ce.efekt.gain.value=Ee.efekt?1:0,ce.muzik.gain.value=Ee.muzik?0.55:0}function rl(e){let t=ce.ac.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=6,t.rolloffFactor=0.9,t.maxDistance=200;let i=e.x-(_?_.gemi.x:0),n=e.y-(_?_.gemi.y:0),r=e.z;if(t.positionX)t.positionX.value=i,t.positionY.value=n,t.positionZ.value=r;else t.setPosition(i,n,r);return t.connect(ce.efekt),t}function be(e,t={}){if(!ce.ac||!Ee.efekt)return;if(ce.aktif>28)return;let i=t.vol===void 0?1:t.vol,n=t.konum?rl(t.konum):ce.efekt,r=ce.tampon[e];if(r){let a=ce.ac.createBufferSource();a.buffer=r,a.playbackRate.value=t.oran||1;let s=ce.ac.createGain();s.gain.value=i,a.connect(s),s.connect(n),ce.aktif++,a.onended=()=>{ce.aktif--},a.start()}else if(Xh[e])Xh[e](n,i)}var qa=null;function Ue(e,t,i,n,r,a=0,s=0){let o=ce.ac,c=o.currentTime+a,l=o.createOscillator(),h=o.createGain();if(l.type=n,l.frequency.setValueAtTime(t,c),s)l.frequency.exponentialRampToValueAtTime(s,c+i);h.gain.setValueAtTime(0.0001,c),h.gain.exponentialRampToValueAtTime(r,c+0.01),h.gain.exponentialRampToValueAtTime(0.0001,c+i),l.connect(h),h.connect(e),l.start(c),l.stop(c+i+0.05)}function Dt(e,t,i,n,r="lowpass",a=0,s=0){let o=ce.ac;if(!qa){qa=o.createBuffer(1,o.sampleRate*2,o.sampleRate);let u=qa.getChannelData(0);for(let p=0;p<u.length;p++)u[p]=Math.random()*2-1}let c=o.currentTime+a,l=o.createBufferSource();l.buffer=qa;let h=o.createBiquadFilter();if(h.type=r,h.frequency.setValueAtTime(n,c),s)h.frequency.exponentialRampToValueAtTime(s,c+t);let d=o.createGain();d.gain.setValueAtTime(0.0001,c),d.gain.exponentialRampToValueAtTime(i,c+0.01),d.gain.exponentialRampToValueAtTime(0.0001,c+t),l.connect(h),h.connect(d),d.connect(e),l.start(c,Math.random()),l.stop(c+t+0.05)}var Xh={lazer:(e,t)=>Ue(e,1400,0.09,"square",0.05*t,0,500),lazer_guclu:(e,t)=>{Ue(e,900,0.14,"sawtooth",0.07*t,0,300)},fuze:(e,t)=>Dt(e,0.5,0.15*t,400,"bandpass",0,2400),patlama_kucuk:(e,t)=>{Dt(e,0.45,0.4*t,1800,"lowpass",0,200),Ue(e,120,0.3,"sine",0.3*t,0,40)},patlama_buyuk:(e,t)=>{Dt(e,1,0.55*t,1200,"lowpass",0,90),Ue(e,80,0.8,"sine",0.5*t,0,30)},patlama_boss:(e,t)=>{Dt(e,2.2,0.6*t,1500,"lowpass",0,60),Ue(e,60,2,"sine",0.6*t,0,25)},isabet:(e,t)=>Ue(e,700,0.06,"triangle",0.12*t,0,350),vuruldu:(e,t)=>{Dt(e,0.6,0.5*t,900),Ue(e,300,0.5,"sawtooth",0.2*t,0,60)},kalkan:(e,t)=>{Ue(e,300,0.5,"sine",0.2*t,0,900),Ue(e,600,0.6,"sine",0.1*t,0.1,1500)},kalkan_vurus:(e,t)=>Ue(e,500,0.2,"sine",0.25*t,0,250),guc:(e,t)=>[660,880,1320].forEach((i,n)=>Ue(e,i,0.18,"triangle",0.15*t,n*0.07)),can:(e,t)=>[523,659,784,1047].forEach((i,n)=>Ue(e,i,0.25,"sine",0.18*t,n*0.08)),bomba:(e,t)=>{Dt(e,1.6,0.7*t,3000,"lowpass",0,80),Ue(e,50,1.5,"sine",0.6*t,0,20)},dusman_ates:(e,t)=>Ue(e,500,0.15,"sawtooth",0.06*t,0,180),siren:(e,t)=>{for(let i=0;i<3;i++)Ue(e,440,0.4,"square",0.1*t,i*0.8,880),Ue(e,880,0.4,"square",0.1*t,i*0.8+0.4,440)},boss_kukreme:(e,t)=>{Ue(e,90,1.4,"sawtooth",0.35*t,0,45),Dt(e,1.2,0.3*t,500)},gelis:(e,t)=>Dt(e,0.35,0.12*t,300,"bandpass",0,3000),kaya_kirilma:(e,t)=>{Dt(e,0.35,0.35*t,900),Ue(e,160,0.2,"triangle",0.15*t,0,70)},menu_sec:(e,t)=>Ue(e,880,0.06,"triangle",0.15*t),menu_tamam:(e,t)=>{Ue(e,660,0.08,"triangle",0.18*t),Ue(e,990,0.14,"triangle",0.18*t,0.07)},bolum_bitti:(e,t)=>[523,659,784,1047,1319].forEach((i,n)=>Ue(e,i,0.35,"triangle",0.2*t,n*0.13)),oyun_bitti:(e,t)=>[392,330,262,196].forEach((i,n)=>Ue(e,i,0.45,"triangle",0.2*t,n*0.25)),lazer_uyari:(e,t)=>Ue(e,1200,0.9,"sine",0.12*t,0,2400),lazer_isin:(e,t)=>{Ue(e,110,1,"sawtooth",0.25*t),Dt(e,1,0.2*t,2000,"bandpass")},altin:(e,t)=>{Ue(e,1568,0.08,"square",0.06*t),Ue(e,2093,0.18,"square",0.06*t,0.06)},satin_al:(e,t)=>[784,988,1175,1568].forEach((i,n)=>Ue(e,i,0.2,"triangle",0.18*t,n*0.06)),yetersiz:(e,t)=>{Ue(e,180,0.15,"square",0.12*t),Ue(e,150,0.2,"square",0.12*t,0.18)},duvar_uyari:(e,t)=>{Dt(e,1,0.3*t,200),[0,0.25].forEach((i)=>Ue(e,660,0.12,"square",0.1*t,i))},duvar_gecti:(e,t)=>Dt(e,0.5,0.3*t,600,"bandpass",0,3000),isinlanma:(e,t)=>Ue(e,300,0.25,"sine",0.15*t,0,1800),simsek:(e,t)=>{Dt(e,0.15,0.6*t,6000,"highpass"),Dt(e,1.2,0.5*t,400,"lowpass",0.05,60)},bolunme:(e,t)=>{Ue(e,400,0.12,"sine",0.2*t,0,120),Ue(e,600,0.1,"sine",0.15*t,0.08,200)},keskin_sarj:(e,t)=>Ue(e,400,1.2,"sawtooth",0.06*t,0,2400),sinek:(e,t)=>Ue(e,900,0.4,"sawtooth",0.04*t,0,1100),yildiz:(e,t)=>[1319,1760,2637].forEach((i,n)=>Ue(e,i,0.3,"sine",0.15*t,n*0.09)),halka_yenilenme:(e,t)=>{Ue(e,100,1.8,"sawtooth",0.15*t,0,600),Dt(e,1.8,0.15*t,300,"bandpass",0,2000)}};function En(e,t){if(!ce.ac)return;if(ce.muzikAd===e&&ce.muzikKaynak)return;ce.bekleyenMuzik=e;let{muzikKaynak:i,muzikKazanc:n}=ce,r=ce.ac.currentTime;if(i)n.gain.setValueAtTime(n.gain.value,r),n.gain.linearRampToValueAtTime(0,r+1.2),setTimeout(()=>{try{i.stop()}catch(c){}},1400),ce.muzikKaynak=null;ce.muzikAd=e;let a=ce.tampon[e];if(!a)return;let s=ce.ac.createBufferSource();s.buffer=a,s.loop=!0;let o=ce.ac.createGain();o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(1,r+(t?0.3:1.5)),s.connect(o),o.connect(ce.muzik),s.start(),ce.muzikKaynak=s,ce.muzikKazanc=o}function au(){if(!ce.ac||!ce.muzikKaynak){ce.muzikAd=null;return}let{muzikKaynak:e,muzikKazanc:t}=ce,i=ce.ac.currentTime;t.gain.setValueAtTime(t.gain.value,i),t.gain.linearRampToValueAtTime(0,i+0.8),setTimeout(()=>{try{e.stop()}catch(n){}},900),ce.muzikKaynak=null,ce.muzikAd=null}function al(){if(ce.motorIstek=!0,!ce.ac||ce.motor)return;let e=ce.ac.createGain();e.gain.value=0.18,e.connect(ce.efekt);let t;if(ce.tampon.motor)t=ce.ac.createBufferSource(),t.buffer=ce.tampon.motor,t.loop=!0,t.connect(e),t.start();else{let i=ce.ac.createOscillator(),n=ce.ac.createOscillator(),r=ce.ac.createBiquadFilter();i.type="sawtooth",i.frequency.value=55,n.type="sawtooth",n.frequency.value=55.8,r.type="lowpass",r.frequency.value=260,i.connect(r),n.connect(r),r.connect(e),i.start(),n.start(),t={stop:()=>{i.stop(),n.stop()},playbackRate:null}}ce.motor={kaynak:t,g:e}}function as(){if(ce.motorIstek=!1,!ce.motor)return;try{ce.motor.kaynak.stop()}catch(e){}ce.motor=null}var Kp=Ve("sahne"),Qi=new yo({canvas:Kp,antialias:!1,powerPreference:"high-performance"});Qi.outputColorSpace=lo;Qi.toneMapping=Bc;Qi.toneMappingExposure=1;var lt=new xo,jt=new Ut(62,1.7777777777777777,0.1,1200),Qa=1,bn=!1,di=null,Zo=null;try{di=new Ho(Qi),di.addPass(new Go(lt,jt)),Zo=new yn(new J(480,270),0.35,0.3,0.85),di.addPass(Zo),di.addPass(new Vo)}catch(e){bn=!1,di=null}function sl(){let e=window.innerWidth||960,t=window.innerHeight||540,i=Math.min(window.devicePixelRatio||1,1)*Qa;if(Qi.setPixelRatio(i),Qi.setSize(e,t,!1),di)di.setPixelRatio(i),di.setSize(e,t),Zo.setSize(Math.max(160,Math.round(e*i*0.5)),Math.max(90,Math.round(t*i*0.5)));jt.aspect=e/t,jt.updateProjectionMatrix()}function su(e){if(bn&&di)try{di.render(e);return}catch(t){bn=!1}Qi.render(lt,jt)}window.addEventListener("resize",sl);sl();var Ko=new Do(8952319,2232627,1.1);lt.add(Ko);var ou=new Uo(16777215,2.2);ou.position.set(4,6,5);lt.add(ou);lt.fog=new Ba(8,90,230);function $i(e,t,i){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new Mo(n);return r.colorSpace=lo,r}var ss=$i(64,64,(e)=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(0.25,"rgba(255,255,255,0.8)"),t.addColorStop(0.6,"rgba(255,255,255,0.15)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});function Qp(e,t){return $i(256,128,(i,n,r)=>{let a=i.createLinearGradient(0,0,0,r);e.forEach((s,o)=>a.addColorStop(o/(e.length-1),s)),i.fillStyle=a,i.fillRect(0,0,n,r);for(let s=0;s<(t?40:160);s++)if(i.fillStyle="rgba("+(Math.random()>0.5?"255,255,255":"0,0,0")+","+Z(0.03,0.12)+")",t)i.fillRect(0,Z(0,r),n,Z(2,9));else i.beginPath(),i.arc(Z(0,n),Z(0,r),Z(2,14),0,Math.PI*2),i.fill()})}function $p(e){return $i(128,128,(t)=>{for(let n=0;n<26;n++){let r=Z(44,84),a=Z(44,84),s=Z(10,30),o=t.createRadialGradient(r,a,0,r,a,s);o.addColorStop(0,e.replace("A","0.22")),o.addColorStop(1,e.replace("A","0")),t.fillStyle=o,t.fillRect(0,0,128,128)}let i=t.createRadialGradient(64,64,20,64,64,64);i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(1,"rgba(0,0,0,0)"),t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,128,128),t.globalCompositeOperation="source-over"})}var Jp=$i(128,128,(e)=>{let t=e.createRadialGradient(64,64,22,64,64,64);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(0.66,"rgba(255,255,255,0.0)"),t.addColorStop(0.72,"rgba(255,255,255,0.7)"),t.addColorStop(0.84,"rgba(255,255,255,0.2)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)});function ef(e){return $i(512,512,(t)=>{for(let r=154.79069767441862;r<256;r+=2){let a=(r-154.79069767441862)/101.20930232558138,s=Math.min(1,a*6)*Math.min(1,(1-a)*5),o=(0.25+0.5*Math.abs(Math.sin(a*23)*Math.sin(a*7.3)))*s*(Math.sin(a*40)>0.85?0.3:1);t.strokeStyle=e[Math.floor(a*2.99)%e.length],t.globalAlpha=o,t.lineWidth=2.2,t.beginPath(),t.arc(256,256,r,0,Math.PI*2),t.stroke()}t.globalAlpha=1})}function Xo(e,t){let i=new Me(e);return"rgba("+Math.round(i.r*255)+","+Math.round(i.g*255)+","+Math.round(i.b*255)+","+t+")"}function tf(e){return $i(2048,1024,(t,i,n)=>{let r=new Me(e.sis),a=t.createLinearGradient(0,0,0,n);a.addColorStop(0,Xo(r.clone().multiplyScalar(0.6),1)),a.addColorStop(0.5,Xo(r.clone().multiplyScalar(1.1),1)),a.addColorStop(1,Xo(r.clone().multiplyScalar(0.6),1)),t.fillStyle=a,t.fillRect(0,0,i,n);let s=i*0.75,o=n*0.5,c=e.bulut.map((l)=>l.replace("A","1"));t.globalCompositeOperation="lighter";for(let l=0;l<260;l++){let h=Z(-1,1),d=s+h*i*0.32+Z(-90,90),u=o+h*n*0.22+Z(-110,110)*(1-Math.abs(h)*0.5),p=Z(30,150)*(1-Math.abs(h)*0.45),g=c[l%c.length].replace(",1)",","+Z(0.01,0.035).toFixed(3)+")"),v=t.createRadialGradient(d,u,0,d,u,p);v.addColorStop(0,g),v.addColorStop(1,g.replace(/,[0-9.]+\)$/,",0)")),t.fillStyle=v,t.fillRect(d-p,u-p,p*2,p*2)}t.globalCompositeOperation="source-over";for(let l=0;l<40;l++){let h=Z(-0.8,0.8),d=s+h*i*0.3+Z(-40,40),u=o+h*n*0.21+Z(-30,30),p=Z(20,70),g=t.createRadialGradient(d,u,0,d,u,p);g.addColorStop(0,"rgba(0,0,0,0.28)"),g.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=g,t.fillRect(d-p,u-p,p*2,p*2)}for(let l=0;l<4200;l++){let h=Z(0,i),d=n*(0.5+0.5*Math.sin(Z(-1.4,1.4))),u=Math.random(),p=u<0.85?Z(0.08,0.3):Z(0.3,0.6),g=Math.random();t.fillStyle=g<0.15?"rgba(255,210,170,"+p+")":g<0.35?"rgba(170,200,255,"+p+")":"rgba(255,255,255,"+p+")";let v=u<0.92?1:u<0.985?1.6:2.4;t.fillRect(h,d,v,v)}for(let l=0;l<6;l++){let h=s+Z(-i*0.35,i*0.35),d=Z(n*0.15,n*0.85),u=Z(6,16),p=t.createRadialGradient(h,d,0,h,d,u);p.addColorStop(0,"rgba(255,255,255,0.5)"),p.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=p,t.fillRect(h-u,d-u,u*2,u*2),t.fillStyle="rgba(255,255,255,0.15)",t.fillRect(h-u*1.6,d-0.5,u*3.2,1),t.fillRect(h-0.5,d-u*1.6,1,u*3.2)}})}var ol=700,ll=new Ze,Ci=new Float32Array(ol*3);for(let e=0;e<ol;e++)Ci[e*3]=Z(-70,70),Ci[e*3+1]=Z(-45,45),Ci[e*3+2]=Z(-220,10);ll.setAttribute("position",new bt(Ci,3));var nf=new Ha(ll,new Dr({size:0.55,map:ss,transparent:!0,depthWrite:!1,blending:Ht,color:13625087,fog:!1}));lt.add(nf);var os=0,Ii=new Float32Array(os*6),_n=new Float32Array(os*6),ls=new Ze;ls.setAttribute("position",new bt(Ii,3));ls.setAttribute("color",new bt(_n,3));function lu(e,t){let i,n;do i=Z(-60,60),n=Z(-36,36);while(Math.abs(i)<16&&Math.abs(n)<10);Ii[e*6]=Ii[e*6+3]=i,Ii[e*6+1]=Ii[e*6+4]=n,Ii[e*6+2]=t;let r=Math.random()<0.25?[0.55,0.75,1]:[0.85,0.9,1],a=Z(0.1,0.3);_n[e*6]=r[0]*a,_n[e*6+1]=r[1]*a,_n[e*6+2]=r[2]*a,_n[e*6+3]=_n[e*6+4]=_n[e*6+5]=0}for(let e=0;e<os;e++)lu(e,Z(-200,0));var cu=new _o(ls,new Lr({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ht,fog:!1}));cu.frustumCulled=!1;lt.add(cu);var ki=new gt;lt.add(ki);function cl(e){while(ki.children.length){let a=ki.children.pop();if(a.material){if(a.material.map)a.material.map.dispose();a.material.dispose()}if(a.geometry)a.geometry.dispose()}let t=new fe(new At(900,48,24),new Tt({map:tf(e),side:Uc,fog:!1,depthWrite:!1}));t.renderOrder=-10,ki.add(t);let i=new fe(new At(e.gezegen.boy,48,28),new er({map:Qp(e.gezegen.renk,e.gezegen.serit),fog:!1,emissive:new Me(e.gezegen.isik||0),emissiveIntensity:0.12,color:11579568}));i.position.set(e.gezegen.x,e.gezegen.y,-380),ki.add(i);let n=new Me(e.gezegen.renk[1]).lerp(new Me(16777215),0.25),r=new fn(new Xi({map:Jp,color:n,transparent:!0,depthWrite:!1,blending:Ht,fog:!1,opacity:0.35}));if(r.scale.set(e.gezegen.boy*2.75,e.gezegen.boy*2.75,1),r.position.set(e.gezegen.x,e.gezegen.y,-390),ki.add(r),e.gezegen.serit){let a=new fe(new Ur(e.gezegen.boy*1.3,e.gezegen.boy*2.15,96),new Tt({map:ef(e.gezegen.renk),transparent:!0,side:Nc,depthWrite:!1,fog:!1,opacity:0.18}));a.position.copy(i.position),a.rotation.set(-1.25,0.25,0.35),ki.add(a)}for(let a=0;a<6;a++){let s=new fn(new Xi({map:$p(e.bulut[a%e.bulut.length]),transparent:!0,depthWrite:!1,blending:Ht,fog:!1,opacity:0.25}));s.position.set(Z(-220,220),Z(-110,110),Z(-420,-330));let o=Z(140,260);s.scale.set(o,o,1),ki.add(s)}lt.fog.color.set(e.sis),Qi.setClearColor(e.sis),Ko.color.set(e.isik1),Ko.groundColor.set(e.isik2)}function Ae(e,t=0,i=0,n=!0){return new er({color:e,emissive:t,emissiveIntensity:i,flatShading:n})}function xt(e,t){let i=new fn(new Xi({map:ss,color:e,transparent:!0,depthWrite:!1,blending:Ht}));return i.scale.set(t,t,1),i}function hu(e="akinci"){let t=Ki[e]||Ki.akinci,i=new gt,n=e==="simsek"?2.9:e==="kale"?2.2:2.4,r=e==="kale"?0.6:e==="simsek"?0.34:0.42,a=new fe(new ni(r,n,6),Ae(15265535,t.renk,0.2));a.rotation.x=-Math.PI/2,i.add(a);let s=new fe(new et(r*1.2,0.35,1.3),Ae(10466303));s.position.set(0,0.12,0.35),i.add(s);let o=new fe(new At(0.26,12,8),Ae(6742271,2271999,0.9,!1));o.scale.set(1,0.7,1.6),o.position.set(0,0.28,-0.25),i.add(o);let c=Ae(t.renk,t.renk,0.3),l=Ae(t.uc,t.uc,0.8),h=[0.55];if(e==="simsek")[-1,1].forEach((u)=>{let p=new fe(new et(1.7,0.06,0.5),c);p.position.set(0.75*u,-0.05,0.7),p.rotation.y=-0.55*u,i.add(p);let g=new fe(new et(0.1,0.35,0.7),l);g.position.set(1.45*u,0.05,1.1),i.add(g)});else if(e==="kale"){let u=new fe(new et(3,0.22,1.3),c);u.position.set(0,-0.05,0.4),i.add(u),[-1,1].forEach((p)=>{let g=new fe(new et(0.45,0.5,1.6),Ae(5925754));g.position.set(1.5*p,0.05,0.2),i.add(g);let v=new fe(new Lt(0.09,0.09,0.9,6),l);v.rotation.x=Math.PI/2,v.position.set(1.5*p,0.1,-0.9),i.add(v)}),h=[0.45,1]}else if(e==="yildiz")for(let u=0;u<4;u++){let p=Math.PI/4+u*Math.PI/2,g=new fe(new et(1.5,0.07,0.55),c);g.position.set(Math.cos(p)*0.75,Math.sin(p)*0.75,0.5),g.rotation.z=p,i.add(g);let v=new fe(new ri(0.2,0),l);v.position.set(Math.cos(p)*1.5,Math.sin(p)*1.5,0.5),i.add(v)}else{let u=new fe(new et(2.8,0.08,0.9),c);u.position.set(0,-0.05,0.45),i.add(u),[-1,1].forEach((p)=>{let g=new fe(new et(0.14,0.45,0.9),l);g.position.set(1.4*p,0.12,0.5),i.add(g)})}i.userData.alevler=[];for(let u of h)[-1,1].forEach((p)=>{let g=new fe(new Lt(0.16,0.2,0.7,8),Ae(8952268));g.rotation.x=Math.PI/2,g.position.set(u*p,-0.05,0.95),i.add(g);let v=xt(e==="simsek"?16768341:5623039,0.55);v.position.set(u*p,-0.05,1.4),i.add(v),i.userData.izRenk=e==="simsek"?16762948:e==="yildiz"?12946431:e==="kale"?6750139:4175615,i.userData.alevler.push(v)});let d=new fe(new ji(1.9,1),new Tt({color:5614335,transparent:!0,opacity:0.25,wireframe:!0,blending:Ht,depthWrite:!1}));return d.visible=!1,i.add(d),i.userData.kalkan=d,i}function rf(e,t){let i=new gt,{ana:n,isik:r}=t;if(e==="avci"){let a=new fe(new ri(0.8,0),Ae(n,r,0.25));a.scale.set(1,0.45,1.4),i.add(a),[-1,1].forEach((o)=>{let c=new fe(new et(1.1,0.06,0.5),Ae(n));c.position.set(0.75*o,0,0.1),c.rotation.z=0.35*o,i.add(c)});let s=xt(r,0.9);s.position.set(0,0.15,0.6),i.add(s)}else if(e==="dalga"){let a=new fe(new qi(0.6,0.18,6,12),Ae(n,r,0.35));i.add(a);let s=new fe(new At(0.32,10,8),Ae(16777215,r,1,!1));i.add(s)}else if(e==="tank"){let a=new fe(new et(2.2,1,2),Ae(n,r,0.15));i.add(a);let s=new fe(new Lt(0.35,0.35,1.6,8),Ae(5592422));s.rotation.x=Math.PI/2,s.position.set(0,0.2,1.1),i.add(s),[-1,1].forEach((c)=>{let l=new fe(new et(0.4,1.4,2.4),Ae(n));l.position.x=1.3*c,i.add(l)});let o=xt(r,1.4);o.position.set(0,0.6,0.9),i.add(o)}else if(e==="kamikaze"){let a=new fe(new ni(0.55,1.8,5),Ae(n,r,0.5));a.rotation.x=Math.PI/2,i.add(a);let s=xt(16755251,1.2);s.position.z=-1,i.add(s)}else if(e==="mayin"){let a=new fe(new ji(0.7,0),Ae(4473941,r,0.2));i.add(a);for(let o=0;o<8;o++){let c=new fe(new ni(0.14,0.6,4),Ae(8947865)),l=new S(Z(-1,1),Z(-1,1),Z(-1,1)).normalize();c.position.copy(l.clone().multiplyScalar(0.8)),c.quaternion.setFromUnitVectors(new S(0,1,0),l),i.add(c)}let s=xt(16724787,1.3);i.add(s),i.userData.yanip=s}else if(e==="kaya"){let a=new ji(1,1),s=a.attributes.position;for(let o=0;o<s.count;o++){let c=new S().fromBufferAttribute(s,o);c.multiplyScalar(Z(0.75,1.2)),s.setXYZ(o,c.x,c.y,c.z)}a.computeVertexNormals(),i.add(new fe(a,Ae(t.kaya||8022618,t.kayaIsik||0,0.2)))}else if(e==="bolucu"){let a=new fe(new gn(0.9,0),Ae(11558143,13667583,0.45));i.add(a);for(let s=0;s<3;s++){let o=s/3*Math.PI*2,c=new fe(new At(0.35,8,6),Ae(16777215,13667583,0.9,!1));c.position.set(Math.cos(o)*0.75,Math.sin(o)*0.75,0.2),i.add(c)}}else if(e==="sinek"){let a=new fe(new Nr(0.45,0),Ae(16772693,16755200,0.7));i.add(a);let s=xt(16763955,0.9);i.add(s)}else if(e==="yuva"){let a=new fe(new Lt(2.2,2.6,0.9,10),Ae(5595246,r,0.15));a.rotation.x=Math.PI/2,i.add(a);for(let o=0;o<6;o++){let c=o/6*Math.PI*2,l=xt(16759603,0.9);l.position.set(Math.cos(c)*1.7,Math.sin(c)*1.7,0.6),i.add(l)}let s=new fe(new At(0.6,12,8),Ae(16777215,r,1,!1));s.position.z=0.6,i.add(s)}else if(e==="keskin"){let a=new fe(new ri(0.7,0),Ae(3159100,16720452,0.3));a.scale.set(0.8,0.8,1.6),i.add(a);let s=new fe(new Lt(0.08,0.12,2.2,6),Ae(8947865));s.rotation.x=Math.PI/2,s.position.z=1.4,i.add(s);let o=xt(16720435,1.1);o.position.z=2.5,i.add(o),i.userData.goz=o}else if(e==="isinlanan"){let a=new fe(new Jn(0.5,0.16,40,6),Ae(3399167,2271999,0.6));i.add(a);let s=xt(6745855,1.6);i.add(s)}return i}var af=(()=>{let e=$i(128,128,(t)=>{t.fillStyle="#6a6a72",t.fillRect(0,0,128,128),t.fillStyle="#4a4a52",t.fillRect(4,4,56,56),t.fillRect(68,4,56,56),t.fillRect(4,68,56,56),t.fillRect(68,68,56,56),t.fillStyle="#9a9aa2";for(let[i,n]of[[10,10],[54,10],[10,54],[54,54],[74,74],[118,74],[74,118],[118,118]])t.fillRect(i-2,n-2,4,4);t.fillStyle="rgba(255,200,60,0.5)",t.fillRect(68,30,56,4),t.fillRect(4,94,56,4)});return e.wrapS=e.wrapT=jc,e})();function sf(e,t,i,n,r){let a=new gt,s=22,o=14,c=0.8,l=(u,p,g,v)=>{if(p-u<0.05||v-g<0.05)return;let f=af.clone();f.needsUpdate=!0,f.repeat.set((p-u)/6,(v-g)/6);let x=new er({map:f,color:r.duvar||3818064,emissive:r.isik,emissiveIntensity:0.05}),y=new fe(new et(p-u,v-g,0.8),x);y.position.set((u+p)/2,(g+v)/2,0),a.add(y)};l(-22,e-i/2,-14,14),l(e+i/2,22,-14,14),l(e-i/2,e+i/2,t+n/2,14),l(e-i/2,e+i/2,-14,t-n/2);let h=new Tt({color:6750156});[[i+0.4,0.2,0,n/2],[i+0.4,0.2,0,-n/2],[0.2,n,-i/2,0],[0.2,n,i/2,0]].forEach(([u,p,g,v])=>{let f=new fe(new et(u,p,0.9),h);f.position.set(e+g,t+v,0),a.add(f)});let d=xt(6750156,Math.max(i,n)*1.4);return d.position.set(e,t,0.6),d.material.opacity=0.35,a.add(d),a}function of(e){let t=new gt,i=Fr[e].renk,n=new fe(new ri(0.75,0),Ae(i,i,0.9));t.add(n);let r=new fe(new qi(1,0.07,6,20),new Tt({color:16777215}));t.add(r),t.userData.halka=r;let a=xt(i,3.2);return t.add(a),t}var Fr={cift:{ad:"Çift atış",renk:16765498},yayilim:{ad:"Yayılan atış",renk:4521847},fuze:{ad:"Güdümlü füze",renk:16730698},kalkan:{ad:"Kalkan",renk:4892927},can:{ad:"Ek can",renk:16737996},bomba:{ad:"Bomba",renk:16777215}},Hr={avci:{can:2,hiz:18,r:1.1,puan:100,ates:2.4},dalga:{can:1,hiz:22,r:1,puan:80},tank:{can:9,hiz:10,r:1.9,puan:300,ates:1.7,yayilim:3},kamikaze:{can:2,hiz:30,r:1,puan:150},mayin:{can:3,hiz:13,r:1.2,puan:120},kaya:{can:4,hiz:15,r:1.5,puan:50},bolucu:{can:5,hiz:14,r:1.2,puan:160},sinek:{can:1,hiz:20,r:0.75,puan:40},yuva:{can:16,hiz:6,r:2.5,puan:450,ates:2.6},keskin:{can:4,hiz:16,r:1.1,puan:250},isinlanan:{can:3,hiz:15,r:1,puan:200,ates:2.2}},Sn=[{ad:"Göktaşı Kuşağı",muzik:"muzik_1",sure:105,sis:460050,isik1:10070783,isik2:3351057,gezegen:{renk:["#c98a4a","#8a5a33","#5a3a22"],boy:90,x:150,y:40,serit:!0},bulut:["rgba(255,160,90,A)","rgba(140,90,255,A)"],renk:{ana:13647936,isik:16737860,kaya:9074016},turler:{kaya:6,avci:3,dalga:2},siklik:1.25,boss:"tas"},{ad:"Buz Gezegeni Yörüngesi",muzik:"muzik_2",sure:115,sis:266268,isik1:11462911,isik2:1127253,gezegen:{renk:["#e8fbff","#8fd3ff","#3a7fbf"],boy:110,x:-160,y:30,serit:!1,isik:1127253},bulut:["rgba(120,220,255,A)","rgba(180,200,255,A)"],renk:{ana:3837920,isik:6745855,kaya:12577023,kayaIsik:2254506},turler:{avci:3,dalga:3,mayin:2,kaya:2},siklik:1.15,boss:"buz"},{ad:"Uzaylı Kovanı",muzik:"muzik_3",sure:120,sis:397832,isik1:11992986,isik2:2241297,gezegen:{renk:["#a6ff5a","#4a9a2a","#1a3a12"],boy:100,x:120,y:-50,serit:!1,isik:1127168},bulut:["rgba(140,255,90,A)","rgba(255,230,80,A)"],renk:{ana:6998826,isik:16772676,kaya:5925434},turler:{dalga:4,kamikaze:3,avci:2},siklik:1.05,boss:"kovan"},{ad:"Ateş Bulutsusu",muzik:"muzik_4",sure:125,sis:1443332,isik1:16756858,isik2:4460800,gezegen:{renk:["#fff2a0","#ff8a2a","#a01a0a"],boy:120,x:-140,y:-30,serit:!0,isik:6689024},bulut:["rgba(255,120,40,A)","rgba(255,60,90,A)"],renk:{ana:16738842,isik:16768307,kaya:6957594,kayaIsik:16724736},turler:{tank:2,avci:3,kamikaze:2,mayin:2,kaya:1},siklik:1,boss:"alev"},{ad:"Kara Delik",muzik:"muzik_5",sure:130,sis:524820,isik1:13672703,isik2:2228275,gezegen:{renk:["#000000","#2a0a4a","#000000"],boy:95,x:0,y:55,serit:!0,isik:6689194},bulut:["rgba(180,80,255,A)","rgba(80,120,255,A)","rgba(255,80,200,A)"],renk:{ana:10107647,isik:16738047,kaya:3811914,kayaIsik:7807692},turler:{avci:3,dalga:3,tank:2,kamikaze:3,mayin:2,kaya:1},siklik:0.9,boss:"goz"},{ad:"Gemi Mezarlığı",muzik:"muzik_6",sure:125,sis:789000,isik1:16765600,isik2:2759184,gezegen:{renk:["#8a8a8a","#4a4440","#1a1816"],boy:105,x:140,y:45,serit:!1,isik:2232576},bulut:["rgba(255,170,90,A)","rgba(120,120,140,A)"],renk:{ana:9071178,isik:16755268,kaya:5920096,kayaIsik:3348992,duvar:11577496},turler:{avci:3,tank:2,bolucu:3,kaya:2,mayin:1},siklik:1,duvar:15,boss:"hurda",ipucu:"Bu bölümde dev duvarlar var. Duvardaki boşluğu bul ve içinden geç. Boşluğun yeri sesli söylenir ve oradan zil sesi gelir."},{ad:"Elektrik Fırtınası",muzik:"muzik_7",sure:125,sis:264216,isik1:10143999,isik2:1055300,gezegen:{renk:["#c8e0ff","#4a6aff","#101a55"],boy:115,x:-150,y:40,serit:!0,isik:1122918},bulut:["rgba(90,150,255,A)","rgba(200,220,255,A)"],renk:{ana:3828479,isik:8969727,kaya:3818598,kayaIsik:2245802},turler:{dalga:3,isinlanan:3,avci:2,sinek:2},siklik:0.95,simsek:6,boss:"firtina",ipucu:"Fırtınada şimşekler çakar. İnce mavi çizgiyi ve uyarı sesini duyunca hemen yer değiştir."},{ad:"Kristal Kuşağı",muzik:"muzik_8",sure:130,sis:787480,isik1:14727423,isik2:2756676,gezegen:{renk:["#ffd8ff","#b05cff","#3a1060"],boy:100,x:130,y:-45,serit:!1,isik:4460902},bulut:["rgba(220,120,255,A)","rgba(120,220,255,A)"],renk:{ana:11558143,isik:16746751,kaya:13148415,kayaIsik:7812044,duvar:12098272},turler:{keskin:2,kaya:3,bolucu:2,avci:2,mayin:1},siklik:0.95,duvar:13,boss:"kristal",ipucu:"Keskin nişancılar seni hedef alır. Kırmızı çizgi ve yükselen ses gelince yerinden çekil."},{ad:"Robot Fabrikası",muzik:"muzik_9",sure:130,sis:658446,isik1:13162728,isik2:1712168,gezegen:{renk:["#d0d8e0","#6a7a8a","#202830"],boy:110,x:-120,y:-40,serit:!0,isik:2239027},bulut:["rgba(255,80,80,A)","rgba(150,170,190,A)"],renk:{ana:8030873,isik:16724804,kaya:5595242,kayaIsik:2228224,duvar:11056320},turler:{yuva:1.5,tank:2,keskin:2,kamikaze:2,avci:2,sinek:1},siklik:0.9,duvar:17,boss:"robot",ipucu:"Büyük yuva gemileri sürekli küçük sinek robotlar çıkarır. Önce yuvayı vur."},{ad:"Galaksi Merkezi",muzik:"muzik_10",sure:140,sis:919558,isik1:16770720,isik2:3349000,gezegen:{renk:["#fff8d0","#ffb040","#401000"],boy:140,x:0,y:60,serit:!0,isik:6697728},bulut:["rgba(255,200,90,A)","rgba(255,90,160,A)","rgba(120,90,255,A)"],renk:{ana:16756800,isik:16772744,kaya:6965802,kayaIsik:16737792,duvar:12626056},turler:{avci:2,dalga:2,tank:2,kamikaze:2,mayin:1,bolucu:2,keskin:1.5,isinlanan:1.5,yuva:0.8},siklik:0.85,duvar:16,simsek:10,boss:"imparator",bossMuzik:"muzik_son_boss",ipucu:"Birinci galaksinin son bölümü! Bütün düşmanlar, duvarlar ve şimşekler burada. Karanlık İmparator seni bekliyor."},{ad:"Meteor Yağmuru",muzik:"muzik_1",sure:135,sis:656900,isik1:16763034,isik2:2757640,gezegen:{renk:["#e0b080","#9a6a40","#3a2410"],boy:100,x:-150,y:45,serit:!1,isik:2232320},bulut:["rgba(255,170,100,A)","rgba(255,110,60,A)"],renk:{ana:13391138,isik:16755268,kaya:10123866,kayaIsik:5579264},turler:{kaya:7,mayin:2,avci:3,kamikaze:2},siklik:0.9,boss:"gokkral",ipucu:"İkinci galaksiye hoş geldin! Gökten taş yağıyor. Büyük taşlar ikiye bölünür, dikkat et."},{ad:"Donmuş Ay",muzik:"muzik_2",sure:135,sis:396824,isik1:14218495,isik2:1585226,gezegen:{renk:["#ffffff","#b8e8ff","#5a9ad0"],boy:95,x:140,y:-40,serit:!1,isik:2245734},bulut:["rgba(160,230,255,A)","rgba(220,240,255,A)"],renk:{ana:5943551,isik:11206655,kaya:14218495,kayaIsik:3377356},turler:{mayin:3,dalga:3,avci:2,kaya:3,bolucu:1},siklik:0.9,boss:"karcanavari"},{ad:"Mantar Gezegeni",muzik:"muzik_3",sure:140,sis:656914,isik1:14721279,isik2:2756656,gezegen:{renk:["#ff9ae0","#a04ab0","#3a1040"],boy:110,x:-130,y:-45,serit:!0,isik:3344947},bulut:["rgba(255,120,220,A)","rgba(140,255,160,A)"],renk:{ana:13653440,isik:8978329,kaya:6961754,kayaIsik:3407718},turler:{bolucu:3,sinek:3,dalga:2,kamikaze:2},siklik:0.88,boss:"sporana",ipucu:"Mantar gezegeninde bölünen yaratıklar çok. Vurduğunda üç küçük sineğe ayrılırlar."},{ad:"Volkan Ayı",muzik:"muzik_4",sure:140,sis:1311746,isik1:16751210,isik2:3803136,gezegen:{renk:["#ffcc55","#e0400a","#300400"],boy:115,x:150,y:35,serit:!1,isik:8917248},bulut:["rgba(255,90,30,A)","rgba(255,200,60,A)"],renk:{ana:16729105,isik:16772659,kaya:4856330,kayaIsik:16729088},turler:{tank:3,kamikaze:3,kaya:2,mayin:2,avci:2},siklik:0.88,boss:"magma"},{ad:"Solucan Deliği",muzik:"muzik_5",sure:145,sis:262670,isik1:10531071,isik2:1051187,gezegen:{renk:["#000000","#1a2a6a","#000000"],boy:100,x:0,y:55,serit:!0,isik:2245836},bulut:["rgba(90,120,255,A)","rgba(200,90,255,A)"],renk:{ana:4872959,isik:13404415,kaya:2763338,kayaIsik:4469708},turler:{isinlanan:4,avci:2,dalga:2,kamikaze:2,mayin:1},siklik:0.86,boss:"bosluk",ipucu:"Solucan deliğinde düşmanlar ışınlanıp aniden yer değiştirir. Sesi duyunca hazır ol."},{ad:"İstasyon Harabesi",muzik:"muzik_6",sure:140,sis:657932,isik1:13160672,isik2:1711138,gezegen:{renk:["#a0a8b0","#50585e","#181a1e"],boy:100,x:-140,y:40,serit:!0,isik:1119256},bulut:["rgba(140,160,190,A)","rgba(255,150,80,A)"],renk:{ana:9080729,isik:16746547,kaya:5593182,kayaIsik:3351040,duvar:10527916},turler:{tank:2,bolucu:2,avci:3,kaya:2,mayin:2},siklik:0.88,duvar:13,boss:"pasli"},{ad:"Plazma Kasırgası",muzik:"muzik_7",sure:140,sis:656408,isik1:13672703,isik2:1706560,gezegen:{renk:["#f0c8ff","#9a4aff","#200a50"],boy:110,x:140,y:40,serit:!0,isik:3346790},bulut:["rgba(190,90,255,A)","rgba(90,200,255,A)"],renk:{ana:9059071,isik:6745855,kaya:3811942,kayaIsik:5579468},turler:{isinlanan:3,dalga:3,sinek:3,avci:2},siklik:0.86,simsek:7,boss:"yildirimejder"},{ad:"Elmas Mağarası",muzik:"muzik_8",sure:145,sis:266260,isik1:10551280,isik2:666154,gezegen:{renk:["#e0fff8","#4adcc8","#0a4a44"],boy:105,x:-130,y:-40,serit:!1,isik:1135940},bulut:["rgba(90,255,220,A)","rgba(200,255,255,A)"],renk:{ana:2805952,isik:13434879,kaya:10551280,kayaIsik:2271897,duvar:8968400},turler:{keskin:3,kaya:3,bolucu:2,avci:2},siklik:0.86,duvar:12,boss:"elmasakrep"},{ad:"Mekanik Ay",muzik:"muzik_9",sure:145,sis:788998,isik1:16769184,isik2:2760720,gezegen:{renk:["#ffe8a0","#a08040","#302410"],boy:105,x:130,y:-40,serit:!0,isik:3351040},bulut:["rgba(255,210,90,A)","rgba(255,90,60,A)"],renk:{ana:11571264,isik:16733491,kaya:6969914,kayaIsik:3346688,duvar:13152392},turler:{yuva:1.5,tank:2,keskin:2,kamikaze:2,sinek:2},siklik:0.85,duvar:14,boss:"demirkral"},{ad:"Süpernova",muzik:"muzik_10",sure:150,sis:1050632,isik1:16765120,isik2:3346448,gezegen:{renk:["#ffffff","#ff8a6a","#6a0a1a"],boy:150,x:0,y:60,serit:!1,isik:8919586},bulut:["rgba(255,120,90,A)","rgba(255,220,120,A)","rgba(160,90,255,A)"],renk:{ana:16738906,isik:16772761,kaya:6961706,kayaIsik:16733440,duvar:13674648},turler:{avci:2,dalga:2,tank:2,kamikaze:2,mayin:1,bolucu:2,keskin:1.5,isinlanan:1.5,yuva:0.8},siklik:0.82,duvar:15,simsek:9,boss:"golgekralice",bossMuzik:"muzik_son_boss",ipucu:"İkinci galaksinin son bölümü! Bir yıldız patlıyor. Gölge Kraliçe seni bekliyor."},{ad:"Asit Bulutları",muzik:"muzik_3",sure:145,sis:397318,isik1:13434760,isik2:1714696,gezegen:{renk:["#eaff88","#7acc22","#1a3a08"],boy:110,x:140,y:45,serit:!0,isik:2245632},bulut:["rgba(180,255,60,A)","rgba(255,255,90,A)"],renk:{ana:8969506,isik:15662916,kaya:4872746,kayaIsik:8978176},turler:{yuva:1,sinek:3,dalga:3,kamikaze:2,mayin:2},siklik:0.84,boss:"zehirkovan",ipucu:"Üçüncü galaksiye hoş geldin! Burası en zor yer. Asit bulutlarında sinek robotlar çok."},{ad:"Kuyruklu Yıldız Yolu",muzik:"muzik_2",sure:145,sis:264724,isik1:11591935,isik2:663616,gezegen:{renk:["#ffffff","#7ac8ff","#10305a"],boy:90,x:-150,y:-45,serit:!1,isik:1127270},bulut:["rgba(120,200,255,A)","rgba(255,255,255,A)"],renk:{ana:4500223,isik:16777215,kaya:12641535,kayaIsik:4495837},turler:{kaya:5,kamikaze:3,avci:3,mayin:2,keskin:1},siklik:0.84,boss:"kuyrukluyildiz"},{ad:"Pulsar Fırtınası",muzik:"muzik_7",sure:145,sis:133140,isik1:9492735,isik2:532544,gezegen:{renk:["#ffffff","#44c8ff","#062a55"],boy:80,x:150,y:50,serit:!0,isik:1140394},bulut:["rgba(60,200,255,A)","rgba(255,255,160,A)"],renk:{ana:2271999,isik:16777096,kaya:2771558,kayaIsik:2263295},turler:{isinlanan:3,dalga:3,avci:3,sinek:2,keskin:1},siklik:0.83,simsek:5,boss:"pulsarkus",ipucu:"Pulsar fırtınasında şimşekler çok sık çakar. Uyarı sesini duyar duymaz kaç."},{ad:"Lav Kuşağı",muzik:"muzik_4",sure:150,sis:1180674,isik1:16752752,isik2:3803648,gezegen:{renk:["#ffe080","#ff5a10","#400800"],boy:125,x:-140,y:35,serit:!0,isik:11149824},bulut:["rgba(255,80,20,A)","rgba(255,170,40,A)"],renk:{ana:16733457,isik:16768290,kaya:5904904,kayaIsik:16733440},turler:{tank:3,kaya:3,kamikaze:3,mayin:2,bolucu:2},siklik:0.83,boss:"atesyilani"},{ad:"Korsan Üssü",muzik:"muzik_6",sure:150,sis:788486,isik1:16764048,isik2:2758664,gezegen:{renk:["#c09060","#6a4a2a","#1a1008"],boy:100,x:140,y:-45,serit:!1,isik:2232576},bulut:["rgba(255,150,70,A)","rgba(255,60,60,A)"],renk:{ana:10119738,isik:16729139,kaya:5917242,kayaIsik:3344896,duvar:11573368},turler:{avci:3,tank:2,keskin:2,kamikaze:2,bolucu:2},siklik:0.82,duvar:12,boss:"korsan",ipucu:"Korsanların üssü dev duvarlarla korunuyor. Boşluğu bul, içinden geç."},{ad:"Yansıma Kristalleri",muzik:"muzik_8",sure:150,sis:919060,isik1:16761072,isik2:2755120,gezegen:{renk:["#ffe0ff","#ff6ad8","#4a0a40"],boy:105,x:-130,y:45,serit:!0,isik:5573188},bulut:["rgba(255,110,220,A)","rgba(150,220,255,A)"],renk:{ana:16733644,isik:11206655,kaya:16761072,kayaIsik:13382553,duvar:14723288},turler:{keskin:3,kaya:3,isinlanan:2,bolucu:2,avci:1},siklik:0.82,duvar:12,boss:"aynaorumcek"},{ad:"Siber Kovan",muzik:"muzik_9",sure:150,sis:395786,isik1:10551264,isik2:664608,gezegen:{renk:["#c8fff0","#3aa890","#0a2a24"],boy:110,x:130,y:40,serit:!0,isik:670256},bulut:["rgba(60,255,200,A)","rgba(255,60,120,A)"],renk:{ana:3390361,isik:16724872,kaya:3824212,kayaIsik:65450,duvar:8964280},turler:{yuva:2,sinek:2,tank:2,keskin:2,kamikaze:2},siklik:0.8,duvar:14,boss:"makinekovan"},{ad:"Karanlık Bulutsu",muzik:"muzik_5",sure:150,sis:393736,isik1:12620031,isik2:1574442,gezegen:{renk:["#1a0a2a","#4a1a6a","#000000"],boy:110,x:-120,y:-45,serit:!0,isik:7807692},bulut:["rgba(150,60,255,A)","rgba(255,60,160,A)"],renk:{ana:8926207,isik:16733610,kaya:2759226,kayaIsik:6693546},turler:{isinlanan:3,avci:2,tank:2,kamikaze:2,mayin:2,sinek:2},siklik:0.8,simsek:9,boss:"karagoz"},{ad:"Galaksi Kapısı",muzik:"muzik_1",sure:155,sis:657936,isik1:14737663,isik2:2105408,gezegen:{renk:["#ffffff","#a0a0ff","#20205a"],boy:120,x:140,y:50,serit:!0,isik:3355528},bulut:["rgba(170,170,255,A)","rgba(255,200,120,A)"],renk:{ana:8947950,isik:16768358,kaya:5921402,kayaIsik:4474026,duvar:11579608},turler:{avci:2,dalga:2,tank:2,kamikaze:2,bolucu:2,keskin:2,isinlanan:2,kaya:2},siklik:0.8,duvar:13,simsek:10,boss:"kapibekcisi",ipucu:"Evrenin kalbine açılan kapıdasın. Kapı Bekçisi seni geçirmek istemiyor."},{ad:"Evrenin Kalbi",muzik:"muzik_10",sure:160,sis:787972,isik1:16773312,isik2:3349000,gezegen:{renk:["#ffffff","#ffd060","#602000"],boy:160,x:0,y:60,serit:!0,isik:8930304},bulut:["rgba(255,220,120,A)","rgba(255,100,200,A)","rgba(100,200,255,A)"],renk:{ana:16760896,isik:16777215,kaya:6965802,kayaIsik:16746496,duvar:14205080},turler:{avci:2,dalga:2,tank:2,kamikaze:2,mayin:1,bolucu:2,keskin:2,isinlanan:2,yuva:1},siklik:0.78,duvar:14,simsek:9,boss:"kozmikimparator",bossMuzik:"muzik_son_boss",ipucu:"Son bölüm! Evrenin kalbindesin. Kozmik İmparator en güçlü düşman. Bütün gücünle savaş!"}],uu={tas:{ad:"Taş Muhafız",can:60,renk:9075306,isik:16742195,parca:2,saldirilar:["yayilim","kaya","yayilim"],hiz:1,govde:"kaya"},buz:{ad:"Buz Ejderi",can:80,renk:10476799,isik:3394815,parca:3,saldirilar:["halka","nisan","yayilim"],hiz:1.1,govde:"buz"},kovan:{ad:"Kovan Kraliçesi",can:95,renk:6988330,isik:16772659,parca:4,saldirilar:["cagir","yayilim","halka"],hiz:1,govde:"kovan"},alev:{ad:"Alev Çekirdeği",can:110,renk:13386769,isik:16763938,parca:4,saldirilar:["lazer","halka","nisan"],hiz:1.2,govde:"alev"},goz:{ad:"Karanlık Göz",can:140,renk:3807834,isik:16729343,parca:6,saldirilar:["lazer","cagir","halka","nisan","yayilim"],hiz:1.3,govde:"goz"},hurda:{ad:"Hurda Devi",can:165,renk:7035464,isik:16750899,parca:4,saldirilar:["kaya","yayilim","cagir","nisan"],hiz:1,govde:"hurda"},firtina:{ad:"Fırtına Kuşu",can:180,renk:2767498,isik:6737151,parca:4,saldirilar:["lazer","halka","nisan","lazer","yayilim"],hiz:1.4,govde:"firtina"},kristal:{ad:"Kristal Örümcek",can:200,renk:10116351,isik:16746751,parca:6,saldirilar:["halka","yayilim","nisan","kaya"],hiz:1.2,govde:"kristal"},robot:{ad:"Robot Komutan",can:220,renk:8030873,isik:16724804,parca:4,saldirilar:["cagir","lazer","yayilim","nisan","halka"],hiz:1.15,govde:"robot"},imparator:{ad:"Karanlık İmparator",can:280,renk:1707818,isik:16765498,parca:6,ikinciHalka:!0,saldirilar:["lazer","cagir","halka","nisan","yayilim","kaya","lazer"],hiz:1.35,govde:"imparator"},gokkral:{ad:"Göktaşı Kralı",can:240,renk:10119754,isik:16755251,parca:4,saldirilar:["kaya","yayilim","kaya","halka"],hiz:1.1,govde:"kaya"},karcanavari:{ad:"Kar Canavarı",can:250,renk:14743295,isik:6741503,parca:4,saldirilar:["halka","nisan","yayilim","halka"],hiz:1.2,govde:"buz"},sporana:{ad:"Spor Ana",can:260,renk:11553456,isik:8978329,parca:5,saldirilar:["cagir","yayilim","halka","cagir"],hiz:1.1,govde:"kovan"},magma:{ad:"Magma Devi",can:275,renk:11151882,isik:16772659,parca:5,saldirilar:["lazer","halka","kaya","nisan"],hiz:1.25,govde:"alev"},bosluk:{ad:"Boşluk Gözü",can:290,renk:1714794,isik:8956671,parca:6,saldirilar:["lazer","cagir","halka","nisan","yayilim"],hiz:1.35,govde:"goz"},pasli:{ad:"Paslı Dev",can:300,renk:8018490,isik:16742178,parca:5,saldirilar:["kaya","yayilim","cagir","nisan","halka"],hiz:1.1,govde:"hurda"},yildirimejder:{ad:"Yıldırım Ejderi",can:310,renk:5909162,isik:6745855,parca:5,saldirilar:["lazer","halka","nisan","lazer","yayilim"],hiz:1.45,govde:"firtina"},elmasakrep:{ad:"Elmas Akrep",can:320,renk:2797728,isik:13434879,parca:6,saldirilar:["halka","yayilim","nisan","kaya","nisan"],hiz:1.25,govde:"kristal"},demirkral:{ad:"Demir Kral",can:335,renk:10125392,isik:16733491,parca:5,saldirilar:["cagir","lazer","yayilim","nisan","halka"],hiz:1.2,govde:"robot"},golgekralice:{ad:"Gölge Kraliçe",can:380,renk:2755114,isik:16738954,parca:6,ikinciHalka:!0,saldirilar:["lazer","cagir","halka","nisan","yayilim","kaya","lazer"],hiz:1.4,govde:"imparator"},zehirkovan:{ad:"Zehir Kovanı",can:360,renk:6990362,isik:15662916,parca:6,saldirilar:["cagir","yayilim","halka","cagir","nisan"],hiz:1.2,govde:"kovan"},kuyrukluyildiz:{ad:"Buz Kuyrukluyıldız",can:370,renk:12642559,isik:16777215,parca:5,saldirilar:["kaya","halka","nisan","yayilim","kaya"],hiz:1.35,govde:"buz"},pulsarkus:{ad:"Pulsar Kuşu",can:380,renk:1731242,isik:16777096,parca:5,saldirilar:["lazer","halka","lazer","nisan","yayilim"],hiz:1.5,govde:"firtina"},atesyilani:{ad:"Ateş Yılanı",can:390,renk:13384202,isik:16768290,parca:6,saldirilar:["lazer","halka","kaya","nisan","yayilim"],hiz:1.35,govde:"alev"},korsan:{ad:"Korsan Kaptan",can:400,renk:6965802,isik:16729139,parca:6,saldirilar:["kaya","yayilim","cagir","nisan","lazer"],hiz:1.2,govde:"hurda"},aynaorumcek:{ad:"Ayna Örümcek",can:410,renk:14501051,isik:11206655,parca:6,saldirilar:["halka","yayilim","nisan","kaya","lazer"],hiz:1.3,govde:"kristal"},makinekovan:{ad:"Makine Kovanı",can:420,renk:2792064,isik:16724872,parca:6,saldirilar:["cagir","lazer","yayilim","nisan","halka","cagir"],hiz:1.25,govde:"robot"},karagoz:{ad:"Kara Göz",can:430,renk:2230842,isik:16733610,parca:6,saldirilar:["lazer","cagir","halka","nisan","yayilim","lazer"],hiz:1.45,govde:"goz"},kapibekcisi:{ad:"Kapı Bekçisi",can:450,renk:6974106,isik:16768358,parca:6,saldirilar:["kaya","yayilim","halka","lazer","nisan","cagir"],hiz:1.3,govde:"kaya"},kozmikimparator:{ad:"Kozmik İmparator",can:520,renk:3811850,isik:16777215,parca:6,ikinciHalka:!0,saldirilar:["lazer","cagir","halka","nisan","yayilim","kaya","lazer","halka"],hiz:1.5,govde:"imparator"}},Mn=1.7;function lf(e,t){let{renk:i,isik:n}=e,r=(a,s,o=0,c=0,l=0)=>{let h=new fe(a,s);return h.position.set(o,c,l),t.add(h),h};switch(e.govde){case"buz":{r(new ri(3,0),Ae(i,n,0.25));for(let a=0;a<8;a++){let s=a/8*Math.PI*2,o=r(new ni(0.45,2.6,4),Ae(15268863,n,0.4),Math.cos(s)*2.8,Math.sin(s)*2.8,-0.4);o.rotation.z=s-Math.PI/2}return}case"kovan":{r(new At(3,14,10),Ae(i,n,0.15)).scale.set(1,0.85,1);for(let s=0;s<14;s++){let o=new S(Z(-1,1),Z(-1,1),Z(0,1)).normalize().multiplyScalar(2.7);r(new Lt(0.45,0.45,0.5,6),Ae(16768307,n,0.6),o.x,o.y*0.85,o.z)}return}case"alev":{r(new At(3,18,12),Ae(16742178,16733440,0.8,!1));for(let s=0;s<10;s++){let o=s/10*Math.PI*2,c=r(new ni(0.6,2.2,6),Ae(16763955,16755200,1),Math.cos(o)*3.2,Math.sin(o)*3.2,0);c.rotation.z=o-Math.PI/2}let a=xt(16746547,14);t.add(a);return}case"goz":{r(new At(3,20,14),Ae(15919359,4465254,0.2,!1));let a=r(new $n(1.7,24),new Tt({color:n}),0,0,2.95);r(new $n(0.8,20),new Tt({color:0}),0,0,3);return}case"hurda":{for(let a=0;a<12;a++)r(new et(Z(1,2.4),Z(1,2.4),Z(1,2.4)),Ae([7035464,5595238,8014384][a%3],n,0.08),Z(-2,2),Z(-2,2),Z(-1.2,1.2)).rotation.set(Z(0,3),Z(0,3),Z(0,3));return}case"firtina":{r(new Jn(2.2,0.55,80,10),Ae(i,n,0.5)),[-1,1].forEach((a)=>{let s=r(new et(5.5,0.15,1.8),Ae(4877055,n,0.5),a*4.2,0.6,0);s.rotation.z=-0.3*a});return}case"kristal":{r(new ri(2.2,0),Ae(i,n,0.5));for(let a=0;a<8;a++){let s=a/8*Math.PI*2,o=r(new Lt(0.18,0.08,4.2,5),Ae(14268671,n,0.3),Math.cos(s)*2.6,Math.sin(s)*2.6,-0.8);o.rotation.z=s-Math.PI/2,o.rotation.x=0.4}return}case"robot":{r(new et(4.6,3.6,2.6),Ae(i,n,0.1)),r(new et(2,1.4,1.6),Ae(10135734),0,2.6,0),[-0.5,0.5].forEach((a)=>{let s=xt(n,1.2);s.position.set(a,2.6,0.9),t.add(s)}),[-1,1].forEach((a)=>r(new et(1.2,3.4,1.2),Ae(5924464),a*3,-0.2,0));return}case"imparator":{r(new gn(3,0),Ae(i,n,0.2));let a=r(new qi(2.4,0.3,6,24),Ae(16765498,16755200,0.7),0,2.6,0);a.rotation.x=Math.PI/2;for(let s=0;s<7;s++){let o=s/7*Math.PI*2;r(new ni(0.3,1.2,4),Ae(16765498,16755200,0.7),Math.cos(o)*2.4,3.2,Math.sin(o)*2.4)}return}default:{let a=new ji(3.2,1),s=a.attributes.position;for(let o=0;o<s.count;o++){let c=new S().fromBufferAttribute(s,o);c.multiplyScalar(Z(0.85,1.12)),s.setXYZ(o,c.x,c.y,c.z)}a.computeVertexNormals(),r(a,Ae(i,n,0.15))}}}function cf(e){let t=new gt,i=e.govde,n=i==="buz"||i==="kristal"?new ri(1,0):i==="robot"||i==="hurda"?new et(1.5,1.5,1.5):i==="kovan"?new At(0.95,10,8):i==="goz"||i==="imparator"?new At(0.9,14,10):new gn(1,0);t.add(new fe(n,Ae(i==="goz"?16777215:e.renk,e.isik,0.4)));let r=new fe(new Lt(0.22,0.3,1.4,6),Ae(4473941));r.rotation.x=Math.PI/2,r.position.z=0.9,t.add(r);let a=xt(e.isik,1.8);return a.position.z=1.4,t.add(a),t}function du(e,t,i,n){let r=[];for(let a=0;a<t.parca;a++){let s=a/t.parca*Math.PI*2+Math.PI/t.parca+n,o=cf(t);o.position.set(Math.cos(s)*i,Math.sin(s)*i,0.8),e.add(o),r.push({grup:o,a:s})}return r}function hf(e){let t=new gt,i=new gt;t.add(i),lf(e,i);let n=new fe(new qi(3.9,0.3,8,28),Ae(5592422,e.isik,0.3));i.add(n),t.userData.halka=n;let r=new fe(new At(1.1,16,12),Ae(16777215,e.isik,1.2,!1));r.position.z=3.2,t.add(r);let a=xt(e.isik,5);return a.position.z=3.4,t.add(a),t.userData.cekirdek=r,t.userData.cekirdekParilti=a,{grup:t,parcalar:du(t,e,3.9,0)}}var uf=new et(0.12,0.12,2.2),pu=new Tt({color:9434367}),df=new Tt({color:16773754}),pf=new ni(0.15,0.8,6),ff=new Tt({color:16742229});function Xr(e,t){let i=[];for(let n=0;n<t;n++){let r=e();r.aktif=!1,r.nesne.visible=!1,lt.add(r.nesne),i.push(r)}return{liste:i,al(){for(let n of i)if(!n.aktif)return n.aktif=!0,n.nesne.visible=!0,n;return null},birak(n){n.aktif=!1,n.nesne.visible=!1},hepsiniBirak(){for(let n of i)n.aktif=!1,n.nesne.visible=!1}}}var nr=Xr(()=>{let e=new gt,t=new fe(uf,pu);e.add(t);let i=xt(5627391,0.9);return e.add(i),{nesne:e,govde:t,par:i}},90),es=Xr(()=>{let e=new gt,t=new fe(pf,ff);t.rotation.x=-Math.PI/2,e.add(t);let i=xt(16746564,1.3);return i.position.z=0.5,e.add(i),{nesne:e}},16),ai=Xr(()=>{let e=new gt,t=new fe(new At(0.28,8,6),new Tt({color:16777215}));e.add(t);let i=xt(16733559,1.6);return e.add(i),{nesne:e,par:i}},140),wn=900,Gr=new Ze,Gt=new Float32Array(wn*3),$a=new Float32Array(wn*3);Gr.setAttribute("position",new bt(Gt,3));Gr.setAttribute("color",new bt($a,3));var fu=new Ha(Gr,new Dr({size:0.9,map:ss,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ht}));fu.frustumCulled=!1;lt.add(fu);var jr=[];for(let e=0;e<wn;e++)jr.push({omur:0,ilk:1,vx:0,vy:0,vz:0,r:0,g:0,b:0}),Gt[e*3+2]=9999;var ar=0,ts=1;function si(e,t,i,n,r,a,s=0.8,o=1){let c=new Me(r);n=Math.round(n*ts);for(let l=0;l<n;l++){let h=ar;ar=(ar+1)%wn;let d=jr[h],u=new S(Z(-1,1),Z(-1,1),Z(-1,1)*o).normalize().multiplyScalar(a*Z(0.3,1));d.vx=u.x,d.vy=u.y,d.vz=u.z,d.omur=d.ilk=s*Z(0.6,1.2),d.r=c.r,d.g=c.g,d.b=c.b,Gt[h*3]=e,Gt[h*3+1]=t,Gt[h*3+2]=i}}var xn=new S,Ya=new Me;function jh(e,t,i,n){if(ts<0.7&&Math.random()<0.5)return;let r=ar;ar=(ar+1)%wn;let a=jr[r];a.vx=Z(-0.25,0.25),a.vy=Z(-0.25,0.25),a.vz=Z(7,10),a.omur=a.ilk=Z(0.2,0.3),Ya.set(n),a.r=Ya.r,a.g=Ya.g,a.b=Ya.b,Gt[r*3]=e+Z(-0.06,0.06),Gt[r*3+1]=t+Z(-0.06,0.06),Gt[r*3+2]=i}function mf(e){for(let t=0;t<wn;t++){let i=jr[t];if(i.omur<=0)continue;i.omur-=e;let n=Math.max(0,i.omur/i.ilk);if(Gt[t*3]+=i.vx*e,Gt[t*3+1]+=i.vy*e,Gt[t*3+2]+=i.vz*e,i.vx*=0.97,i.vy*=0.97,i.vz*=0.97,$a[t*3]=i.r*n,$a[t*3+1]=i.g*n,$a[t*3+2]=i.b*n,i.omur<=0)Gt[t*3+2]=9999}Gr.attributes.position.needsUpdate=!0,Gr.attributes.color.needsUpdate=!0}var is=Xr(()=>({nesne:new fn(new Xi({map:ss,transparent:!0,depthWrite:!1,blending:Ht})),t:0,sure:0.5,boy:4}),20),gf=$i(128,128,(e)=>{let t=e.createRadialGradient(64,64,30,64,64,64);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(0.72,"rgba(255,255,255,0.0)"),t.addColorStop(0.86,"rgba(255,255,255,0.9)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}),Qo=Xr(()=>({nesne:new fn(new Xi({map:gf,transparent:!0,depthWrite:!1,blending:Ht})),t:0,sure:0.5,boy:4}),14);function vf(e,t,i,n,r){let a=Qo.al();if(!a)return;a.nesne.position.set(e,t,i),a.t=0,a.sure=0.45+n*0.05,a.boy=n,a.nesne.material.color.set(r).lerp(new Me(16777215),0.4),a.nesne.material.opacity=1,a.nesne.scale.set(0.1,0.1,1)}function sr(e,t,i,n,r,a=40){if(n>=2.5)vf(e,t,i,n,r);let s=is.al();if(s)s.nesne.position.set(e,t,i),s.t=0,s.sure=0.35+n*0.06,s.boy=n,s.nesne.material.color.set(r),s.nesne.material.opacity=1,s.nesne.scale.set(0.1,0.1,1);si(e,t,i,a,r,6+n*2.5,0.7+n*0.06),si(e,t,i,a*0.5,16777215,3+n,0.4)}var or="menu",_=null,ut=hu();ut.scale.setScalar(0.62);ut.visible=!1;lt.add(ut);function yf(e){lt.remove(ut),ut.traverse((t)=>{if(t.geometry)t.geometry.dispose()}),ut=hu(e),ut.scale.setScalar(0.62),lt.add(ut)}var ot=new gt;lt.add(ot);function xf(e){return e==="kucuk"?{can:7,bomba:4,mermiHiz:15,atesCarpan:0.55,dusmanCan:0.7,siklik:1.45,kutuIhtimal:0.2,nisan:!0,bossCan:0.6,saldiriBekle:1.5,cekim:9,yaricapEk:0.5,dokunulmaz:3}:{can:4,bomba:3,mermiHiz:24,atesCarpan:1,dusmanCan:1,siklik:1,kutuIhtimal:0.12,nisan:!1,bossCan:1,saldiriBekle:1,cekim:5,yaricapEk:0.15,dokunulmaz:2.2}}function fi(e,t,i=!1){mu();let n=xf(e),r=Ee[e],a=Ki[r.gemi]?r.gemi:"akinci",s=Ki[a],o=(d)=>nl(e,d),c=i?1:t;_={profil:e,z:n,sonsuz:i,gemiTip:a,bolumNo:c,b:Sn[c-1],can:Math.max(1,n.can+s.can+o("zirh")),bomba:n.bomba+o("bomba"),puan:0,vurulma:0,gemi:{x:0,y:-0.5,vx:0,vy:0,dokunulmaz:2,kalkan:Math.max(s.kalkan,o("kalkan")>=3?6:0)},silah:s.silah,silahSeviye:1,fuze:0,baslangicSilah:s.silah,hasar:1+0.2*o("lazer"),atesAraligi:(e==="kucuk"?0.15:0.17)/(s.atesHiz*(1+0.12*o("atis"))),gemiHiz:s.hiz,kalkanSure:12+4*o("kalkan"),fuzeSure:o("fuze")>=1?24:14,fuzeAralik:o("fuze")>=2?0.6:0.9,kaliciFuze:o("fuze")>=3,cekim:n.cekim+3*o("miknatis"),atesSayac:0,fuzeSayac:0,t:0,dogmaSayac:2.5,dizilisSayac:9,kutuSayac:18,duvarSayac:10,simsekSayac:8,dusmanlar:[],kutular:[],altinlar:[],duvarlar:[],boss:null,bossGeldi:!1,lazerler:[],bitti:!1,durdu:!1,sarsinti:0,hiz:1,sonsuzSeviye:1,sonsuzBossSayac:95,yakinUyari:0,durumSayac:0,kazanilan:0,oldurulen:0,altinSesSayac:0},yf(a),cl(_.b),ut.visible=!0,ut.position.set(0,-0.5,0),or="oyun",bu(),Ve("hud").style.display="flex",Ve("ilerleme").style.display=i?"none":"block",gi(),En(_.b.muzik),al();let l=i?"Sonsuz mod":"Bölüm "+_.bolumNo+": "+_.b.ad;Tn(i?"SONSUZ MOD":"BÖLÜM "+_.bolumNo,i?"Ne kadar dayanabilirsin?":_.b.ad,3);let h=l+". "+s.ad+" gemisiyle. "+_.can+" canın, "+_.bomba+" bomban var.";if(!i&&_.b.ipucu)h+=" "+_.b.ipucu;else if(!i&&c===1)h+=" Yön tuşlarıyla gemiyi yönet, ateş kendiliğinden. Tamam tuşu bomba atar. Düşmanlardan düşen altınları topla, hangarda gemini geliştir.";We(h,!0,!0)}function mu(){for(let e of _?_.dusmanlar:[])if(ot.remove(e.grup),e.nisanCizgi)lt.remove(e.nisanCizgi);for(let e of _?_.kutular:[])ot.remove(e.grup);for(let e of _?_.altinlar:[])ot.remove(e.grup);for(let e of _?_.duvarlar:[])ot.remove(e.grup),e.grup.traverse((t)=>{if(t.geometry)t.geometry.dispose()});if(_&&_.boss)ot.remove(_.boss.grup);if(_)for(let e of _.lazerler)lt.remove(e.mesh);while(ot.children.length)ot.remove(ot.children[0]);nr.hepsiniBirak(),ai.hepsiniBirak(),es.hepsiniBirak(),is.hepsiniBirak();for(let e=0;e<wn;e++)jr[e].omur=0,Gt[e*3+2]=9999;Ve("bossBar").style.display="none"}function pi(e,t,i,n,r={}){let a=Hr[e],s=_.b,o=rf(e,s.renk);if(e==="kaya"){let d=r.boy||Z(0.9,1.7);o.scale.setScalar(d),r.boy=d}o.position.set(t,i,n),ot.add(o);let c=_.sonsuz?1+_.sonsuzSeviye*0.15:_.bolumNo<=10?1+(_.bolumNo-1)*0.1:1.9+(_.bolumNo-10)*0.04,l=Math.max(1,Math.round(a.can*_.z.dusmanCan*(r.boy?r.boy:1)*c)),h={tur:e,grup:o,x:t,y:i,z:n,can:l,maxCan:l,r:a.r*(r.boy||1),hiz:a.hiz*(r.hizCarpan||1)*_.hiz,t:Z(0,6),atesSayac:a.ates?Z(1,a.ates/_.z.atesCarpan):0,ox:t,oy:i,dalgaGenlik:r.genlik||0,dalgaHiz:r.dalgaHiz||2,donus:new S(Z(-1,1),Z(-1,1),Z(-1,1)),hedefKilit:!1,vurulduSayac:0,durum:"gel",durumT:0,isinSayac:Z(1,2),yavruSayac:2};if(_.dusmanlar.push(h),_.dusmanlar.length<6||Math.random()<0.3)be("gelis",{vol:0.6,konum:{x:t,y:i,z:Math.max(n,-60)}});return h}function _f(){let e=nu(_.b.turler),t=Z(-7,7),i=Z(-4,4);pi(e,t,i,-170)}function Mf(){let e=Math.random()<0.6?"dalga":"avci",t=Wp(0,3),i=-170;if(t===0)for(let n=0;n<5;n++)pi(e,-6+n*3,Z(-2,2),-170-n*4);else if(t===1)for(let n=0;n<5;n++)pi(e,(n-2)*2.6,Math.abs(n-2)*1.4-1,-170-Math.abs(n-2)*5);else if(t===2){let n=Z(-2,2);for(let r=0;r<6;r++)pi("dalga",0,n,-170-r*6,{genlik:5,dalgaHiz:1.6})}else for(let n=0;n<6;n++){let r=n/6*Math.PI*2;pi(e,Math.cos(r)*4,Math.sin(r)*2.6,-170)}}function gu(e,t,i,n){if(!n){let a={cift:3,yayilim:2,fuze:2,kalkan:2,bomba:1.5,can:_.can<3?2:0.8};if(_.silah==="yayilim")a.yayilim=0.6;n=nu(a)}let r=of(n);r.position.set(e,t,i),ot.add(r),_.kutular.push({tur:n,grup:r,x:e,y:t,z:i})}function bf(e){let t=_.gemi;if(_.atesSayac-=e,_.atesSayac<=0){_.atesSayac=_.atesAraligi;let i=_.silah==="tek"?[[0,0]]:_.silah==="cift"?[[-0.55,0],[0.55,0]]:_.silahSeviye>=2?[[0,0],[-0.3,-0.12],[0.3,0.12],[-0.6,-0.24],[0.6,0.24]]:[[0,0],[-0.3,-0.12],[0.3,0.12]];for(let[n,r]of i){let a=nr.al();if(!a)break;a.x=t.x+n,a.y=t.y,a.z=-1.4,a.vx=r*30,a.vy=0,a.guclu=_.silah!=="tek",a.govde.material=a.guclu?df:pu,a.par.material.color.set(a.guclu?16769126:5627391),a.nesne.position.set(a.x,a.y,a.z)}be(_.silah==="tek"?"lazer":"lazer_guclu",{vol:0.35,oran:Z(0.95,1.05)})}if(_.fuze>0||_.kaliciFuze){let i=_.fuze>0;if(i)_.fuze-=e;if(_.fuzeSayac-=e,_.fuzeSayac<=0){_.fuzeSayac=i?_.fuzeAralik:1.6;for(let n of[-1,1]){let r=es.al();if(!r)break;r.x=t.x+n*1.3,r.y=t.y,r.z=-0.5,r.vx=n*6,r.vy=4,r.vz=-20,r.hedef=null,r.omur=4,r.nesne.position.set(r.x,r.y,r.z)}be("fuze",{vol:0.5})}if(i&&_.fuze<=0)We("Füze takviyesi bitti.",!1),gi()}}function qh(e,t,i,n){let r=null,a=1/0;for(let s of _.dusmanlar){if(s.z>i||s.z<-150)continue;let o=s.x-e,c=s.y-t,l=o*o+c*c;if(n&&l>n*n)continue;let h=l+(i-s.z)*0.2;if(h<a)a=h,r=s}if(_.boss&&_.boss.hazir){let s=xu();if(s){let o=s.x-e,c=s.y-t,l=o*o+c*c;if(!n||l<n*n*4){if(l+4<a)r=s}}}return r}function Sf(e){for(let i of nr.liste){if(!i.aktif)continue;let n=i.z;if(i.z-=95*e,_.z.nisan){let a=qh(i.x,i.y,i.z,3.2);if(a)i.x+=ir(a.x-i.x,-1,1)*9*e,i.y+=ir(a.y-i.y,-1,1)*9*e}if(i.x+=i.vx*e,i.y+=i.vy*e,i.nesne.position.set(i.x,i.y,i.z),i.z<-175){nr.birak(i);continue}if(_.duvarlar.length&&Cf(i.x,i.y,i.z,n)){si(i.x,i.y,i.z,4,16755302,4,0.2),nr.birak(i);continue}let r=!1;for(let a of _.dusmanlar){if(a.z>n+1||a.z<i.z-1.5)continue;let s=a.x-i.x,o=a.y-i.y,c=a.r+0.25+_.z.yaricapEk;if(s*s+o*o<c*c){$o(a,i.guclu?1.4:1),r=!0;break}}if(!r&&_.boss)r=Zh(i.x,i.y,i.z,n,i.guclu?1.4:1);if(r)si(i.x,i.y,i.z,5,11206655,5,0.25),nr.birak(i)}for(let i of es.liste){if(!i.aktif)continue;if(i.omur-=e,!i.hedef||i.hedef.can!==void 0&&i.hedef.can<=0)i.hedef=qh(i.x,i.y,i.z,0);if(i.hedef){let r=i.hedef.x,a=i.hedef.y,s=i.hedef.z,o=new S(r-i.x,a-i.y,s-i.z).normalize().multiplyScalar(48);i.vx+=(o.x-i.vx)*4*e,i.vy+=(o.y-i.vy)*4*e,i.vz+=(o.z-i.vz)*4*e}else i.vz-=30*e;if(i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.nesne.position.set(i.x,i.y,i.z),i.nesne.lookAt(i.x+i.vx,i.y+i.vy,i.z+i.vz),Math.random()<0.6)si(i.x,i.y,i.z,1,16750933,1,0.35);let n=!1;for(let r of _.dusmanlar){let a=r.x-i.x,s=r.y-i.y,o=r.z-i.z,c=r.r+0.6;if(a*a+s*s+o*o<c*c){$o(r,3),n=!0;break}}if(!n&&_.boss)n=Zh(i.x,i.y,i.z,i.z+1,3);if(n)sr(i.x,i.y,i.z,2,16746564,18),be("patlama_kucuk",{vol:0.6,konum:i});if(n||i.omur<=0||i.z<-180)es.birak(i)}let t=_.gemi;for(let i of ai.liste){if(!i.aktif)continue;let n=i.z;if(i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.nesne.position.set(i.x,i.y,i.z),i.z>8||Math.abs(i.x)>40||Math.abs(i.y)>30){ai.birak(i);continue}if(n<0.6&&i.z>=-0.6||n<=0&&i.z>=0){let r=i.x-t.x,a=i.y-t.y;if(r*r+a*a<0.5625){ai.birak(i),cs();continue}if(r*r+a*a<4.840000000000001&&!i.yakinSes)i.yakinSes=!0}}}function ns(e,t,i,n,r=16733559,a=1,s=0){let o=_.gemi;for(let c=0;c<a;c++){let l=ai.al();if(!l)return;l.x=e.x,l.y=e.y,l.z=e.z+1;let h=a>1?(c-(a-1)/2)*s:0,d=new S((t===void 0?o.x:t)+h-l.x,(i===void 0?o.y:i)-l.y,-l.z).normalize().multiplyScalar(n);l.vx=d.x,l.vy=d.y,l.vz=d.z,l.yakinSes=!1,l.par.material.color.set(r),l.nesne.position.set(l.x,l.y,l.z)}}function $o(e,t){if(e.can-=t*_.hasar,e.vurulduSayac=0.08,e.can<=0)Jo(e,!0);else be("isabet",{vol:0.35,konum:e})}function Jo(e,t){let i=_.dusmanlar.indexOf(e);if(i<0)return;_.dusmanlar.splice(i,1),ot.remove(e.grup);let n=e.tur==="kaya"?_.b.renk.kaya||11176038:_.b.renk.isik,r=e.tur==="tank"||e.tur==="yuva"||e.tur==="kaya"&&e.r>2;if(e.nisanCizgi)lt.remove(e.nisanCizgi),e.nisanCizgi.geometry.dispose(),e.nisanCizgi=null;if(sr(e.x,e.y,e.z,r?5:3,n,r?70:40),be(e.tur==="kaya"?"kaya_kirilma":r?"patlama_buyuk":"patlama_kucuk",{vol:0.8,konum:e,oran:Z(0.9,1.1)}),!t)return;if(_.puan+=Hr[e.tur].puan,_.oldurulen++,ul(e.x,e.y,e.z,Math.max(5,Math.round(Hr[e.tur].puan/10))),e.tur==="bolucu"){be("bolunme",{vol:0.9,konum:e});for(let a=0;a<3;a++){let s=a/3*Math.PI*2;pi("sinek",e.x+Math.cos(s)*1.2,e.y+Math.sin(s)*1.2,e.z-1)}}if(e.tur==="mayin")for(let a=0;a<6;a++){let s=a/6*Math.PI*2;hl(e,Math.cos(s)*6,Math.sin(s)*6,10)}if(e.tur==="kaya"&&e.r>1.9)for(let a=0;a<2;a++)pi("kaya",e.x+(a?1:-1),e.y+Z(-0.5,0.5),e.z,{boy:0.8});if(Math.random()<_.z.kutuIhtimal*(e.tur==="tank"?3:1))gu(e.x,e.y,e.z);gi()}function hl(e,t,i,n){let r=ai.al();if(!r)return;r.x=e.x,r.y=e.y,r.z=e.z,r.vx=t,r.vy=i,r.vz=n,r.par.material.color.set(16724787),r.nesne.position.set(r.x,r.y,r.z)}function Tf(e){let t=_.gemi;for(let i=_.dusmanlar.length-1;i>=0;i--){let n=_.dusmanlar[i];if(n.t+=e,n.z+=n.hiz*e,n.tur==="dalga"){let a=n.dalgaGenlik||2.5;n.x=n.ox+Math.sin(n.t*n.dalgaHiz)*a,n.y=n.oy+Math.cos(n.t*n.dalgaHiz*0.7)*1.2,n.grup.rotation.z+=e*4}else if(n.tur==="avci")n.x=n.ox+Math.sin(n.t*1.3)*1.5,n.grup.rotation.z=Math.sin(n.t*1.3)*0.5;else if(n.tur==="kamikaze"){if(n.z>-70&&!n.hedefKilit)n.hedefKilit=!0,n.hx=t.x,n.hy=t.y,be("gelis",{vol:0.9,konum:n,oran:1.4});if(n.hedefKilit)n.x+=(n.hx-n.x)*1.6*e,n.y+=(n.hy-n.y)*1.6*e,n.hiz=Math.min(n.hiz+30*e,55*_.hiz);n.grup.rotation.z+=e*6}else if(n.tur==="mayin"){if(n.grup.rotation.y+=e,n.grup.rotation.x+=e*0.6,n.grup.userData.yanip)n.grup.userData.yanip.material.opacity=0.4+0.6*(Math.sin(n.t*8)>0?1:0);if(n.z>-3&&n.z<3){let a=n.x-t.x,s=n.y-t.y;if(a*a+s*s<9){Jo(n,!1);for(let o=0;o<8;o++){let c=o/8*Math.PI*2;hl(n,Math.cos(c)*5,Math.sin(c)*5,6)}continue}}}else if(n.tur==="kaya")n.grup.rotation.x+=n.donus.x*e,n.grup.rotation.y+=n.donus.y*e;else if(n.tur==="tank")n.x+=(t.x-n.x)*0.15*e;else if(n.tur==="bolucu")n.x=n.ox+Math.sin(n.t*0.9)*2,n.grup.rotation.z+=e*1.5,n.grup.rotation.y+=e;else if(n.tur==="sinek"){if(n.z>-80){let a=_.profil==="kucuk"?0.4:0.6;n.x+=(t.x-n.x)*a*e+Math.sin(n.t*9)*3*e,n.y+=(t.y-n.y)*a*e+Math.cos(n.t*7)*3*e}if(n.grup.rotation.y+=e*10,!n.sesli&&n.z>-40){if(n.sesli=!0,Math.random()<0.4)be("sinek",{vol:0.5,konum:n})}}else if(n.tur==="yuva"){if(n.grup.rotation.z+=e*0.4,n.x+=(t.x*0.5-n.x)*0.1*e,n.z>-150&&n.z<-25){if(n.yavruSayac-=e,n.yavruSayac<=0){if(n.yavruSayac=_.profil==="kucuk"?4.2:3,_.dusmanlar.filter((a)=>a.tur==="sinek").length<8){let a=Z(0,Math.PI*2);pi("sinek",n.x+Math.cos(a)*2,n.y+Math.sin(a)*2,n.z+1)}}}}else if(n.tur==="keskin"){let a=_.profil==="kucuk"?2.2:1.5;if(n.durum==="gel"&&n.z>-65){n.durum="nisan",n.durumT=0,n.hiz=0,n.hx=t.x,n.hy=t.y,be("keskin_sarj",{vol:0.9,konum:n});let s=new Ze().setFromPoints([new S,new S]);n.nisanCizgi=new Fa(s,new Lr({color:16720435,transparent:!0,opacity:0.8})),n.nisanCizgi.frustumCulled=!1,lt.add(n.nisanCizgi)}else if(n.durum==="nisan"){if(n.durumT+=e,n.durumT<a*0.7)n.hx+=(t.x-n.hx)*4*e,n.hy+=(t.y-n.hy)*4*e;let s=n.nisanCizgi.geometry.attributes.position;if(s.setXYZ(0,n.x,n.y,n.z+2.5),s.setXYZ(1,n.hx,n.hy,6),s.needsUpdate=!0,n.nisanCizgi.material.opacity=0.3+0.6*Math.abs(Math.sin(n.durumT*(n.durumT>a*0.7?30:8))),n.grup.userData.goz){let o=1+n.durumT*1.2;n.grup.userData.goz.scale.set(o,o,1)}if(n.durumT>=a)ns({x:n.x,y:n.y,z:n.z+2},n.hx,n.hy,_.z.mermiHiz*2.2,16720435),be("lazer_guclu",{vol:0.9,konum:n,oran:0.7}),lt.remove(n.nisanCizgi),n.nisanCizgi.geometry.dispose(),n.nisanCizgi=null,n.durum="git",n.hiz=32*_.hiz}}else if(n.tur==="isinlanan"){if(n.grup.rotation.x+=e*2,n.grup.rotation.y+=e*3,n.z>-120&&n.z<-15){if(n.isinSayac-=e,n.isinSayac<=0)n.isinSayac=Z(1.3,2),si(n.x,n.y,n.z,20,6745855,5,0.4),n.x=Z(-7,7),n.y=Z(-4,4),si(n.x,n.y,n.z,20,6745855,5,0.4),be("isinlanma",{vol:0.6,konum:n})}}if(n.grup.position.set(n.x,n.y,n.z),n.vurulduSayac>0)n.vurulduSayac-=e,n.grup.scale.setScalar((n.tur==="kaya"?1:1)*(1+n.vurulduSayac*1.5)*(n.tur==="kaya"?n.r/Hr.kaya.r:1));else if(n.tur!=="kaya")n.grup.scale.setScalar(1);let r=Hr[n.tur];if(r.ates&&n.z>-110&&n.z<-18){if(n.atesSayac-=e,n.atesSayac<=0)n.atesSayac=r.ates/_.z.atesCarpan*Z(0.8,1.3),ns(n,void 0,void 0,_.z.mermiHiz*(_.sonsuz?1+_.sonsuzSeviye*0.05:1),_.b.renk.isik,r.yayilim||1,1.6),be("dusman_ates",{vol:0.5,konum:n})}if(n.z>-1.2&&n.z<1.2){let a=n.x-t.x,s=n.y-t.y,o=n.r*0.8+0.7;if(a*a+s*s<o*o){Jo(n,!1),cs();continue}}if(n.z>8){if(_.dusmanlar.splice(i,1),ot.remove(n.grup),n.nisanCizgi)lt.remove(n.nisanCizgi),n.nisanCizgi.geometry.dispose(),n.nisanCizgi=null}}}var Ef=new Lt(0.45,0.45,0.12,14),wf=new er({color:16763955,emissive:11171584,emissiveIntensity:0.6});function ul(e,t,i,n){if(!_||_.altinlar.length>40)return;let r=new gt,a=new fe(Ef,wf);a.rotation.x=Math.PI/2,r.add(a);let s=xt(16763955,1.4);r.add(s),r.position.set(e,t,i),ot.add(r),_.altinlar.push({grup:r,x:e,y:t,z:i,deger:Math.round(n*(_.profil==="kucuk"?1.25:1))})}function Af(e){let t=_.gemi;_.altinSesSayac-=e;for(let i=_.altinlar.length-1;i>=0;i--){let n=_.altinlar[i];n.z+=16*e*_.hiz;let r=t.x-n.x,a=t.y-n.y;if(n.z>-35&&Math.sqrt(r*r+a*a)<_.cekim+2){if(n.x+=r*3.5*e,n.y+=a*3.5*e,n.z>-8)n.z+=30*e}if(n.grup.position.set(n.x,n.y,n.z),n.grup.rotation.y+=e*5,n.z>-1.5&&n.z<1.5&&r*r+a*a<6.760000000000001){if(_.kazanilan+=n.deger,_.altinSesSayac<=0)be("altin",{vol:0.45,oran:Z(0.95,1.1)}),_.altinSesSayac=0.07;_.altinlar.splice(i,1),ot.remove(n.grup),gi();continue}if(n.z>8)_.altinlar.splice(i,1),ot.remove(n.grup)}}function vu(e,t){let i=e>1.2?"sağda":e<-1.2?"solda":"",n=t>1?"yukarıda":t<-1?"aşağıda":"";if(!i&&!n)return"tam önünde";return[i,n].filter(Boolean).join(" ")}function Rf(){let e=_.profil==="kucuk",t=e?6.2:4.8,i=e?4.8:3.8,n=Z(-5.5,5.5),r=Z(-2.6,2.6),a=sf(n,r,t,i,_.b.renk),s=-175;a.position.z=-175,ot.add(a),_.duvarlar.push({grup:a,z:-175,hx:n,hy:r,w:t,h:i,ping:0,gecildi:!1,soylendi:!1}),be("duvar_uyari",{vol:0.9}),Tn("DUVAR!","Boşluktan geç",2,!0)}function el(e,t,i,n=0){return Math.abs(t-e.hx)<e.w/2-n&&Math.abs(i-e.hy)<e.h/2-n}function kf(e){let t=_.gemi;for(let i=_.duvarlar.length-1;i>=0;i--){let n=_.duvarlar[i],r=n.z;if(n.z+=20*e*_.hiz,n.grup.position.z=n.z,!n.soylendi&&n.z>-150)n.soylendi=!0,We("Duvar geliyor! Boşluk "+vu(n.hx-t.x,n.hy-t.y)+".",!0,!0);if(n.ping-=e,n.z<-2&&n.ping<=0&&ce.ac&&Ee.efekt){let a=el(n,t.x,t.y,0.6),s=n.z>-60;n.ping=a?0.55:s?0.28:0.45;let o=rl({x:n.hx,y:n.hy,z:Math.max(n.z,-30)});if(Ue(o,a?1760:1046,0.07,"sine",0.22),a)Ue(o,2349,0.07,"sine",0.18,0.08)}if(!n.gecildi&&r<0&&n.z>=0)if(n.gecildi=!0,el(n,t.x,t.y,0.55))be("duvar_gecti",{vol:0.9}),_.duvarGecis=(_.duvarGecis||0)+1,_.puan+=200,ul(t.x,t.y,-3,20),We("Harika geçtin!",!0);else _.duvarCarpma=(_.duvarCarpma||0)+1,cs(),_.sarsinti=Math.max(_.sarsinti,0.8),t.x=n.hx,t.y=n.hy,t.vx=0,t.vy=0;if(n.z>10)_.duvarlar.splice(i,1),ot.remove(n.grup),n.grup.traverse((a)=>{if(a.geometry)a.geometry.dispose()})}}function Cf(e,t,i,n){for(let r of _.duvarlar)if(n>=r.z&&i<=r.z&&!el(r,e,t))return!0;return!1}function If(e){let t=_.gemi;for(let i=_.kutular.length-1;i>=0;i--){let n=_.kutular[i];if(n.z+=14*e*_.hiz,n.z>-25){let r=t.x-n.x,a=t.y-n.y;if(Math.sqrt(r*r+a*a)<_.cekim)n.x+=r*2.5*e,n.y+=a*2.5*e}if(n.grup.position.set(n.x,n.y,n.z),n.grup.rotation.y+=e*2,n.grup.userData.halka)n.grup.userData.halka.rotation.x+=e*3;if(n.z>-1.5&&n.z<1.5){let r=n.x-t.x,a=n.y-t.y;if(r*r+a*a<5.76){Pf(n.tur),_.kutular.splice(i,1),ot.remove(n.grup);continue}}if(n.z>8)_.kutular.splice(i,1),ot.remove(n.grup)}}function Pf(e){let t=Fr[e].ad;if(e==="cift"){if(_.silah==="cift"||_.silah==="yayilim")_.silahSeviye=2;if(_.silah!=="yayilim")_.silah="cift"}else if(e==="yayilim"){if(_.silah==="yayilim")_.silahSeviye=2;_.silah="yayilim"}else if(e==="fuze")_.fuze=Math.max(_.fuze,0)+_.fuzeSure;else if(e==="kalkan")_.gemi.kalkan=_.kalkanSure,be("kalkan",{vol:0.8});else if(e==="can")_.can++,be("can",{vol:0.9});else if(e==="bomba")_.bomba++;if(e!=="can"&&e!=="kalkan")be("guc",{vol:0.9});_.puan+=50,si(_.gemi.x,_.gemi.y,0,30,Fr[e].renk,6,0.6),Tn(t.toUpperCase()+"!","",1.3,!0),We(t+(e==="can"?". "+_.can+" canın var.":"!"),!0),gi()}function cs(){let e=_.gemi;if(e.dokunulmaz>0)return;if(e.kalkan>0){if(e.kalkan=Math.max(0,e.kalkan-4),be("kalkan_vurus",{vol:0.9}),si(e.x,e.y,0,25,6732799,7,0.5),e.dokunulmaz=0.6,e.kalkan<=0)We("Kalkan kırıldı!",!0);return}if(_.can--,_.vurulma++,_.sarsinti=0.6,lr("#ff3355",0.55),sr(e.x,e.y,0,4,16737860,60),be("vuruldu",{vol:1}),e.dokunulmaz=_.z.dokunulmaz,_.silahSeviye>1)_.silahSeviye=1;else _.silah=_.baslangicSilah;if(_.can<=0){gi(),Hf();return}We("Vuruldun! "+(_.can===1?"Son canın kaldı, dikkat!":_.can+" can kaldı."),!0),gi()}function zf(){if(!_||_.bomba<=0){if(_)We("Bomba kalmadı.",!0);be("menu_sec");return}_.bomba--,lr("#ffffff",0.8),_.sarsinti=0.8,be("bomba",{vol:1});for(let e of ai.liste)if(e.aktif)si(e.x,e.y,e.z,3,16777130,3,0.4),ai.birak(e);for(let e of _.dusmanlar.slice())if(e.z>-150)$o(e,12);if(_.boss&&_.boss.hazir)rs(_.z.nisan?10:6,null);for(let e of _.lazerler)e.t=99;We("Bomba! "+_.bomba+" bomba kaldı.",!0),gi()}function Yh(e){let t=uu[e],i=hf(t),n=Math.round(t.can*_.z.bossCan*(_.sonsuz?1+_.sonsuzSeviye*0.25:1)),r=Math.max(3,Math.round(n*0.12)),a={anahtar:e,tanim:t,grup:i.grup,x:0,y:1.5,z:-190,hazir:!1,cekirdekCan:n-r*t.parca,cekirdekMax:n-r*t.parca,parcalar:i.parcalar.map((s)=>({...s,can:r,max:r,olu:!1})),toplamMax:n+(t.ikinciHalka?r*t.parca:0),parcaCan:r,ikinciKuruldu:!1,t:0,saldiriSayac:3,saldiriNo:0,faz:1,vurulduSayac:0,soyleSayac:0};if(i.grup.position.set(a.x,a.y,a.z),i.grup.scale.setScalar(Mn),ot.add(i.grup),_.boss=a,Ve("bossBar").style.display="block",Ve("bossAd").textContent=t.ad,Ve("ilerleme").style.display="none",be("siren",{vol:0.9}),setTimeout(()=>be("boss_kukreme",{vol:1}),1800),!_.sonsuz)En(_.b.bossMuzik||"muzik_boss");Tn("DİKKAT!",t.ad+" geliyor!",3),We("Dikkat! "+t.ad+" geliyor! Önce çevresindeki "+t.parca+" topu vur, sonra ortadaki parlayan çekirdeği.",!0,!0),dl()}function yu(e){return Math.max(0,e.cekirdekCan)+e.parcalar.reduce((t,i)=>t+Math.max(0,i.can),0)}function dl(){let e=_.boss;if(!e)return;Ve("bossDolu").style.width=(100*yu(e)/e.toplamMax).toFixed(1)+"%"}function hs(e,t){let i=new S;return t.grup.getWorldPosition(i),i}function xu(){let e=_.boss;if(!e||!e.hazir)return null;let t=e.parcalar.filter((n)=>!n.olu);if(t.length){let n=null,r=1/0;for(let a of t){let s=hs(e,a),o=(s.x-_.gemi.x)**2+(s.y-_.gemi.y)**2;if(o<r)r=o,n=s}return n?{x:n.x,y:n.y,z:n.z}:null}let i=new S;return e.grup.userData.cekirdek.getWorldPosition(i),{x:i.x,y:i.y,z:i.z}}function Zh(e,t,i,n,r){let a=_.boss;if(!a||!a.hazir)return!1;r*=_.hasar;let s=a.z;if(i>s+4||n<s-4)return!1;let o=!1;for(let c of a.parcalar){if(c.olu)continue;let l=hs(a,c),h=1.6*Mn+_.z.yaricapEk;if((l.x-e)**2+(l.y-t)**2<h*h){rs(r,c),o=!0;break}}if(!o){let c=new S;a.grup.userData.cekirdek.getWorldPosition(c);let l=a.parcalar.every((d)=>d.olu)&&!a.yenileniyor,h=1.8*Mn+_.z.yaricapEk;if((c.x-e)**2+(c.y-t)**2<h*h){if(l)rs(r,null);else be("kalkan_vurus",{vol:0.25,konum:c,oran:1.5});o=!0}else if((a.x-e)**2+(a.y-t)**2<16*Mn*Mn)be("isabet",{vol:0.15,konum:a,oran:0.6}),o=!0}return o}function rs(e,t){let i=_.boss;if(t){if(t.can-=e,be("isabet",{vol:0.4,konum:i}),t.can<=0&&!t.olu){t.olu=!0;let n=hs(i,t);sr(n.x,n.y,n.z,6,i.tanim.isik,80),be("patlama_buyuk",{vol:1,konum:n}),t.grup.visible=!1,_.puan+=500,_.sarsinti=0.4;let r=i.parcalar.filter((a)=>!a.olu).length;if(r===0&&i.tanim.ikinciHalka&&!i.ikinciKuruldu)i.ikinciKuruldu=!0,i.yenileniyor=!0,be("halka_yenilenme",{vol:1}),We("Dikkat! "+i.tanim.ad+" yeni bir zırh halkası kuruyor! Yeni topları da vur!",!0,!0),Tn("YENİ ZIRH!","",2),i.yenilenmeSayac=1.8;else if(r===0)i.faz=2,be("boss_kukreme",{vol:1,oran:1.2}),We("Bütün toplar yok! Şimdi ortadaki parlayan çekirdeği vur!",!0,!0),Tn("ÇEKİRDEK AÇIK!","",2);else We(r+" top kaldı.",!0)}}else{if(i.yenileniyor)return;if(!i.parcalar.every((r)=>r.olu)){for(let r of i.parcalar)if(!r.olu)rs(e/2,r);return}if(i.cekirdekCan-=e,i.vurulduSayac=0.08,be("isabet",{vol:0.5,konum:i,oran:0.8}),i.cekirdekCan<=0)Lf()}dl(),gi()}function Lf(){let e=_.boss;_.puan+=5000;let t=150+50*(_.sonsuz?_.sonsuzSeviye:_.bolumNo);for(let i=0;i<10;i++)ul(e.x*0.3+Z(-3,3),e.y*0.3+Z(-2,2),-20-i*3,t/10);for(let i=0;i<8;i++)setTimeout(()=>{if(!_)return;sr(e.x+Z(-5,5),e.y+Z(-4,4),e.z+Z(-2,2),7,i%2?e.tanim.isik:16777215,90),be("patlama_buyuk",{vol:0.8,konum:e})},i*180);setTimeout(()=>{if(!_)return;lr("#ffffff",1),be("patlama_boss",{vol:1}),_.sarsinti=1.2,ot.remove(e.grup)},1500);for(let i of ai.liste)if(i.aktif)ai.birak(i);for(let i of _.lazerler)i.t=99;if(_.boss=null,Ve("bossBar").style.display="none",We(e.tanim.ad+" yok edildi!",!0,!0),_.sonsuz)setTimeout(()=>{if(!_)return;_.sonsuzSeviye++,_.hiz=Math.min(1.8,1+_.sonsuzSeviye*0.08),_.sonsuzBossSayac=95,Bf(),Tn("SEVİYE "+_.sonsuzSeviye,"Daha hızlı!",2.5),We("Sonsuz mod seviye "+_.sonsuzSeviye+". Daha hızlı!",!0)},3200);else setTimeout(()=>Ff(),3600)}function Df(e){let t=_.boss;if(!t)return;if(t.t+=e,t.yenileniyor){if(t.yenilenmeSayac-=e,t.yenilenmeSayac<=0){for(let r of t.parcalar)t.grup.remove(r.grup);t.parcalar=du(t.grup,t.tanim,5,Math.PI/t.tanim.parca).map((r)=>({...r,can:t.parcaCan,max:t.parcaCan,olu:!1})),t.tanim=Object.assign({},t.tanim,{hiz:t.tanim.hiz*1.15}),t.yenileniyor=!1,sr(t.x,t.y,t.z+3,6,t.tanim.isik,50),dl()}}let i=t.grup;if(!t.hazir){if(t.z+=28*e,t.z>=-42)t.z=-42,t.hazir=!0}else{let r=t.tanim.hiz*(t.faz===2?1.4:1);t.x=Math.sin(t.t*0.45*r)*4.5,t.y=1+Math.sin(t.t*0.7*r)*2}if(i.position.set(t.x,t.y,t.z),i.rotation.z+=e*(t.faz===2?0.9:0.35),i.userData.halka)i.userData.halka.rotation.x=Math.sin(t.t)*0.4;let n=i.userData.cekirdekParilti;if(n){let a=t.parcalar.every((s)=>s.olu)?6+Math.sin(t.t*10)*1.5:3;n.scale.set(a,a,1)}if(t.vurulduSayac>0)t.vurulduSayac-=e,i.scale.setScalar(Mn*(1+t.vurulduSayac*0.4));else i.scale.setScalar(Mn);if(!t.hazir)return;if(t.saldiriSayac-=e,t.saldiriSayac<=0){let r=t.tanim.saldirilar,a=r[t.saldiriNo%r.length];t.saldiriNo++,Uf(t,a),t.saldiriSayac=(t.faz===2?2.2:3)*_.z.saldiriBekle}}function Uf(e,t){let i=_.z.mermiHiz*0.9,n=e.tanim.isik,r=e.parcalar.filter((s)=>!s.olu).map((s)=>hs(e,s));if(!r.length){let s=new S;e.grup.userData.cekirdek.getWorldPosition(s),r.push(s)}let a=_.profil==="kucuk";if(t==="yayilim"){for(let s of r.slice(0,a?2:4))ns({x:s.x,y:s.y,z:s.z},void 0,void 0,i,n,a?3:5,1.8);be("dusman_ates",{vol:0.9,konum:e,oran:0.7})}else if(t==="nisan")for(let s=0;s<(a?2:4);s++)setTimeout(()=>{if(_&&_.boss===e)ns({x:e.x,y:e.y,z:e.z+3},void 0,void 0,i*1.3,16777215),be("dusman_ates",{vol:0.8,konum:e,oran:1.3})},s*260);else if(t==="halka"){let s=a?10:16;for(let o=0;o<s;o++){let c=o/s*Math.PI*2+e.t;hl({x:e.x,y:e.y,z:e.z+2},Math.cos(c)*4,Math.sin(c)*4,i*0.75)}be("dusman_ates",{vol:1,konum:e,oran:0.5})}else if(t==="kaya")for(let s=0;s<(a?3:5);s++)pi("kaya",e.x+Z(-6,6),e.y+Z(-3,3),e.z+3,{boy:Z(0.8,1.3),hizCarpan:1.5});else if(t==="cagir"){for(let s=0;s<(a?3:5);s++)pi(s%2?"dalga":"avci",e.x+Z(-5,5),e.y+Z(-3,3),e.z+3);be("boss_kukreme",{vol:0.6,oran:1.4})}else if(t==="lazer")_u(e)}function _u(e,t=!1){let i=_.gemi.x,n=_.gemi.y,r=Math.abs(e.z)+10,a=new Lt(0.15,0.15,r,8,1,!0),s=new fe(a,new Tt({color:t?5614335:16720452,transparent:!0,opacity:0.35,blending:Ht,depthWrite:!1}));s.rotation.x=Math.PI/2,s.position.set(i,n,e.z/2+5),lt.add(s);let o=(_.profil==="kucuk"?1.8:1.2)+(t?0.2:0);_.lazerler.push({mesh:s,x:i,y:n,t:0,uyari:o,sure:t?0.35:1,ses:!1,simsek:t}),be("lazer_uyari",{vol:0.9,konum:{x:i,y:n,z:-10},oran:t?1.3:1}),We(t?"Şimşek! Kaç!":"Lazer! Kaç!",!0)}function Nf(e){for(let t=_.lazerler.length-1;t>=0;t--){let i=_.lazerler[t];if(i.t+=e,i.t<i.uyari)i.mesh.material.opacity=0.25+0.25*Math.sin(i.t*30);else if(i.t<i.uyari+i.sure){if(!i.ses){if(i.ses=!0,be(i.simsek?"simsek":"lazer_isin",{vol:1,konum:{x:i.x,y:i.y,z:-10}}),i.mesh.scale.set(7,1,7),i.mesh.material.opacity=0.85,i.mesh.material.color.set(i.simsek?14544639:16746666),i.simsek)lr("#aaccff",0.35)}let n=i.x-_.gemi.x,r=i.y-_.gemi.y;if(n*n+r*r<1.5625)cs();if(Math.random()<0.5)si(i.x+Z(-0.5,0.5),i.y+Z(-0.5,0.5),Z(-40,0),2,16737928,4,0.3)}else lt.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),_.lazerler.splice(t,1)}}function Of(e){let t=_;if(t.t+=e,t.sonsuz){if(t.sonsuzBossSayac-=e,!t.boss&&t.sonsuzBossSayac<=0){let r=Object.keys(uu);Yh(r[(t.sonsuzSeviye-1)%r.length])}}else if(Ve("ilerlemeDolu").style.width=Math.min(100,100*t.t/t.b.sure).toFixed(1)+"%",!t.bossGeldi&&t.t>=t.b.sure)t.bossGeldi=!0,Yh(t.b.boss);let i=!!t.boss,n=t.b.siklik*t.z.siklik*(t.sonsuz?Math.max(0.45,1-t.sonsuzSeviye*0.07):1);if(!i){if(t.dogmaSayac-=e,t.dogmaSayac<=0)t.dogmaSayac=n*Z(0.7,1.3),_f();if(t.dizilisSayac-=e,t.dizilisSayac<=0)t.dizilisSayac=Z(11,16)*t.z.siklik,Mf();if(t.kutuSayac-=e,t.kutuSayac<=0)t.kutuSayac=Z(20,28),gu(Z(-5,5),Z(-3,3),-170);let r=!t.sonsuz&&t.t>t.b.sure-9;if(t.b.duvar&&!r){if(t.duvarSayac-=e,t.duvarSayac<=0)t.duvarSayac=t.b.duvar*Z(0.85,1.2)*(t.profil==="kucuk"?1.3:1),Rf()}if(t.b.simsek&&!r){if(t.simsekSayac-=e,t.simsekSayac<=0)t.simsekSayac=t.b.simsek*Z(0.8,1.3)*(t.profil==="kucuk"?1.4:1),_u({z:-120},!0)}}}function Bf(){let e=Sn[(_.sonsuzSeviye-1)%Sn.length],t=_.sonsuzSeviye,i={avci:3,dalga:3,tank:1+t*0.3,kamikaze:2,mayin:2,kaya:2};if(t>=2)Object.assign(i,{bolucu:2,isinlanan:1.5});if(t>=3)Object.assign(i,{keskin:1.5,yuva:0.8});_.b=Object.assign({},e,{turler:i,duvar:t>=2?18:0,simsek:t>=3?11:0,ipucu:""}),cl(_.b),En(e.muzik),gi()}function Mu(){for(let e of _.altinlar)_.kazanilan+=e.deger,ot.remove(e.grup);_.altinlar=[]}function Ff(){if(!_||_.bitti)return;_.bitti=!0,as(),au(),be("bolum_bitti",{vol:1}),Mu();let e=Ee[_.profil],t=_.bolumNo,i=t+1;if(i>e.acik)e.acik=Math.min(i,rr+1);if(_.puan>e.rekor)e.rekor=_.puan;let n=_.vurulma===0?3:_.vurulma<=2?2:1,r=e.yildiz[t]||0;if(n>r)e.yildiz[t]=n;let a=100*t+50*n,s=_.kazanilan+a;e.altin+=s,Pi(),setTimeout(()=>be("yildiz",{vol:0.9}),1200);let o="★".repeat(n)+"☆".repeat(3-n),c=t>=rr,l=_.puan,h=_.profil,d="Puan "+l+" · Düşman "+_.oldurulen+" · Altın +"+s+" (toplam "+e.altin+")",u="Bu bölümde "+_.kazanilan+" altın topladın, "+a+" altın da ödül kazandın. Toplam "+e.altin+" altının var.";if(c)We("Tebrikler! Otuz bölümün hepsini bitirdin ve Kozmik İmparator'u yendin! Bütün evren kurtuldu! "+n+" yıldız. "+u+" Sonsuz mod açıldı.",!0,!0),zi("EVREN KURTULDU! "+o,d,[{ad:"Sonsuz moda başla",yap:()=>fi(h,1,!0)},{ad:()=>"Hangar · "+Ee[h].altin+" altın",yap:()=>Wr(h)},{ad:"Ana menü",yap:qt}],qt,!0);else{let p=t===10?" Birinci galaksi kurtuldu! Karanlık İmparator yenildi. Sonsuz mod açıldı. Şimdi ikinci galaksiye gidiyoruz!":t===20?" İkinci galaksi de kurtuldu! Gölge Kraliçe yenildi. Şimdi son galaksiye, evrenin kalbine gidiyoruz!":t===5||t===15||t===25?" Bu galaksinin yarısına geldin!":"";We("Bölüm tamamlandı! "+n+" yıldız."+p+" "+u,!0,!0),zi("BÖLÜM TAMAM! "+o,_.b.ad+" · "+d,[{ad:"Sonraki bölüm: "+Sn[i-1].ad,yap:()=>fi(h,i)},{ad:()=>"Hangar · "+Ee[h].altin+" altın",yap:()=>Wr(h,()=>fi(h,i),"Sonraki bölüme başla")},{ad:"Ana menü",yap:qt}],qt,!0)}}function Hf(){if(_.bitti=!0,as(),au(),ut.visible=!1,_.sarsinti=1,setTimeout(()=>be("oyun_bitti",{vol:1}),700),Mu(),_.sonsuz&&_.puan>Ee.sonsuzRekor)Ee.sonsuzRekor=_.puan;let e=Ee[_.profil];if(_.puan>e.rekor)e.rekor=_.puan;e.altin+=_.kazanilan,Pi();let t=_.profil,i=_.bolumNo,n=_.sonsuz,r=_.puan,a=_.kazanilan;setTimeout(()=>{We("Oyun bitti. Puanın "+r+". Topladığın "+a+" altın kasana kondu, toplam "+Ee[t].altin+" altının var. Hangarda gemini güçlendirip tekrar deneyebilirsin!",!0,!0),zi("OYUN BİTTİ","Puan: "+r+" · Altın +"+a+(n?" · Rekor: "+Ee.sonsuzRekor:""),[{ad:"Tekrar dene",yap:()=>fi(t,i,n)},{ad:()=>"Hangar · "+Ee[t].altin+" altın",yap:()=>Wr(t,()=>fi(t,i,n),"Tekrar dene")},{ad:"Ana menü",yap:qt}],qt,!0)},1800)}var Za=8,Ka=4.6;function Gf(e){let t=_.gemi,i=70*_.gemiHiz,n=(_.profil==="kucuk"?11:13)*_.gemiHiz,r=8,a=0,s=0;if(Yt.sol)a-=1;if(Yt.sag)a+=1;if(Yt.yukari)s+=1;if(Yt.asagi)s-=1;if(t.vx+=a*i*e,t.vy+=s*i*e,!a)t.vx-=t.vx*Math.min(1,8*e);if(!s)t.vy-=t.vy*Math.min(1,8*e);if(t.vx=ir(t.vx,-n,n),t.vy=ir(t.vy,-n,n),t.x+=t.vx*e,t.y+=t.vy*e,t.x<-Za||t.x>Za)t.x=ir(t.x,-Za,Za),t.vx=0;if(t.y<-Ka||t.y>Ka)t.y=ir(t.y,-Ka,Ka),t.vy=0;if(ut.position.set(t.x,t.y,0),ut.rotation.z=-t.vx*0.045,ut.rotation.x=t.vy*0.03,t.dokunulmaz>0)t.dokunulmaz-=e,ut.visible=Math.floor(t.dokunulmaz*12)%2===0;else ut.visible=!0;if(t.kalkan>0){if(t.kalkan-=e,t.kalkan<=0)We("Kalkan bitti.",!1)}let o=ut.userData.kalkan;if(o.visible=t.kalkan>0,o.visible)o.rotation.y+=e*1.5,o.material.opacity=0.2+0.12*Math.sin(performance.now()/120)+(t.kalkan<3?0.15*Math.sin(performance.now()/50):0);let c=0.45+Math.random()*0.25;for(let l of ut.userData.alevler)l.scale.set(c,c,1);if(ut.visible){let l=ut.userData.izRenk||4175615;for(let h of ut.userData.alevler)if(h.getWorldPosition(xn),jh(xn.x,xn.y,xn.z+0.15,l),Math.random()<0.5)jh(xn.x,xn.y,xn.z+0.35,l)}if(ce.motor&&ce.motor.kaynak.playbackRate)ce.motor.kaynak.playbackRate.value=1+Math.hypot(t.vx,t.vy)*0.015}function Vf(e){let t=_?_.gemi:{x:0,y:0},i=t.x*0.6,n=t.y*0.5+2.2;jt.position.x+=(i-jt.position.x)*Math.min(1,4*e),jt.position.y+=(n-jt.position.y)*Math.min(1,4*e),jt.position.z=9.5;let r=0,a=0;if(_&&_.sarsinti>0){_.sarsinti-=e;let s=_.sarsinti*0.6;r=Z(-s,s),a=Z(-s,s)}jt.position.x+=r,jt.position.y+=a,jt.lookAt(t.x*0.35,t.y*0.3,-30)}function Kh(e,t){for(let n=0;n<ol;n++)if(Ci[n*3+2]+=t*e,Ci[n*3+2]>10)Ci[n*3+2]-=230,Ci[n*3]=Z(-70,70),Ci[n*3+1]=Z(-45,45);ll.attributes.position.needsUpdate=!0;let i=Math.min(6,t*0.06);for(let n=0;n<os;n++){let r=Ii[n*6+2]+t*1.6*e;if(r>0){lu(n,Z(-200,-150));continue}Ii[n*6+2]=r,Ii[n*6+5]=r-i}ls.attributes.position.needsUpdate=!0,ki.rotation.z+=e*0.005}function Wf(e){if(_.yakinUyari-=e,_.yakinUyari>0)return;let t=_.gemi;for(let i of ai.liste){if(!i.aktif||i.z<-14||i.z>-2)continue;let n=i.x-t.x,r=i.y-t.y;if(n*n+r*r<2){if(_.yakinUyari=0.35,!ce.ac||!Ee.efekt)return;let a=rl({x:i.x,y:i.y,z:-3});Ue(a,1800,0.05,"square",0.12);return}}}function Xf(){if(!_)return;let e=_.can+" can, "+_.bomba+" bomba, puan "+_.puan+", "+_.kazanilan+" altın. ",t=_.duvarlar.find((i)=>i.z<0);if(t)e+="Duvar boşluğu "+vu(t.hx-_.gemi.x,t.hy-_.gemi.y)+". ";if(e+="Silah: "+(_.silah==="tek"?"tek atış":Fr[_.silah].ad)+(_.silahSeviye>1?", güçlü":"")+". ",_.fuze>0)e+="Füze "+Math.ceil(_.fuze)+" saniye. ";if(_.gemi.kalkan>0)e+="Kalkan "+Math.ceil(_.gemi.kalkan)+" saniye. ";if(_.boss)e+=_.boss.tanim.ad+" canı yüzde "+Math.round(100*yu(_.boss)/_.boss.toplamMax)+".";else if(!_.sonsuz)e+="Bölümün yüzde "+Math.min(100,Math.round(100*_.t/_.b.sure))+" kadarı geçildi.";We(e,!0,!0)}var Qh=null;function Tn(e,t,i=2,n=!1){let r=Ve("mesaj"),a=Ve("altMesaj");r.textContent=e,r.style.display="block",r.style.fontSize=n?"6vh":"8vh",a.textContent=t||"",a.style.display=t?"block":"none",clearTimeout(Qh),Qh=setTimeout(()=>{r.style.display="none",a.style.display="none"},i*1000)}var Br=0;function lr(e,t){let i=Ve("flas");i.style.background=e,Br=t,i.style.opacity=t}function gi(){if(!_)return;Ve("canlar").textContent="♥".repeat(Math.max(0,Math.min(_.can,10)))+(_.can>10?" ×"+_.can:""),Ve("bombalar").textContent="Bomba "+"●".repeat(Math.min(_.bomba,9));let e=_.silah==="tek"?"Tek atış":Fr[_.silah].ad+(_.silahSeviye>1?" +":"");if(_.fuze>0)e+=" · Füze";if(_.gemi.kalkan>0)e+=" · Kalkan";Ve("silah").textContent=e,Ve("puan").textContent=_.puan.toLocaleString("tr-TR")+" · "+_.kazanilan+" altın",Ve("bolumAd").textContent=_.sonsuz?"Sonsuz · Seviye "+_.sonsuzSeviye:"Bölüm "+_.bolumNo+" · "+_.b.ad}var mi=[],Yi=0,tl=null;function cr(){return Ve("menu").classList.contains("goster")}function Vr(e){return typeof e.ad==="function"?e.ad():e.ad}function zi(e,t,i,n,r){if(mi=i,Yi=0,tl=n||null,Ve("menuBaslik").textContent=e,Ve("menuAlt").textContent=t||"",Zi(),Ve("menu").classList.add("goster"),Ve("hud").style.display="none",Ve("ilerleme").style.display="none",Ve("bossBar").style.display="none",!r)We(e+". "+(t?t+". ":"")+Vr(mi[0]),!0,!0);else setTimeout(()=>We(Vr(mi[0]),!1,!0),2600)}var tr=6;function Zi(){let e=Ve("menuListe");e.innerHTML="";let t=mi.length,i=0,n=t;if(t>tr)i=Math.max(0,Math.min(t-tr,Yi-Math.floor(tr/2))),n=i+tr;let r=(a)=>{let s=document.createElement("div");s.className="menuOk",s.textContent=a,e.appendChild(s)};if(t>tr)r(i>0?"▲ "+i+" seçenek daha":" ");for(let a=i;a<n;a++){let s=document.createElement("div");s.className="secenek"+(a===Yi?" secili":""),s.textContent=Vr(mi[a]),e.appendChild(s)}if(t>tr)r(n<t?"▼ "+(t-n)+" seçenek daha":" ")}function bu(){Ve("menu").classList.remove("goster")}function $h(e){Yi=(Yi+e+mi.length)%mi.length,be("menu_sec",{vol:0.6}),Zi();let t=mi[Yi];We(Vr(t)+(t.aciklama?". "+t.aciklama:""),!0,!0)}function jf(){let e=mi[Yi];if(!e)return;be("menu_tamam",{vol:0.7}),e.yap()}function qt(){mu(),as(),_=null,or="menu",ut.visible=!1,cl(Sn[4]),En("muzik_menu");let e=Ee.kucuk.acik>Wo||Ee.buyuk.acik>Wo,t=[{ad:()=>"Küçük pilot · 5 yaş · "+Jh("kucuk"),yap:()=>il("kucuk")},{ad:()=>"Büyük pilot · 8 yaş · "+Jh("buyuk"),yap:()=>il("buyuk")}];if(e)t.push({ad:()=>"Sonsuz mod · Rekor "+Ee.sonsuzRekor,yap:()=>fi(Ee.buyuk.acik>Wo?"buyuk":"kucuk",1,!0)});t.push({ad:"Nasıl oynanır?",yap:$f},{ad:()=>"Sesli anlatım: "+(Ee.anlatim?"Açık":"Kapalı"),yap:()=>{Ee.anlatim=!Ee.anlatim,Pi(),Zi(),We("Sesli anlatım "+(Ee.anlatim?"açık":"kapalı"),!0,!0)}},{ad:()=>"Ses efektleri: "+(Ee.efekt?"Açık":"Kapalı"),yap:()=>{Ee.efekt=!Ee.efekt,Pi(),Wh(),Zi(),We("Ses efektleri "+(Ee.efekt?"açık":"kapalı"),!0,!0)}},{ad:()=>"Müzik: "+(Ee.muzik?"Açık":"Kapalı"),yap:()=>{Ee.muzik=!Ee.muzik,Pi(),Wh(),Zi(),We("Müzik "+(Ee.muzik?"açık":"kapalı"),!0,!0)}}),zi("YILDIZ AKINCISI","Galaksiyi istilacılardan kurtar!",t,()=>jp({cik:!0}))}function Jh(e){let t=Ee[e].acik;return(t>rr?"Hepsi bitti":"Bölüm "+t)+" · "+Ee[e].altin+" altın"}function qf(e){return e?"★".repeat(e)+"☆".repeat(3-e):"yıldız yok"}function Yf(e){return Object.values(Ee[e].yildiz).reduce((t,i)=>t+i,0)}function il(e){En("muzik_menu");let t=Ee[e],i=Math.min(t.acik,rr),n=[];n.push({ad:"Devam: Bölüm "+i+" · "+Sn[i-1].ad,yap:()=>fi(e,i)}),n.push({ad:()=>"Hangar · "+Ee[e].altin+" altın",aciklama:"Altınlarla gemini geliştir ve yeni gemiler al.",yap:()=>Wr(e)});for(let r=i;r>=1;r--){if(r===i&&t.acik<=rr)continue;n.push({ad:"Bölüm "+r+" · "+Sn[r-1].ad+" · "+qf(t.yildiz[r]||0),yap:()=>fi(e,r)})}n.push({ad:"Geri",yap:qt}),zi(e==="kucuk"?"KÜÇÜK PİLOT":"BÜYÜK PİLOT","Gemi: "+Ki[t.gemi].ad+" · Yıldız "+Yf(e)+"/"+rr*3+" · Rekor "+t.rekor,n,qt)}function us(e){return"Kasada "+Ee[e].altin+" altın · Gemi: "+Ki[Ee[e].gemi].ad}function Wr(e,t,i){En("muzik_hangar");let n=()=>il(e),r=[];if(t)r.push({ad:i,yap:t});for(let a of Vp)r.push({ad:()=>{let s=nl(e,a.id),o=a.fiyat.length;return a.ad+" · seviye "+s+"/"+o+" · "+(s>=o?"en üst seviye":a.fiyat[s]+" altın")},aciklama:a.aciklama,yap:()=>Zf(e,a)});r.push({ad:"Gemiler",aciklama:"Yeni gemi satın al ya da sahip olduğun gemiyi seç.",yap:()=>Kf(e,t,i)}),r.push({ad:"Geri",yap:n}),zi("HANGAR · "+(e==="kucuk"?"KÜÇÜK PİLOT":"BÜYÜK PİLOT"),us(e),r,n)}function Zf(e,t){let i=Ee[e],n=nl(e,t.id),r=t.fiyat.length;if(n>=r){be("yetersiz",{vol:0.7}),We(t.ad+" zaten en üst seviyede.",!0,!0);return}let a=t.fiyat[n];if(i.altin<a){be("yetersiz",{vol:0.8}),We("Yeterli altın yok. "+(a-i.altin)+" altın daha gerekli.",!0,!0);return}i.altin-=a,i.gelisim[t.id]=n+1,Pi(),be("satin_al",{vol:0.9}),lr("#ffd23a",0.3),Ve("menuAlt").textContent=us(e),Zi(),We(t.ad+" seviye "+(n+1)+" oldu! Kalan altın "+i.altin+".",!0,!0)}function Kf(e,t,i){let n=()=>Wr(e,t,i),r=Gp.map((a)=>{let s=Ki[a];return{ad:()=>{let o=Ee[e],c=o.gemi===a?"seçili":o.gemiler.includes(a)?"sende var, seçmek için Tamam":s.fiyat+" altın";return s.ad+" · "+c},aciklama:s.aciklama,yap:()=>Qf(e,a)}});r.push({ad:"Geri",yap:n}),zi("GEMİLER",us(e),r,n)}function Qf(e,t){let i=Ee[e],n=Ki[t];if(!i.gemiler.includes(t)){if(i.altin<n.fiyat){be("yetersiz",{vol:0.8}),We("Yeterli altın yok. "+(n.fiyat-i.altin)+" altın daha gerekli.",!0,!0);return}i.altin-=n.fiyat,i.gemiler.push(t),be("satin_al",{vol:0.9}),lr("#ffd23a",0.3),i.gemi=t,Pi(),We(n.ad+" gemisini aldın ve seçtin! Kalan altın "+i.altin+".",!0,!0)}else i.gemi=t,Pi(),be("menu_tamam",{vol:0.7}),We(n.ad+" seçildi.",!0,!0);Ve("menuAlt").textContent=us(e),Zi()}function $f(){zi("NASIL OYNANIR?","Yön tuşlarıyla gemini yukarı, aşağı, sağa ve sola sür. Ateş kendiliğinden yapılır. "+"Renkli kutuları topla: sarı çift atış, yeşil yayılan atış, kırmızı güdümlü füze, mavi kalkan, pembe ek can, beyaz bomba. "+"Düşmanlardan altın düşer; altınlarla hangarda gemini geliştir ve yeni gemiler al. Ölsen bile topladığın altınlar kaybolmaz. "+"Ortadaki Tamam tuşu bomba atar ve ekranı temizler. 1 tuşu durumunu söyler. 0 tuşu sesli anlatımı kapatır ya da açar. Geri tuşu oyunu durdurur. "+"Bazı bölümlerde dev duvarlar gelir: boşluğun yeri söylenir, boşluktan zil sesi gelir; boşluğun içindeyken zil inceleşir. "+"Her bölümün sonunda dev bir düşman gelir: önce çevresindeki topları, sonra ortadaki parlayan çekirdeği vur. Üç galakside otuz bölüm var.",[{ad:"Anladım",yap:qt}],qt)}function Su(){if(!_||_.bitti)return;_.durdu=!0,as(),zi("DURAKLATILDI",(_.sonsuz?"Sonsuz mod":"Bölüm "+_.bolumNo)+" · Puan "+_.puan,[{ad:"Devam et",yap:eu},{ad:"Bölümü baştan başlat",yap:()=>fi(_.profil,_.bolumNo,_.sonsuz)},{ad:"Ana menü",yap:qt}],eu)}function eu(){if(!_)return;if(bu(),_.durdu=!1,Ve("hud").style.display="flex",_.boss)Ve("bossBar").style.display="block";else if(!_.sonsuz)Ve("ilerleme").style.display="block";al(),We("Devam",!0,!0)}window.geri=()=>{if(ru(),cr()){if(tl)be("menu_sec"),tl();return}if(or==="oyun")Su()};document.addEventListener("visibilitychange",()=>{if(document.hidden&&_&&!_.bitti&&!_.durdu&&!cr())Su()});var Yt={sol:!1,sag:!1,yukari:!1,asagi:!1},Tu={sol:0,sag:0,yukari:0,asagi:0};function Eu(e){let{key:t,keyCode:i}=e;if(t==="ArrowUp"||i===38||i===19)return"yukari";if(t==="ArrowDown"||i===40||i===20)return"asagi";if(t==="ArrowLeft"||i===37||i===21)return"sol";if(t==="ArrowRight"||i===39||i===22)return"sag";if(t==="Enter"||t===" "||i===13||i===23||i===66)return"tamam";if(t==="Escape"||t==="Backspace"||t==="GoBack"||i===27||i===8)return"geri";if(/^[0-9]$/.test(t))return"r"+t;if(i>=48&&i<=57)return"r"+(i-48);if(i>=96&&i<=105)return"r"+(i-96);return null}document.addEventListener("keydown",(e)=>{let t=Eu(e);if(!t)return;if(e.preventDefault(),ru(),t==="geri"){if(!e.repeat)window.geri();return}if(t==="r0"){if(!e.repeat)Xp();return}if(cr()){if(e.repeat&&t==="tamam")return;if(t==="yukari"||t==="sol")$h(-1);else if(t==="asagi"||t==="sag")$h(1);else if(t==="tamam")jf();return}if(or!=="oyun"||!_||_.bitti)return;if(t in Yt){Yt[t]=!0,Tu[t]=performance.now();return}if(t==="tamam"){if(!e.repeat)zf();return}if(t==="r1")Xf()},!0);document.addEventListener("keyup",(e)=>{let t=Eu(e);if(t&&t in Yt)Yt[t]=!1},!0);function Jf(){let e=performance.now();for(let t in Yt)if(Yt[t]&&e-Tu[t]>900)Yt[t]=!1}var tu=performance.now(),jo=0,qo=0,Yo=0;function wu(e){if(_&&or==="oyun"&&!_.durdu&&!cr()){if(!_.bitti)Jf(),Gf(e),bf(e),Of(e),Tf(e),If(e),Af(e),kf(e),Df(e),Nf(e),Wf(e);if(_)Sf(e);Kh(e,_?60*_.hiz:30)}else Kh(e,18);mf(e);for(let t of is.liste){if(!t.aktif)continue;t.t+=e;let i=t.t/t.sure,n=t.boy*(0.3+i*1.4);if(t.nesne.scale.set(n,n,1),t.nesne.material.opacity=Math.max(0,1-i),i>=1)is.birak(t)}for(let t of Qo.liste){if(!t.aktif)continue;t.t+=e;let i=t.t/t.sure,n=t.boy*(0.4+Math.sqrt(i)*2.6);if(t.nesne.scale.set(n,n,1),t.nesne.material.opacity=Math.max(0,1-i)*0.45,i>=1)Qo.birak(t)}if(Br>0)Br=Math.max(0,Br-e*2.5),Ve("flas").style.opacity=Br;Vf(e)}function em(e){if(!_)return;if(jo+=e,qo++,Yo+=e,Yo<4)return;let t=qo/jo;if(jo=0,qo=0,Yo=0,t<42&&bn){bn=!1;return}if(t<38&&Qa>0.55)Qa=Math.max(0.55,Qa-0.15),ts=Math.max(0.4,ts-0.2),sl()}function Au(e){let t=Math.min(0.05,Math.max(0,(e-tu)/1000));tu=e,wu(t),em(t),su(t),requestAnimationFrame(Au)}window.__oyun=()=>_;window.__ekran=()=>or;window.__ilerle=(e,t)=>{if(wu(e),t)su(e)};window.__parlama=(e)=>{if(e!==void 0)bn=e;return bn};window.__tus=Yt;window.__baslat=(e,t,i)=>fi(e,t,i);window.__kayit=()=>Ee;window.__bossHedefi=()=>xu();window.__menu=()=>({baslik:Ve("menuBaslik").textContent,alt:Ve("menuAlt").textContent,ogeler:mi.map(Vr),no:Yi,acik:cr()});Ve("yukleniyor").style.display="none";qt();requestAnimationFrame(Au);})();
