
const T=[["Reducida 1", 0, 670, 653.59, 718.94], ["Reducida 2", 670, 900, 718.95, 900], ["Reducida 3", 900, 1166.7, 849.67, 1166.7], ["General 1", 1166.7, 1300, 950.98, 1300], ["General 2", 1300, 1500, 960.78, 1500], ["General 3", 1500, 1700, 960.78, 1700], ["General 4", 1700, 1850, 1143.79, 1850], ["General 5", 1850, 2030, 1209.15, 2030], ["General 6", 2030, 2330, 1274.51, 2330], ["General 7", 2330, 2760, 1356.21, 2760], ["General 8", 2760, 3190, 1437.91, 3190], ["General 9", 3190, 3620, 1519.61, 3620], ["General 10", 3620, 4050, 1601.31, 4050], ["General 11", 4050, 6000, 1732.03, 5101.2], ["General 12", 6000, null, 1928.1, 5101.2]];
const fmt=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
const $=id=>document.getElementById(id);
const RATE=0.315, SOC_MIN=1424.40;
function tramoIdx(r){ for(let i=0;i<T.length;i++){const [n,lo,hi]=T[i]; if(hi===null||r<=hi) return i;} return T.length-1; }
function calc(keepBase){
  const ing=+$('ing').value||0, gas=+$('gas').value||0, g=+$('tipo').value;
  const rend=Math.max(0,(ing-gas)*(1-g)/12);
  const i=tramoIdx(rend); let [n,lo,hi,bmin,bmax]=T[i];
  if(g===0.03 && bmin<SOC_MIN){ bmin=SOC_MIN; if(bmax<SOC_MIN) bmax=SOC_MIN; }
  $('r-rend').textContent=fmt(rend); $('r-tramo').textContent=n;
  $('r-bases').textContent=fmt(bmin)+' / '+fmt(bmax);
  $('r-cuota').textContent=fmt(bmin*RATE)+' /mes'; $('r-max').textContent=fmt(bmax*RATE);
  $('r-anual').textContent=fmt(bmin*RATE*12);
  const s=$('base'); s.min=bmin; s.max=bmax; s.step=0.01; if(!keepBase||+s.value<bmin||+s.value>bmax) s.value=bmin;
  $('base-v').textContent=fmt(+s.value); $('r-elegida').textContent=fmt(+s.value*RATE)+' /mes';
  document.querySelectorAll('#tabla tbody tr').forEach(tr=>tr.classList.toggle('hl',+tr.dataset.i===i));
}
['ing','gas','tipo'].forEach(id=>$(id).addEventListener('input',()=>{calc(false);}));
$('base').addEventListener('input',()=>calc(true));
let tracked=false; $('ing').addEventListener('change',()=>{if(!tracked&&window.siteTrack){siteTrack('calc-used');tracked=true;}});
calc(false);
