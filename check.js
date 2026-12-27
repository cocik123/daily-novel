// 자료 검사: node check.js
const fs=require('fs'),rd=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const{G,K,NOTE,SLOTS,SEED,FROM,by}=new Function(rd('data.js')+';return{G,K,NOTE,SLOTS,SEED,FROM,by}')();
let bad=0;const err=(w,m)=>{bad++;console.log(w,m)},ids=new Set();
const FIELD=['id','ti','no','g','t','z','A','B','b','w','l','n','ask','try','s','a'];
for(const x of K){const e=m=>err(x.id,m);if(ids.has(x.id))e('번호 중복');ids.add(x.id);
 for(const f of FIELD)if(f!='n'&&!x[f])e(f+' 없음');for(const f in x)if(!FIELD.includes(f))e('모르는 칸 '+f);
 if(!NOTE[x.no])e('노션 주소 없음');if(x.z.length>60)e('쉬운 한 줄이 김 '+x.z.length);
 for(const f of['l','n'])if(x[f]&&(!x[f][0]||!x[f][1]))e(f+' 모양');
 if(x.ask.o.length!=3||x.ask.stars!=1||!x.ask.q||!x.ask.why)e('물음 모양');
 // 보기를 섞어서 보여 주므로 풀이에서 순서로 가리키면 안 된다
 if(/첫째|둘째|셋째|[123]번|첫 번째|두 번째|세 번째/.test(x.ask.why))e('풀이가 보기의 순서를 가리킴');
 if(/[<>&]/.test(JSON.stringify(x)))e('꺾쇠나 &');}
for(const n in NOTE)if(!K.some(x=>x.no==n))err('레슨 '+n,'카드 없음');
for(const s of SLOTS)if(!by[s.c])err(s.k,'없는 카드 '+s.c);
for(const[a,b]of Object.entries(FROM))if(!by[a]||!by[b])err(a,'이어 쓰는 카드');
for(const k in SEED){if(!SLOTS.some(s=>s.k==k))err(k,'뼈대에 없는 씨앗');if(k!='rule'&&new Set(SEED[k]).size!=SEED[k].length)err(k,'씨앗 중복')}
{const n=rd('sw.js').match(/N = (\d+)/)[1];if([...rd('index.html').matchAll(/\?v=(\d+)/g)].some(m=>m[1]!=n))err('sw.js','index.html의 ?v= 번호와 다름')}
const L=new Function(rd('theory.js')+';return L')();
if(L.length!=Object.keys(NOTE).length)err('이론','레슨 수 '+L.length);
L.forEach((x,i)=>{const e=m=>err(x.id,m);if(x.no!=i+1)e('차례');if(!x.ti||!x.t||!x.r)e('빈칸');if(x.k.length<1||x.p.length<2||x.w.length<3||x.d.length<3||x.m.length!=3||x.q.length<2)e('모자란 칸');
 for(const[f,n]of[['p',2],['w',2],['d',2],['m',3],['q',2]])for(const v of x[f])if(v.length!=n||v.some(t=>!t))e(f+' 모양 '+v[0]);
 if(/[<>&]/.test(JSON.stringify(x)))e('꺾쇠나 &')});
if([...rd('index.html').matchAll(/src="(\w+\.js)\?/g)].some(m=>!rd('sw.js').includes(m[1])))err('sw.js','저장 목록에 빠진 파일');
const long=K.filter(x=>x.ask.o.every((t,i)=>i==x.ask.ok||t.length<x.ask.o[x.ask.ok].length)).length;
console.log(`${G.length}묶음 ${K.length}장, 이론 ${L.length}개, 정답이 가장 긴 물음 ${long}개, 문제 ${bad}개`);process.exit(bad?1:0);
