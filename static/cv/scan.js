// Perspective projection of segmented, coaxial detector rings.
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const button = document.querySelector('figure button')
const {sin, cos, PI} = Math
const tau = PI * 2
let time = 0, yaw = -.74, tilt = -.38, drag, last = 0
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches
let visible = false, frame
const surfaces = [
  [0,1,3,2], [4,6,7,5], [0,4,5,1],
  [2,3,7,6], [0,2,6,4], [1,5,7,3]
]
function draw(){
  ctx.setTransform(2,0,0,2,560,458)
  ctx.clearRect(-280,-229,560,470)
  const a = yaw + .12*sin(time*.45), b = tilt + .09*cos(time*.52)
  const faces = []
  function point(r,t,z){
    const x = r*cos(t), y = r*sin(t)
    const v = y*cos(b)-z*sin(b), w = y*sin(b)+z*cos(b)
    const depth = w*cos(a)-x*sin(a)
    const k = 1030/(1100-depth)
    return [(x*cos(a)+w*sin(a))*k,v*k,depth]
  }
  function ring(radius,width,z,thickness,count,gap,phase,black){
    const step = tau/count
    for(let i=0;i<count;i++){
      const vertices=[]
      for(const h of [-1,1]) for(const r of [radius-width,radius])
        for(const t of [i+gap/2,i+1-gap/2])
          vertices.push(point(r,phase+t*step,z+h*thickness/2))
      const dark = black || (count===48 && i%12===0)
      for(const indices of surfaces){
        const [p,q,r,s] = indices.map(j=>vertices[j])
        const u=q.map((v,j)=>v-p[j]), v=r.map((n,j)=>n-p[j])
        const nz=u[0]*v[1]-u[1]*v[0]
        if(nz<=0)continue
        const nx=u[1]*v[2]-u[2]*v[1], ny=u[2]*v[0]-u[0]*v[2]
        const light=(-.38*nx-.74*ny+.55*nz)/Math.hypot(nx,ny,nz)
        const shade=Math.round(dark?32+light*25:182+light*68)
        faces.push({p,q,r,s,depth:(p[2]+q[2]+r[2]+s[2])/4,shade,dark})
      }
    }
  }
  const spread = 12*sin(time*.8)
  ring(167,20,-97-spread,6,100,.006,-time*.08,true)
  ring(177,38,-56,49,48,.045,time*.085,false)
  ring(172,33,-17,16,84,.06,-time*.09,true)
  ring(175,35,16,33,48,.04,time*.085,false)
  ring(163,14,66+spread,10,96,.02,-time*.12,true)
  ring(178,3,94+spread,3,120,.01,0,false)
  faces.sort((a,b)=>a.depth-b.depth)
  ctx.lineWidth=.48
  for(const {p,q,r,s,shade:n,dark} of faces){
    ctx.beginPath()
    ctx.moveTo(p[0],p[1])
    for(const v of [q,r,s])ctx.lineTo(v[0],v[1])
    ctx.closePath()
    ctx.fillStyle='rgb('+n+','+(n-2)+','+(n-(dark?4:9))+')'
    ctx.fill()
    ctx.strokeStyle=dark?'#ffffff23':'#312c263d'
    ctx.stroke()
  }
}
function tick(now){
  if(now-last>=1000/40){
    time+=Math.min(.06,(now-last)/1000)
    last=now
    draw()
  }
  frame=requestAnimationFrame(tick)
}
function update(){
  cancelAnimationFrame(frame)
  button.textContent=playing?'Ⅱ':'▶'
  button.setAttribute('aria-pressed',String(!playing))
  draw()
  if(playing && visible && !drag)frame=requestAnimationFrame(tick)
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
button.onclick=()=>{playing=!playing;update()}
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  drag=[e.clientX,e.clientY,yaw,tilt]
  update()
}
canvas.onpointermove=e=>{
  if(!drag)return
  yaw=drag[2]+(e.clientX-drag[0])*.009
  tilt=drag[3]-(e.clientY-drag[1])*.009
  draw()
}
canvas.onlostpointercapture=()=>{drag=null;update()}
canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  yaw+=.15*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))
  tilt+=.15*((e.key==='ArrowUp')-(e.key==='ArrowDown'))
  draw()
}
update()
