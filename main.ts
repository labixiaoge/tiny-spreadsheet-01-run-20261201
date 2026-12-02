import fs from 'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),M=Math,T=c=>{throw E(c)},D='#DIV/0!',N='#NUM!',V='#VALUE!',G='#N/A',R='#REF!',A='#NAME?'
const fin=x=>isFinite(x)?x:T(N)
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const con=s=>s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(s==+s?+s:s)
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*|<>|<=|>=|[+\-*/^%&=<>() ,:]))/y
const tok=s=>{s=s.trim();const o=[];TR.lastIndex=0;while(TR.lastIndex<s.length){const m=TR.exec(s);if(!m)throw 0;if(m[1]!=null)o.push([0,+m[1]]);else if(m[2]!=null)o.push([1,m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3]!=null)o.push([2,m[3].replace(/\$/g,'')]);else o.push([3,m[4]])}return o}
let NM,AT,FS
const LV=['<><=>=','&','+-','*/','^']
const parse=src=>{NM=[];const t=tok(src);let i=0;
const is=v=>t[i]?.[0]==3&&t[i][1]==v
const ex=v=>{if(!is(v))throw 0;i++}
const prim=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]<2)return[0,x[1]];
if(x[0]==2){const p=x[1].split(':'),[a,b]=co(p[0]);if(p.length==1){const n=[1,a,b];NM.push(n);return n}const[c,d]=co(p[1]),n=[2,M.min(a,c),M.min(b,d),M.max(a,c),M.max(b,d)];NM.push(n);return n}
if(x[0]==3&&x[1]=='('){const a=pr(0);ex(')');return a}
if(x[0]==3&&x[1]>'@'){
if(is('(')){const nm=x[1].toUpperCase();ex('(');const a=[];if(!is(')'))do{a.push(pr(0))}while(is(',')&&i++);ex(')');return[4,nm,a]}
if(x[1]=='TRUE')return[0,!0];if(x[1]=='FALSE')return[0,!1];return[3,x[1]]}
throw 0}
const un=()=>is('-')||is('+')?[6,t[i++][1],un()]:prim()
const pc=()=>{let a=un();while(is('%'))a=[7,a],i++;return a}
const pr=l=>{let a=l==4?pc():pr(l+1);while(t[i]?.[0]==3&&LV[l].includes(t[i][1]))a=[5,t[i++][1],a,l==4?pc():pr(l+1)];return a}
const r=pr(0);if(i<t.length)throw 0;return r}
const co=s=>[s.charCodeAt()-64,+s.slice(1)]
const sheet=text=>{
AT=[];FS=[]
for(const ln of text.trim().split('\n')){
const[ref,ct]=ln.split('\t'),[c,r]=co(ref),f=ct[0]=='=';
const x={c,r,f,a:f?parse(ct.slice(1)):null,v:f?void 0:con(ct),ref};
if(f){x.i=FS.length;x.nm=NM;FS.push(x)}
AT[r<<5|c]=x}
const dp=FS.map(x=>{const o=[];for(const g of x.nm){if(g[0]==1){const y=AT[g[2]<<5|g[1]];if(y&&y.f)o.push(y.i)}else for(const y of FS)if(y.c>=g[1]&&y.c<=g[3]&&y.r>=g[2]&&y.r<=g[4])o.push(y.i)}return o})
FS.forEach((x,i)=>{let s=[i],q=[...dp[i]],f=0;while(q.length){let w=q.pop();if(w==i){f=1;break}if(!s.includes(w)){s.push(w);q.push(...dp[w])}}if(f)x.ci=1})
return FS}
const cv=(c,r)=>{const x=AT[r<<5|c];if(!x)return null;if(!x.f)return x.v;if(x.ci)return E('#CIRC!');if(x.v!==void 0)return x.v;try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v}
const cvT=(c,r)=>{const v=cv(c,r);if(v&&v.e)throw v;return v}
const tN=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);if(!m)T(V);return+m[1]/(m[2]?100:1)}
const tT=v=>{if(typeof v=='string')return v;if(v==null)return '';if(v&&v.e)throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return+v.toPrecision(15)+''}
const tB=v=>{if(typeof v=='boolean')return v;if(v==null)return!1;if(typeof v=='number')return v!=0;return{TRUE:!0,FALSE:!1}[v.toUpperCase()]??T(V)}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':!1
const ord=(a,b)=>{a=a??bl(b);b=b??bl(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const rO=n=>!n?null:n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null
const cO=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o}
const nums=a=>{const o=[];for(const x of a){const q=rO(x);for(const v of q?cO(q):[tN(ev(x))])if(v&&v.e)throw v;else typeof v=='number'&&o.push(v)}return o}
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||x&&x.e||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(!o)return k}else if(t*o>0)break;else f=k}return f}
const WH=(a,i)=>M.trunc(tN(ev(a[i])))
const ag=(a,k)=>{const x=nums(a);let s=k==2?1/0:k==3?-1/0:0;for(const v of x)s=k<2?s+v:k==2?v<s?v:s:v>s?v:s;if(k==1)return x.length?fin(s/x.length):T(D);return k?x.length?s:0:fin(s)}
const sd=(a,l)=>{const t=tT(ev(a[0]));const n=a[1]?WH(a,1):1;if(n<0)T(V);return l?t.slice(0,n):t.slice(-n||1/0)}
const pt=(a,k)=>{const n=WH(a,0);if(n<61||n>2958465)T(N);return new Date(n*864e5-22091616e5).toISOString().slice(0,10).split('-').map(Number)[k]}
const F={__proto__:null,
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rO(x);if(q){for(const v of cO(q))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v))n++}return n},
IF:a=>{const c=tB(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):!1},
VLOOKUP:a=>{const v=ev(a[0]);if(v==null)T(G);const q=rO(a[1]);if(!q)T(V);const c=WH(a,2);const p=a[3]?tB(ev(a[3])):!0;if(c<1)T(V);if(c>q[3]-q[1]+1)T(R);const k=lk(v,cO([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)T(G);return cvT(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=rO(a[0]);if(!q)T(V);let r=WH(a,1);let c=1;if(a[2])c=WH(a,2);else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)T(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)T(R);return cvT(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(v==null)T(G);const q=rO(a[1]);if(!q)T(V);let t=a[2]?M.sign(WH(a,2)):1;if(q[2]!=q[4]&&q[1]!=q[3])T(G);const k=lk(v,cO(q),t);if(k<0)T(G);return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rO(x);for(const v of q?cO(q):[ev(x)])s+=tT(v)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>tT(ev(a[0])).length,
DATE:a=>{const p=a.map((x,i)=>WH(a,i));const[y,m,d]=p;if(y<1900||y>9999)T(N);const s=(Date.UTC(y,m-1,d)+22091616e5)/864e5;if(s<61||s>2958465||s!=s)T(N);return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)}
const ev=n=>{if(!n)T(V);const k=n[0];return k==0?n[1]:k==1?cvT(n[1],n[2]):k==2?T(V):k==3?T(A):k==6?n[1]=='+'?ev(n[2]):-tN(ev(n[2]))||0:k==7?tN(ev(n[1]))/100:k==4?F[n[1]]?F[n[1]](n[2]):T(A):bn(n[1],ev(n[2]),ev(n[3]))}
const bn=(op,a,b)=>{
if(op=='&')return tT(a)+tT(b);
if(op[0]=='='||op[0]=='<'||op[0]=='>'){const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=tN(a),y=tN(b);
if(op=='/')return y?fin(x/y):T(D);
if(op=='^')return x?fin(M.pow(x,y)):y<0?T(D):y?0:T(N);
return fin(op=='+'?x+y:op=='-'?x-y:x*y)}
const fm=v=>v&&v.e?v.e:typeof v=='string'?JSON.stringify(v):{true:'TRUE',false:'FALSE'}[v]??''+(v??0)
for(const id of fs.readdirSync(I)){
const w=sheet(''+fs.readFileSync(I+'/'+id+'/workbook.txt'));
fs.mkdirSync(O+'/'+id,{recursive:!0});
fs.writeFileSync(O+'/'+id+'/values.txt',w.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join(''))}
