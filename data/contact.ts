export type ContactMethod = {
  label: string
  value: string
  href: string
  icon: 'mail' | 'whatsapp' | 'instagram' | 'linkedin'
}

export type ContactFieldName = 'nama' | 'email' | 'instansi' | 'keperluan' | 'pesan'

export type ContactFormField = {
  label: string
  placeholder: string
  type?: 'text' | 'email' | 'textarea' | 'select'
  required?: boolean
  options?: string[]
}

export const contactIntro = {
  badge: 'Contact Us',
  titleStart: 'Lets',
  titleAccent: 'Collaborate!',
  subtitle:
    'If you have any question, feel free to contact us via the form, or through the contact information on this page.',
}

export const whatsappNumber = '6285771845907'

export const contactMethods: ContactMethod[] = [
  {
    label: 'Email',
    value: 'bem.filkom@unida.ac.id',
    href: 'mailto:bem.filkom@unida.ac.id',
    icon: 'mail',
  },
  {
    label: 'WhatsApp',
    value: '+62 857-7184-5907',
    href: 'https://wa.me/6285771845907',
    icon: 'whatsapp',
  },
  {
    label: 'Instagram',
    value: 'bemfilkom.unida',
    href: 'https://instagram.com/bemfilkom.unida',
    icon: 'instagram',
  },
  {
    label: 'LinkedIn',
    value: 'BEM Filkom Unida',
    href: 'https://www.linkedin.com/company/bem-filkom-unida',
    icon: 'linkedin',
  },
]

export const contactLocation = {
  label: 'Location',
  value: 'Fakultas Ilmu Komputer UNIDA',
  href: 'https://maps.app.goo.gl/3ZCKUbBeFmpPtBn67',
  image: '/images/contact/map.webp',
}

export const contactForm: {
  title: string
  submitLabel: string
  fields: Record<ContactFieldName, ContactFormField>
} = {
  title: 'Kirim Pesan',
  submitLabel: 'Kirim Pesan',
  fields: {
    nama: { label: 'Nama', placeholder: 'Nama lengkap', type: 'text', required: true },
    email: { label: 'Email', placeholder: 'nama@email.com', type: 'email', required: true },
    instansi: { label: 'Instansi', placeholder: 'Asal instansi atau organisasi' },
    keperluan: {
      label: 'Keperluan',
      placeholder: 'Pilih keperluan',
      type: 'select',
      required: true,
      options: ['Informasi', 'Kolaborasi', 'Sponsorship', 'Media Partner', 'Lainnya'],
    },
    pesan: {
      label: 'Pesan',
      placeholder: 'Tulis pesan kamu di sini...',
      type: 'textarea',
      required: true,
    },
  },
}
