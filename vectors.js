import {wordVector, positionVector, inputVector} from './model.js?v=vectors-8';
const $ = selector => document.querySelector(selector);
const labels = ['p₁', 'p₂', 'p₃'];
let seat = 0;
const cat = wordVector(0);

// Every chart in a comparison uses the same fixed, zero-centered scale.
function bars(values, limit, color, label, compact = false) {
 const width=300, height=compact?82:176, left=30, right=8;
 const top=compact?7:20, bottom=compact?7:32;
 const plotHeight=height-top-bottom, zero=top+plotHeight/2, step=(width-left-right)/8;
 return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}: ${values.map(v=>v.toFixed(4)).join(', ')}">
 ${[-limit,0,limit].map(v=>{const y=zero-v/limit*plotHeight/2;return `<line x1="${left}" x2="${width-right}" y1="${y}" y2="${y}" stroke="${v===0?'#9ba7bd':'#dde4ee'}"/><text x="${left-6}" y="${y+3}" text-anchor="end" class="vector-axis">${v>0?'+':''}${v}</text>`;}).join('')}
 ${values.map((v,d)=>{const h=Math.abs(v)/limit*plotHeight/2,x=left+step*d+5,y=v>=0?zero-h:zero;return `<rect x="${x}" y="${y}" width="${step-10}" height="${h}" rx="2" fill="${color}"><title>Dimension ${d+1}: ${v.toFixed(6)}</title></rect>${compact?'':`<text x="${x+(step-10)/2}" y="${height-12}" text-anchor="middle" class="vector-axis">${d+1}</text>`}`;}).join('')}</svg>`;
}
$('#position-options').innerHTML=[0,1,2].map(i=>`<label class="position-option"><input type="radio" name="vector-seat" value="${i}" ${i===0?'checked':''}><span class="position-preview"><span class="preview-heading">Seat ${i+1} <b>${labels[i]}</b></span>${bars(positionVector(i),1,'#087e86',`Position ${i+1}`,true)}</span></label>`).join('');
function render(){
 const p=positionVector(seat), sum=inputVector(0,seat);
 const chart=(heading,sub,values,color)=>`<figure class="vector-chart"><figcaption><strong>${heading}</strong><span>${sub}</span></figcaption>${bars(values,2,color,heading)}</figure>`;
 $('#vector-addition').innerHTML=chart('cat embedding','Word stays the same',cat,'#63708a')+'<span class="vector-operator" aria-hidden="true">+</span>'+chart(labels[seat],`Position ${seat+1}`,p,'#087e86')+'<span class="vector-operator" aria-hidden="true">=</span>'+chart('Attention input','Before Q, K and V projections',sum,'#345ce6');
 $('#vector-insight').textContent=seat===0?'Start at seat 1, then choose seat 2 or 3. Watch the position vector and the sum change; the cat embedding stays fixed.':`At seat ${seat+1}, cat receives ${labels[seat]} instead of p₁. The same word now enters attention as a different input vector.`;
 $('#vector-numbers').innerHTML=`<table class="vector-table"><caption>Component-wise addition: cat + ${labels[seat]} = input</caption><thead><tr><th scope="col">Dimension</th><th scope="col">cat</th><th scope="col">${labels[seat]}</th><th scope="col">Input</th></tr></thead><tbody>${cat.map((v,d)=>`<tr><th scope="row">${d+1}</th><td>${v.toFixed(4)}</td><td>${p[d].toFixed(4)}</td><td>${sum[d].toFixed(4)}</td></tr>`).join('')}</tbody></table><p class="vector-caption">Values are rounded for display; calculations use full precision. Vector dimensions are not named semantic features.</p>`;
}
$('#position-picker').onchange=event=>{seat=Number(event.target.value);render();};
render();
