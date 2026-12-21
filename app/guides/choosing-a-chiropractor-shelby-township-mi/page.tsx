import type { Metadata } from 'next';
import GuideArticle from '@/components/GuideArticle';

const SLUG = 'choosing-a-chiropractor-shelby-township-mi';
export const metadata: Metadata = {
  title: { absolute: 'Choosing a Chiropractor in Shelby Township: 6 Checks' },
  description: 'A simple checklist for picking a chiropractor in Shelby Township, MI: exam, plan, services, hours, location and reviews. From Dr. Brad Krawczyk.',
  alternates: { canonical: `/guides/${SLUG}` },
};

export default function Page() {
  return (
    <GuideArticle
      slug={SLUG}
      title="Choosing a Chiropractor in Shelby Township:"
      titleAccent="6 Things to Check."
      subtitle="A short checklist before you book."
      updated="2026-11-08"
      intro={[
        'Whether you are looking for a chiropractor near Shelby Township or comparing a few offices, these six checks help you pick the right fit.',
      ]}
      items={[
        { heading: 'A real exam before treatment', body: ['Look for an office that diagnoses first. At Back and Body, Dr. Brad Krawczyk starts with a thorough exam so care is built around your condition.'] },
        { heading: 'A personalized plan', body: ['Ask what the plan is and why. You should leave knowing the goal and the next step.'] },
        { heading: 'Services under one roof', body: ['Chiropractic adjustments, spinal decompression, SoftWave therapy and on-site massage in one office means one coordinated plan.'] },
        { heading: 'Hours that fit your week', body: ['We are open Monday to Thursday 9 to 1 and 3 to 7, and Friday 9 to 12.'] },
        { heading: 'Location and ease of booking', body: ['We are at 55130 Van Dyke Ave #25 in Shelby Township. You can book online or call (586) 207-1624.'] },
        { heading: 'Real patient feedback', body: ['Read recent patient reviews and ask about their experience with the condition you have, from neck pain and headaches to sciatica and disc injuries.'] },
      ]}
      links={[
        { href: '/chiropractic-care-shelby-township-mi', label: 'Chiropractic Care in Shelby Township' },
        { href: '/about', label: 'About Dr. Brad Krawczyk' },
        { href: '/new-patients', label: 'New Patients' },
        { href: '/testimonials', label: 'Patient Testimonials' },
      ]}
      faqTitle="Questions about choosing a chiropractor"
      faq={[
      {
            "question": "Should a chiropractor examine me before my first adjustment?",
            "answer": "Yes. A chiropractor should ask about your health and examine you before you start care. The exam helps them decide if an adjustment makes sense for you.\n\nTell Dr. Brad when the pain began and what makes it worse. Give a clear example, like pain when you turn to check your blind spot.\n\nBefore you agree to care, ask what the exam showed and what your options are."
      },
      {
            "question": "Do I have to commit to months of chiropractic care?",
            "answer": "No. We don't require long term contracts at Back and Body Chiropractic Center. You can ask Dr. Brad why he suggests each visit and when to check your progress.\n\nPick one daily task you'd like to make easier, like walking your dog. At your next visit, tell him how far you walked and how you felt. Ask if that changes how often you should come in."
      },
      {
            "question": "Which services can I get under one roof?",
            "answer": "You can see Dr. Brad for chiropractic care and book a massage at the same office. We also offer spinal decompression and SoftWave therapy in Shelby Township.\n\nIf you're not sure where to start, tell Dr. Brad what you'd like to do with less pain. For example, you might want to drive to work without back pain. Ask which type of care he'd suggest first and why."
      },
      {
            "question": "How do I book my first visit at Back and Body Chiropractic Center?",
            "answer": "Call (586) 207-1624 to book your first visit. Tell us where you hurt and which days work best for you. Ask what to bring to your visit.\n\nWe're open Monday through Thursday from 9 AM to 1 PM and 3 PM to 7 PM. On Fridays, we're open from 9 AM to noon.\n\nYou'll find us at 55130 Van Dyke Avenue, #25, in Shelby Charter Township, MI 48317."
      }
]}
    />
  );
}
