import { news } from '../../../data/home'

export function News() {
  return (
    <section id="news" className="mx-auto mt-[250px] max-w-[1512px] px-6 md:px-12 xl:px-24">
      <div className="flex flex-col gap-[120px]">
        <h2 className="text-center font-display text-[44px] font-semibold leading-[1.1] tracking-[1.2px] md:text-6xl">
          News &amp; Information
        </h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {news.map((item, index) => (
            <article
              key={item.title}
              className="group relative flex flex-col gap-[81px] overflow-clip rounded-[32px] bg-midnight p-6"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  backgroundImage:
                    'radial-gradient(115% 65% at 50% 108%, #094d66 0%, rgba(6,46,74,0.5) 45%, rgba(4,13,33,0) 78%)',
                }}
              />
              <div className="relative z-10 flex items-start justify-between">
                <img src="/images/home/news-icon.svg" alt="" aria-hidden className="size-12" />
                <img
                  src={item.image}
                  alt=""
                  aria-hidden
                  className="h-[150px] w-[177px] rounded-[24px] object-cover"
                />
              </div>
              <div className="relative z-10 flex flex-col gap-6">
                <p
                  className={`font-display font-semibold leading-[1.1] tracking-[0.02em] ${
                    index === 2 ? 'text-4xl' : 'text-[40px]'
                  }`}
                >
                  {item.title}
                </p>
                <p className="text-lg leading-[1.1] tracking-[0.36px] text-silver">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
