// Motion is explanatory only. No market state or results are sampled here.
const motion = (() => {
  const canvas = document.querySelector('canvas'), ctx = canvas.getContext('2d')
  let mode, frame, start, w, h
  function resize() {
    const box = canvas.getBoundingClientRect()
    canvas.width = w = box.width
    canvas.height = h = box.height
  }
  new ResizeObserver(()=>{resize();if(mode==='scale' && document.body.classList.contains('stillMode')){draw(start);cancelAnimationFrame(frame)}}).observe(canvas)
  function draw(now) {
    const t = (now - start) / 1000
    ctx.clearRect(0,0,w,h)
    ctx.globalCompositeOperation = 'lighter'
    if (mode === 'burn') {
      // Anchor to the singularity in the 16:9 poster.
      const scale = Math.max(w/16, h/9)
      const cx = w/2 + 3.76*scale, cy = h/2 - .15*scale
      for (let i=0; i<540; i++) {
        const k = (i*.618 + t*(.26+i%11*.013))%1
        const angle = i*2.34 + k*k*3.5
        const radius = (1.45 + (1-k)*9)*scale
        const x = cx + radius*Math.cos(angle)
        const y = cy + radius*Math.sin(angle)*.38 - (x-cx)*.07
        ctx.globalAlpha = Math.sin(k*Math.PI)*.86
        ctx.strokeStyle = ['#ff802a','#ffb945','#ffef9a'][i%3]
        ctx.lineWidth = 1+i%3*.6
        ctx.beginPath()
        ctx.moveTo(x,y)
        ctx.lineTo(x+(cy-y)*.045+(x-cx)*.009,y+(x-cx)*.007)
        ctx.stroke()
      }
    } else if (mode === 'scale') {
      // 14 rows, 100 lights per row. Each light represents a pair of runs.
      const gap = w*.009
      for (let i=0;i<1400;i++){
        const col=i%100, row=Math.floor(i/100)
        const x=w*.05+col*gap, y=h*.691+row*gap*.69+gap*1.5*Math.sin(col*.12+t+row*.12)
        ctx.fillStyle = row%2 ? '#ff682f' : '#ffc776'
        ctx.globalAlpha=.3+.6*Math.pow(Math.cos(col*.06-t),8)
        ctx.fillRect(x,y,gap*.48,gap*.35)
      }
    } else if (mode === 'breach') {
      for (let i=0;i<32;i++){
        const x=w*(.48+((i*.231+t*.32)%1)*.55), y=h*(.28+(i*7%31)*.012)
        ctx.globalAlpha = .4*Math.abs(Math.sin(t*3+i))
        ctx.fillStyle='#ff2520'
        ctx.fillRect(x,y,20+(i%7)*18,1+i%3)
      }
    } else return
    frame=requestAnimationFrame(draw)
  }
  return function play(name, paused) {
    cancelAnimationFrame(frame)
    mode=name
    resize()
    start=performance.now()
    if (!paused && w && h) draw(start)
    else if(name==='scale') { draw(start); cancelAnimationFrame(frame) }
  }
})()
