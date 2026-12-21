import type { Metadata } from 'next';
import GuideArticle from '@/components/GuideArticle';

const SLUG = 'massage-types-shelby-township-mi';
export const metadata: Metadata = {
  title: { absolute: 'Massage in Shelby Township: 6 Types Compared' },
  description: 'Which massage fits your pain? Sports, deep tissue, back, trigger point, myofascial and prenatal massage compared by Dr. Brad Krawczyk. Shelby Township, MI.',
  alternates: { canonical: `/guides/${SLUG}` },
};

export default function Page() {
  return (
    <GuideArticle
      slug={SLUG}
      title="Massage in Shelby Township:"
      titleAccent="6 Types Compared."
      subtitle="Sports, deep tissue, back and more. How to pick the one that fits your pain."
      updated="2026-11-08"
      intro={[
        'If you are searching for massage in Shelby Township, the options sound similar until you know what each one is built to do. At Back and Body Chiropractic Center, the on-site massage therapist works alongside Dr. Brad, so the session targets what your care plan needs.',
        'Here are six types we offer and the problem each one fits best.',
      ]}
      items={[
        { heading: 'Back massage for tight, achy muscles', body: ['Muscle tension often goes along with, and worsens, back problems. A back-focused session releases the muscles that guard and pull on your spine, which can help adjustments hold longer.', 'Best for: desk-related upper and low back tightness, and soreness that returns after a long day.'] },
        { heading: 'Deep tissue massage', body: ['Slower, firmer pressure reaches the deeper layers of muscle where long-standing knots sit.', 'Best for: chronic tension and areas that feel stuck even after stretching.'] },
        { heading: 'Sports massage', body: ['Sports massage focuses on the muscles you load most, whether that is running, lifting or a weekend league. It supports recovery after training and after minor strains.', 'Best for: active people with recurring tightness in the same spot.'] },
        { heading: 'Trigger point therapy', body: ['Sustained pressure on a specific tender knot to release the referred pain it creates elsewhere, such as a shoulder knot that feeds a headache.', 'Best for: pain that seems to travel from one spot to another.'] },
        { heading: 'Myofascial release', body: ['Gentle, sustained stretching of the fascia, the connective tissue wrapped around muscle. When fascia is restricted it limits movement and creates pain.', 'Best for: stiffness and limited range of motion.'] },
        { heading: 'Prenatal massage', body: ['Massage tailored to pregnancy, paired with our prenatal chiropractic care when you want both.', 'Best for: back and hip discomfort during pregnancy.'] },
      ]}
      links={[
        { href: '/massage-therapy-shelby-township-mi', label: 'Massage Therapy in Shelby Township' },
        { href: '/back-pain-treatment-shelby-township-mi', label: 'Back Pain Treatment in Shelby Township' },
        { href: '/prenatal-chiropractic-shelby-township-mi', label: 'Prenatal Chiropractic in Shelby Township' },
        { href: '/chiropractic-care-shelby-township-mi', label: 'Chiropractic Care in Shelby Township' },
      ]}
      faqTitle="Massage therapy questions in Shelby Township"
      faq={[
      {
            "question": "How do I choose between deep tissue massage and trigger point therapy?",
            "answer": "Ask about deep tissue massage if a broad area, like your lower back, feels tight. If you can point to one sore knot, ask about trigger point therapy.\n\nTell your massage therapist how much pressure feels right. You can ask for a lighter touch at any time. If you feel sharp pain, speak up right away."
      },
      {
            "question": "When should I choose sports massage?",
            "answer": "Sports massage may be a good fit if you feel tight after workouts. It can also help you manage muscle tension as you train for a race.\n\nFor example, your calves may feel tight after a run. Show your therapist where you feel it. Ask how much time to leave between your massage and your next hard run."
      },
      {
            "question": "How does myofascial release fit with chiropractic care?",
            "answer": "Myofascial release uses slow, steady pressure on the tissue that wraps around your muscles. It may suit you if you feel a pull as you reach or bend.\n\nShow Dr. Brad which moves feel tight. Ask if massage might help alongside your adjustments. You can also ask which visit to book first and how much time to leave between visits."
      },
      {
            "question": "Can I get prenatal massage and see Dr. Brad while I'm pregnant?",
            "answer": "Ask your pregnancy care team if both types of care are safe for you. We offer prenatal massage and prenatal chiropractic care at the same office.\n\nTell Dr. Brad and your massage therapist how far along you are. Share any limits your care team gave you. Ask about lying on your side with pillows for support during your massage."
      }
]}
    />
  );
}
