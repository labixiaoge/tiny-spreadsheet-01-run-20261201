import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>v&&typeof v.e=='string',M=Math;
const fin=x=>isFinite(x)?x:E('#NUM!');
const DS=(y,m,d)=>(Date.UTC(y,m-1,d)+2209161600000)/864e5;
const CD=n=>{const d=new Date(n*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{s=s.trim();const o=[];let a=0;TR.lastIndex=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;let k=1;while(m[k]===undefined)k++;o.push(k<3?[0,k===1?+m[1]:m[2].slice(1,-1).replaceAll('""','"')]:k===3?[1,m[3].replaceAll('$','')]:k===4?[2,m[4].toUpperCase()]:[3,m[5]]);}return o;};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let NM;
const parse=src=>{NM=[];
const t=tok(src);let i=0;
const is=v=>t[i]&&t[i][0]===3&&t[i][1]===v;
const ex=v=>{if(!is(v))throw 0;i++;};
const LV=['=<> < > <= >=','&','+-','*/','^'];
const pr=l=>{let a=l===4?pc():pr(l+1);while(t[i]&&t[i][0]===3&&LV[l].includes(t[i][1]))a=[5,t[i++][1],a,l===4?pc():pr(l+1)];return a;};
const prim=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]===0)return[0,x[1]];
if(x[0]===1){const p=x[1].split(':'),A=co(p[0]);if(p.length===1){const n=[1,A[0],A[1]];NM.push(n);return n;}const B=co(p[1]),n=[2,M.min(A[0],B[0]),M.min(A[1],B[1]),M.max(A[0],B[0]),M.max(A[1],B[1])];NM.push(n);return n;}
if(x[0]===2){if(is('(')){i++;const a=[];if(!is(')'))do{a.push(pr(0));}while(is(',')&&i++);ex(')');return[4,x[1],a];}if(x[1]==='TRUE'||x[1]==='FALSE')return[0,x[1]==='TRUE'];return[3,x[1]];}
if(x[1]==='('){const e=pr(0);ex(')');return e;}throw 0;};
const un=()=>is('-')||is('+')?[6,t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(is('%')){i++;a=[7,a];}return a;};
const r=pr(0);if(i<t.length)throw 0;return r;};
const con=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?Number(s):s;
let AT,FS,NF;
const sheet=text=>{
AT=[];FS=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=ct[0]==='=';
const x={c,r,f,a:f?parse(ct.slice(1)):null,v:f?undefined:con(ct),ref:rf};
if(f){x.i=FS.length;x.nm=NM;FS.push(x);}
AT[r*32+c]=x;}
NF=FS.length;
const dp=FS.map(x=>{const o=new Set();for(const g of x.nm){if(g[0]===1){const y=AT[g[2]*32+g[1]];if(y&&y.f)o.add(y.i);}else for(let j=0;j<NF;j++){const y=FS[j];if(y.c>=g[1]&&y.c<=g[3]&&y.r>=g[2]&&y.r<=g[4])o.add(j);}}return[...o];});
for(let i=0;i<NF;i++){const sn=new Set([i]),st=[...dp[i]];let f=0;while(st.length){const w=st.pop();if(w===i){f=1;break;}if(!sn.has(w)){sn.add(w);st.push(...dp[w]);}}if(f)FS[i].ci=1;}
return FS;};
const cv=(c,r)=>{const x=AT[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.ci)return E('#CIRC!');if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):E('#VALUE!');};
const tT=v=>{if(typeof v=='string')return v;if(v===null)return '';if(isE(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return Number(v.toPrecision(15))+'';};
const tB=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!');};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{
if(a===null)a=bl(b);
if(b===null)b=bl(a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0;}
return a<b?-1:a>b?1:0;};
const rO=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const cO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const x of a){const q=rO(x);for(const v of q?cO(q):[tN(ev(x))]){if(isE(v))return v;if(typeof v=='number')o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(!o)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>isE(v)?v:M.trunc(v);
const ag=(a,k)=>{const x=nums(a);if(isE(x))return x;let s=k===2?Infinity:k===3?-Infinity:0;for(const v of x)s=k<2?s+v:k===2?v<s?v:s:v>s?v:s;if(k===1)return x.length?fin(s/x.length):E('#DIV/0!');return k?x.length?s:0:fin(s);};
const sd=(a,l)=>{const t=tT(ev(a[0]));if(isE(t))return t;const n=a.length===2?wh(tN(ev(a[1]))):1;if(isE(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{let n=tN(ev(a[0]));if(isE(n))return n;n=M.floor(n);if(n<61||n>2958465)return E('#NUM!');return CD(n)[k];};
const F={
SUM:[0,99,a=>ag(a,0)],
AVERAGE:[0,99,a=>ag(a,1)],
MIN:[0,99,a=>ag(a,2)],
MAX:[0,99,a=>ag(a,3)],
COUNT:[0,99,a=>{let n=0;for(const x of a){const q=rO(x);if(q){for(const v of cO(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&NR.test(v))n++;}return n;}],
IF:[2,3,a=>{const c=tB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;}],
VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E('#N/A');const q=rO(a[1]);if(!q)return E('#VALUE!');const c=wh(tN(ev(a[2])));if(isE(c))return c;const p=a.length===4?tB(ev(a[3])):true;if(isE(p))return p;if(c<1)return E('#VALUE!');if(c>q[3]-q[1]+1)return E('#REF!');const k=lk(v,cO([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E('#N/A');return cv(q[1]+c-1,q[2]+k);}],
INDEX:[2,3,a=>{const q=rO(a[0]);if(!q)return E('#VALUE!');let r=wh(tN(ev(a[1])));if(isE(r))return r;let c=1;if(a.length===3){c=wh(tN(ev(a[2])));if(isE(c))return c;}else if(q[2]===q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return E('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return cv(q[1]+c-1,q[2]+r-1);}],
MATCH:[2,3,a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E('#N/A');const q=rO(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=wh(tN(ev(a[2])));if(isE(t))return t;t=M.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return E('#N/A');const k=lk(v,cO(q),t);return k<0?E('#N/A'):k+1;}],
CONCAT:[0,99,a=>{let s='';for(const x of a){const q=rO(x);for(const v of q?cO(q):[ev(x)]){const t=tT(v);if(isE(t))return t;s+=t;}}return s;}],
LEFT:[1,2,a=>sd(a,1)],
RIGHT:[1,2,a=>sd(a,0)],
LEN:[1,1,a=>{const t=tT(ev(a[0]));return isE(t)?t:t.length;}],
DATE:[3,3,a=>{const p=a.map(x=>wh(tN(ev(x))));for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=DS(y,m,d);return s<61||s>2958465||s!==s?E('#NUM!'):s;}],
YEAR:[1,1,a=>pt(a,0)],
MONTH:[1,1,a=>pt(a,1)],
DAY:[1,1,a=>pt(a,2)]};
const ev=n=>{const k=n[0];
if(k===0)return n[1];
if(k===1)return cv(n[1],n[2]);
if(k===2)return E('#VALUE!');
if(k===3)return E('#NAME?');
if(k===6){const v=ev(n[2]);if(n[1]==='+')return v;const x=tN(v);return isE(x)?x:x===0?0:-x;}
if(k===7){const x=tN(ev(n[1]));return isE(x)?x:x/100;}
if(k===4){const e=F[n[1]];if(!e||!e[2])return E('#NAME?');const a=n[2];if(a.length<e[0]||a.length>e[1])return E('#VALUE!');return e[2](a);}
return bn(n[1],ev(n[2]),ev(n[3]));};
const bn=(op,a,b)=>{
if(op==='&'){const s=tT(a);if(isE(s))return s;const t=tT(b);return isE(t)?t:s+t;}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){
if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=tN(a);if(isE(x))return x;const y=tN(b);if(isE(y))return y;
if(op==='/')return y===0?E('#DIV/0!'):fin(x/y);
if(op==='^'){if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');const p=M.pow(x,y);return p!==p?E('#NUM!'):fin(p);}
return fin(op==='+'?x+y:op==='-'?x-y:x*y);};
const fm=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
for(const id of fs.readdirSync(I)){
const w=sheet(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',w.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join(''));}
