const photos=[], words=new Set(), surface=(w,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const displays=['display0.png','display1.png','display2.png','display3.png','display4.png','display5.png']
const scenes={
 陪伴:[0,'丝绒暖夜','#ffae52',0],
 重逢:[2,'重逢灯火','#ff963e',1],
 浪漫:[3,'玫瑰剧场','#ff639d',2],
 幸运:[1,'翡翠金铃','#22dc94',3],
 自由:[4,'极光漫游','#27f5e6',4],
 成长:[1,'松林新芽','#9adc56',5],
 勇敢:[0,'红幕金星','#ff9d28',6],
 希望:[5,'暖灯初雪','#96cfff',7],
 平静:[2,'金灯琥珀','#ffcb70',8],
 忙碌:[3,'焦糖可可','#ffba72',3],
 疲惫:[4,'晚安月光','#ba88ff',5],
 释怀:[5,'薄荷微光','#84eadc',1]
}
const gifts={
 陪伴:['相拥之心',0,'今晚的灯光里，有你真好。'],
 重逢:['重逢铃铛',3,'隔了好久，终于又在同一张照片里。'],
 浪漫:['冬日玫瑰',4,'把今晚的心动，藏进圣诞树的灯光里。'],
 幸运:['幸运四叶草',5,'平安夜的小幸运，刚好被你拍到了。'],
 自由:['逐光飞鸟',1,'今晚随心走走，看看哪扇窗先亮。'],
 成长:['小小冷杉',6,'小树悄悄长高，今晚也戴上了星星。'],
 勇敢:['星际火箭',7,'借一颗星的勇气，说出今晚的心愿。'],
 希望:['许愿流星',8,'雪慢慢落，明天的路慢慢亮。'],
 平静:['晚安月亮',2,'今晚，听得见雪落在窗台上的声音。'],
 忙碌:['暖手可可',9,'忙了一天，坐下来喝杯热可可吧。'],
 疲惫:['好梦小熊',10,'今晚早点休息，树上的灯替你守夜。'],
 释怀:['轻舟',11,'把心事放上小船，今夜轻一点。']
}
const load=async src=>{let im=new Image();im.src=src;await im.decode();return im}
let busy=false,opened=false,collection
function label(c,t,x,y,size){
 c.save();c.fillStyle='#ffe5b6';c.font=size+'px PatchCN, sans-serif';c.textAlign='center';c.shadowColor='#100700';c.shadowBlur=8;c.fillText(t,x,y,975);c.restore()
}
function choose(tags){
 const [id,title,light,offset]=scenes[tags[0]]
 const [name,,note]=gifts[tags[0]]
 return {src:displays[id],id,title,light,offset,name,note}
}
function windowScene(c,bg,scene,tags){
 const scale=Math.max(1080/bg.width,1920/bg.height)
 const w=bg.width*scale,h=bg.height*scale
 c.imageSmoothingQuality='high'
 c.drawImage(bg,(1080-w)/2,(1920-h)/2,w,h)
 c.save();c.globalCompositeOperation='screen'
 function glow(x,y,r,color,strength){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,color+'00')
  c.globalAlpha=strength;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 const colors=tags.map(w=>scenes[w][2])
 const start=580
 for(let row=0;row<5;row++){
  const n=6+row*2
  for(let i=0;i<n;i++){
   const level=start+(1570-start)*row/4
   const u=i/(n-1),x=540+(u-.5)*(260+row*150)
   const y=level+60*Math.sin(Math.PI*u)+16*Math.sin(i*13.8+scene.offset+row)
   const color=colors[(i+row)%colors.length]
   glow(x,y,36,color,.43);glow(x,y,11,color,1);glow(x,y,5,'#fff8cf',1)
  }
 }
 c.restore()
}
const paper=['#F8E7A0','#F1A7B9','#A9D8ED','#B9D9BD','#D4BBEC','#EF8977','#FFF1D4']
const shapes=['鸟衔球','猫心','猫耳','星芒','小熊','花瓣']
const tau=Math.PI*2
function star(n,r=1,q=.45){
 const path=new Path2D()
 for(let j=0;j<2*n;j++){
  const a=Math.PI*j/n-Math.PI/2,d=j%2?q:r
  path.lineTo(d*Math.cos(a),d*Math.sin(a))
 }
 path.closePath();return path
}
function outline(k){
 const path=new Path2D()
 if(k===1)return new Path2D('M0 .94 C-.2 .75 -1 .21 -1 -.32 C-1 -.96 -.35 -1.13 0 -.62 C.35 -1.13 1 -.96 1 -.32 C1 .21 .2 .75 0 .94Z')
 if(k===4)return star(5,1,.65)
 if(k===0)path.arc(0,0,.98,0,tau)
 if(k===2)for(let i=0;i<=360;i++){
  let a=tau*i/360,r=.91+.075*Math.cos(10*a)
  path.lineTo(Math.cos(a)*r,Math.sin(a)*r)
 }
 if(k===3)for(let j=0;j<4;j++)for(let i=0;i<180;i++){
  let x=i/100-.9,y=-.94+.045*Math.cos(i*tau/18)
  path.lineTo([x,-y,-x,y][j],[y,x,-y,-x][j])
 }
 if(k===5)path.roundRect(-.86,-.98,1.72,1.96,.04)
 path.closePath();return path
}
// Paper silhouettes in a shared 400 × 400 ornament coordinate system.
const wing='M0 67L31 50Q45 22 86 43L134 2L126 26L153 12L140 37L168 28L140 55L208 38L189 61L207 75L131 74Q135 109 77 121L86 100L62 106L76 84Q45 84 33 64Z'
const kitty='M20 127Q-6 123 3 94C14 70 34 94 20 99Q14 88 11 99Q4 115 24 118C10 84 57 78 46 47Q28 32 35 2L50 16Q61 11 71 16L85 3L84 32Q83 44 66 49Q66 77 82 103L85 117Q99 118 94 127Z'
const bow='M0 0C-34 -34 -87 -50 -77 -11L-71 15Q-66 36 -11 7Q-26 57 -75 91L-41 86L-30 106Q-7 81 1 20Q8 75 48 98L50 74L80 80Q36 51 12 8Q77 39 77 16L83 -21Q83 -50 0 0Z M-12 -3Q-54 -24 -62 -15Q-65 -4 -12 -3ZM15 -4Q61 -9 65 -18Q60 -26 15 -4Z'
const cub='M-63 42Q-81 22 -61 -16C-92 -48 -43 -73 -28 -44Q0 -54 28 -44C43 -73 92 -48 61 -16Q81 22 63 42Z M-44 -24a11 11 0 1 0 -1 -1Z M44 -24a11 11 0 1 0 -1 -1Z M-25 -1a5 5 0 1 0 1 0Z M25 -1a5 5 0 1 0 1 0Z M-9 10Q0 5 9 10L0 20Z'
function cut(c,d,x,y,scale,col,flip=1){
 c.save();c.translate(x,y);c.scale(scale*flip,scale);c.fillStyle=col;c.fill(new Path2D(d),'evenodd');c.restore()
}
function bounds(){return {x:200,y:200}}
function silhouette(k){
 if(k===0)return new Path2D('M-166 5 Q-170 -113 -70 -144 L-8 -181 L56 -145 Q163 -119 163 6 Q159 164 0 177 Q-157 162 -166 5Z')
 if(k===1)return new Path2D('M0 168 C-48 120 -185 45 -180 -66 C-175 -169 -68 -189 0 -104 C69 -189 178 -167 180 -65 C187 37 44 125 0 168Z')
 if(k===2)return new Path2D('M-139 -53 Q-159 -130 -143 -174 Q-97 -166 -55 -123 Q0 -145 55 -123 Q101 -166 143 -174 Q159 -121 139 -53 C217 70 134 157 0 157 C-130 157 -217 68 -139 -53Z')
 if(k===3)return star(5,195,122)
 if(k===4)return new Path2D('M-127 -61 C-222 -134 -101 -224 -60 -132 Q0 -152 60 -132 C101 -224 222 -134 127 -61 C211 82 115 164 0 164 C-115 164 -211 82 -127 -61Z')
 const d=new Path2D()
 for(let j=0;j<=320;j++){let a=tau*j/320,r=160+22*Math.cos(8*a);d.lineTo(r*Math.cos(a),r*Math.sin(a))}
 d.closePath();return d
}
let fabric,ornaments,brandTag
const branding=load("tag.png")
const kit=Promise.all([load('wool.png'),load('trims.png')]).then(([w,t])=>{fabric=w;ornaments=t})
const swatches=new Map()
function felt(c,color){
 if(!fabric)return color
 if(!swatches.has(color)){
  const cloth=surface(800),g=cloth.getContext('2d')
  g.fillStyle=color;g.fillRect(0,0,800,800)
  g.globalCompositeOperation='multiply';g.globalAlpha=.26;g.drawImage(fabric,0,0,800,800)
  g.globalCompositeOperation='overlay';g.globalAlpha=1;g.drawImage(fabric,0,0,800,800)
  g.globalCompositeOperation='source-over'
  const l=g.createLinearGradient(0,0,340,400)
  l.addColorStop(0,'#fff5dc58');l.addColorStop(.44,'#ffddaa00');l.addColorStop(1,'#55201246')
  g.fillStyle=l;g.fillRect(0,0,800,800);swatches.set(color,cloth)
 }
 return c.createPattern(swatches.get(color),'repeat')
}
function jewel(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r,r)
 const ring=c.createLinearGradient(-1,-1,.8,.8)
 ;['#77522d','#ffe7a3','#97622c','#fff5c6','#9b6d30'].forEach((v,i)=>ring.addColorStop(i/4,v))
 c.fillStyle=ring;c.beginPath();c.arc(0,0,1.18,0,tau);c.fill()
 const tones=['#fff9ef','#a38c7c','#ebe3d4','#857971','#fff','#e1d2c6','#fff','#8a7260','#f5eedc','#c7bcae','#786052','#fff']
 tones.forEach((v,i)=>{
  const a=i*tau/12,b=a+tau/12;c.fillStyle=v;c.beginPath();c.moveTo(-.17,-.14);c.lineTo(Math.cos(a),Math.sin(a));c.lineTo(Math.cos(b),Math.sin(b));c.fill()
 })
 c.fillStyle='#fffefa';c.beginPath();c.arc(-.22,-.24,.38,0,tau);c.fill();c.restore()
}
const cells=[
 [4,0,410,401,220,20],[425,0,405,401,620,66],[838,0,415,401,1035,20],
 [4,402,407,401,220,422],[417,402,414,401,628,474],[835,403,418,400,1039,421],
 [0,805,414,449,219,827],[419,805,412,449,624,831],[835,805,419,449,1047,826]
]
function embroidered(c,k,x,y,size,anchor){
 const [sx,sy,w,h,ax,ay]=cells[k],s=size/Math.max(w,h)
 const u=x+(ax-sx-w/2)*s,v=y+(ay-sy-h/2)*s
 c.save()
 if(anchor){
  c.strokeStyle='#ffe0a7c9';c.lineWidth=.62;c.beginPath();c.moveTo(...anchor);c.lineTo(u,v);c.stroke()
  if(v-anchor[1]>27)jewel(c,u+(anchor[0]-u)*.29,v+(anchor[1]-v)*.29,1.55)
 }
 c.shadowColor='#210e04ac';c.shadowBlur=8;c.shadowOffsetY=5
 c.drawImage(ornaments,sx,sy,w,h,x-w*s/2,y-h*s/2,w*s,h*s)
 c.restore()
}
function drawPhoto(p,out){
 const c=out.getContext('2d'),col=paper[p.color],scale=out.width/400
 c.clearRect(0,0,out.width,out.height);c.save();c.scale(scale,scale)
 c.save();c.translate(200,200)
 const path=silhouette(p.k)
 const wool=felt(c,col)
 c.lineJoin='round';c.lineWidth=9
 c.save();c.translate(1,4);c.strokeStyle='#663c28';c.stroke(path);c.restore()
 c.strokeStyle=wool;c.fillStyle=wool;c.stroke(path);c.fill(path)
 c.save();c.scale(.968,.968);c.setLineDash([4,5]);c.lineCap='round'
 c.lineWidth=2.5;c.strokeStyle='#53281070';c.stroke(path);c.translate(0,-1)
 c.lineWidth=1.5;c.strokeStyle='#fff5d2ef';c.stroke(path);c.restore()
 c.scale(.886,.886);c.strokeStyle='#3516096e';c.lineWidth=6;c.stroke(path);c.clip(path)
 const w=[338,368,342,376,340,368][p.k],h=[366,344,356,394,352,368][p.k]
 const f=Math.max(w/p.im.width,h/p.im.height)*p.z,iw=f*p.im.width,ih=f*p.im.height
 p.x=Math.max((w-iw)/2,Math.min((iw-w)/2,p.x));p.y=Math.max((h-ih)/2,Math.min((ih-h)/2,p.y))
 c.drawImage(p.im,p.x-iw/2,p.y-ih/2,iw,ih)
 c.restore()
 c.save();c.shadowColor='#1e090561';c.shadowBlur=4;c.shadowOffsetY=3
 if(p.k===0)cut(c,wing,219,4,.69,wool)
 if(p.k===1){cut(c,kitty,34,219,.79,wool);cut(c,kitty,366,219,.79,wool,-1)}
 if(p.k===2)cut(c,bow,317,266,.77,wool)
 if(p.k===3)motif(c,star(4,1,.22),313,257,39,col)
 if(p.k===4)cut(c,cub,198,61,.92,wool)
 c.restore()
 if(p.k===5)for(let j=0;j<3;j++)embroidered(c,j===1?2:7,[52,81,130][j],[257,305,341][j],j===1?46:63)
 if(p.k===1){jewel(c,76,265,6);jewel(c,324,265,6)}
 else if(p.k!==5){const [x,y]=[[283,43],[],[317,266],[313,257],[198,98]][p.k];jewel(c,x,y,9)}
 c.globalCompositeOperation='source-atop'
 const light=c.createLinearGradient(0,0,390,390);light.addColorStop(0,'#ffebba29');light.addColorStop(.5,'#fff7ee03');light.addColorStop(1,'#6d291016')
 c.fillStyle=light;c.fillRect(0,0,400,400)
 c.restore()
 if(out.width>400){
  const img=c.getImageData(0,0,out.width,out.height),a=img.data
  let seed=29
  for(let i=0;i<a.length;i+=4)if(a[i+3]){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const grain=(seed/4294967296-.5)*11
   a[i]+=grain;a[i+1]+=grain;a[i+2]+=grain
  }
  c.putImageData(img,0,0)
 }
}
const entry=(im,i)=>({im,k:[0,1,2,3,4,5][i],color:[2,1,5,0,3,4][i],x:0,y:0,z:1})
let current=0
const work=$('work'),selected=()=>photos[current]
function refresh(){
 const p=selected()
 if(!p)return
 drawPhoto(p,work);drawPhoto(p,$('slots').children[current].firstChild)
 $('scale').value=p.z
 for(let [id,value] of [['shapes',p.k],['colors',p.color]]){
 Array.from($(id).children).forEach((b,i)=>{b.classList.toggle('selected',i===value);b.setAttribute('aria-pressed',i===value)})}
}
function button(parent,name,fn){
 const b=document.createElement('button');b.ariaLabel=name;b.onclick=fn;$(parent).append(b);return b
}
shapes.forEach((name,k)=>{
 const b=button('shapes',name,()=>{selected().k=k;refresh()}),icon=surface(72),c=icon.getContext('2d')
 c.translate(36,36);c.scale(.17,.17);c.fillStyle=paper[[2,1,5,0,3,4][k]];c.fill(silhouette(k));c.strokeStyle='#915d40';c.lineWidth=5;c.stroke(silhouette(k))
 b.append(icon,name)
})
paper.forEach((color,i)=>button('colors',['奶黄','粉红','浅蓝','薄荷','淡紫','珊瑚','象牙白'][i],()=>{selected().color=i;refresh()}).style.background=color)
function update(){
 $('remove').disabled=busy
 $('auto').disabled=busy
 $('next').disabled=busy||photos.length<3
 $('add').disabled=busy||(photos.length===6)
 $('add').textContent=busy?'正在读取…':'＋ 从相册挑选'
 $('cut').hidden=$('auto').hidden=!photos.length
 $('go').disabled=busy||!words.size
}
function list(){
 current=Math.min(current,Math.max(0,photos.length-1))
 $('slots').replaceChildren()
 for(let i=0;i<6;i++){
  const p=photos[i],b=button('slots','照片 '+(i+1),()=>{if(!p)return $('add').click();current=i;list()})
  if(!p){b.textContent='＋';continue}
  const thumb=surface(144);drawPhoto(p,thumb);b.append(thumb);b.classList.toggle('active',i===current)
 }
 $('tip').textContent=photos.length?'已选 '+photos.length+' / 6　·　至少 3 张，点缩略图剪裁':'挑 3–6 张照片。你的照片只留在这台设备上。'
 update();refresh()
}
$('add').onclick=()=>$('files').click()
$('files').onchange=async e=>{
 const files=[...e.target.files];if(!files.length)return
 busy=true;update();let errors=[],added=false
 for(const f of files){
  if(photos.length>=6){errors.push('最多选 6 张');break}
  const url=URL.createObjectURL(f)
  try{
   const im=await load(url),k=Math.min(1,1800/Math.max(im.width,im.height)),src=surface(Math.max(1,Math.round(im.width*k)),Math.max(1,Math.round(im.height*k)))
   src.getContext('2d').drawImage(im,0,0,src.width,src.height)
   if(!added)current=photos.length
   photos.push(entry(src,photos.length));added=true
  }catch{errors.push('照片读取失败，请换用 JPG 或 PNG')}finally{URL.revokeObjectURL(url)}
 }
 $('err').textContent=[...new Set(errors)].join(' · ');busy=false;e.target.value='';list()
}
$('remove').onclick=()=>{photos.splice(current,1);list()}
$('fit').onclick=()=>{Object.assign(selected(),{x:0,y:0,z:1});refresh()}
$('auto').onclick=()=>{
 const start=(photos[0].k+1+Math.floor(Math.random()*5))%6
 photos.forEach((p,i)=>{p.k=(start+i)%6;p.color=(start+2*i)%7});list()
}
const fingers=new Map()
function gesture(){
 const [a,b=a]=[...fingers.values()]
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}
}
work.onpointerdown=e=>{work.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e)}
work.onlostpointercapture=e=>fingers.delete(e.pointerId)
work.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return
 const before=gesture();fingers.set(e.pointerId,e);const after=gesture(),p=selected(),r=work.getBoundingClientRect(),s=r.width/400
 const zoom=Math.min(4,Math.max(1,p.z*(before.d?after.d/before.d:1)))/p.z
 p.x+=(after.x-before.x)/s+(1-zoom)*((before.x-r.left-bounds(p).x*s)/s-p.x)
 p.y+=(after.y-before.y)/s+(1-zoom)*((before.y-r.top-bounds(p).y*s)/s-p.y)
 p.z*=zoom;refresh()
}
$('scale').oninput=e=>{selected().z=Number(e.target.value);refresh()}
function step(year){$('desk').hidden=year;$('year').hidden=!year;$('maker').scrollTop=0}
$('next').onclick=()=>step(true);$('prev').onclick=()=>step(false)
$('make').onclick=$('change').onclick=()=>{stop();$('stage').inert=true;$('maker').hidden=false;step(false);list()}
$('close').onclick=()=>{$('maker').hidden=true;$('stage').inert=false;resumeCamera()}
for(const w of Object.keys(gifts)){
 const b=button('words',w,()=>{
 if(words.has(w))words.delete(w);else if(words.size<3)words.add(w);else return
 for(const option of $('words').children){
 const index=[...words].indexOf(option.textContent)
 option.classList.toggle('alt',index<0);option.setAttribute('aria-pressed',index>=0)
 if(index>=0)option.dataset.order=index+1;else delete option.dataset.order
 option.disabled=words.size===3&&index<0
 }
 update()
 });b.className='alt';b.textContent=w
}
const bird=new Path2D('M-.99 .01L-.69 -.12Q-.53 -.28 -.24 -.15L.44 -.87L.31 -.5L.56 -.63L.38 -.32L.61 -.41L.37 -.07L.96 -.24L.78 .02L.98 .26L.28 .11Q.33 .72 -.27 .81L-.15 .52L-.39 .67L-.21 .32Q-.51 .3 -.63 .07Z')
const moon=new Path2D('M.35 -.92A.98 .98 0 1 0 .92 .32A.81 .81 0 0 1 .35 -.92Z')
function motif(c,path,x,y,size,color,rotation=0){
 c.save();c.translate(x,y);c.rotate(rotation);c.scale(size,size);c.fillStyle=color;c.fill(path);c.restore()
}
const textileSheet=load('secrets.png')
const extras=load('eve-charms.png')
async function piece(id){
 if(id>=3){
 const im=surface(418),k=id-3
 im.getContext('2d').drawImage(await extras,k%3*418,Math.floor(k/3)*418,418,418,0,0,418,418)
 const [x,y]=[[211,45],[211,44],[207,44],[212,24],[209,24],[142,60],[210,31],[210,29],[207,28]][k]
 im.eyelet=[x/418-.5,y/418-.5];return im
 }
 const sheet=await textileSheet
 const [left,right,ringX,ringY]=[[0,704,370,82],[704,1482,1094,112],[1482,2172,1824,31]][id]
 const side=Math.max(right-left,sheet.height),dx=(side-right+left)/2,dy=(side-sheet.height)/2
 const im=surface(side)
 im.getContext('2d').drawImage(sheet,left,0,right-left,sheet.height,dx,dy,right-left,sheet.height)
 im.eyelet=[(ringX-left+dx)/side-.5,(ringY+dy)/side-.5]
 return im
}
async function textile(tags){
 const [main,...minis]=await Promise.all(tags.map(w=>piece(gifts[w][1])))
 if(!minis.length)return main
 const im=surface(800),c=im.getContext('2d')
 c.imageSmoothingQuality='high'
 im.eyelet=[main.eyelet[0]*.75,(main.eyelet[1]+.5)*.75-.5]
 const top=400+im.eyelet[0]*800
 minis.forEach((m,i)=>{
 const x=minis.length===1?510:i?588:212,y=i?568:538
 const u=x+220*m.eyelet[0],v=y+220*(.5+m.eyelet[1])
 c.strokeStyle='#dfb669';c.lineWidth=6;c.beginPath();c.moveTo(top,400+im.eyelet[1]*800);c.lineTo(u,v);c.stroke()
 })
 c.drawImage(main,100,0,600,600)
 minis.forEach((m,i)=>c.drawImage(m,(minis.length===1?510:i?588:212)-110,i?568:538,220,220))
 return im
}
// Coordinates measured on the 324 × 576 previews. Each pendant has a branch anchor.
// Positions in the 324 × 576 preview, ordered by upload.
const arrangements={
 3:[[107,229,119],[224,245,110],[162,434,143]],
 4:[[107,219,112],[222,234,105],[91,412,126],[230,429,121]],
 5:[[111,211,102],[219,226,93],[74,329,106],[249,347,105],[162,449,123]],
 6:[[111,208,101],[218,225,92],[72,323,98],[248,342,105],[96,438,105],[222,453,114]]
}
function thread(c,ax,ay,x,y){
 c.save();c.lineWidth=1.55;c.strokeStyle='#f0d8a5da';c.beginPath();c.moveTo(ax,ay);c.lineTo(x,y);c.stroke()
 c.lineWidth=1.1;c.beginPath();c.ellipse(ax,ay,4,6,.3,0,tau);c.stroke();c.restore()
}
function decorate(scene,p,count){
 const {id}=scene
 const trims=count<5?[[162,149,20],[47,303,25],[266,311,25],[160,260,16],[44,366,17],[278,368,17]]:[[162,161,22],[65,258,22],[257,275,20],[160,269,18],[40,392,25],[280,405,21],[159,380,21]]
 trims.forEach(([x,y,size],i)=>{
  const ax=x<110?x+14:x>210?x-14:x
  part(p,(i+id*3)%9,x/.3,y/.3,size/.3,0,ax/.3,(y-17)/.3)
 })
}
function hang(c,im,x,y,size,tilt,ax,ay){
 if(!im.pin){
 const a=im.getContext('2d').getImageData(0,0,im.width,im.height).data
 let dx=0,dy=0
 outer:for(let j=0;j<im.height;j++)for(let k=0;k<im.width*.22;k++){
  const i=Math.round(im.width/2+(k%2?-1:1)*Math.ceil(k/2))
  if(a[(j*im.width+i)*4+3]>150){dx=(i/im.width-.5)*size;dy=(j/im.height-.5)*size;break outer}
 }
 im.pin=[dx/size,dy/size]
 }
 let [dx,dy]=im.pin.map(n=>n*size);dy+=8
 if(im.eyelet)[dx,dy]=im.eyelet.map(n=>n*size)
 const u=x+dx*Math.cos(tilt)-dy*Math.sin(tilt),v=y+dx*Math.sin(tilt)+dy*Math.cos(tilt)
 thread(c,ax,ay,u,v)
 c.save();c.translate(x,y);c.rotate(tilt);c.shadowColor='#180901aa';c.shadowBlur=13;c.shadowOffsetY=9
 c.drawImage(im,-size/2,-size/2,size,size);c.restore()
 if(!im.eyelet)jewel(c,u,v,Math.min(6.8,size*.024))
}
function stickers(arts,secret,id,tags){
 const out=surface(1800,2546),c=out.getContext('2d')
 c.fillStyle='#fffaec';c.fillRect(0,0,1800,2546)
 c.textAlign='center';c.fillStyle='#712230';c.drawImage(brandTag,508,-19,784,261)
 c.font='38px PatchCN, sans-serif';c.fillText('平安夜   /   '+tags.join('   ·   '),900,236)
 c.strokeStyle='#bd9271';c.lineWidth=2;c.strokeRect(40,40,1720,2466)
 const p=plate(true,out)
 const rows=Math.ceil(arts.length/2),height=1640/rows
 arts.forEach((art,i)=>{
  const x=i===arts.length-1&&arts.length%2?900:i%2?1270:530,y=295+height*(.5+Math.floor(i/2)),s=Math.min(645,height-32)
  part(p,art,x,y,s)
 })
 part(p,secret,900,2173,446)
 for(let j=0;j<2;j++){
  for(let i=0;i<9;i++)part(p,(i+id+j*4)%9,j?1655:145,380+224*i,132)
  part(p,j?1:4,j?1380:420,2155,295)
 }
 c.font='38px PatchCN, sans-serif';c.fillText('✦    '+gifts[tags[0]][0]+'    ✦',900,2452)
 return p
}
// All coordinates are in export pixels. The sheet uses object-fit:contain.
let page=null,picked=null,moved=false
const overlay=$('layout'),pointers=new Map()
function plate(sheet,base){
 return {sheet,base,w:base.width,h:base.height,parts:[]}
}
function part(p,art,x,y,size,tilt=0,ax=x,ay=y-size*.7,secret=false){
 const pos={x,y,size}
 p.parts.push({art,...pos,tilt,ax,ay,secret,home:pos})
}
function active(p){return p.parts.filter(o=>!o.secret||opened||p.sheet)}
function paint(p,c,revealed=opened){
 c.save();c.imageSmoothingQuality="high";c.scale(c.canvas.width/p.w,c.canvas.height/p.h)
 c.drawImage(p.base,0,0,p.w,p.h)
 for(const o of p.parts){
  if(o.secret&&!revealed&&!p.sheet)continue
  let {x,y,size:s,art,tilt}=o
  if(p.sheet){
   if(typeof art==='number')embroidered(c,art,x,y,s)
   else c.drawImage(art,x-s/2,y-s/2,s,s)
  }else{
   const ax=o.ax+x-o.home.x,ay=Math.min(o.ay+y-o.home.y-(s-o.home.size)*.5,y-s*.45)
   if(typeof art==='number'){
    if(o.chain){
     const spacing=(y-ay)/6
     for(let j=2;j<=4;j++)jewel(c,ax+(x-ax)*j/6,ay+spacing*j,4+j)
    }
    c.save();c.scale(10/3,10/3);embroidered(c,art,x*.3,y*.3,s*.3,[ax*.3,Math.max(12,ay*.3)]);c.restore()
   }else hang(c,art,x,y,s,tilt,ax,Math.max(35,ay))
  }
 }
 if(!p.sheet&&revealed)c.drawImage(p.caption,0,1785)
 c.restore()
}
function encode(p,revealed){
 const canvas=surface(p.w,p.h)
 paint(p,canvas.getContext('2d'),revealed)
 return p.sheet?canvas.toDataURL('image/png'):canvas.toDataURL('image/jpeg',.98)
}
function clearPick(){
 picked=null;pointers.clear();$('adjust').hidden=true;overlay.getContext('2d').clearRect(0,0,overlay.width,overlay.height)
}
function setPage(p){
 clearPick();page=p;overlay.hidden=!p
 if(!p)return
 overlay.width=p.sheet?1080:p.w;overlay.height=Math.round(overlay.width*p.h/p.w)
 overlay.style.height=(p.h/p.w*56.25)+'%'
 overlay.style.top=(100-p.h/p.w*56.25)/2+'%'
 $('mix').hidden=!p.sheet
}
function commit(){
 if(!page)return
 if(page.sheet){
  collection.box=encode(page,true);$('box').src=collection.box
 }else{
  collection.before=encode(page,false);collection.after=encode(page,true)
  $('tree').src=opened?collection.after:collection.before
 }
 $('save').href=$(page.sheet?'box':'tree').src
}
function repaint(){
 const c=overlay.getContext('2d');paint(page,c)
 if(!picked)return
 const {x,y,size:s}=picked,scale=overlay.width/page.w
 c.save();c.scale(scale,scale);c.lineWidth=4/scale;c.setLineDash([13/scale,8/scale])
 c.strokeStyle=page.sheet?'#983e34':'#ffebc6';c.shadowColor='#230b06';c.shadowBlur=3
 c.beginPath();c.roundRect(x-s/2-7,y-s/2-7,s+14,s+14,18);c.stroke();c.restore()
 $('adjust').hidden=false;$('adjust').classList.toggle('above',y>page.h*.68)
 $('amount').textContent=Math.round(100*s/picked.home.size)+'%'
}
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
function place(o,x,y,s){
 const {sheet,w,h}=page
 o.size=clamp(s,o.home.size*.45,Math.min(o.home.size*2.2,w*.66))
 const edge=o.size*.51
 o.x=clamp(x,edge+12,w-edge-12)
 o.y=clamp(y,edge+(sheet?258:156),h-edge-(sheet?146:345))
}
function coords(e){
 const r=overlay.getBoundingClientRect()
 return {x:(e.clientX-r.left)*page.w/r.width,y:(e.clientY-r.top)*page.h/r.height}
}
function spacing(){
 const [a,b=a]=pointers.values()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}
}
function hit(pt){
 const items=active(page).reverse()
 return items.find(o=>Math.hypot(pt.x-o.x,pt.y-o.y)<=o.size*.5)||
 items.find(o=>Math.hypot(pt.x-o.x,pt.y-o.y)<=Math.max(o.size*.66,page.w*.046))
}
overlay.onpointerdown=e=>{
 if(!page||pointers.size>=2)return
 const pt=coords(e)
 if(!pointers.size){
  moved=false; picked=hit(pt)
  if(!picked){clearPick();return}
 }
 overlay.setPointerCapture(e.pointerId);pointers.set(e.pointerId,pt);repaint()
}
overlay.onpointermove=e=>{
 if(!picked||!pointers.has(e.pointerId))return
 moved=true;const before=spacing();pointers.set(e.pointerId,coords(e));const after=spacing()
 place(picked,picked.x+after.x-before.x,picked.y+after.y-before.y,picked.size*(before.d?after.d/before.d:1))
 repaint()
}
overlay.onlostpointercapture=e=>{
 if(pointers.delete(e.pointerId)&&!pointers.size&&moved)commit()
}
function resizePicked(f){
 if(!picked)return
 place(picked,picked.x,picked.y,picked.size+picked.home.size*f);repaint();commit()
}
$('smaller').onclick=()=>resizePicked(-.1)
$('larger').onclick=()=>resizePicked(.1)
$('restore').onclick=()=>{if(picked){Object.assign(picked,picked.home);repaint();commit()}}
$('finish').onclick=clearPick
$('mix').onclick=()=>{
 if(!page?.sheet)return
 for(const o of page.parts){
  const {x,y,size}=o.home
  const sign=Math.random()-.5
  place(o,x+sign*size*.42,y+(Math.random()-.5)*size*.32,size*(.7+Math.random()*.38))
 }
 clearPick();commit()
}
$('tidy').onclick=()=>{
 for(const o of page.parts)Object.assign(o,o.home)
 clearPick();commit()
}

