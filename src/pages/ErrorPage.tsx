import { PageMeta } from '../components/PageMeta'

export function ErrorPage() {
  return (
    <div className="container page">
      <PageMeta title="Erro" description="Esta página não pôde ser aberta." />
      <h1>Esta página não abriu</h1>
      <p style={{ marginBlock: '1rem 2rem' }}>
        Houve um erro no site. Volte ao início e tente novamente.
      </p>
      {/* Link comum: recarrega o site e descarta o estado que causou o erro. */}
      <a className="button" href="/">
        Ir para o início
      </a>
    </div>
  )
}
