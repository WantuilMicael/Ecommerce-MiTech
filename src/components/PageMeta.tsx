interface PageMetaProps {
  title: string
  description: string
}

/** O React 19 move estas tags para o <head> automaticamente. */
export function PageMeta({ title, description }: PageMetaProps) {
  return (
    <>
      <title>{`${title} | MiTech`}</title>
      <meta name="description" content={description} />
    </>
  )
}
