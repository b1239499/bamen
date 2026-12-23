// 奇門排盤核心。日盤依《奇門遁甲統宗》附日奇門起例；年、月盤用陰遁轉盤。
(function(root){
const STEM='甲乙丙丁戊己庚辛壬癸',BR='子丑寅卯辰巳午未申酉戌亥';
const RING=[1,8,3,4,9,2,7,6];                       // 由正北起順時針的宮位
const GATES=['休','生','傷','杜','景','死','驚','開'];
const STARS=['蓬','芮','沖','輔','禽','心','柱','任','英']; // 1 至 9 宮本位星
const RSTAR=['蓬','任','沖','輔','英','芮','柱','心'];     // 依 RING 次序
const ORDER='戊己庚辛壬癸丁丙乙';
const w=n=>((n-1)%9+9)%9+1;
const gzi=s=>{for(let i=0;i<60;i++)if(STEM[i%10]+BR[i%12]===s)return i;return -1};
function earth(ju,yang){const e={};[...ORDER].forEach((c,i)=>e[w(ju+(yang?i:-i))]=c);return e}
function placeGates(start,gate){const a=RING.indexOf(start),g=GATES.indexOf(gate),o={};
  for(let i=0;i<8;i++)o[RING[(a+i)%8]]=GATES[(g+i)%8];return o}
function dayChart(gz,yang){const i=gzi(gz),ju=[2,6,1,8,4,9][i%6],stars={};
  const rest=[1,2,3,4,6,7,8,9][Math.floor(i/3)%8];
  STARS.forEach((s,k)=>stars[w(8+i+k)]=s);
  return{gz,yang,ju,gates:placeGates(rest,'休'),stars,earth:earth(ju,yang)}}
function turnChart(gz,ju){const i=gzi(gz),e=earth(ju,false),x=Math.floor(i/10),lead='戊己庚辛壬癸'[x];
  const find=c=>+Object.keys(e).find(k=>e[k]===c),mid=p=>p===5?2:p;
  const from=find(lead),st=STEM[i%10]==='甲'?lead:STEM[i%10],to=mid(find(st));
  const gate=GATES[RING.indexOf(mid(from))],gp=mid(w(from-i%10));
  const stars={},a=RING.indexOf(mid(from)),b=RING.indexOf(to);
  for(let k=0;k<8;k++){const s=RSTAR[(a+k)%8];stars[RING[(b+k)%8]]=s==='芮'?'芮禽':s}
  return{gz,yang:false,ju,gates:placeGates(gp,gate),stars,earth:e}}
function charts(y,m,d,L){
  const l=L.Solar.fromYmdHms(y,m,d,12,0,0).getLunar(),t=L.Solar.fromYmd(y,6,15).getLunar().getJieQiTable();
  const n=y*1e4+m*100+d,k=s=>s.getYear()*1e4+s.getMonth()*100+s.getDay();
  const yang=n<k(t['夏至'])||n>=k(t['DONG_ZHI']);
  const yg=l.getYearInGanZhiExact(),mg=l.getMonthInGanZhiExact(),dg=l.getDayInGanZhi();
  // 干支年：立春前算前一年
  const gy=y-(((y-4)%60+60)%60===gzi(yg)?0:1),yj=[1,4,7][((Math.floor((gy-1864)/60)%3)+3)%3];
  return{lunar:l.toString(),day:dayChart(dg,yang),month:turnChart(mg,[1,4,7][Math.floor(gzi(yg)/5)%3]),year:turnChart(yg,yj)}}
root.Qimen={charts,RING,GATES};
})(typeof window==='undefined'?globalThis:window);
