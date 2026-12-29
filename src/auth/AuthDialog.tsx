import { useEffect, useId, useRef, useState } from 'react'
import { useAuth } from './AuthContext'
import styles from './AuthDialog.module.css'
import { LoginView } from './LoginView'
import { SignupView } from './SignupView'

export function AuthDialog() {
  const { closeDialog } = useAuth()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [view, setView] = useState<'login' | 'signup'>('login')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    dialog.querySelector('input')?.focus()
  }, [view])

  function handleSuccess() {
    // Com o modal aberto, o restante da página não recebe foco.
    dialogRef.current?.close()
    document.getElementById('conteudo')?.focus({ preventScroll: true })
  }

  const isLogin = view === 'login'
  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${isLogin ? '' : styles.wide}`}
      aria-labelledby={titleId}
      onClose={closeDialog}
    >
      <h2 id={titleId}>{isLogin ? 'Entrar' : 'Criar conta'}</h2>
      {isLogin ? (
        <LoginView onSuccess={handleSuccess} />
      ) : (
        <SignupView onSuccess={handleSuccess} />
      )}
      <p className={styles.switch}>
        {isLogin ? 'Ainda não tem conta?' : 'Já tem conta?'}{' '}
        <button
          type="button"
          className={styles.link}
          onClick={() => setView(isLogin ? 'signup' : 'login')}
        >
          {isLogin ? 'Criar conta' : 'Entrar'}
        </button>
      </p>
      <button
        type="button"
        className={styles.close}
        aria-label="Fechar"
        onClick={() => dialogRef.current?.close()}
      >
        <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth={2.5} />
        </svg>
      </button>
    </dialog>
  )
}
