import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHeading } from "@/components/page-heading"
import { notes } from "@/lib/content"
import { formatGuideDate, guideReadTime, industryGuides } from "@/lib/industry-guides"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "AI Engineering Notes",
  description: "Original technical notes by Nisal Fonseka on multi-LLM products, PostgreSQL and pgvector RAG, and Sinhala grammar-correction evaluation.",
  path: "/writing",
})

export default function WritingPage() {
  return (
    <main className="page-shell">
      <PageHeading title="Engineering notes" intro="Practical observations from systems I have built, evaluated and learned from, not generic AI explainers." />
      <section className="border-b border-black/15 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-3xl font-semibold tracking-[-.05em] sm:text-5xl">AI guides for Sri Lankan businesses</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-black/60">Practical guides to AI automation, document processing and RAG, written for the people who run the work.</p>
          <div className="mt-12 grid gap-px border border-black/15 bg-black/15 md:grid-cols-2 lg:grid-cols-3">
            {industryGuides.map((guide) => (
              <Link key={guide.slug} href={`/writing/${guide.slug}`} className="group flex min-h-72 flex-col bg-paper p-7 transition-colors hover:bg-ink hover:text-white sm:p-8">
                <span className="text-xs font-semibold text-orange-700 group-hover:text-orange-400">{guide.industry}</span>
                <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-[-.04em]">{guide.title}</h3>
                <span className="mt-auto flex items-end justify-between gap-4 pt-8 text-xs opacity-60"><span>{formatGuideDate(guide.date)} · {guideReadTime(guide)}</span><ArrowUpRight size={20} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <h2 className="mx-auto mb-10 max-w-[1440px] text-3xl font-semibold tracking-[-.05em] sm:text-5xl">Technical notes</h2>
        <div className="mx-auto max-w-[1440px] border-t border-black/20">
          {notes.map((note, index) => (
            <Link key={note.slug} href={`/writing/${note.slug}`} className="group grid gap-6 border-b border-black/20 py-9 md:grid-cols-[70px_1fr_180px_30px] md:items-center">
              <span className="text-xs font-semibold text-black/35">0{index + 1}</span>
              <div><h2 className="max-w-3xl text-2xl font-semibold leading-tight tracking-[-.04em] sm:text-3xl">{note.title}</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-black/52">{note.intro}</p></div>
              <span className="text-xs uppercase tracking-[.12em] text-black/40">{note.date} · {note.readTime}</span>
              <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
