import{c as l}from"./proxy-DwHqr1aR.js";/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M12 22V8",key:"qkxhtm"}],["path",{d:"M5 12H2a10 10 0 0 0 20 0h-3",key:"1hv3nh"}],["circle",{cx:"12",cy:"5",r:"3",key:"rqqgnr"}]],$=l("anchor",k);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],P=l("book-open",D);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],x=l("navigation",v);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],I=l("play",T);function d(t,e,n,r,a){return{lat:t+(n-t)*a,lng:e+(r-e)*a}}function w(t,e=10){if(t.length<2)return t;const n=[];for(let r=0;r<t.length-1;r++){const a=t[r],i=t[r+1];n.push(a);for(let s=1;s<=e;s++){const c=s/(e+1),o=d(a.lat,a.lng,i.lat,i.lng,c),h=new Date(a.timestamp).getTime(),g=new Date(i.timestamp).getTime();const插值时间=h+(g-h)*c,n.push({id:-1,travel_id:a.travel_id,lat:o.lat,lng:o.lng,speed:a.speed,timestamp:new Date(插值时间).toISOString()})}}return n.push(t[t.length-1]),n}function M(t,e,n,r){const i=(n-t)*Math.PI/180,s=(r-e)*Math.PI/180,c=Math.sin(i/2)*Math.sin(i/2)+Math.cos(t*Math.PI/180)*Math.cos(n*Math.PI/180)*Math.sin(s/2)*Math.sin(s/2);return 6371e3*(2*Math.atan2(Math.sqrt(c),Math.sqrt(1-c)))}function f(t){if(t.length<2)return 0;let e=0;for(let n=1;n<t.length;n++)e+=M(t[n-1].lat,t[n-1].lng,t[n].lat,t[n].lng);return e}function L(t,e){if(t.length===0)return{lat:0,lng:0,distance:0,timestamp:""};if(t.length===1||e<=0)return{lat:t[0].lat,lng:t[0].lng,distance:0,timestamp:t[0].timestamp};if(e>=1){const s=t[t.length-1];return{lat:s.lat,lng:s.lng,distance:f(t),timestamp:s.timestamp}}const n=f(t),r=n*e;let a=0;for(let s=1;s<t.length;s++){const c=t[s-1],o=t[s],h=M(c.lat,c.lng,o.lat,o.lng);if(a+h>=r){const g=r-a,m=h>0?g/h:0,u=d(c.lat,c.lng,o.lat,o.lng,m),p=new Date(c.timestamp).getTime(),y=new Date(o.timestamp).getTime();return const插值时间=p+(y-p)*m,{lat:u.lat,lng:u.lng,distance:r,timestamp:new Date(插值时间).toISOString()}}a+=h}const i=t[t.length-1];return{lat:i.lat,lng:i.lng,distance:n,timestamp:i.timestamp}}function N(t){return t>=1e3?`${(t/1e3).toFixed(2)} km`:`${Math.round(t)} m`}function q(t){const e=Math.floor(t/1e3),n=Math.floor(e/3600),r=Math.floor(e%3600/60),a=e%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${a}s`:`${a}s`}export{$ as A,P as B,x as N,I as P,q as a,f as c,N as f,L as g,M as h,w as i};
