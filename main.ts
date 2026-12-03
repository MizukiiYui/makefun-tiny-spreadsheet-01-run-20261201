import s from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e1='#VALUE!',e2='#NUM!',e3='#DIV/0!',e4='#N/A',e5='#REF!',e6='#NAME?',e7='#CIRC!';
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z]\d+(?::[A-Z]\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=x=>[x.charCodeAt(0)-64,+x.slice(1)];
function Q(s){const t=[];let m,i=0;T.lastIndex=0;while(m=T.exec(s))t.push(m);
const o=v=>t[i]?.[5]===v,q=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const e=t[i++];
if(e[1])return['l',+e[1]];
if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const[g,h=g]=e[3].split(':').map(at);return['g',[Math.min(g[0],h[0]),Math.min(g[1],h[1]),Math.max(g[0],h[0]),Math.max(g[1],h[1])],g===h]}
if(e[4]){const w=e[4].toUpperCase(),A=[];if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['x',w];
for(i++;!o(')');o(',')&&i++)A.push(k());i++;return['f',w,A]}
const v=k();i++;return v};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:r();
const z=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const k=q(q(q(q(q(z,'^'),'*/'),'+-'),'&'),'<><=>=');
return k()}
const E=e=>({e}),Y=v=>v?.e,G=x=>isFinite(x)?x:E(e2);
function W(t){
let cells=new Map(),order=[],C=0;
for(const l of t.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=at(ref),x={};
if(s[0]==='='){x.a=Q(s.slice(1).replaceAll('$',''));order.push([ref,c,r])}else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(+s==s?+s:s);
cells.set(r*32+c,x)}
const V=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;
if(x.b){C=1;return E(e7)}if(x.v==null){x.b=1;const s=C;C=0;const v=ev(x.a);x.v=C?E(e7):v??0;C=s||C;x.b=0}return x.v};
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(Y(v))return v;if(typeof v==='boolean')return+v;
const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?(m[2]?+m[1]/100:+m[1]):E(e1)};
const S=v=>typeof v==='string'?v:v===null?'':Y(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>{if(typeof v==='boolean')return v;if(Y(v))return v;if(v===null)return false;if(typeof v==='number')return!!v;
return({TRUE:true,FALSE:false})[v.toUpperCase()]??E(e1)};
const Z=a=>{const x=N(ev(a));return Y(x)?x:x-x%1};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const w=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const ord=(a,b)=>{if(a==null)a=w(b);if(b==null)b=w(a);
const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
const x=+a,y=+b;return x<y?-1:x>y?1:0};
const rt=n=>n[0]==='g'?n[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rt(n);
if(q){for(const v of al(q)){if(Y(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(n));if(Y(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let j=-1;
for(let k=0;k<l.length;k++){const x=l[k];
if(x==null||Y(x)||rk(x)!==rk(v))continue;const o=ord(x,v);
if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)j=k;else break}
return j};
const sd=(a,l)=>{if(!a.length||a.length>2)return E(e1);const t=S(ev(a[0]));if(Y(t))return t;
const n=a.length===2?Z(a[1]):1;if(Y(n))return n;if(n<0)return E(e1);
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!==1)return E(e1);let n=N(ev(a[0]));if(Y(n))return n;
n-=n%1;if(n<61||n>2958465)return E(e2);return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k]};
const ex=(a,h)=>{const x=ns(a);if(Y(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const sm=a=>{const x=ns(a);if(Y(x))return x;let s=0;for(const y of x)s+=y;return[s,x.length]};
const F={
SUM:a=>{const r=sm(a);return Y(r)?r:G(r[0])},
AVERAGE:a=>{const r=sm(a);return Y(r)?r:r[1]?G(r[0]/r[1]):E(e3)},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rt(x);
if(q){for(const v of al(q))if(typeof v==='number')n++;continue}
const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean')n++;else if(typeof v==='string'&&!Y(N(v)))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return E(e1);const c=B(ev(a[0]));if(Y(c))return c;
return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(e1);const v=ev(a[0]);if(Y(v))return v;if(v===null)return E(e4);
const q=rt(a[1]);if(!q)return E(e1);const col=Z(a[2]);if(Y(col))return col;
const ap=a.length===4?B(ev(a[3])):true;if(Y(ap))return ap;
if(col<1)return E(e1);if(col>q[2]-q[0]+1)return E(e5);
const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return E(e4);
return V(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E(e1);const q=rt(a[0]);if(!q)return E(e1);
let r=Z(a[1]);if(Y(r))return r;let c=1;
if(a.length===3){c=Z(a[2]);if(Y(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return E(e1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(e5);
return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E(e1);const v=ev(a[0]);if(Y(v))return v;if(v===null)return E(e4);
const q=rt(a[1]);if(!q)return E(e1);let t=1;
if(a.length===3){t=Z(a[2]);if(Y(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return E(e4);
const k=lk(v,al(q),t);return k<0?E(e4):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rt(n);
for(const v of q?al(q):[ev(n)]){const t=S(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return E(e1);const t=S(ev(a[0]));return Y(t)?t:t.length},
DATE:a=>{if(a.length!==3)return E(e1);const p=[];
for(const n of a){const x=Z(n);if(Y(x))return x;p.push(x)}
const[y,m,d]=p;if(y<1900||y>9999)return E(e2);
const s=Date.UTC(y,m-1,d)/864e5+25569;
return s<61||s>2958465?E(e2):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{
if(o==='&'){const s=S(a);if(Y(s))return s;const t=S(b);return Y(t)?t:s+t}
if('<><=>='.includes(o)){if(Y(a))return a;if(Y(b))return b;
const x=ord(a,b);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}
const x=N(a);if(Y(x))return x;const y=N(b);if(Y(y))return y;
if(o==='/')return y===0?E(e3):G(x/y);
if(o==='^'){if(x===0&&y===0)return E(e2);if(x===0&&y<0)return E(e3);const p=x**y;return isNaN(p)?E(e2):G(p)}
return G(o==='+'?x+y:o==='-'?x-y:x*y)};
function ev(n){const[k,a,b,c]=n;
if(k==='l')return a;
if(k==='g')return b?V(a[0],a[1]):E(e1);
if(k==='x')return E(e6);
if(k==='n'){const v=ev(b);if(a==='+')return v;const x=N(v);return Y(x)?x:-x}
if(k==='p'){const x=N(ev(a));return Y(x)?x:x/100}
if(k==='f'){const g=F[a];return g?g(b):E(e6)}
return bn(a,ev(b),ev(c))}
const fmt=v=>Y(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(v||0);
return order.map(([ref,c,r])=>`${ref}\t${fmt(V(c,r))}\n`).join('')}
for(const id of s.readdirSync(I).sort()){const p=O+'/'+id;s.mkdirSync(p,{recursive:true});s.writeFileSync(p+'/values.txt',W(s.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
