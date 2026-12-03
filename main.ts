import{readdirSync as R,readFileSync as S,writeFileSync as W,mkdirSync as M}from'node:fs';
import{join as J}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
co=s=>[s.charCodeAt(0)-64,Number(s.slice(1))],f=c=>({e:c}),er=v=>v&&typeof v==='object'&&typeof v.e==='string',
fn=x=>Number.isFinite(x)?x:f('#NUM!'),MF=Math,Fl=MF.floor,MP=MF.pow,MS=MF.sign;
function pf(s){
const ts=[];T.lastIndex=0;let m;while(T.lastIndex<s.length&&(m=T.exec(s)))ts.push(m);
let i=0,op=v=>ts[i]?.[5]===v,ex=v=>{if(ts[i]?.[5]!==v)throw 0;i++;},
bn=(n,ops)=>()=>{let a=n();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a;},
pr=()=>{
const t=ts[i++];if(!t)throw 0;if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(co);return q===p?['r',p[0],p[1]]:['g',MF.min(p[0],q[0]),MF.min(p[1],q[1]),MF.max(p[0],q[0]),MF.max(p[1],q[1])];}
if(t[4]){const w=t[4].toUpperCase(),args=[];if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:f('#NAME?')];
i++;if(!op(')')){args.push(cm());while(op(',')){i++;args.push(cm());}}ex(')');return['fn',w,args];}
if(t[5]==='('){const e=cm();ex(')');return e;}throw 0;
},
un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:pr(),
pc=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;},
pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),ct=bn(sm,['&']),cm=bn(ct,['=','<>','<','>','<=','>=']);
const t=cm();if(ts[i])throw 0;return t;
}
function nd(t,s,r){
if(!t)return;const k=t[0];if(k==='r')s.push([t[1],t[2]]);else if(k==='g')r.push(t);
else if(k==='b'){nd(t[2],s,r);nd(t[3],s,r);}else if(k==='n')nd(t[2],s,r);
else if(k==='p')nd(t[1],s,r);else if(k==='fn')for(const a of t[2])nd(a,s,r);
}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(er(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m?(m[2]==='%'?Number(m[1])/100:Number(m[1])):f('#VALUE!');},
nT=n=>n===0?'0':String(Number(n.toPrecision(15))),
tT=v=>typeof v==='string'?v:v===null?'':er(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':nT(v),
tB=v=>{if(typeof v==='boolean')return v;if(er(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:f('#VALUE!');},
rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,
ord=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;else b=typeof a==='number'?0:typeof b==='string'?'':false;}const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const la=a.toLowerCase(),lb=b.toLowerCase();return la<lb?-1:la>lb?1:0;}const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0;},
ro=node=>node[0]==='g'?{c1:node[1],r1:node[2],c2:node[3],r2:node[4]}:node[0]==='r'?{c1:node[1],r1:node[2],c2:node[1],r2:node[2]}:null,
coL=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o;},
nums=args=>{const o=[];for(const a of args){const q=ro(a);if(q!==null){for(const v of coL(q)){if(er(v))return v;if(typeof v==='number')o.push(v);}}else{const v=tN(ev(a));if(er(v))return v;o.push(v);}}return o;},
lk=(v,list,t)=>{let found=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||er(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)found=k;else break;}return found;},
wh=v=>er(v)?v:Fl(tN(v)),ca=(a,lo,hi)=>a.length>=lo&&a.length<=hi,
sf=(op,id)=>a=>{const x=nums(a);if(er(x))return x;if(op==='a')return x.length===0?f('#DIV/0!'):fn(x.reduce((a,b)=>a+b,0)/x.length);if(x.length===0)return id;return fn(x.reduce((a,b)=>op==='s'?a+b:op==='mi'?MF.min(a,b):MF.max(a,b)));},
dC=(y,m,d)=>{y-=m<=2?1:0;const e=Fl(y/400),yoe=y-e*400,doy=Fl((153*(m+(m>2?-3:9))+2)/5)+d-1,doe=yoe*365+Fl(yoe/4)-Fl(yoe/100)+doy;return e*146097+doe-719468;},
cC=z=>{z+=719468;const e=Fl(z/146097),doe=z-e*146097,yoe=Fl((doe-Fl(doe/1460)+Fl(doe/36524)-Fl(doe/146096))/365),doy=doe-(365*yoe+Fl(yoe/4)-Fl(yoe/100)),mp=Fl((5*doy+2)/153),d=doy-Fl((153*mp+2)/5)+1,m=mp+(mp<10?3:-9);return[yoe+e*400+(m<=2?1:0),m,d];},
EP=dC(1899,12,30),SM=61,SX=2958465,
FN={
  SUM:sf('s',0),AVERAGE:sf('a',0),MIN:sf('mi',0),MAX:sf('ma',0),
  COUNT:a=>{let n=0;for(const x of a){const q=ro(x);if(q!==null){for(const v of coL(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!er(tN(v))))n++;}return n;},
  IF:a=>{if(!ca(a,2,3))return f('#VALUE!');const c=tB(ev(a[0]));if(er(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
  VLOOKUP:a=>{if(!ca(a,3,4))return f('#VALUE!');const v=ev(a[0]);if(er(v))return v;if(v===null)return f('#N/A');const q=ro(a[1]);if(q===null)return f('#VALUE!');const col=wh(tN(ev(a[2])));if(er(col))return col;const ap=a.length===4?tB(ev(a[3])):true;if(er(ap))return ap;if(col<1)return f('#VALUE!');if(col>q.c2-q.c1+1)return f('#REF!');const k=lk(v,coL({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);return k<0?f('#N/A'):cv(q.c1+col-1,q.r1+k);},
  INDEX:a=>{if(!ca(a,2,3))return f('#VALUE!');const q=ro(a[0]);if(q===null)return f('#VALUE!');let r=wh(tN(ev(a[1])));if(er(r))return r;let c=1;if(a.length===3){c=wh(tN(ev(a[2])));if(er(c))return c;}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)return f('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return f('#REF!');return cv(q.c1+c-1,q.r1+r-1);},
  MATCH:a=>{if(!ca(a,2,3))return f('#VALUE!');const v=ev(a[0]);if(er(v))return v;if(v===null)return f('#N/A');const q=ro(a[1]);if(q===null)return f('#VALUE!');let t=1;if(a.length===3){t=wh(tN(ev(a[2])));if(er(t))return t;t=MS(t);}if(q.r1!==q.r2&&q.c1!==q.c2)return f('#N/A');const k=lk(v,coL(q),t);return k<0?f('#N/A'):k+1;},
  CONCAT:a=>{let s='';for(const x of a){const q=ro(x);for(const v of q!==null?coL(q):[ev(x)]){const t=tT(v);if(er(t))return t;s+=t;}}return s;},
  LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
  LEN:a=>{if(!ca(a,1,1))return f('#VALUE!');const t=tT(ev(a[0]));return er(t)?t:t.length;},
  DATE:a=>{if(!ca(a,3,3))return f('#VALUE!');const p=[];for(const x of a){const v=wh(tN(ev(x)));if(er(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900||y>9999)return f('#NUM!');const ms=y*12+(m-1),yy=Fl(ms/12),sr=dC(yy,ms-yy*12+1,1)+(d-1)-EP;return sr<SM||sr>SX?f('#NUM!'):sr;},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)
};
function sd(a,l){if(!ca(a,1,2))return f('#VALUE!');const t=tT(ev(a[0]));if(er(t))return t;const n=a.length===2?wh(tN(ev(a[1]))):1;return er(n)?n:n<0?f('#VALUE!'):l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(!ca(a,1,1))return f('#VALUE!');let n=tN(ev(a[0]));if(er(n))return n;n=Fl(n);return n<SM||n>SX?f('#NUM!'):cC(n+EP)[k];}
function ev(x){
const k=x[0];if(k==='l')return x[1];if(k==='r')return cv(x[1],x[2]);if(k==='g')return f('#VALUE!');
if(k==='fn'){const fn=FN[x[1]];return fn===undefined?f('#NAME?'):fn(x[2]);}
if(k==='n'){const v=ev(x[2]);if(x[1]==='+')return v;const u=tN(v);return er(u)?u:u===0?0:-u;}
if(k==='p'){const u=tN(ev(x[1]));return er(u)?u:u/100;}
return bo(x[1],ev(x[2]),ev(x[3]));
}
function bo(p,a,b){
if(p==='&'){const s=tT(a);if(er(s))return s;const t=tT(b);return er(t)?t:s+t;}
if(['=','<>','<','>','<=','>='].includes(p)){if(er(a))return a;if(er(b))return b;const o=ord(a,b);return p==='='?o===0:p==='<>'?o!==0:p==='<'?o<0:p==='>'?o>0:p==='<='?o<=0:o>=0;}
const x=tN(a);if(er(x))return x;const y=tN(b);if(er(y))return y;
if(p==='+')return fn(x+y);if(p==='-')return fn(x-y);if(p==='*')return fn(x*y);
if(p==='/')return y===0?f('#DIV/0!'):fn(x/y);if(x===0&&y===0)return f('#NUM!');if(x===0&&y<0)return f('#DIV/0!');
const res=MP(x,y);return Number.isNaN(res)?f('#NUM!'):fn(res);
}
let cv,rs;
for(const id of R(I).sort()){
const lines=S(J(I,id,'workbook.txt'),'utf8').split('\n'),cells=new Map(),fms=[];
for(const l of lines){
if(!l)continue;const tab=l.indexOf('\t'),ref=l.slice(0,tab),c=ref.charCodeAt(0)-64,r=Number(ref.slice(1)),content=l.slice(tab+1);
const fi=content[0]==='=',v=fi?undefined:content[0]==="'"?content.slice(1):content==='TRUE'?true:content==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(content)?+content:content;
const cell=[c,r,content,v,fi?pf(content.slice(1)):null];cells.set(r*32+c,cell);if(fi)fms.push(cell);
}
const depMap=new Map();
for(const x of fms){
const s=[],r=[];nd(x[4],s,r);const out=new Set();
for(const z of s){const g=cells.get(z[1]*32+z[0]);if(g&&g[2][0]==='=')out.add(g);}
for(const q of r){for(const g of fms){if(g[0]>=q[1]&&g[0]<=q[3]&&g[1]>=q[2]&&g[1]<=q[4])out.add(g);}}
depMap.set(x,out);
}
const rem=new Set(fms);let prg=true;
while(prg){prg=false;for(const x of rem){let h=false;for(const d of depMap.get(x))if(rem.has(d)){h=true;break;}if(!h){rem.delete(x);prg=true;}}}
const circ=new Set();
for(const x of rem){
const vis=new Set([x]),stk=[...depMap.get(x)];let cyc=false;
while(stk.length){const u=stk.pop();if(u===x){cyc=true;break;}if(!vis.has(u)){vis.add(u);for(const w of depMap.get(u))stk.push(w);}}
if(cyc)circ.add(x);
}
cv=(c,r)=>{
const x=cells.get(r*32+c);if(!x)return null;if(x[2][0]!=='=')return x[3];
if(circ.has(x))return f('#CIRC!');if(x[3]===undefined){x[3]=f('#CIRC!');x[3]=rs(ev(x[4]));}return x[3];
};
rs=v=>v===null?0:v===undefined?f('#VALUE!'):v;
const out=[];
for(const x of fms){
const val=cv(x[0],x[1]),fmt=er(val)?val.e:typeof val==='boolean'?val?'TRUE':'FALSE':typeof val==='string'?JSON.stringify(val):val===null?'0':String(val===0?0:val);
out.push(`${String.fromCharCode(x[0]+64)}${x[1]}\t${fmt}\n`);
}
M(J(O,id),{recursive:true});W(J(O,id,'values.txt'),out.join(''));
}
