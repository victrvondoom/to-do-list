const regions = [
  {name:'India',lat:22,lon:79,zone:'Asia/Kolkata'},
  {name:'United Kingdom',lat:52,lon:-1,zone:'Europe/London'},
  {name:'UAE',lat:24,lon:54,zone:'Asia/Dubai'},
  {name:'Japan',lat:36,lon:138,zone:'Asia/Tokyo'},
  {name:'Singapore',lat:1.3,lon:104,zone:'Asia/Singapore'},
  {name:'Australia',lat:-29,lon:143,zone:'Australia/Sydney',note:'AOSSIE is an Australian open-source organization.',url:'#open-source/program-0/aossie'}
];
const rad = Math.PI / 180;
const vector = (lat,lon) => {
  const p = lat * rad;
  const l = lon * rad;
  return [Math.cos(p)*Math.cos(l),Math.cos(p)*Math.sin(l),Math.sin(p)];
};
const anchors = regions.map(region => ({...region,position:vector(region.lat,region.lon)}));
const routes = anchors.slice(1).map(({position:target}) => {
  const home = anchors[0].position;
  const dot = Math.max(-1,Math.min(1,home.reduce((sum,v,i)=>sum+v*target[i],0)));
  const angle = Math.acos(dot);
  return Array.from({length:27},(_,index) => {
    const t = index / 26;
    if (angle < 1e-6) return [...home];
    const first = Math.sin((1-t)*angle) / Math.sin(angle);
    const second = Math.sin(t*angle) / Math.sin(angle);
    const lift = 1 + .15 * Math.sin(Math.PI*t);
    return home.map((value,i)=>(value*first+target[i]*second)*lift);
  });
});

export function mountGlobe(host) {
  const canvas = host.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const controls = host.querySelector('.regions');
  const detail = host.querySelector('.globe-detail');
  let points = [];
  let lat = 21;
  let lon = 75;
  let selected = 0;
  let drag = null;
  let targets = [];
  let frame = null;

  function draw() {
    frame = null;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio,2);
    if (canvas.width !== Math.round(width*ratio) || canvas.height !== Math.round(height*ratio)) {
      canvas.width = Math.round(width*ratio);
      canvas.height = Math.round(height*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,width,height);
    const cx = width/2;
    const cy = height/2 + 1;
    const radius = Math.min(height*.43,width*.34);
    const sp = Math.sin(lat*rad), cp = Math.cos(lat*rad);
    const sl = Math.sin(lon*rad), cl = Math.cos(lon*rad);
    function project([x,y,z]) {
      const east = -sl*x + cl*y;
      const axial = cl*x + sl*y;
      const north = cp*z - sp*axial;
      const outward = cp*axial + sp*z;
      return {x:cx+radius*east,y:cy-radius*north,z:outward};
    }
    const shade = ctx.createRadialGradient(cx-radius*.28,cy-radius*.27,3,cx,cy,radius*1.04);
    shade.addColorStop(0,'#ffffff');
    shade.addColorStop(.68,'#f3efe5');
    shade.addColorStop(1,'#e2dbcc');
    ctx.beginPath();
    ctx.arc(cx,cy,radius,0,Math.PI*2);
    ctx.fillStyle=shade;
    ctx.shadowColor='rgba(120,106,78,.22)';
    ctx.shadowBlur=16;
    ctx.fill();
    ctx.shadowBlur=0;
    ctx.strokeStyle='rgba(130,118,92,.32)';
    ctx.lineWidth=1;
    ctx.stroke();
    for (const point of points) {
      const p=project(point);
      if (p.z < .018) continue;
      ctx.fillStyle='rgba(38,46,72,' + (.24+p.z*.55) + ')';
      const size = Math.max(.7,.85+p.z*.7);
      ctx.fillRect(p.x,p.y,size,size);
    }
    for (const [index,route] of routes.entries()) {
      ctx.beginPath();
      let visible=false;
      for (const point of route) {
        const p=project(point);
        if (p.z<0) { visible=false; continue; }
        if (visible) ctx.lineTo(p.x,p.y);
        else ctx.moveTo(p.x,p.y);
        visible=true;
      }
      ctx.strokeStyle=selected===0||selected===index+1?'rgba(179,106,36,.85)':'rgba(179,106,36,.34)';
      ctx.lineWidth=selected===index+1?1.8:1;
      ctx.stroke();
    }
    targets=[];
    for (const [index,region] of anchors.entries()) {
      const p=project(region.position);
      if(p.z<.025) continue;
      targets.push({...p,index});
      ctx.beginPath();
      ctx.arc(p.x,p.y,index===selected?5:3.2,0,Math.PI*2);
      ctx.fillStyle=index===selected?'#1f3488':'#b36a24';
      ctx.fill();
      if (index===selected) {
        ctx.beginPath();
        ctx.arc(p.x,p.y,8.5,0,Math.PI*2);
        ctx.strokeStyle='rgba(31,52,136,.42)';
        ctx.stroke();
      }
    }
  }
  function schedule() {
    if (frame===null) frame=requestAnimationFrame(draw);
  }
  function describe() {
    const region=anchors[selected];
    detail.replaceChildren();
    const time = new Intl.DateTimeFormat(undefined,{timeZone:region.zone,timeStyle:'medium',timeZoneName:undefined}).format(new Date());
    const label=document.createElement('span');
    label.textContent=region.name+' · '+time;
    detail.append(label);
    if(region.url){
      const link=document.createElement('a');
      link.href=region.url;
      link.textContent='Explore AOSSIE';
      link.title=region.note;
      detail.append(link);
    }
  }
  function select(index,recenter) {
    selected=index;
    if(recenter){
      lat=anchors[index].lat;
      lon=anchors[index].lon;
    }
    for(const [i,button] of [...controls.children].entries()) button.setAttribute('aria-pressed',String(i===index));
    describe();
    schedule();
  }
  for(const [index,region] of anchors.entries()){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=region.name;
    button.addEventListener('click',()=>select(index,true));
    controls.append(button);
  }
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0) return;
    drag={x:event.clientX,y:event.clientY,lon,lat};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!drag) return;
    lon=drag.lon-(event.clientX-drag.x)*.42;
    lat=Math.max(-83,Math.min(83,drag.lat+(event.clientY-drag.y)*.42));
    schedule();
  });
  canvas.addEventListener('pointerup',event=>{
    if(!drag) return;
    if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<5){
      const rect=canvas.getBoundingClientRect();
      const match=targets.find(p=>Math.hypot(p.x-event.clientX+rect.left,p.y-event.clientY+rect.top)<11);
      if(match) select(match.index,false);
    }
    drag=null;
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if(event.key==='ArrowLeft') lon-=12;
    if(event.key==='ArrowRight') lon+=12;
    if(event.key==='ArrowUp') lat=Math.min(83,lat+10);
    if(event.key==='ArrowDown') lat=Math.max(-83,lat-10);
    schedule();
  });
  new ResizeObserver(schedule).observe(canvas);
  select(0,false);
  const clockTimer = setInterval(() => {
    if (!host.isConnected) { clearInterval(clockTimer); return; }
    describe();
  },1000);
  fetch('./assets/land-points.json').then(response=>{
    if(!response.ok) throw Error('Land data could not be loaded.');
    return response.json();
  }).then(data=>{points=data.map(([lat,lon])=>vector(lat,lon));schedule();})
    .catch(()=>{host.querySelector('.globe-caption').textContent='Land outlines unavailable. Region controls still work.';});
}
