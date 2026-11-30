import type { Metadata } from 'next';
import { ProjectGallery } from '../../components/project-gallery';
import { ContactForm } from '../../components/contact-form';

export const metadata: Metadata = {
  title: 'תכנון והקמה של פלודריומים ומערכות צמחייה | Bioloark',
  description: 'פלודריומים עם מפל, טרריומים ומערכות צמחייה בהתאמה אישית. ראו פרויקטים של Bioloark וצרו קשר לתכנון והקמה.',
  alternates: { canonical: '/project-showcase' },
};

const images = [
  { src: '/images/project-03.webp', alt: 'קיר תצוגה עם טרריומים עגולים וצמחייה נדירה' },
  { src: '/images/project-04.webp', alt: 'טרריום צילינדר גבוה עם מפל וצמחייה חיה' },
  { src: '/images/project-05.webp', alt: 'קיר מוס חי עם פלג מים בתוך חלל זכוכית' },
  { src: '/images/project-06.webp', alt: 'קיר ירוק ממוסגר ומואר בחלל מגורים מודרני' },
  { src: '/images/project-07.webp', alt: 'טרריום זכוכית מלבני עם שביל אבנים וצמחייה' },
  { src: '/images/project-08.webp', alt: 'קיר ירוק בחדר ישיבות מואר' },
  { src: '/images/service-green-wall.webp', alt: 'מערכת צמחייה ממוסגרת עם מפל מים ותאורה' },
  { src: '/images/service-hotels.webp', alt: 'קיר מוס וצמחייה בחלל משרדים' },
  { src: '/images/project-09.webp', alt: 'טרריום זן עם שני עצי בונסאי וחול לבן' },
  { src: '/images/project-10.webp', alt: 'קיר טרופי עם מפל מים בחלל אירוח' },
  { src: '/images/project-11.webp', alt: 'קומפוזיציה בוטנית עם שרכים וסחלבים בחלל מגורים' },
  { src: '/images/project-12.webp', alt: 'מיצב עמודי צמחייה טרופית בחלל גלריה' },
];

export default function ProjectsPage() {
  return (
    <main className="internal-page projects-page">
      <section className="projects-hero">
        <div>
          <h1>תכנון והקמה<br />של מערכות צמחייה</h1>
          <a className="outline-button" href="#paludarium-contact">דברו איתנו על פלודריום</a>
        </div>
        <p>פלודריומים עם מפל, טרריומים בעבודת יד ומערכות צמחייה בהתאמה לחלל. ראו פרויקטים ובואו נדבר על מה שתרצו להקים.</p>
      </section>
      <section id="paludarium-contact" className="contact-band" aria-labelledby="paludarium-contact-title">
        <div>
          <h2 id="paludarium-contact-title">תכנון והקמת פלודריום</h2>
          <p>ספרו לנו איפה הפלודריום יעמוד, כמה מקום יש לכם ואם תרצו מפל. נוכל לדבר על מבנה הכלי, אזור המים והגישה לתחזוקה.</p>
          <div className="contact-actions">
            <ContactForm triggerLabel="צרו קשר לתכנון פלודריום" />
            <a className="whatsapp-contact-button" href="https://wa.me/972522233640">שיחה ב־WhatsApp</a>
          </div>
        </div>
      </section>
      <ProjectGallery images={images} />
    </main>
  );
}
