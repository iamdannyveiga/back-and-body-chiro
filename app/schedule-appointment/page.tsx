import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';
import { StarIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Schedule Appointment',
  description:
    'Book your $67 new patient visit. Consultation, exam, X-rays if needed, first adjustment. No contracts. Shelby Township, MI. Call (586) 207-1624.',
  alternates: {
    canonical: '/schedule-appointment',
  },
};

export default async function ScheduleAppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  // ChiroHD's intake scheduler only supports email prefill via query param
  const { email } = await searchParams;
  const schedulerUrl = email
    ? `https://intake.chirohd.com/new-patient-scheduling/679/back-and-body-chiropractic-center?email=${encodeURIComponent(email)}`
    : 'https://intake.chirohd.com/new-patient-scheduling/679/back-and-body-chiropractic-center';
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', url: 'https://backandbodydoc.com/' }, { name: 'Schedule Appointment', url: 'https://backandbodydoc.com/schedule-appointment' }]} />
      <section className="pt-[100px] pb-20 min-h-screen bg-white">
      <ScrollReveal>
        <div className="text-center mb-8">
          <h1 className="text-[36px] font-extrabold text-teal mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Schedule Your Appointment
          </h1>
          <p className="text-base text-text/65 mb-1">Thorough exam, clear answers, a care plan built around you.</p>
          <p className="text-sm text-text/50">$67 New Patient Special -- Consultation, exam, X-rays if needed, and first adjustment</p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="w-full max-w-[800px] mx-auto px-5">
          <div className="mb-6 text-center text-base text-text/70">
            <h2 className="text-xl font-bold text-teal mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              What to Expect at Your First Visit
            </h2>
            <p>
              Your first visit at Back and Body Chiropractic Center in Shelby Township starts with a conversation about what is bringing you in and what you want to get back to doing. Dr. Krawczyk then performs a thorough exam, and takes X-rays if they are needed, so you get clear answers about what is going on. Before you leave, you will receive your first adjustment and hear how a care plan built around you could work. There are no contracts. Pick a time that suits you in the scheduler below. You will find us at 55130 Van Dyke Avenue #25, in Vince and Joe&apos;s plaza at 25 Mile &amp; Van Dyke, with evening hours available.
            </p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl shadow-lg overflow-hidden">
            <iframe
              src={schedulerUrl}
              title="Schedule Appointment - Back and Body Chiropractic Center"
              width="100%"
              height="700"
              className="border-0 w-full"
              loading="lazy"
            />
          </div>

          {/* Fallback if iframe doesn't load */}
          <div className="mt-6 rounded-xl border border-mint/20 bg-mint/5 px-6 py-5 text-center">
            <p className="text-sm font-semibold text-teal mb-2">Having trouble loading the scheduler?</p>
            <a
              href="tel:5862071624"
              className="inline-block rounded-lg bg-teal px-6 py-3 text-base font-bold text-white shadow hover:opacity-90 transition"
            >
              Call (586) 207-1624 to Book Directly
            </a>
            <p className="text-xs text-text/50 mt-2">We answer the phone -- no bots, no voicemail trees.</p>
          </div>

          {/* Trust strip */}
          <div className="flex items-center justify-center gap-3 flex-wrap mt-6 text-sm text-text/60">
            <span className="flex items-center gap-1 text-amber">
              {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-3.5 h-3.5" />)}
            </span>
            <span>5.0 Rating</span>
            <span className="text-text/20">&middot;</span>
            <span>14+ Years</span>
            <span className="text-text/20">&middot;</span>
            <span>Evening Hours</span>
            <span className="text-text/20">&middot;</span>
            <span>No Contracts</span>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm text-[#999]">55130 Van Dyke Ave #25, Shelby Charter Township, MI 48317</p>
            <p className="text-xs text-[#bbb] mt-1">In Vince and Joe&apos;s plaza at 25 Mile &amp; Van Dyke</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
    </>
  );
}
