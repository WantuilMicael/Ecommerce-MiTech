import styles from './NetworkCable.module.css'

/** Ordem das vias de um cabo de rede no padrão T568B. */
const wires = [
  { color: 'var(--orange)', striped: true },
  { color: 'var(--orange)', striped: false },
  { color: 'var(--green)', striped: true },
  { color: 'var(--cable)', striped: false },
  { color: 'var(--cable)', striped: true },
  { color: 'var(--green)', striped: false },
  { color: 'var(--brown)', striped: true },
  { color: 'var(--brown)', striped: false },
]

export function NetworkCable() {
  return (
    <svg
      className={styles.cable}
      viewBox="0 0 1440 260"
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
    >
      <g className={styles.wires} fill="none" strokeWidth="13">
        {wires.map(({ color, striped }, index) => {
          const start = 130 + (index - 3.5) * 7
          const end = 20 + index * 31.4
          const path = `M250 ${start} C 430 ${start} 420 ${end} 620 ${end} H 1460`
          return striped ? (
            <g key={index}>
              <path d={path} stroke="var(--paper)" />
              <path d={path} stroke={color} strokeDasharray="16 22" />
            </g>
          ) : (
            <path key={index} d={path} stroke={color} />
          )
        })}
      </g>
      <rect x="-20" y="94" width="300" height="72" rx="10" fill="var(--cable)" />
      <rect x="-20" y="106" width="300" height="8" fill="var(--paper)" opacity="0.25" />
    </svg>
  )
}
