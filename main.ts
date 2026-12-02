import fs from 'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),isE=v=>v&&typeof v.e=='string',M=Math;
const fin=x=>{if(!isFinite(x))throw E('#NUM!');return x;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const DS=(y,m,d)=>(Date.UTC(y,m-1,d)+2209161600000)/864e5;
const CD=n=>{const d=new Date(n*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];};
const NUM=/^-?\d+(\.\d+)?$/;
const con=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:NUM.test(s)?+s:s;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[+\-*/^%&=<>() ,:])|(.))/g;
const tok=s=>{s=s.trim();const o=[];let a=0;TR.lastIndex=0;while(a<s.length){const m=TR.exec(s);if(!m||m.index!==a)throw 0;a=TR.lastIndex;if(m[1]!==undefined)o.push([0,+m[1]]);else if(m[2]!==undefined)o.push([1,m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3]!==undefined)o.push([2,m[3].replace(/\$/g,'')]);else if(m[4]!==undefined)o.push([3,m[4]]);else throw 0;}return o;};
let NM;
const LV=['=<> < > <= >=','&','+-','*/','^'];
const parse=src=>{NM=[];const t=tok(src);let i=0;
const is=v=>t[i]&&t[i][0]===3&&t[i][1]===v;
const ex=v=>{if(!is(v))throw 0;i++;};
const prim=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]===0)return[0,x[1]];
if(x[0]===1)return[0,x[1]];
if(x[0]===2){const p=x[1].split(':'),A=co(p[0]);if(p.length===1){const n=[1,A[0],A[1]];NM.push(n);return n;}const B=co(p[1]),n=[2,M.min(A[0],B[0]),M.min(A[1],B[1]),M.max(A[0],B[0]),M.max(A[1],B[1])];NM.push(n);return n;}
if(x[0]===3&&x[1]==='('){const a=pr(0);ex(')');return a;}
if(x[0]===3&&/^[A-Za-z_]/.test(x[1])){
if(is('(')){const nm=x[1].toUpperCase();ex('(');const a=[];if(!is(')')){a.push(pr(0));while(is(',')){i++;a.push(pr(0));}}ex(')');return[4,nm,a];}
if(x[1]==='TRUE')return[0,true];if(x[1]==='FALSE')return[0,false];return[3,x[1]];}
throw 0;};
const un=()=>is('-')||is('+')?[6,t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(is('%')){i++;a=[7,a];}return a;};
const pr=l=>{let a=l===4?pc():pr(l+1);while(t[i]&&t[i][0]===3&&LV[l].includes(t[i][1]))a=[5,t[i++][1],a,l===4?pc():pr(l+1)];return a;};
const r=pr(0);if(i<t.length)throw 0;return r;};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let AT,FS;
const sheet=text=>{
AT=[];FS=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=ct[0]==='=';
const x={c,r,f,a:f?parse(ct.slice(1)):null,v:f?undefined:con(ct),ref:rf};
if(f){x.i=FS.length;x.nm=NM;FS.push(x);}
AT[r*32+c]=x;}
const dp=FS.map(x=>{const o=[];for(const g of x.nm){if(g[0]===1){const y=AT[g[2]*32+g[1]];if(y&&y.f)o.push(y.i);}else for(let j=0;j<FS.length;j++){const y=FS[j];if(y.c>=g[1]&&y.c<=g[3]&&y.r>=g[2]&&y.r<=g[4])o.push(j);}}return o;});
for(let i=0;i<FS.length;i++){const sn=new Set([i]),st=[...dp[i]];let f=0;while(st.length){const w=st.pop();if(w===i){f=1;break;}if(!sn.has(w)){sn.add(w);st.push(...dp[w]);}}if(f)FS[i].ci=1;}
return FS;};
const cv=(c,r)=>{const x=AT[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.ci)return E('#CIRC!');if(x.v!==undefined)return x.v;try{x.v=ev(x.a);}catch(e){x.v=e;}if(x.v===null)x.v=0;return x.v;};
const cvT=(c,r)=>{const v=cv(c,r);if(isE(v))throw v;return v;};
const tN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);if(!m)throw E('#VALUE!');return+m[1]/(m[2]?100:1);};
const tT=v=>{if(typeof v=='string')return v;if(v===null)return '';if(isE(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return Number(v.toPrecision(15))+'';};
const tB=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw E('#VALUE!');};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{a=a??bl(b);b=b??bl(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const rO=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const cO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const x of a){const q=rO(x);for(const v of q?cO(q):[tN(ev(x))]){if(isE(v))throw v;if(typeof v=='number')o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(!o)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>M.trunc(v);
const WH=(a,i)=>wh(tN(ev(a[i])));
const ag=(a,k)=>{const x=nums(a);let s=k===2?Infinity:k===3?-Infinity:0;for(const v of x)s=k<2?s+v:k===2?v<s?v:s:v>s?v:s;if(k===1){if(!x.length)throw E('#DIV/0!');return fin(s/x.length);}return k?x.length?s:0:fin(s);};
const sd=(a,l)=>{const t=tT(ev(a[0]));const n=a.length===2?WH(a,1):1;if(n<0)throw E('#VALUE!');return l?t.slice(0,n):t.slice(-n||1/0);};
const pt=(a,k)=>{const n=WH(a,0);if(n<61||n>2958465)throw E('#NUM!');return CD(n)[k];};
const F={
SUM:[0,99,a=>ag(a,0)],
AVERAGE:[0,99,a=>ag(a,1)],
MIN:[0,99,a=>ag(a,2)],
MAX:[0,99,a=>ag(a,3)],
COUNT:[0,99,a=>{let n=0;for(const x of a){const q=rO(x);if(q){for(const v of cO(q))if(typeof v=='number')n++;continue;}let v;try{v=ev(x);}catch(e){continue;}if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&NR.test(v))n++;}return n;}],
IF:[2,3,a=>{const c=tB(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;}],
VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(v===null)throw E('#N/A');const q=rO(a[1]);if(!q)throw E('#VALUE!');const c=WH(a,2);const p=a.length===4?tB(ev(a[3])):true;if(c<1)throw E('#VALUE!');if(c>q[3]-q[1]+1)throw E('#REF!');const k=lk(v,cO([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw E('#N/A');return cvT(q[1]+c-1,q[2]+k);}],
INDEX:[2,3,a=>{const q=rO(a[0]);if(!q)throw E('#VALUE!');let r=WH(a,1);let c=1;if(a.length===3)c=WH(a,2);else if(q[2]===q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)throw E('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw E('#REF!');return cvT(q[1]+c-1,q[2]+r-1);}],
MATCH:[2,3,a=>{const v=ev(a[0]);if(v===null)throw E('#N/A');const q=rO(a[1]);if(!q)throw E('#VALUE!');let t=1;if(a.length===3){t=WH(a,2);t=M.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])throw E('#N/A');const k=lk(v,cO(q),t);if(k<0)throw E('#N/A');return k+1;}],
CONCAT:[0,99,a=>{let s='';for(const x of a){const q=rO(x);for(const v of q?cO(q):[ev(x)])s+=tT(v);}return s;}],
LEFT:[1,2,a=>sd(a,1)],
RIGHT:[1,2,a=>sd(a,0)],
LEN:[1,1,a=>tT(ev(a[0])).length],
DATE:[3,3,a=>{const p=a.map((x,i)=>WH(a,i));const[y,m,d]=p;if(y<1900||y>9999)throw E('#NUM!');const s=DS(y,m,d);if(s<61||s>2958465||s!==s)throw E('#NUM!');return s;}],
YEAR:[1,1,a=>pt(a,0)],
MONTH:[1,1,a=>pt(a,1)],
DAY:[1,1,a=>pt(a,2)]};
const ev=n=>{const k=n[0];
if(k===0)return n[1];
if(k===1)return cvT(n[1],n[2]);
if(k===2)throw E('#VALUE!');
if(k===3)throw E('#NAME?');
if(k===6){const v=ev(n[2]);if(n[1]==='+')return v;const x=tN(v);return x===0?0:-x;}
if(k===7)return tN(ev(n[1]))/100;
if(k===4){const e=F[n[1]];if(!e||!e[2])throw E('#NAME?');const a=n[2];if(a.length<e[0]||a.length>e[1])throw E('#VALUE!');return e[2](a);}
return bn(n[1],ev(n[2]),ev(n[3]));};
const bn=(op,a,b)=>{
if(op==='&')return tT(a)+tT(b);
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=tN(a),y=tN(b);
if(op==='/'){if(y===0)throw E('#DIV/0!');return fin(x/y);}
if(op==='^'){if(x===0&&y===0)throw E('#NUM!');if(x===0&&y<0)throw E('#DIV/0!');return fin(M.pow(x,y));}
return fin(op==='+'?x+y:op==='-'?x-y:x*y);};
const fm=v=>isE(v)?v.e:typeof v=='string'?JSON.stringify(v):v===null?'0':v===true?'TRUE':v===false?'FALSE':''+v;
for(const id of fs.readdirSync(I)){
const w=sheet(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',w.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join(''));}
