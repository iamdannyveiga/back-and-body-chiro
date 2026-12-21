import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { faqSchema } from '@/lib/schema';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import ConversionCTA from '@/components/ConversionCTA';

export const metadata: Metadata = {
  title: { absolute: 'About Dr. Brad Krawczyk | Shelby Township Chiropractor' },
  description:
    "Meet Dr. Bradley Krawczyk, DC. He's provided chiropractic care in Shelby Township, MI since 2011. No long term contracts. Call (586) 207-1624.",
  alternates: {
    canonical: '/about',
  },
};

const pageFaqs = [
  { question: "How long has Dr. Brad Krawczyk practiced in Shelby Township?", answer: "Dr. Brad Krawczyk has cared for Macomb County families since 2011. He earned his kinesiology degree from Michigan State and his chiropractic degree from Life University." },
  { question: "Do you require long-term chiropractic contracts?", answer: "No. We never push prepaid contracts or long lock-in plans. You get honest care recommendations and pay visit by visit." },
  { question: "Where is Back and Body Chiropractic Center located?", answer: "Find us at 55130 Van Dyke Avenue #25 in Shelby Charter Township, MI 48317. Call (586) 207-1624 to book." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[
          { name: 'Home', url: 'https://backandbodydoc.com/' },
          { name: "About Dr. Brad Krawczyk", url: 'https://backandbodydoc.com/about' },
        ]} />
      <PageHero
        title={<><span className="font-normal">About </span>Back and Body.</>}
        subtitle="Two doctors. One location. 14 years of honest chiropractic care in Shelby Township."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Dr. Brad's Story */}
      <section className="py-[100px] bg-white">
        <div className="container">
          <ScrollReveal className="max-w-[860px] mx-auto">
            <span className="label">Dr. Brad&apos;s Story</span>
            <h2 className="text-[40px] font-extrabold text-teal mb-7 leading-[1.15]" style={{ fontFamily: 'var(--font-heading)' }}>A Macomb County kid who found his calling.</h2>
            <div className="text-[16px] leading-[1.75] space-y-[18px]">
              <p>Brad Krawczyk grew up right here -- in Macomb County, Michigan. He played football in high school, did the Friday night lights thing, and took a hit that would end up changing his life. Not because it ended his football career, but because it introduced him to chiropractic care.</p>
              <p>That experience -- going from pain to relief, from frustration to function -- stuck with him. He went to Michigan State University to study Kinesiology, then headed south to Life University College of Chiropractic in Atlanta, Georgia. He earned his Doctor of Chiropractic degree in 2011.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-[60px] mt-12 max-w-[860px] mx-auto items-center">
            <div className="text-[16px] leading-[1.75] space-y-[18px]">
              <p>That same year -- September 2011 -- Brad opened Back and Body Chiropractic Center at 25 Mile and Van Dyke, in Vince and Joe&apos;s plaza. He was fresh out of school, but he was clear about one thing: he was going to do this differently.</p>
              <p>Thorough chiropractic care, clear explanations, and care plans right-sized to your condition — at a fair price.</p>
              <p>Fourteen years later, he&apos;s still in the same plaza, still serving the same community, still operating by the same principle.</p>
            </div>
            <div className="w-full h-[380px] rounded-xl overflow-hidden shadow-[var(--shadow)] relative">
              <Image
                src="/images/dr-bradley-krawczyk-meet-team.webp"
                alt="Meet the Back and Body team led by Dr. Bradley Krawczyk in Shelby Township, MI"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal className="max-w-[860px] mx-auto mt-10">
            <div className="border-l-4 border-mint py-7 px-8 bg-mint/[.04] rounded-r-xl">
              <div className="text-[80px] leading-[.8] text-mint opacity-20" style={{ fontFamily: 'Georgia, serif' }}>&ldquo;</div>
              <div className="text-[22px] font-normal leading-[1.5] text-teal" style={{ fontFamily: 'var(--font-heading)' }}>The best care without any of the nonsense.</div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Meet Dr. Derek */}
      <section className="py-[80px] bg-light-gray">
        <div className="container">
          <ScrollReveal className="max-w-[860px] mx-auto">
            <div className="grid md:grid-cols-[260px_1fr] gap-10 items-center">
              <div className="w-full aspect-[2/3] rounded-xl overflow-hidden shadow-[var(--shadow)] relative">
                <Image
                  src="/images/dr-derek-landis.webp"
                  alt="Dr. Derek Landis, DC, associate chiropractor at Back and Body Chiropractic Center in Shelby Township, MI"
                  fill
                  sizes="(max-width: 768px) 100vw, 260px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <span className="label">Meet Our Associate</span>
                <h2 className="text-[34px] font-extrabold text-teal mb-3 leading-[1.15]" style={{ fontFamily: 'var(--font-heading)' }}>Dr. Derek Landis, DC</h2>
                <p className="text-sm text-[#888] mb-4">Life University College of Chiropractic, 2025 &middot; Grand Valley State University &middot; Sports chiropractic</p>
                <p className="text-[16px] leading-[1.75] mb-5">Derek grew up in Marine City, Michigan, and found chiropractic care as a baseball pitcher working through shoulder injuries. Today he brings that same passion for sports chiropractic and family care to patients at Back and Body Chiropractic Center.</p>
                <Link href="/doctors#dr-derek" className="text-mint font-bold">Meet Dr. Derek &rarr;</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-[100px] bg-teal relative overflow-hidden" style={{ clipPath: 'polygon(0 48px, 100% 0, 100% 100%, 0 100%)', paddingTop: '148px' }}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%270%200%20256%20256%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter%20id=%27n%27%3E%3CfeTurbulence%20type=%27fractalNoise%27%20baseFrequency=%27.85%27%20numOctaves=%274%27%20stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20filter=%27url(%23n)%27/%3E%3C/svg%3E')] opacity-[.04] pointer-events-none" />
        <div className="container relative z-10">
          <ScrollReveal className="text-center py-5">
            {['"Thorough exams."', '"Clear explanations."', '"Real results."'].map((line, i) => (
              <div key={i} className="text-[26px] md:text-[36px] font-normal text-text-light leading-[1.5] opacity-80" style={{ fontFamily: 'var(--font-heading)' }}>{line}</div>
            ))}
            <div className="text-[32px] md:text-[44px] font-extrabold text-mint mt-2" style={{ fontFamily: 'var(--font-heading)' }}>&ldquo;Just honest heartfelt care.&rdquo;</div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-[100px] bg-light-gray">
        <div className="container">
          <ScrollReveal className="text-center mb-14">
            <span className="label">By The Numbers</span>
            <h2 className="text-[34px] md:text-[44px]" style={{ fontFamily: 'var(--font-heading)' }}><span className="font-normal">14 years of </span><span className="font-extrabold">results.</span></h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
              {[
                { num: <>5.0<span className="text-amber">&#9733;</span></>, label: 'Google Rating' },
                { num: '90+', label: 'Patient Reviews' },
                { num: '14+', label: 'Years Serving Macomb' },
                { num: 'Fri', label: 'Hours Available' },
              ].map((s, i) => (
                <div key={i} className="relative">
                  <div className="text-[44px] font-extrabold text-mint leading-none mb-1.5" style={{ fontFamily: 'var(--font-heading)' }}>{s.num}</div>
                  <div className="text-sm font-semibold text-text opacity-60" style={{ fontFamily: 'var(--font-heading)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Community */}
      <section className="py-[100px] bg-white">
        <div className="container">
          <ScrollReveal className="text-center mb-14">
            <span className="label">Our Community</span>
            <h2 className="text-[34px] md:text-[44px]" style={{ fontFamily: 'var(--font-heading)' }}><span className="font-normal">Rooted in </span><span className="font-extrabold">Macomb County.</span></h2>
          </ScrollReveal>
          <ScrollReveal className="max-w-[720px] mx-auto text-center">
            <p className="text-[17px] leading-[1.75] mb-4">Located in Vince and Joe&apos;s plaza at the northeast corner of 25 Mile Road and Van Dyke Avenue. It&apos;s where Shelby Township meets Sterling Heights -- and it&apos;s been home base since day one.</p>
            <p className="text-[15px] leading-[1.7] text-[#888]">Serving Shelby Township, Sterling Heights, Utica, Rochester Hills, Troy, Macomb, Clinton Township, Washington Township, Romeo -- and anywhere else you&apos;re driving from to get honest care.</p>
            <div className="mt-8"><Link href="/contact" className="btn btn--mint">Get Directions &rarr;</Link></div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="container max-w-[860px] mx-auto text-center">
          <p className="text-base leading-relaxed">Meet your <Link href="/" className="text-teal hover:underline">Shelby Township chiropractor</Link>, then explore <Link href="/softwave-therapy-shelby-township-mi#softwave-clinics-near-me" className="text-teal hover:underline">SoftWave clinics near me</Link> and <Link href="/massage-therapy-shelby-township-mi#massage-shelby-township" className="text-teal hover:underline">massage in Shelby Township</Link>.</p>
        </div>
      </section>

      
      <section className="section" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <h2 style={{ marginBottom: '1.25rem' }}>Frequently Asked Questions</h2>
          <div style={{ display: 'grid', gap: '1.15rem' }}>
            {pageFaqs.map((item) => (
              <div key={item.question}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.35rem' }}>{item.question}</h3>
                <p style={{ margin: 0, lineHeight: 1.65 }}>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(pageFaqs)) }}
        />
      </section>

      <ConversionCTA />
    </>
  );
}
