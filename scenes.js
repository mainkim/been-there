// Original line drawings for the archive. Coordinates share a ground line at y=150.
const path = d => '<path d="'+d+'"/>';
const group = (x,y,body,scale=1) => '<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
const windows = (x,y,cols,rows) => Array.from({length:cols*rows},(_,i)=>group(x+(i%cols)*19,y+Math.floor(i/cols)*23,path('M0 12V0h9v12z M4.5 0v12 M0 5h9'))).join('');
const elm = path('M0 0q3-19 0-48m0 25-11-10m12 3 9-13 M-12-23c-13-2-17-13-12-21-6-9 0-18 8-20-1-8 6-15 14-14 8-8 20-2 22 6 11 3 14 14 9 22 6 14-7 25-18 23');
const campus = path('M0 150V87l18-4 78 1 10 5v61 M-6 86l17-25h85l15 25z M34 149v-25q9-15 18 0v25 M46 60V39l5-9 5 9v21')+windows(12,94,5,1);
const hall = path('M0 150V74l60-28 61 28v76 M-6 75l66-36 68 36z M10 80h100m-93 7v55m8-55v55m22-55v55m8-55v55m21-55v55m8-55v55m17-55v55 M5 144h110l5 6H0');
const tiled = path('M0 150V100m12-1v50m87-49v50m14-50v50 M-12 101q30-3 45-23h46q12 16 48 21-29 8-66 5-40 4-73-3z M10 96q20-3 28-13h35q8 9 27 12 M20 106v39h72v-39m-53 1v39m30-39v39m-47-22h67');
const ridge = path('M0 132q32-11 64-45t44-12q17 9 38-15t49-26q18 3 40 27t59 34');
const houses = path('M0 150v-41l33-23 36 22v42m-76-40 40-31 41 30 M47 89V76h10v20 M21 149v-25h14v25')+windows(46,118,1,1);
const ward = path('M0 150V65h138v85 M-5 65l15-14h122l12 14z M59 150v-22q11-17 22 0v22')+windows(10,76,7,2);
const shop = path('M0 150V59h108v91 M-4 59h116v-7H-4z M4 81h100l8 15H-3z M6 99v37h59V99z M77 150v-49h23v49 M8 67h92');
const tower = path('M0 150V40h32v110m6 0V65h25v85 M5 39V27h22v12')+windows(7,49,1,4);
const gate = path('M0 150V84h9v66m75 0V84h9v66 M-6 87h106v-6H-6z M-13 79q21 1 32-13h53q14 12 35 13-59 8-120 0z');
const press = path('M0 150v-11h6V84h-5v-6h56v6h-6v55h7v11 M11 86h34m-18 1v21m-6 1h14l5 7H17z M9 127h38v5H9z M26 96l27-10 4 3-30 11');
const terminal=path('M0 145v-16h68v16z M7 128l7-36h45l4 36z M18 119l3-20h31l2 20z M0 146h74m-64-10h34m4 0h8');
// An open specimen sheet and the broad-edge pen of a lettering studio.
const letteringDesk = path('M-44 121l16-61 135-13-12 66z M-39 115l15-50 124-12-11 56z M-53 123l155-13 7 5-160 14z M-30 128l-9 22m18-23-9 23m115-34 11 34m-21-34 12 34')+
 '<g transform="translate(3 65) rotate(-5) skewX(-10)" fill="currentColor" stroke="none"><text y="42" font-family="Georgia,serif" font-style="italic" font-size="49">Aa</text></g>'+
 path('M60 73l23-2m-25 7 21-2m-23 7 19-2m-22 8 18-2');
