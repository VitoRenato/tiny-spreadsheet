import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const[V0,D0,R0,N0,U0,M0,C0]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#NAME?','#CIRC!'].map(c=>({e:c}));
const Y=x=>isFinite(x)?x:U0,EP=-2209161600000;
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|.))/y;
function pa(src){
 const ts=[];let at=0,m;
 for(;at<src.length;at=TOK.lastIndex){TOK.lastIndex=at;if(!(m=TOK.exec(src)))break;ts.push(m);}
 let i=0;
 const op=v=>ts[i]&&ts[i][5]===v;
 const bn=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a};
 const pr=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const s=t[3].replaceAll('$','');if(!s.includes(':')){const c=cc(s);return['r',c[0],c[1]];}const[p,q]=s.split(':').map(cc);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]];}
  if(t[4]){const w=t[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');i+=op(',')?1:0)a.push(cm());i++;return['f',w,a];}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['n',w];}
  const x=cm();return i++,x;
 };
 const pc=()=>{let a=op('-')||op('+')?['u',ts[i++][5],pc()]:pr();for(;op('%');i++)a=['p',a];return a};
 const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 return cm();
}
function W(text){
 const C=[],F=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[f,s]=line.split('\t'),[c,r]=cc(f),x={c,r,f};
  if(s[0]==='='){x.a=pa(s.slice(1));F.push(x);}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+\.?\d*$/.test(s)?+s:s;
  C[r*32+c]=x;
 }
 for(const f of F){
  const o=new Set(),w=n=>{
   if(!Array.isArray(n))return;
   if(n[0]==='r'){const g=C[n[2]*32+n[1]];if(g&&g.a)o.add(g);return;}
   if(n[0]==='g'){const q=n[1];for(const g of F)if(g.c>=q[0]&g.c<=q[2]&g.r>=q[1]&g.r<=q[3])o.add(g);return;}
   for(const x of n)w(x);
  };
  w(f.a);f.dp=[...o];
 }
 const cy=new Set();
 for(const f of F){const s=new Set(),dfs=v=>{if(v===f)return 1;if(s.has(v))return 0;s.add(v);return v.dp.some(dfs);};if(f.dp.some(dfs))cy.add(f);}
 const g=(c,r)=>{
  const x=C[r*32+c];
  if(!x)return null;
  if(x.a){if(cy.has(x))return C0;if(x.v===undefined)try{x.v=ev(x.a)??0}catch(w){x.v=w}}
  return x.v;
 };
 let m;
 const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const isN=v=>v===+v,isS=v=>v?.toLowerCase,isB=v=>typeof v==='boolean';
 const th=v=>{throw v};
 const N=v=>isN(v)?v:v==null?0:v?.e?th(v):isB(v)?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:th(V0);
 const T=v=>isS(v)?v:v==null?'':v?.e?th(v):isB(v)?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
 const B=v=>isB(v)?v:v?.e?th(v):v==null?false:isN(v)?v!==0:(v=v.toUpperCase())==='TRUE'||v==='FALSE'?v==='TRUE':th(V0);
 const y=v=>isN(v)?0:isS(v)?1:2;
 const K=(a,b)=>{a??=isN(b)?0:isS(b)?'':false;b??=isN(a)?0:isS(a)?'':false;const x=y(a),z=y(b);if(x!==z)return x<z?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;const p=+a,q=+b;return p<q?-1:p>q?1:0;};
 const R=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
 const A=(q,w)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(w?q[0]:q[2]);c++)o.push(g(c,r));return o;};
 const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x?.e||y(x)!==y(v))continue;const o=K(x,v);if(t===0){if(o===0)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
 const M=a=>{const o=[];for(const n of a){const q=R(n);if(q){for(const v of A(q)){if(v?.e)throw v;if(isN(v))o.push(v);}}else o.push(N(ev(n)));}return o;};
 const Z=a=>Math.trunc(N(ev(a)));
 const Q=(a,l,h)=>a.length<l|a.length>h;
 const D=(a,l)=>{if(Q(a,1,2))return V0;const t=T(ev(a[0]));const n=a.length===2?Z(a[1]):1;if(n<0)return V0;return l?t.slice(0,n):n===0?'':t.slice(-n);};
 const P=(a,k)=>{if(Q(a,1,1))return V0;const n=Math.floor(N(ev(a[0])));if(n<61|n>2958465)return U0;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
 const X=(a,h)=>{const x=M(a);let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
 const G=(a,v)=>{const x=M(a);if(v&&!x.length)return D0;return Y(x.reduce((s,v)=>s+v,0)/(v?x.length:1));};
 const FN={
  SUM:a=>G(a,0),AVERAGE:a=>G(a,1),MIN:a=>X(a,0),MAX:a=>X(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of A(q))if(isN(v))n++;}else{let v;try{v=ev(x)}catch(_){}if(isN(v)||isB(v)||isS(v)&&NT.test(v))n++;}}return n;},
  IF:a=>{if(Q(a,2,3))return V0;const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},
  VLOOKUP:a=>{if(Q(a,3,4))return V0;const v=ev(a[0]);if(v?.e)return v;if(v==null)return N0;const q=R(a[1]);if(!q)return V0;const c=Z(a[2]);const p=a.length===4?B(ev(a[3])):true;if(c<1)return V0;if(c>q[2]-q[0]+1)return R0;const k=L(v,A(q,1),p?1:0);if(k<0)return N0;return g(q[0]+c-1,q[1]+k);},
  INDEX:a=>{if(Q(a,2,3))return V0;const q=R(a[0]);if(!q)return V0;let r=Z(a[1]);let c=1;if(a.length===3)c=Z(a[2]);else if(q[1]===q[3]&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V0;if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)return R0;return g(q[0]+c-1,q[1]+r-1);},
  MATCH:a=>{if(Q(a,2,3))return V0;const v=ev(a[0]);if(v?.e)return v;if(v==null)return N0;const q=R(a[1]);if(!q)return V0;let t=1;if(a.length===3)t=Math.sign(Z(a[2]));if(q[1]!==q[3]&q[0]!==q[2])return N0;const k=L(v,A(q),t);return k<0?N0:k+1;},
  CONCAT:a=>{let s='';for(const n of a){const q=R(n);for(const v of q?A(q):[ev(n)])s+=T(v);}return s;},
  LEFT:a=>D(a,1),RIGHT:a=>D(a,0),
  LEN:a=>{if(Q(a,1,1))return V0;return T(ev(a[0])).length;},
  DATE:a=>{if(Q(a,3,3))return V0;const p=[];for(const n of a)p.push(Z(n));if(p[0]<1900|p[0]>9999)return U0;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&s<=2958465?s:U0;},
  YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2),
 };
 function ev(n){
  const k=n[0];
  if(k==='l')return n[1];
  if(k==='r')return g(n[1],n[2]);
  if(k==='g')return V0;
  if(k==='n')return M0;
  if(k==='u'){const v=ev(n[2]);return n[1]==='+'?v:-N(v);}
  if(k==='p')return N(ev(n[1]))/100;
  if(k==='f')return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):M0;
  return bi(n[1],ev(n[2]),ev(n[3]));
 }
 function bi(op,a,b){
  if(op==='&')return T(a)+T(b);
  if('<=>'.includes(op[0])){if(a?.e)return a;if(b?.e)return b;const o=K(a,b);return op==='='?o===0:op==='<>'?o!==0:op[0]==='<'?op[1]?o<=0:o<0:op[1]?o>=0:o>0;}
  const x=N(a),y=N(b);
  if(op==='/')return y===0?D0:Y(x/y);
  if(op==='^'){if(x===0&&y===0)return U0;if(x===0&&y<0)return D0;const p=x**y;return p!==p?U0:Y(p);}
  return Y(op==='+'?x+y:op==='-'?x-y:x*y);
 }
 return F.map(x=>{const v=g(x.c,x.r);return x.f+'\t'+(v?.e?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):String(v))+'\n';}).join('');
}
for(const id of b(I)){const o=O+'/'+id;a(o,{recursive:true});d(o+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')));}
