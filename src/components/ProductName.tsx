/** Evita quebrar palavras com hífen, como "TP-Link". */
export function ProductName({ name }: { name: string }) {
  return name.split(/( )/).map((word, index) =>
    word.includes('-') ? (
      <span key={index} style={{ whiteSpace: 'nowrap' }}>
        {word}
      </span>
    ) : (
      word
    ),
  )
}
