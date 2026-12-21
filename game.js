const grid=document.querySelector('#board'),msg=document.querySelector('#msg'),counter=document.querySelector('#count');
const colors=['','#ff3860','#2586ff','#87cc16','#ed29b6','#02c6bb','#ff8220','#994fff','#00ae72'];
let tiles,path,moves;
function render(){
 grid.innerHTML=tiles.map((n,i)=>'<b data-id="'+i+'" style="--c:'+colors[1+(n-1)%8]+'">'+n+'</b>').join('');
 counter.textContent=moves+(moves===1?' merge':' merges');
}
function line(ids){
 grid.querySelector('svg')?.remove();
 let points=ids.map(i=>{let t=grid.children[i];return [t.offsetLeft+t.offsetWidth/2,t.offsetTop+t.offsetHeight/2]});
 grid.insertAdjacentHTML('beforeend','<svg><polyline points="'+points.join(' ')+'" stroke="white" stroke-width="5" fill="none"/>'+points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="white"/>').join('')+'</svg>');
}
function start(){
 tiles=[...'153113233142622625162463537614666324411722842758'].map(Number);
 moves=0;path=[];render();line([6,13,14,20]);msg.textContent='Drag across the blue 2s to play';
}
document.querySelector('#reset').onclick=start;
grid.onpointerdown=e=>{
 if(!e.isPrimary||!e.target.dataset.id)return;
 grid.setPointerCapture(e.pointerId);path=[+e.target.dataset.id];line(path);
};
grid.onpointermove=e=>{
 if(!path.length||!grid.hasPointerCapture(e.pointerId))return;
 let i=Number(document.elementFromPoint(e.clientX,e.clientY)?.dataset.id),j=path.at(-1);
 if(!Number.isInteger(i)||tiles[i]!==tiles[j]||Math.abs(i%6-j%6)>1||Math.abs((i/6|0)-(j/6|0))>1)return;
 if(i===path.at(-2))path.pop();else if(!path.includes(i))path.push(i);
 line(path);
};
grid.onpointercancel=()=>{path=[];line([])};
grid.onpointerup=e=>{
 if(!path.length||!e.isPrimary)return;
 if(path.length<3){msg.textContent='Connect at least 3 matching tiles';line([])}
 else{
 let n=tiles[path.at(-1)]+Math.floor(path.length/3);
 path.forEach(i=>tiles[i]=0);tiles[path.at(-1)]=n;
 for(let c=0;c<6;c++){
 let col=tiles.filter((v,i)=>i%6===c&&v);
 for(let i=42+c;i>=0;i-=6)tiles[i]=col.pop()||1+Math.floor(Math.random()*4);
 }
 moves++;render();msg.textContent='You made a '+n+'! Keep chaining.';
 }
 path=[];
};
start();
