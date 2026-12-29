import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { categories } from '../data/products'
import styles from './CategoryCable.module.css'

/** Cada filtro é ligado por um par de fios, com as cores do padrão T568B. */
const colors: Record<string, string> = {
  '': 'var(--cable)',
  notebooks: 'var(--orange)',
  redes: 'var(--green)',
  servicos: 'var(--brown)',
}
const options = [{ id: '', label: 'Todos' }, ...categories]

/** Desenha os fios como num rack: descem juntos, correm lado a lado e se separam. */
function getLayout(width: number) {
  const isSmall = width < 600
  const thickness = isSmall ? 4 : 8
  const pitch = thickness * 1.5
  const gap = isSmall ? 4 : 12
  const jacket = isSmall ? 14 : 26
  const innerRadius = thickness * 1.5
  const column = (width + gap) / options.length
  const center = (index: number) => column * (index + 0.5) - gap / 2
  const firstRun = jacket + thickness + innerRadius
  const height = firstRun + pitch * 5 + thickness * 4

  const wires = options.flatMap(({ id }, pair) =>
    [0, 1].map((side) => {
      const position = pair * 2 + side
      const start = center(0) + (position - 0.5) * pitch
      const end = center(pair) + (side - 0.5) * pitch
      const level = options.length * 2 - 1 - position
      const run = firstRun + level * pitch
      const turnOut = innerRadius + level * pitch
      const turnDown = innerRadius + side * pitch
      const path =
        pair === 0
          ? `M${start} 0V${height}`
          : `M${start} 0V${run - turnOut}` +
            `A${turnOut} ${turnOut} 0 0 0 ${start + turnOut} ${run}` +
            `H${end - turnDown}` +
            `A${turnDown} ${turnDown} 0 0 1 ${end} ${run + turnDown}V${height}`
      return { id, path, striped: side === 0 }
    }),
  )

  return {
    wires,
    thickness,
    gap,
    height,
    jacket: {
      x: center(0) - pitch * 1.4,
      width: pitch * 8.8,
      height: jacket,
      rx: thickness * 0.75,
    },
  }
}

interface CategoryCableProps {
  selected: string
  onSelect: (category: string) => void
}

export function CategoryCable({ selected, onSelect }: CategoryCableProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (!ref.current) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const { wires, thickness, gap, height, jacket } = getLayout(width)

  return (
    <div ref={ref}>
      <div className={styles.cable}>
        {width > 0 && (
          <svg width={width} height={height} aria-hidden="true">
            <g fill="none" strokeWidth={thickness}>
              {wires.map(({ id, path, striped }) => {
                const isOn = selected === '' || selected === id
                const stroke = isOn ? colors[id] : 'var(--line)'
                return (
                  <g key={path}>
                    {striped && <path d={path} stroke="var(--paper)" />}
                    <path
                      className={styles.wire}
                      d={path}
                      style={{ stroke }}
                      strokeDasharray={
                        striped ? `${thickness * 1.4} ${thickness * 1.8}` : undefined
                      }
                    />
                  </g>
                )
              })}
            </g>
            <rect {...jacket} y={-jacket.rx} fill="var(--cable)" />
          </svg>
        )}
      </div>
      <div
        role="group"
        aria-label="Categorias"
        className={styles.options}
        style={{ gap }}
      >
        {options.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            style={{ '--wire': colors[id] } as CSSProperties}
            onClick={() => onSelect(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
