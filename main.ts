import{readdirSync as D,readFileSync as S,writeFileSync as W,mkdirSync as MK}from'node:fs';
import{join as J}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
M=Math,Fl=M.floor,K=Date.UTC(1899,11,30)/864e5,
er=v=>v?.e,E=c=>({e:c}),fn=x=>Number.isFinite(x)?x:E('#NUM!'),
WN=x=>{const u=N(x);return er(u)?u:Fl(u);},
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
N=v=>{if(Array.isArray(v))return E('#VALUE!');if(typeof v==='number')return v;if(v===null)return 0;if(er(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m?(m[2]==='%'?Number(m[1])/100:Number(m[1])):E('#VALUE!');},
nT=n=>n===0?'0':String(Number(n.toPrecision(15))),
T=v=>{if(Array.isArray(v))return E('#VALUE!');if(typeof v==='string')return v;if(v===null)return '';if(er(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return nT(v);},
B=v=>{if(Array.isArray(v))return E('#VALUE!');if(typeof v==='boolean')return v;if(er(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!');},
rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,
ord=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;else b=typeof a==='number'?0:typeof a==='string'?'':false;}const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const la=a.toLowerCase(),lb=b.toLowerCase();return la<lb?-1:la>lb?1:0;}const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0;},
L=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o;},
it=(a,f)=>{for(const x of a)for(const v of Array.isArray(x)?L(x):[x]){const r=f(v,Array.isArray(x));if(er(r))return r;}},
ns=a=>{const o=[];const e=it(a,(v,isRange)=>{if(er(v))return v;const u=isRange?(typeof v==='number'?v:undefined):N(v);if(er(u))return u;if(u!==undefined)o.push(u);});return er(e)?e:o;},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||er(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;},
ca=(a,l,h)=>a.length>=l&&a.length<=h,F=(l,h,f)=>a=>ca(a,l,h)?f(a):E('#VALUE!'),
sf=(op,id)=>a=>{const x=ns(a);if(er(x))return x;if(op==='a')return x.length===0?E('#DIV/0!'):fn(x.reduce((a,b)=>a+b,0)/x.length);if(x.length===0)return id;return fn(x.reduce((a,b)=>op==='s'?a+b:op==='mi'?M.min(a,b):M.max(a,b)));};
const A=(a,b,p)=>{
if(Array.isArray(a)||Array.isArray(b))return E('#VALUE!');if(er(a))return a;if(er(b))return b;
if(p==='&'){const s=T(a);if(er(s))return s;const t=T(b);return er(t)?t:s+t;}
if(['=','<>','<','>','<=','>='].includes(p)){const o=ord(a,b);return p==='='?o===0:p==='<>'?o!==0:p==='<'?o<0:p==='>'?o>0:p==='<='?o<=0:o>=0;}
const x=N(a);if(er(x))return x;const y=N(b);if(er(y))return y;
if(p==='+')return fn(x+y);if(p==='-')return fn(x-y);if(p==='*')return fn(x*y);
if(p==='/')return y===0?E('#DIV/0!'):fn(x/y);if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');
const res=M.pow(x,y);return Number.isNaN(res)?E('#NUM!'):fn(res);
},
LU=(a,f)=>{const v=a[0],q=a[1];return er(v)?v:v===null?E('#N/A'):(!Array.isArray(q)?E('#VALUE!'):f(v,q,a[2],a[3]));},
FN={SUM:sf('s',0),AVERAGE:sf('a',0),MIN:sf('mi',0),MAX:sf('ma',0),COUNT:F(1,Infinity,a=>{let n=0;it(a,(v,isRange)=>{if(isRange?typeof v==='number':(typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!er(N(v)))))n++;});return n;}),IF:F(2,3,a=>{const c=B(a[0]);return er(c)?c:c?a[1]:(a[2]??false);}),VLOOKUP:F(3,4,a=>LU(a,(v,q,c,ap)=>{const col=WN(c);if(er(col))return col;const b=ap===undefined?true:B(ap);if(er(b))return b;if(col<1||col>q[2]-q[0]+1)return E(col<1?'#VALUE!':'#REF!');const k=lk(v,L([q[0],q[1],q[0],q[3]]),b?1:0);return k<0?E('#N/A'):G(q[0]+col-1,q[1]+k);})),INDEX:F(2,3,a=>{const q=a[0];if(!Array.isArray(q))return E('#VALUE!');let r=WN(a[1]);if(er(r))return r;let c=1;if(a.length===3){c=WN(a[2]);if(er(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(r<1||c<1?'#VALUE!':'#REF!');return G(q[0]+c-1,q[1]+r-1);}),MATCH:F(2,3,a=>LU(a,(v,q,tp)=>{let t=tp===undefined?1:WN(tp);if(er(t))return t;t=M.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');const k=lk(v,L(q),t);return k<0?E('#N/A'):k+1;})),CONCAT:F(1,Infinity,a=>{let s='';const e=it(a,v=>{const t=T(v);if(er(t))return t;s+=t;});return er(e)?e:s;}),LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:F(1,1,a=>{const t=T(a[0]);return er(t)?t:t.length;}),DATE:F(3,3,a=>{const p=[];for(const x of a){const v=WN(x);if(er(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const sr=Date.UTC(y,m-1,d)/864e5-K;return sr<61||sr>2958465?E('#NUM!'):sr;}),YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
sd=(a,l)=>{if(!ca(a,1,2))return E('#VALUE!');const t=T(a[0]);if(er(t))return t;const n=a.length===2?WN(a[1]):1;if(er(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):(n===0?'':t.slice(-n));},
pt=(a,k)=>{if(!ca(a,1,1))return E('#VALUE!');const n=N(a[0]);if(er(n))return n;const s=Fl(n);if(s<61||s>2958465)return E('#NUM!');const dt=new Date((K+s)*864e5);return k===0?dt.getUTCFullYear():k===1?dt.getUTCMonth()+1:dt.getUTCDate();},
TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function pf(s){const ts=[];TK.lastIndex=0;let m;while(TK.lastIndex<s.length&&(m=TK.exec(s)))ts.push(m);let i=0,op=v=>ts[i]?.[5]===v,ex=v=>{if(ts[i]?.[5]!==v)throw 0;i++;},bn=(n,ops)=>()=>{let a=n();while(ts[i]&&ops.includes(ts[i][5])){const o=ts[i++][5],b=n();a=`A(${a},${b},${JSON.stringify(o)})`;}return a;},pr=()=>{const t=ts[i++];if(!t)throw 0;if(t[1])return t[1];if(t[2])return JSON.stringify(t[2].slice(1,-1).replaceAll('""','"'));if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,Number(x.slice(1))]);return q===p?`G(${p[0]},${p[1]})`:`[${M.min(p[0],q[0])},${M.min(p[1],q[1])},${M.max(p[0],q[0])},${M.max(p[1],q[1])}]`;}if(t[4]){const w=t[4].toUpperCase(),args=[];if(!op('('))return w==='TRUE'?'true':w==='FALSE'?'false':'E("#NAME?")';i++;if(!op(')')){args.push(cm());while(op(',')){i++;args.push(cm());}}ex(')');return FN[w]?`FN.${w}([${args.join(',')}])`:(args.length?`(${args.join(',')},E("#NAME?"))`:'E("#NAME?")');}if(t[5]==='('){const e=cm();ex(')');return e;}throw 0;},un=()=>op('-')||op('+')?(ts[i++][5]==='-'?`A(0,${un()},'-')`:un()):pr(),pc=()=>{let a=un();while(op('%')){i++;a=`(${a})/100`;}return a;},pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),ct=bn(sm,['&']),cm=bn(ct,['=','<>','<','>','<=','>=']);const t=cm();if(ts[i])throw 0;return t;}
let G,rs;
for(const id of D(I).sort()){const lines=S(J(I,id,'workbook.txt'),'utf8').split('\n'),cells=new Map(),fms=[];
for(const l of lines){if(!l)continue;const tab=l.indexOf('\t'),ref=l.slice(0,tab),c=ref.charCodeAt(0)-64,r=Number(ref.slice(1)),content=l.slice(tab+1);const fi=content[0]==='=',v=fi?undefined:content[0]==="'"?content.slice(1):content==='TRUE'?true:content==='FALSE'?false:/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(content)?+content:content;const cell=[c,r,content,v,null,ref];cells.set(r*32+c,cell);if(fi)fms.push(cell);}
for(const x of fms){x[4]=new Function('G','E','A','FN','return '+pf(x[2].slice(1)));}
const stk=[];
G=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(x[3]!==undefined)return x[3];const idx=stk.indexOf(x);if(idx!==-1){const ce=E('#CIRC!');for(let k=idx;k<stk.length;k++)stk[k][3]=ce;return ce;}stk.push(x);let v=x[4]?rs(x[4](G,E,A,FN)):x[3];stk.pop();if(!(er(x[3])&&x[3].e==='#CIRC!'))x[3]=v;return x[3];};
rs=v=>v===null?0:v;
const out=[];
for(const x of fms){const val=G(x[0],x[1]),fmt=er(val)?val.e:typeof val==='boolean'?val?'TRUE':'FALSE':typeof val==='string'?'"'+val+'"':val===null?'0':val;out.push(`${x[5]}\t${fmt}\n`);}
MK(J(O,id),{recursive:true});W(J(O,id,'values.txt'),out.join(''));}
