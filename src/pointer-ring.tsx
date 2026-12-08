import { useEffect, useRef } from 'react'

export function PointerRing() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ring = ref.current
    if (!ring) return
    const permitted = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let raf = 0
    let active = false
    let tx = 0, ty = 0, x = 0, y = 0
    const root = document.documentElement
    const draw = () => {
      x += (tx - x) * .27
      y += (ty - y) * .27
      ring.style.setProperty('--x', x + 'px')
      ring.style.setProperty('--y', y + 'px')
      ring.style.setProperty('--tx', tx + 'px')
      ring.style.setProperty('--ty', ty + 'px')
      raf = 0
      if (active && Math.hypot(tx - x, ty - y) > .25) raf = requestAnimationFrame(draw)
    }
    const hide = () => {
      active = false
      ring.dataset.pressed = 'false'
      root.classList.remove('pointer-active')
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }
    const move = (event: PointerEvent) => {
      if (!permitted.matches || event.pointerType !== 'mouse') { hide(); return }
      const element = event.target instanceof Element ? event.target : null
      if (element?.closest('input,textarea,select,[contenteditable]')) { hide(); return }
      tx = event.clientX
      ty = event.clientY
      if (!active) {
        active = true
        x = tx
        y = ty
        root.classList.add('pointer-active')
      }
      ring.dataset.interactive = String(Boolean(element?.closest('a,button,summary,[role="button"],.skill-tile')))
      ring.dataset.dark = String(Boolean(element?.closest('.dark,.site-footer,.case-hero')))
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const press = () => { if(active) ring.dataset.pressed = 'true' }
    const release = () => { ring.dataset.pressed = 'false' }
    window.addEventListener('pointermove',move,{passive:true})
    window.addEventListener('pointerdown',press)
    window.addEventListener('pointerup',release)
    window.addEventListener('blur',hide)
    document.documentElement.addEventListener('pointerleave',hide)
    permitted.addEventListener('change',hide)
    return () => {
      hide()
      window.removeEventListener('pointermove',move)
      window.removeEventListener('pointerdown',press)
      window.removeEventListener('pointerup',release)
      window.removeEventListener('blur',hide)
      document.documentElement.removeEventListener('pointerleave',hide)
      permitted.removeEventListener('change',hide)
    }
  },[])
  return <div className="pointer-decoration" ref={ref} aria-hidden="true"><span className="pointer-ring"/><span className="pointer-dot"/></div>
}
