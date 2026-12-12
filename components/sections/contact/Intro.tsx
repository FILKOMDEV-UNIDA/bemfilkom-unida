import { contactIntro } from '../../../data/contact'
import { ContactForm } from './ContactForm'
import { ContactMethods } from './ContactMethods'

export function Intro() {
  return (
    <section className="pb-20 pt-24 md:pb-28 md:pt-28">
      <div className="mx-auto w-full max-w-[1512px] px-6 md:px-12 xl:px-24">
        <div className="grid gap-y-16 lg:grid-cols-[0.88fr_1fr] lg:gap-x-16 lg:gap-y-24">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/80">
              {contactIntro.badge}
            </p>
            <h1 className="mt-7 font-display text-[40px] font-semibold leading-[1.1] tracking-[0.02em] text-white md:text-[56px] xl:text-[64px]">
              {contactIntro.titleStart}{' '}
              <span className="text-aqua">{contactIntro.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-[20px] leading-[1.35] tracking-[0.52px] text-fog md:text-[22px]">
              {contactIntro.subtitle}
            </p>
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <ContactMethods />
          </div>
          <div className="lg:col-start-2 lg:row-start-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
