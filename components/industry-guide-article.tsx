import Link from "next/link"
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { StructuredData } from "@/components/structured-data"
import { whatsappDisplayNumber, whatsappLink } from "@/lib/contact"
import { servicePages } from "@/lib/content"
import { formatGuideDate, guideReadTime, industryGuides, parseGuideText, type GuideBlock, type IndustryGuide } from "@/lib/industry-guides"
import { absoluteUrl, personSchemaId, websiteSchemaId } from "@/lib/seo"

function RichText({ text }: { text: string }) {
  return parseGuideText(text).map((part, index) =>
    typeof part === "string" ? part : <Link key={index} href={part.href} className="font-medium text-orange-700 underline underline-offset-4 hover:text-black">{part.label}</Link>,
  )
}

function WhatsAppButton({ message }: { message: string }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 bg-[#25D366] px-6 py-4 text-sm font-semibold text-[#092b16] transition-colors hover:bg-[#31e572]">
      <MessageCircle size={20} className="shrink-0" aria-hidden="true" />
      <span className="leading-5">Contact Nisal for business solutions<span className="block text-xs font-medium">Chat on WhatsApp</span></span>
    </a>
  )
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "text") return <p className="mt-6 text-lg leading-8 text-black/70"><RichText text={block.text} /></p>

  if (block.type === "list") {
    const List = block.ordered ? "ol" : "ul"
    return (
      <List className={`mt-6 space-y-3 pl-6 text-lg leading-8 text-black/70 marker:text-orange-700 ${block.ordered ? "list-decimal marker:font-semibold" : "list-disc"}`}>
        {block.items.map((item) => <li key={item} className="pl-2"><RichText text={item} /></li>)}
      </List>
    )
  }

  return (
    <div role="region" aria-label={block.caption} tabIndex={0} className="mt-8 overflow-x-auto border border-black/15">
      <table className="w-full border-collapse text-left text-[13px] leading-5 sm:text-sm sm:leading-6">
        <caption className="border-b border-black/15 bg-white/60 px-3 py-4 text-left text-sm sm:px-5 font-semibold">{block.caption}</caption>
        <thead><tr>{block.head.map((cell) => <th key={cell} scope="col" className="border-b border-black/15 px-2 py-3 align-bottom font-semibold first:pl-3 sm:px-5 sm:first:pl-5">{cell}</th>)}</tr></thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-black/10 align-top last:border-0">
              {row.map((cell, index) => index === 0
                ? <th key={index} scope="row" className="py-4 pl-3 pr-2 font-medium sm:px-5">{cell}</th>
                : <td key={index} className="px-2 py-4 text-black/70 sm:px-5">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function IndustryGuideArticle({ guide }: { guide: IndustryGuide }) {
  const canonicalUrl = absoluteUrl(`/writing/${guide.slug}`)
  const services = guide.serviceSlugs.map((slug) => servicePages.find((item) => item.slug === slug)).filter((item) => item !== undefined)
  const otherGuides = industryGuides.filter((item) => item.slug !== guide.slug)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        abstract: guide.shortAnswer,
        articleSection: guide.industry,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        datePublished: guide.date,
        dateModified: guide.date,
        image: absoluteUrl("/opengraph-image"),
        inLanguage: "en",
        author: { "@id": personSchemaId },
        publisher: { "@id": personSchemaId },
        isPartOf: { "@id": websiteSchemaId },
        about: services.map((service) => ({ "@id": `${absoluteUrl(`/services/${service.slug}`)}#service` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Writing", item: absoluteUrl("/writing") },
          { "@type": "ListItem", position: 3, name: guide.title, item: canonicalUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: guide.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
    ],
  }

  return (
    <main className="page-shell">
      <article>
        <StructuredData id="article-schema" data={structuredData} />
        <header className="border-b border-black/15 px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Writing", href: "/writing" }, { label: guide.industry }]} />
            <h1 className="text-[clamp(2.25rem,5.5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-.05em]">{guide.title}</h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-black/65 sm:text-xl">{guide.intro}</p>
            <p className="mt-8 text-sm leading-6 text-black/60">By <Link href="/about" rel="author" className="font-semibold text-black underline underline-offset-4">Nisal Fonseka</Link>, freelance AI engineer in Colombo · <time dateTime={guide.date}>{formatGuideDate(guide.date)}</time> · {guideReadTime(guide)} read</p>
            <div className="mt-8"><WhatsAppButton message={guide.whatsappMessage} /></div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
          <section aria-labelledby="short-answer" className="mb-16 bg-white/70 p-6 sm:p-8">
            <h2 id="short-answer" className="text-xl font-semibold tracking-[-.03em]">The short answer</h2>
            <p className="mt-4 text-lg leading-8 text-black/75">{guide.shortAnswer}</p>
          </section>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mb-16">
              <h2 className="text-3xl font-semibold tracking-[-.045em]">{section.heading}</h2>
              {section.blocks.map((block, index) => <Block key={index} block={block} />)}
            </section>
          ))}

          {guide.project && <Link href={guide.project.href} className="mb-16 inline-flex items-center gap-2 border-b border-black pb-2 font-semibold">{guide.project.label} <ArrowRight size={16} aria-hidden="true" /></Link>}

          <section aria-labelledby="guide-faq">
            <h2 id="guide-faq" className="text-3xl font-semibold tracking-[-.045em]">Common questions</h2>
            <div className="mt-8 border-t border-black/20">
              {guide.faqs.map((faq) => (
                <div key={faq.question} className="border-b border-black/20 py-6"><h3 className="text-lg font-semibold leading-7">{faq.question}</h3><p className="mt-3 text-base leading-7 text-black/70">{faq.answer}</p></div>
              ))}
            </div>
          </section>

          <section aria-labelledby="guide-services" className="mt-16">
            <h2 id="guide-services" className="text-xl font-semibold tracking-[-.03em]">Services related to this guide</h2>
            <div className="mt-6 grid gap-px border border-black/15 bg-black/15 sm:grid-cols-2">
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className="group flex flex-col bg-paper p-6 transition-colors hover:bg-ink hover:text-white"><span className="flex items-start justify-between gap-4 text-lg font-semibold">{service.title}<ArrowUpRight size={18} className="shrink-0" aria-hidden="true" /></span><span className="mt-3 text-sm leading-6 opacity-65">{service.summary}</span></Link>
              ))}
            </div>
          </section>
        </div>
      </article>

      <section className="bg-orange-700 px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-3xl text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-.05em]">{guide.ctaHeading}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8">{guide.ctaCopy}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton message={guide.whatsappMessage} />
            <Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-white px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-ink hover:text-white">Send a project enquiry <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <p className="mt-5 text-sm">WhatsApp {whatsappDisplayNumber}</p>
        </div>
      </section>

      <nav aria-labelledby="other-guides" className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <h2 id="other-guides" className="text-3xl font-semibold tracking-[-.045em]">Guides for other industries</h2>
          <ul className="mt-8 border-t border-black/20">
            {otherGuides.map((item) => (
              <li key={item.slug} className="border-b border-black/20"><Link href={`/writing/${item.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6"><span className="text-sm text-black/55">{item.industry}</span><span className="font-semibold leading-6 group-hover:text-orange-700">{item.title}</span></Link></li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  )
}
