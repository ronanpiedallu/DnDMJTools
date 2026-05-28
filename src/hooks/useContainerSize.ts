import { useEffect, useRef, useState } from 'react'

/** Mesure la taille d'un conteneur pour adapter le Stage Konva */
export function useContainerSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState({ width: 800, height: 600 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const { width, height } = entry.contentRect
      if (width > 0 && height > 0) {
        setSize({ width: Math.floor(width), height: Math.floor(height) })
      }
    })

    observer.observe(el)
    setSize({
      width: Math.floor(el.clientWidth) || 800,
      height: Math.floor(el.clientHeight) || 600,
    })

    return () => observer.disconnect()
  }, [])

  return { ref, ...size }
}
