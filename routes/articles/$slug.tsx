import { Link, createFileRoute } from '@tanstack/react-router'
import { articles, getArticleBySlug } from '../../data/articles'
import { ArrowRightIcon, ArrowUpRightIcon } from '../../components/icons'

export const Route = createFileRoute('/articles/$slug')({
  head: ({ params }) => {
    const article = getArticleBySlug(params.slug)
    return {
      meta: [
        { title: article ? `${article.title} — BEM FILKOM UNIDA` : 'Article — BEM FILKOM UNIDA' },
        { name: 'description', content: article?.summary ?? '' },
      ],
    }
  },
  component: ArticlePage,
})

const wrapClass = 'mx-auto w-[min(1320px,100%-3rem)]'
const trimText = '[text-box:trim-both_cap_alphabetic]'

function ArticlePage() {
  const { slug } = Route.useParams()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <div className={`${wrapClass} py-8`}>
        <h1 className="font-display text-4xl font-semibold text-white">Article not found</h1>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-[#1a7a9e] underline">
          Back to home
        </Link>
      </div>
    )
  }

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3)

  return (
    <article className={`${wrapClass} py-16 sm:py-24 xl:py-[120px]`}>
      <Link
        to="/"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-silver transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
      >
        <ArrowRightIcon className="size-4 -scale-x-100" />
        Back to home
      </Link>

      <header className="relative mt-8 overflow-hidden rounded-[32px] bg-midnight">
        {article.image && (
          <img
            src={article.image}
            alt=""
            aria-hidden
            fetchPriority="high"
            className="h-[420px] w-full object-cover sm:h-[520px] xl:h-[620px]"
          />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,13,33,0.35)_0%,rgba(4,13,33,0.15)_35%,rgba(4,13,33,0.82)_72%,rgba(4,13,33,0.98)_100%)]"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 sm:p-10 xl:p-14">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold tracking-[0.14em] text-[rgba(255,255,255,0.85)] uppercase">
            <span>{article.type === 'report' ? 'Laporan kegiatan' : 'Pengumuman'}</span>
            <span aria-hidden className="text-[rgba(255,255,255,0.4)]">·</span>
            <span>{article.category}</span>
            {article.date && (
              <>
                <span aria-hidden className="text-[rgba(255,255,255,0.4)]">·</span>
                <span className="font-mono tracking-[0.1em]">{article.date}</span>
              </>
            )}
          </div>
          <h1
            className={`${trimText} font-display text-[clamp(2.25rem,7vw,4.5rem)] leading-[1.05] font-semibold tracking-[0.02em] text-[#ffffff] xl:text-[84px]`}
          >
            {article.title}
          </h1>
          <p className="max-w-3xl text-base leading-[1.5] text-[rgba(255,255,255,0.85)] sm:text-lg">
            {article.summary}
          </p>
        </div>
      </header>

      <div className="mt-14 grid gap-14 xl:mt-20 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-20">
        <div className="flex max-w-3xl flex-col gap-6">
          {article.body
            .filter((paragraph) => paragraph !== article.summary)
            .map((block, index) =>
              block.startsWith('## ') ? (
                <h2
                  key={block}
                  className={`font-display text-2xl font-semibold text-white sm:text-3xl ${
                    index === 0 ? 'mt-0' : 'mt-6'
                  }`}
                >
                  {block.slice(3)}
                </h2>
              ) : (
                <p
                  key={block}
                  className="text-justify text-base leading-[1.75] text-silver sm:text-lg"
                >
                  {block}
                </p>
              ),
            )}

        </div>

        <aside className="flex flex-col gap-8 xl:sticky xl:top-28 xl:self-start">
          {article.meta.length > 0 && (
            <div className="rounded-[24px] bg-midnight p-6">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-silver uppercase">
                Informasi
              </h2>
              <dl className="mt-5 flex flex-col gap-5">
                {article.meta.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-semibold tracking-[0.1em] text-silver uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-base text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-silver uppercase">
              Baca juga
            </h2>
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/articles/$slug"
                params={{ slug: item.slug }}
                className="group flex items-center justify-between gap-4 rounded-[20px] bg-midnight px-5 py-4 transition-colors hover:bg-[#0d1b33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                <span className="flex min-w-0 flex-col gap-1">
                  <span className={`${trimText} text-sm font-semibold text-white`}>
                    {item.title}
                  </span>
                  <span className="text-xs text-silver">
                    {item.type === 'report' ? 'Laporan kegiatan' : 'Pengumuman'}
                  </span>
                </span>
                <ArrowUpRightIcon className="size-5 shrink-0 text-silver transition-colors group-hover:text-white" />
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </article>
  )
}
