import { useEffect, useEffectEvent } from 'react'

/** Avisa quando outra aba altera um item do localStorage. */
export function useStorageChange(key: string, onChange: () => void) {
  const handleChange = useEffectEvent((event: StorageEvent) => {
    // A chave é nula quando a outra aba apaga todos os dados.
    if (event.key === key || event.key === null) onChange()
  })

  useEffect(() => {
    const listener = (event: StorageEvent) => handleChange(event)
    window.addEventListener('storage', listener)
    return () => window.removeEventListener('storage', listener)
  }, [])
}