let revision=0
async function compose(items,tags){
 const ticket=++revision,scene=choose(tags),{id,title,note,name}=scene
 const bg=await load(scene.src)
 brandTag=await branding
 await Promise.all([frost.decode(),kit,document.fonts.load('32px PatchCN','看贴纸页雪慢慢落希望幸运')])
 if(ticket!==revision)return
 const arts=items.map(p=>{const art=surface(760);drawPhoto(p,art);return art})
 const secret=await textile(tags),tree=surface(1080,1920),t=tree.getContext('2d')
 const layout=plate(false,tree)
 windowScene(t,bg,scene,tags);decorate(scene,layout,arts.length)

 layout.parts.forEach((o,i)=>{
  const accent=scenes[tags[1+i%2]]
  o.art=(o.art+(accent?.[3]??scene.offset))%9
 })
 const count=arts.length
 arts.forEach((art,i)=>{
  const [x,y,size]=arrangements[count][i]
  const ax=x+(162-x)*.14,ay=y-size*.60
  part(layout,art,x/.3,y/.3,size/.3,[-.095,.07,-.12,.09,-.06,.12][i],ax/.3,ay/.3)
 })
 part(layout,secret,540,1080,count<5?270:226,0,540,933,true)
 layout.caption=surface(1080,135)
 const cap=layout.caption.getContext('2d')
 cap.fillStyle='#170805b3';cap.fillRect(0,0,1080,135)
 label(cap,title+'   ✦   '+tags.join(' · '),540,51,32);label(cap,note,540,105,34)
 const sheet=stickers(arts,secret,id,tags)
 collection={layout,sheet,before:encode(layout,false),after:encode(layout,true),box:encode(sheet,true),secret:secret.toDataURL(),name,id}
 $('box').src=collection.box;reset()
}
function rewind(){
 setPage(null)
 $('toast').getAnimations().forEach(a=>a.cancel())
 opened=false;$('fly').getAnimations().forEach(a=>a.cancel());$('fly').hidden=true
 $('gift').firstChild.textContent='拆开隐藏款 ✧'
 if(collection)$('tree').src=collection.before
}
async function unwrap(){
 if(!collection)return
 if(opened)return show(true)
 setPage(null);opened=true;$('gift').hidden=$('tools').hidden=true
 const target=collection.layout.parts.find(o=>o.secret)
 const flying=$('fly');flying.style.width=target.size/10.8+'%';flying.style.left=(target.x-target.size/2)/10.8+'%';flying.style.top=(target.y-target.size/2)/19.2+'%';flying.src=collection.secret;await flying.decode();flying.hidden=false
 let a=flying.animate([{transform:'translateY(45%) scale(.1)',opacity:0},{transform:'translateY(45%) scale(2.2)',opacity:1,offset:.37},{transform:'translateY(45%) scale(2.15)',offset:.68},{transform:'none'}],{duration:1900,easing:'ease-in-out'})
 try{await a.finished}catch{return}
 $('tree').src=collection.after;flying.hidden=true;$('gift').firstChild.textContent='看贴纸页';show(false)
 $('toast').textContent=collection.name+' 已挂上圣诞树';$('toast').animate([{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0}],2600)
}
$('gift').onclick=unwrap
$('go').onclick=async()=>{
 busy=true;update()
 try{await compose(photos,[...words]);$('close').click()}
 catch(e){step(false);$('err').textContent='橱窗加载失败，请重试';console.error(e)}
 finally{busy=false;update()}
}
update()
frost.decode().then(()=>{if(!collection)reset()}).catch(()=>{$('err').textContent='橱窗加载失败，请刷新后重试'})
