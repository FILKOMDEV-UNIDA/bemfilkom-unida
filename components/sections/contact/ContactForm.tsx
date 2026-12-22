import { useState, type ChangeEvent, type FormEvent } from 'react'
import { contactForm, whatsappNumber, type ContactFieldName } from '../../../data/contact'

type FormValues = Record<ContactFieldName, string>

const emptyValues: FormValues = {
  nama: '',
  email: '',
  instansi: '',
  keperluan: '',
  pesan: '',
}

const inputBase =
  'w-full rounded-[13px] border border-white/10 bg-white/[0.04] px-5 text-base text-white outline-none transition placeholder:text-white/35 focus:border-aqua focus:bg-white/[0.06] focus:ring-2 focus:ring-aqua/25'

function buildMessage(values: FormValues) {
  const from = values.instansi.trim() ? ` dari ${values.instansi.trim()}` : ''
  const purpose = values.keperluan.toLowerCase()

  return [
    'Halo Kak Sulis, BEM Filkom Unida!',
    '',
    `Saya ${values.nama}${from}. Saya menghubungi untuk keperluan ${purpose}. Email saya ${values.email}.`,
    '',
    values.pesan,
  ].join('\n')
}

function buildWhatsAppLink(values: FormValues) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildMessage(values))}`
}

function FormField({
  name,
  value,
  onChange,
}: {
  name: ContactFieldName
  value: string
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void
}) {
  const field = contactForm.fields[name]
  const id = `contact-${name}`

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-fog">
        {field.label}
      </label>
      {field.type === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={field.placeholder}
          required={field.required}
          className={`${inputBase} min-h-[175px] resize-none py-4`}
        />
      ) : field.type === 'select' ? (
        <div className="relative">
          <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            required={field.required}
            className={`${inputBase} h-[55px] appearance-none pr-12 ${value ? 'text-white' : 'text-white/40'}`}
          >
            <option value="" disabled>
              {field.placeholder}
            </option>
            {field.options?.map((option) => (
              <option key={option} value={option} className="bg-midnight text-white">
                {option}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-aqua/70"
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <input
          id={id}
          name={name}
          type={field.type ?? 'text'}
          value={value}
          onChange={onChange}
          placeholder={field.placeholder}
          required={field.required}
          autoComplete={name === 'email' ? 'email' : name === 'nama' ? 'name' : undefined}
          className={`${inputBase} h-[55px]`}
        />
      )}
    </div>
  )
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyValues)

  const update = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name as ContactFieldName]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.open(buildWhatsAppLink(values), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="relative overflow-clip rounded-[32px] bg-midnight p-6 sm:p-8 md:p-[38px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_90%_at_100%_0%,rgba(47,197,224,0.10),rgba(17,82,109,0.04)_45%,transparent_72%)]"
      />
      <form onSubmit={handleSubmit} className="relative">
        <h2 className="font-display text-2xl font-semibold tracking-[0.02em] text-white">
          {contactForm.title}
        </h2>
        <p className="mt-2 text-sm text-white/50">Pesan akan diteruskan melalui WhatsApp.</p>
        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          <FormField name="nama" value={values.nama} onChange={update} />
          <FormField name="email" value={values.email} onChange={update} />
        </div>
        <div className="mt-6 flex flex-col gap-6">
          <FormField name="instansi" value={values.instansi} onChange={update} />
          <FormField name="keperluan" value={values.keperluan} onChange={update} />
          <FormField name="pesan" value={values.pesan} onChange={update} />
        </div>
        <button
          type="submit"
          className="mt-8 inline-flex w-full items-center justify-center gap-4 rounded-full bg-ocean py-2.5 pl-8 pr-3 font-sans text-base font-semibold tracking-[0.02em] text-[#ffffff] inset-ring-1 inset-ring-white/15 transition-colors hover:bg-[#1a7a9e] hover:text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-midnight sm:w-auto sm:justify-start"
        >
          {contactForm.submitLabel}
          <img
            src="/images/contact/send-arrow.svg"
            alt=""
            aria-hidden="true"
            className="size-[41px]"
          />
        </button>
      </form>
    </div>
  )
}
