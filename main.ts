import F from'node:fs'
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],E=c=>[EC[c]],I=Array.isArray,J=v=>isFinite(v)?v:(()=>{throw E(5)})(),N=/^([+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?)(%?)$/i,D0=Date.UTC(1899,11,30),Mn=Math.min,Mx=Math.max,Q3=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
function T(v){if(typeof v!='string')return v==null?0:+v;let m=N.exec(v.trim());if(!m)return E(1);return+m[1]/(m[5]?100:1)}
function X(v){if(typeof v=='number')return''+(+v.toPrecision(15));return v==null?'':typeof v=='string'?v:v?'TRUE':'FALSE'}
function B(v){if(typeof v!='string')return v==null?!1:v!=0;let q=['true','false'].indexOf(v.toLowerCase());if(q<0)throw E(1);return!q}
function C(a,b){a=a??Q3(b);b=b??Q3(a);let x='nsb'.indexOf((typeof a)[0]),y='nsb'.indexOf((typeof b)[0]);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function GA(v){let x=T(v);if(I(x))throw x;return Math.trunc(x)}
let s='',i=0;
function G(){while(s[i]==' ')i++}
function P(m){let l=U();for(;;){G();let q=2,o=s.substr(i,2);if(o[1]!='='&&o!='<>'){o=s[i];q=1}let j='&+-*/^'.indexOf(o),p=o&&'=<>'.includes(o[0])?1:j<0?0:2+((j+1)/2|0);if(!p||p<m)break;i+=q;let r=P(p+1);l=[o,l,r]}return l}
function U(){G();let c=s[i];if(c=='-'||c=='+'){i++;let x=U();return c=='-'?['-',x]:x}let v=Y();for(;;){G();if(s[i]!='%')break;i++;v=['%',v]}return v}
function Y(){G();let c=s[i];if(c=='"'){let m2=/^"((?:""|[^"])*)"/.exec(s.slice(i));i+=m2[0].length;return['s',m2[1].replace(/""/g,'"')]}if(c=='('){i++;let v=P(0);G();if(s[i]==')')i++;return v}let m=/^\d+(\.\d+)?/.exec(s.slice(i));if(m){i+=m[0].length;return['n',+m[0]]}if(c=='$'||c>='A'&&c<='Z'||c>='a'&&c<='z'){let g=/^\$?([A-z]+)\$?(\d*)/.exec(s.slice(i));if(g){let L=g[1],D=g[2];i+=g[0].length;let k=i;while(s[k]==' ')k++;if(s[k]=='('){i=k+1;let A=[];G();if(s[i]!=')')for(;;){A.push(P(0));G();if(s[i]==','){i++;continue}break}G();if(s[i]==')')i++;return['c',(L+D).toUpperCase(),A]}let u=L.toUpperCase();if(!D&&(u=='TRUE'||u=='FALSE'))return['B',u=='TRUE'];if(L.length==1&&D){let C2=u.charCodeAt(0)-65,R=+D;RL.push([C2,R]);G();if(s[i]==':'){i++;let q=Y();for(let r=Mn(R,q[2]);r<=Mx(R,q[2]);r++)for(let cc=Mn(C2,q[1]);cc<=Mx(C2,q[1]);cc++)RL.push([cc,r]);return['R',C2,R,q[1],q[2]]}return['r',C2,R]}}}return['N']}
let M={},O=[],RL=[],G2={},S3={};
function W(c,r){let k=c*1000+r,m=M[k];if(m==null)return null;if(!I(m))return m;if(m.d)return m.v;if(m.c){m.v=E(6);m.d=1;return m.v}try{m.v=V(m)}catch(w){m.v=w}m.d=1;return m.v}
function R2(a){return a[0]=='r'?[a[2],a[1],a[2],a[1]]:[Mn(a[2],a[4]),Mn(a[1],a[3]),Mx(a[2],a[4]),Mx(a[1],a[3])]}
function RC(a){let[r1,c1,r2,c2]=R2(a),o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(W(c,r));return o}
function LK(L,v,t){let l=-1;for(let k=0;k<L.length;k++){let c=L[k];if(c==null||I(c)||typeof c!=typeof v)continue;let d=C(c,v);if(t==0){if(d==0)return k}else{if(t==1?d>0:d<0)break;l=k}}return l}
function DS(y,m,d){let x=(Date.UTC(y,m-1,d)-D0)/864e5|0;if(x>=61&&x<=2958465)return x;throw E(5)}
function K(N,A){
if(N=='SUM'||N=='AVERAGE'||N=='MIN'||N=='MAX'){let s=0,c=0,l=1/0,u=-1/0;for(let a of A){let f=a[0]=='r'||a[0]=='R';for(let v of f?RC(a):[V(a)]){if(I(v))throw v;let x=f?v:T(v);if(I(x))throw x;if(typeof x=='number'){s+=x;c++;if(x<l)l=x;if(x>u)u=x}}}if(N=='SUM')return J(s);if(N=='AVERAGE'){if(!c)throw E(0);return J(s/c)}if(N=='MIN')return c?l:0;return c?u:0}
if(N=='COUNT'){let t=0;for(let a of A){if(a[0]=='r'||a[0]=='R'){for(let v of RC(a))if(typeof v=='number')t++}else{let v;try{v=V(a)}catch(w){continue}if(typeof v=='number'||typeof v=='boolean')t++;else if(typeof v=='string'&&!I(T(v)))t++}}return t}
if(N=='IF'){let b=B(V(A[0]));return b?V(A[1]):A.length>2?V(A[2]):false}
if(N=='VLOOKUP'){let v=V(A[0]);if(v==null)throw E(4);let t=A[1];if(t[0]!='r'&&t[0]!='R')throw E(1);let x=GA(V(A[2]));let p=true;if(A.length>3)p=B(V(A[3]));if(x<1)throw E(1);let[r1,c1,r2,c2]=R2(t);if(x>c2-c1+1)throw E(2);let k=LK(RC(['R',c1,r1,c1,r2]),v,p?1:0);if(k<0)throw E(4);let z=W(c1+x-1,r1+k);if(I(z))throw z;return z}
if(N=='INDEX'){let t=A[0];if(t[0]!='r'&&t[0]!='R')throw E(1);let[r1,c1,r2,c2]=R2(t),h=r2-r1+1,w=c2-c1+1,r,d;if(A.length==2){let x=GA(V(A[1]));if(h==1&&w>1){r=1;d=x}else{r=x;d=1}}else{let x=GA(V(A[1]));r=x;d=GA(V(A[2]))}if(r<1||d<1)throw E(1);if(r>h||d>w)throw E(2);let z=W(c1+d-1,r1+r-1);if(I(z))throw z;return z}
if(N=='MATCH'){let v=V(A[0]);if(v==null)throw E(4);let t=A[1];if(t[0]!='r'&&t[0]!='R')throw E(1);let y=1;if(A.length>2){let a=GA(V(A[2]));y=a>0?1:a<0?-1:0}let[r1,c1,r2,c2]=R2(t);if(r2>r1&&c2>c1)throw E(4);let k=LK(RC(t),v,y);if(k<0)throw E(4);return k+1}
if(N=='CONCAT'){let o='';for(let a of A){let f=a[0]=='r'||a[0]=='R';for(let v of f?RC(a):[V(a)]){if(I(v))throw v;o+=X(v)}}return o}
if(N[0]=='L'||N=='RIGHT'){let y=X(V(A[0]));if(N=='LEN')return y.length;let n2=1;if(A.length>1)n2=GA(V(A[1]));if(n2<0)throw E(1);return N=='LEFT'?y.substring(0,n2):y.substring(y.length-n2)}
if(N=='DATE'){let y=GA(V(A[0])),m=GA(V(A[1])),d=GA(V(A[2]));if(y<100)throw E(5);return DS(y,m,d)}
if(N=='YEAR'||N=='MONTH'||N=='DAY'){let q=GA(V(A[0]));if(!(q>=61&&q<=2958465))throw E(5);let dt=new Date(D0+q*864e5);return N=='YEAR'?dt.getUTCFullYear():N=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
throw E(3)}
function V(a){let o=a[0];if('nsB'.includes(o))return a[1];if(o=='N'||o=='R')throw E(o=='N'?3:1);if(o=='r'){let v=W(a[1],a[2]);if(I(v))throw v;return v}if(o=='c')return K(a[1],a[2]);if(a.length==2){let y=T(V(a[1]));if(I(y))throw y;return o=='-'?-y:y/100}let x=V(a[1]),y=V(a[2]);if(o=='&')return X(x)+X(y);if('=<>'.includes(o[0])){let d=C(x,y);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}let p=T(x);if(I(p))throw p;let q=T(y);if(I(q))throw q;if(o=='+')return J(p+q);if(o=='-')return J(p-q);if(o=='*')return J(p*q);if(o=='/'){if(q==0)throw E(0);return J(p/q)}if(p==0&&q<=0)throw E(q?0:5);let z=p**q;if(z!=z)throw E(5);return J(z)}
function H(v){if(v==null)return'0';if(I(v))return v[0];return typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'}
function CY(k,p){S3[k]=1;p.push(k);for(let t of G2[k]){if(S3[t]==1){for(let j=p.indexOf(t);j<p.length;j++)M[p[j]].c=1}else if(!S3[t])CY(t,p)}p.pop();S3[k]=2}
function Z(w){M={};O=[];for(let L of w.split('\n')){let t=L.indexOf('\t'),R=L.slice(0,t),D=L.slice(t+1);let c=(R.charCodeAt(0)&31)-1,r=+R.slice(1),k=c*1000+r,v;if(D[0]=='='){RL=[];s=D.slice(1);i=0;v=P(0);v.R=RL;O.push(R)}else v=D[0]=="'"?D.slice(1):D=='TRUE'?true:D=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(D)?+D:D;M[k]=v}G2={};S3={};for(let k in M){let v=M[k];if(!I(v))continue;let S2=[];for(let[c,r]of v.R){let kk=c*1000+r;if(I(M[kk]))S2.push(kk+'')}G2[k]=S2}for(let k in G2)if(!S3[k])CY(k,[]);let o='';for(let e of O)o+=e+'\t'+H(W(e.charCodeAt(0)-65,+e.slice(1)))+'\n';return o}
let{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(let id of F.readdirSync(IN)){let w;try{w=F.readFileSync(IN+'/'+id+'/workbook.txt','utf8')}catch{continue}let d=OU+'/'+id;F.mkdirSync(d,{recursive:true});F.writeFileSync(d+'/values.txt',Z(w))}