const nib = path('M5 145h20l-2-14H8z M10 130v-4h10v4 M34 141l11-21 39-47 4 3-38 48z M34 141l15-18m-3-3 4 4');
const letters=path('M0 145l5-21 41 4-4 20z M5 125l18 15 22-12 M10 120l2-12 38 5-2 15');
const book=path('M0 144v-21q11-3 25 4 13-7 27-4v21q-11-2-27 4-15-6-25-4z M25 128v20');
const diner=path('M0 150V94q0-9 12-9h127q12 0 12 9v56 M-4 99h160m-157 36h153m-148-6v-23h88v23z M23 106v23m23-23v23m23-23v23m39 21v-44h25v44 M94 85V48h5v37 M71 49q-9-3-5-9l6-9h69l-10 18z M78 38h44');
const scene = {
 gates:[campus,terminal,'Harvard and an early computer'],
 jobs:[letteringDesk,nib,'A lettering desk with italic specimens, an ink bottle, and a broad-edge pen'],
 burry:[ward,book,'A hospital ward and a book for study after hours'],
 kim:[tiled,letters,'An examination hall and papers'],
 confucius:[gate,book,'A state gate on the teaching road'],
 jeong:[tiled,letters,'A hillside study and letters from Gangjin'],
 buffett:[houses,book,'An Omaha house and a ledger'],
 franklin:[shop,press,'A Philadelphia print shop and hand press'],
 bezos:[shop,book,'A bookshop window and an open book'],
 yi:[gate,path('M0 148v-57m31 57v-57M-4 97h39m-39 8h39m-39 8h39'),'A riding ground and training hurdle'],
 nightingale:[ward,path('M2 147h28m-24-3 4-20h13l4 20z M10 122q-2-12 6-13 8-1 8 13 M12 133h8'),'A training ward and a hand lamp'],
 huang:[diner,path('M0 145h32v-24H0z M7 128h18v10H7z M4 116v5m7-5v5m7-5v5m7-5v5m-20 24v5m8-5v5m8-5v5'),'A roadside diner and a chip']
};
const glasses=path('M11 16h6v4h-6zm7 0h6v4h-6z');
const hair={
 cap:path('M4 11l4-7 12-1 4 7 6 2H6z'),
 bun:path('M6 14q-9-1-5-8 4-4 9 1 7-8 14 1l1 5q-8-4-16 3z'),
 scholar:path('M2 11h26l-3-3-4-1-2-9-8 1-2 8-5 1z'),
 short:path('M5 14q-3-9 6-12 10-4 14 7-6 2-9-1l-5 5z')
};
const costumes={
 gates:['short',glasses,'jacket'],burry:['short','', 'coat'],kim:['scholar','','robe'],confucius:['scholar',path('M15 23q3 13 9 15l-1-15'),'robe'],jeong:['scholar','','robe'],buffett:['short',glasses,'jacket'],franklin:['bun',glasses,'coat'],bezos:['short','','jacket'],yi:['cap','','robe'],nightingale:['bun','','dress'],huang:['short',glasses,'jacket']
};
function reedStudent(){
 // A study-era silhouette: long hair, an open shirt, flared jeans and a folio.
 return '<g class="story-figure reed-student" stroke-width="1.25">'+
 '<g class="far-leg">'+path('M9 42l6 2-2 16-6 14 2 2-2 2-12-1 1-3 4-2 7-15z')+'</g>'+
 '<g class="near-leg">'+path('M13 44l8-2 3 16 4 12 3 3-1 3-11 1-1-2 3-4-7-14z')+'</g>'+
 path('M9 23l10-2 5 7 1 14 3 7-24 1 1-9z M10 27l4 6 4-8 3 5 2 15 M9 43l9 1')+
 path('M9 10q4-10 12-4 4 3 3 9l3 4-3 1-1 5-6 1-5-3-4-4z')+
 path('M4 20Q0 12 5 5q3-7 12-6 9 1 9 11-4-1-7-5 0 6-5 9l-1 9-5 4 1-4-7 2z')+
 path('M11 30l3 6 12-1 4-3 3 3-4 4-16 3-6-7')+
 '<g transform="rotate(-11 25 42)">'+path('M21 33h12v20H20z M23 35v15')+'</g></g>';
}
function figure(id){
 if(id==='jobs')return reedStudent();
 const [style,detail,garment]=costumes[id];
 const long=['robe','dress','coat'].includes(garment);
 const hem=long?59:46;
 return '<g class="story-figure" stroke-width="1.45">'+
 '<g class="far-leg">'+path('M10 43l2 15-6 15-5 2 1 2h9l10-19 1-14z')+'</g>'+
 '<g class="near-leg">'+path('M15 42l7 15 6 16 6 2-1 2H23l-8-17-8-13z')+'</g>'+
 path('M8 26l8-3 7 3q4 9 2 17l'+(long?'5':'1')+' '+(hem-43)+'q-12 4-26 0l3-20z')+
 (garment==='jacket'?path('M11 26l4 10 6-10m-5 9v10m5-5h4'):garment==='robe'?path('M8 28l12 11-9 18m-5-16h18'):garment==='dress'?path('M8 31l9 7 6-8m-14 11h15m-7 3 3 13'):path('M10 26q6 6 12 0'))+
 path('M6 14q0-10 10-10 8 0 9 10l3 4-3 1-1 5-7 1-2 3-6-3 1-5z')+hair[style]+detail+
 '<g class="near-arm">'+path('M10 29q4-2 6 3l4 9 9-2 2 3-13 5-8-11')+'</g></g>';
}
export function personScene(id,topic){
 let [building,object,description]=scene[id];
 if(id==='buffett'&&topic==='fail'){building=hall;description='A university hall and a ledger';}
 const studio=id==='jobs';
 const rural=['confucius','yi','jeong','kim'].includes(id);
 const backdrop=studio?path('M5 132q32-19 44-49t-3-22q-20 18-16 45t44 14q20-9 38-32'):rural?ridge: id==='buffett'&&topic!=='fail'?group(52,40,houses,.73):group(62,150,elm,.7);
 return '<div class="person-scene" role="img" aria-label="'+description+'"><svg class="scenery" viewBox="0 0 390 154" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g opacity=".45" stroke-width="1.05">'+backdrop+'</g><g stroke-width="1.5">'+group(174,0,building)+group(95,0,object)+(studio?group(315,0,path('M0 148l8-57 35-4-6 61z M14 124q3-24 10-23t3 23m-14-7 15-1')):group(348,150,elm,.52))+'</g><path d="M0 150h390" opacity=".6"/></g></svg><svg class="scene-traveller" viewBox="-3 -5 42 86" aria-hidden="true">'+figure(id)+'</svg></div>';
}
