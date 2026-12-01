import { Fragment, useState } from 'react'
import { wedding } from '../content'

const ibanGroups = wedding.iban.match(/.{1,4}/g)

export default function Gifts() {
  const [copied, setCopied] = useState(false)

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(wedding.iban)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="regali" className="relative mx-auto w-full max-w-2xl px-5 pt-16 pb-16 text-center md:pt-24 md:pb-20">
      <h2 className="reveal text-6xl text-ink md:text-7xl">Lista nozze</h2>
      <p className="reveal mx-auto mt-5 max-w-md text-ink">
        La vostra presenza è il regalo più bello. Se volete aiutarci a realizzare il viaggio dei nostri sogni, potete
        farlo con un bonifico.
      </p>
      <div className="reveal mt-8 flex flex-col items-center gap-4">
        <div className="flex w-full flex-col items-center gap-1">
          <span className="text-sm font-bold uppercase tracking-widest text-ink-soft">Destinatario</span>
          <span className="mb-3 select-all text-lg font-bold text-ink">{wedding.recipient}</span>
          <span className="text-sm font-bold uppercase tracking-widest text-ink-soft">IBAN</span>
          <p className="iban-slip w-full px-4 py-4 text-lg font-bold tabular-nums select-all [text-wrap:balance] sm:w-auto sm:px-7">
            <span className="sr-only">IBAN: </span>
            {ibanGroups.map((group, index) => (
              <Fragment key={index}>
                {index > 0 && ' '}
                <span className="whitespace-nowrap">{group}</span>
              </Fragment>
            ))}
          </p>
        </div>
        <button type="button" onClick={copyIban} className="btn-star w-full sm:w-auto">
          {copied ? 'IBAN copiato' : 'Copia IBAN'}
        </button>
        <p className="text-ink">
          <span className="block text-sm font-bold uppercase tracking-widest text-ink-soft">Causale</span>
          <span className="select-all text-lg font-bold">{wedding.transferReason}</span>
        </p>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? 'IBAN copiato negli appunti' : ''}
        </span>
      </div>
    </section>
  )
}
