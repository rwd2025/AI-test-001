
function add(c,t){let d=document.createElement('div');d.className='msg '+c;d.innerHTML=t;chat.appendChild(d);}
function answer(q){
let l=q.toLowerCase();
if(l.includes('how do i')&&l.includes('water pump'))
 return 'Procedure: Drain coolant, remove belt, remove hoses, remove pump, clean surface, install new gasket/pump, refill coolant, pressure test. Need torque specs?';
if(l.includes('spn')||l.includes('fmi'))
 return 'Fault detected. Provide engine and full code details. Common causes, diagnostics, and repair path should be reviewed.';
if(l.includes('valve lash')||l.includes('overhead'))
 return 'High-risk engine specification. Need engine family/ESN/CPL before giving specs.';
if(l.includes('invoice'))
 return 'Invoice mode: collect labor, travel, parts, service call, and work performed.';
if(l.includes('need')&&l.includes('water pump'))
 return 'Parts mode: identify truck/VIN and determine likely water pump.';
return 'I understand the question. Explain the truck, engine, and goal.';
}
function ask(){
let q=document.getElementById('q').value;
add('user',q); add('ai',answer(q)); document.getElementById('q').value='';
}
const chat=document.getElementById('chat');
