'use client'

import { useRef, useState } from 'react'
import { X, Menu, ChevronDown } from 'lucide-react'
import { email, products } from './content'

export function MobileMenu({ links }) {
  const menu = useRef(null)

  return (
    <details ref={menu} className="mobile-nav">
      <summary aria-label="Menu de navegação"><Menu size={24} /></summary>
      <nav aria-label="Menu principal">
        {links.map(([label, url]) => (
          <a key={url} href={url} onClick={() => { menu.current.open = false }}>{label}</a>
        ))}
      </nav>
    </details>
  )
}

export function Preview({ children, title, className, label }) {
  const dialog = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  function openDialog() {
    dialog.current.showModal()
    setIsOpen(true)
  }

  return (
    <>
      <button type="button" className={className} aria-label={label} aria-haspopup="dialog" onClick={openDialog}>
        {children[0]}
      </button>
      <dialog ref={dialog} aria-label={title} onClose={() => setIsOpen(false)}>
        <div className="dialog-content">
          <button className="dialog-close" type="button" aria-label="Fechar" onClick={() => dialog.current.close()}><X size={22} /></button>
          {isOpen && children[1]}
        </div>
      </dialog>
    </>
  )
}

export function QuoteForm() {
  const [draft, setDraft] = useState('')

  function openQuote(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const name = values.get('nome').trim()
    if (!name) {
      const field = event.currentTarget.elements.nome
      field.setCustomValidity('Informe seu nome.')
      field.reportValidity()
      return
    }
    const body = `Olá, equipe Organo Pará!\n\nGostaria de solicitar uma cotação.\n\nNome: ${name}\nE-mail: ${values.get('email')}\nInteresse: ${values.get('produto')}`
    const url = `mailto:${email}?subject=${encodeURIComponent('Solicitação de cotação')}&body=${encodeURIComponent(body)}`
    setDraft(url)
    window.location.href = url
  }

  return (
    <form className="quote-form" id="cotacao" onSubmit={openQuote}>
      <label className="sr-only" htmlFor="nome">Nome</label>
      <input id="nome" name="nome" autoComplete="name" placeholder="Nome" required maxLength={120} onChange={(event) => event.currentTarget.setCustomValidity('')} />
      <label className="sr-only" htmlFor="email">E-mail</label>
      <input id="email" name="email" type="email" autoComplete="email" placeholder="E-mail" required maxLength={254} />
      <label className="sr-only" htmlFor="produto">Produto de interesse</label>
      <div className="select-wrap">
        <select id="produto" name="produto" defaultValue="Orçamento geral">
          <option value="Orçamento geral">Orçamento</option>
          {products.map(({ title }) => <option key={title}>{title}</option>)}
        </select>
        <ChevronDown size={17} aria-hidden="true" />
      </div>
      <button type="submit" className="button">Solicite uma cotação</button>
      {draft && <p className="quote-status" role="status">Finalize o envio no seu aplicativo de e-mail. <a href={draft}>Abrir rascunho novamente</a></p>}
    </form>
  )
}
