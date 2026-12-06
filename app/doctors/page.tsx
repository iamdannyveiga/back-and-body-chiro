import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import ConversionCTA from '@/components/ConversionCTA';
import BookingForm from '@/components/BookingForm';
import { StarIcon, HomeIcon, SpineIcon, WorkInjuryIcon, PediatricIcon } from '@/components/Icons';
import { personSchema, personSchemaDerek, breadcrumbSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Our Chiropractors | Dr. Brad Krawczyk & Dr. Derek Landis' },
  description:
    "Meet Dr. Brad Krawczyk and Dr. Derek Landis at Back and Body Chiropractic in Shelby Township, MI. Honest care with no contracts. Call (586) 207-1624.",
  alternates: {
    canonical: '/doctors',
  },
};

const pageFaqs = [
  { question: "Who are the doctors at Back and Body Chiropractic Center?", answer: "Dr. Bradley Krawczyk and Dr. Derek Landis lead care at our Shelby Township clinic. Both earned Doctor of Chiropractic degrees from Life University." },
  { question: "Can I request a specific doctor when I book?", answer: "Yes. Let our front desk know when you call (586) 207-1624 or book online, and we will match you with the doctor you prefer." },
  { question: "Do your doctors see sports injuries and families?", answer: "Yes. Our doctors care for athletes, kids, expecting moms, and adults dealing with back, neck, shoulder, or disc pain." },
];

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        title={<>
          <span className="font-normal">Meet Our </span>Doctors.
        </>}
        subtitle="Dr. Brad Krawczyk and Dr. Derek Landis. Hands-on, honest chiropractic care for the whole family."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Doctors' },
        ]}
      />

      {/* A: FULL PROFILE */}
      <section id="dr-brad" className="py-20 bg-white scroll-mt-24">
        <div className="container">
          <div className="max-w-[900px] mx-auto">
            {/* Photo placeholder */}
            <ScrollReveal>
              <div className="w-full h-[44vh] min-h-[320px] max-h-[480px] rounded-xl overflow-hidden shadow-lg mb-10 -mt-10 relative z-20">
                <Image
                  src="/images/dr-bradley-krawczyk-about.webp"
                  alt="Dr. Bradley Krawczyk, DC — founder of Back and Body in Shelby Township, MI"
                  fill
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="text-[34px] font-extrabold text-teal mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Dr. Bradley Krawczyk, D.C.
              </h2>
              <p className="text-sm text-[#888] mb-2 leading-relaxed">
                Founder &middot; Michigan State University &middot; Life University College of Chiropractic, 2011
              </p>
              <p className="text-[13px] text-[#aaa] mb-8">
                MI License: 2301009823 &middot; NPI: 1548556160 &middot; Macomb County Native &middot; 14+ Years
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="prose-custom">
                <p>Brad Krawczyk grew up in Macomb County. He played football at his local high school, took a bad hit, and ended up in a chiropractor&apos;s office. That visit changed his trajectory. Not just because the pain went away — but because he experienced firsthand what honest, hands-on healthcare could do.</p>
                <p>He went to <strong>Michigan State University</strong> and earned a degree in Kinesiology. From there, he headed to <strong>Life University College of Chiropractic</strong> in Atlanta, Georgia. He graduated in 2011 with his Doctor of Chiropractic degree.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="my-10 pl-7 border-l-[3px] border-mint relative">
                <div className="absolute -left-5 -top-2 text-[56px] text-mint/20 font-serif leading-none">&ldquo;</div>
                <p className="text-xl md:text-[22px] text-teal font-medium italic leading-relaxed" style={{ fontFamily: 'var(--font-heading)' }}>
                  I tried a whole lot of chiropractors in the area. I almost lost hope going to chiropractors until I found Dr. Brad.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="prose-custom">
                <p><strong>&ldquo;The best care without any of the nonsense.&rdquo;</strong> That&apos;s the promise he made on day one. Fourteen years and thousands of patients later, it&apos;s still the promise he keeps.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mt-9">
                <h3 className="text-lg font-bold text-teal mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {['Back Pain', 'Neck Pain', 'Spinal Decompression', 'Pediatric', 'Prenatal', 'Sports Chiropractic', 'Massage Therapy', 'Nutrition', 'Scoliosis', 'Auto/Work Injury'].map((tag) => (
                    <span key={tag} className="inline-block px-4 py-[6px] bg-[#f1f5f5] text-teal text-sm font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* A2: DR. DEREK */}
      <section id="dr-derek" className="py-20 bg-white scroll-mt-24">
        <div className="container">
          <div className="max-w-[900px] mx-auto">
            <div className="grid md:grid-cols-[320px_1fr] gap-10 items-start">
              <ScrollReveal>
                <div className="w-full aspect-[2/3] rounded-xl overflow-hidden shadow-lg relative -mt-10 z-20">
                  <Image
                    src="/images/dr-derek-landis.webp"
                    alt="Dr. Derek Landis, DC, chiropractor at Back and Body Chiropractic Center in Shelby Township, MI"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </ScrollReveal>

              <div>
                <ScrollReveal>
                  <h2 className="text-[34px] font-extrabold text-teal mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                    Dr. Derek Landis, D.C.
                  </h2>
                  <p className="text-sm text-[#888] mb-8 leading-relaxed">
                    Associate Chiropractor &middot; Grand Valley State University &middot; Life University College of Chiropractic, 2025
                  </p>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="prose-custom">
                  <p>Dr. Derek Landis grew up in Marine City, Michigan. Sports have always been a big part of his life, playing football, baseball, golf and a variety of other sports and activities like hunting. As a baseball pitcher, he experienced his fair share of shoulder injuries. After trying different doctors and treatment approaches, it was chiropractic care that truly helped him work through those injuries and get lasting results. That experience would ultimately shape the direction of his life.</p>
                  <p>Derek went on to attend Grand Valley State University before completing both his undergraduate and graduate education at Life University in Atlanta, Georgia. In 2025, he earned his Doctor of Chiropractic degree from Life University College of Chiropractic. His athletic background and personal experience with injuries helped develop his passion for sports chiropractic and helping athletes recover, perform at their best, and stay active. He also enjoys caring for individuals and families of all ages, helping people move better and feel their best at every stage of life.</p>
                  <p>Today, Dr. Derek brings that same passion for chiropractic care to patients at Back and Body Chiropractic Center. His approach focuses on thorough examinations, individualized treatment, clear communication, and helping patients better understand their health. Outside the office, he enjoys hunting, golfing, and spending time outdoors.</p>
                  <p>Whether he&apos;s working with an athlete recovering from an injury, someone dealing with everyday aches and pains, or a family looking to stay active and healthy, his goal is simple: help people get back to doing what they love.</p>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="mt-9">
                    <h3 className="text-lg font-bold text-teal mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Focus Areas</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Back Pain', 'Neck Pain', 'Spinal Decompression', 'Pediatric', 'Prenatal', 'Sports Chiropractic', 'Massage Therapy', 'Nutrition', 'Scoliosis', 'Auto/Work Injury'].map((tag) => (
                        <span key={tag} className="inline-block px-4 py-[6px] bg-[#f1f5f5] text-teal text-sm font-medium rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B: WHY DR. BRAD */}
      <section className="py-20 bg-light-gray relative" style={{ clipPath: 'polygon(0 40px, 100% 0, 100% calc(100% - 40px), 0 100%)' }}>
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="label">Why Dr. Brad</span>
              <h2 className="text-[36px] md:text-[44px] text-teal" style={{ fontFamily: 'var(--font-heading)' }}>
                <span className="font-normal">What makes him </span><span className="font-extrabold">different.</span>
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
              {[
                {
                  icon: <HomeIcon className="w-6 h-6" />,
                  title: "He grew up in Macomb County — he's YOUR neighbor.",
                  text: "This isn't some doctor who moved here for a business opportunity. Brad is from here. He went to school here. He chose to build his practice in the community he grew up in.",
                },
                {
                  icon: <SpineIcon className="w-6 h-6" />,
                  title: 'MSU-educated, Life University-trained — the credentials are real.',
                  text: 'B.S. in Kinesiology from Michigan State. Doctor of Chiropractic from Life University. Fourteen years of continuing education and hands-on experience.',
                },
                {
                  icon: <WorkInjuryIcon className="w-6 h-6" />,
                  title: 'No contracts, no pressure — his patients CHOOSE to come back.',
                  text: "Dr. Brad doesn't lock you into 6-month care plans. He doesn't use scare tactics. He tells you what he thinks, recommends what you need, and lets you decide. That's it.",
                },
                {
                  icon: <PediatricIcon className="w-6 h-6" />,
                  title: 'Patients who tried every chiropractor found their answer here.',
                  text: '"I tried a whole lot of chiropractors in the area. I almost lost hope going to chiropractors until I found Dr. Brad." That\'s a real review. From a real patient.',
                },
              ].map((card, i) => (
                <div key={i} className="bg-white rounded-xl p-8 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-mint/10 text-mint flex items-center justify-center mb-4">
                    {card.icon}
                  </div>
                  <h3 className="text-[17px] font-bold text-teal mb-2 leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>{card.title}</h3>
                  <p className="text-sm text-text/70 leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* C: PATIENT STORIES */}
      <section className="py-20 bg-white">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="label">Patient Stories</span>
              <h2 className="text-[36px] md:text-[44px] text-teal" style={{ fontFamily: 'var(--font-heading)' }}>
                <span className="font-normal">What patients say about </span><span className="font-extrabold">Dr. Brad.</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1100px] mx-auto">
            <ScrollReveal className="md:col-span-2">
              <div className="bg-[#f8fafb] border-l-4 border-mint rounded-xl p-10 h-full">
                <div className="text-[56px] text-mint/20 leading-none font-serif mb-2">&ldquo;</div>
                <p className="text-xl text-teal leading-relaxed italic mb-4">
                  I tried a whole lot of chiropractors in the area. I almost lost hope going to chiropractors until I found Dr. Brad.
                </p>
                <div className="text-sm text-text/50">Verified Patient <span className="text-text/30">&middot; Google Review</span></div>
              </div>
            </ScrollReveal>
            <div className="flex flex-col gap-6">
              <ScrollReveal delay=".08s">
                <div className="bg-[#f8fafb] rounded-xl p-7">
                  <div className="flex gap-[2px] text-amber mb-2">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-4 h-4" />)}
                  </div>
                  <p className="text-[15px] text-text/80 leading-relaxed mb-3">He truly cares for all of his patients including my whole family.</p>
                  <div className="text-sm text-text/50">Verified Patient <span className="text-text/30">&middot; Google Review</span></div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay=".16s">
                <div className="bg-[#f8fafb] rounded-xl p-7">
                  <div className="flex gap-[2px] text-amber mb-2">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-4 h-4" />)}
                  </div>
                  <p className="text-[15px] text-text/80 leading-relaxed mb-3">After about 3 months, my headaches completely disappeared and I am now pain-free.</p>
                  <div className="text-sm text-text/50">Verified Patient <span className="text-text/30">&middot; Google Review</span></div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="py-20 bg-white scroll-mt-24">
        <div className="container">
          <div className="max-w-[640px] mx-auto">
            <ScrollReveal>
              <div className="text-center mb-8">
                <span className="label">Book a visit</span>
                <h2 className="text-[30px] md:text-[36px] text-teal font-extrabold" style={{ fontFamily: 'var(--font-heading)' }}>Meet Dr. Brad or Dr. Derek.</h2>
              </div>
              <BookingForm />
            </ScrollReveal>
          </div>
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

      <ConversionCTA line1="$67 gets you started." anchor="Just honest care." />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchemaDerek()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Our Doctors' },
        ])) }}
      />
    </>
  );
}
