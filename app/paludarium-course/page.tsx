import type { Metadata } from 'next';
import { paludariumCourse as course } from '../../data/paludarium-course';
import styles from './course.module.css';

const hero = {
  url: '/images/paludarium-project-hero.webp',
  width: 1920,
  height: 1072,
  alt: 'פלודריום עם מפל מים, סלעים וצמחייה',
};
const title = `${course.title} | Bioloark`;
const description = 'קורס מעשי לבניית פלודריום עם מפל ב־10, 11 ו־12 בינואר 2027, בשעות 18:00–21:00, בסדנת Bioloark במאפו 13, תל אביב. עד חמישה משתתפים.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: course.path },
  openGraph: { title, description, url: course.path, images: [hero] },
};

export default function PaludariumCoursePage() {
  return (
    <main className={`internal-page ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="course-title">
        <div className={styles.details}>
          <h1 id="course-title">{course.title}</h1>
          <p className={styles.format}>{course.format}</p>
          <p>בשלושה ימים תלמדו לתכנן ולבנות מערכת צמחייה מורכבת, ותצברו ידע מעשי במערכות ביולוגיות.</p>
          <p>כל משתתף יוצא עם הפלודריום שבנה, עם מים זורמים, בסיס בגודל <bdi>30 × 30</bdi> ס״מ וגובה 45 ס״מ. כל הציוד כלול, כולל תאורה איכותית לצמחים וסרטן ערפד אחד.</p>
          <dl className={styles.facts}>
            <div>
              <dt>מועדי הקורס</dt>
              <dd><strong>10, 11 ו־12 בינואר 2027</strong></dd>
            </div>
            <div>
              <dt>שעות</dt>
              <dd><bdi dir="ltr">18:00–21:00</bdi> בכל אחד משלושת הימים</dd>
            </div>
            <div>
              <dt>מיקום</dt>
              <dd>סדנת Bioloark, מאפו 13, תל אביב</dd>
            </div>
            <div>
              <dt>מחיר למחזור הראשון בלבד</dt>
              <dd><strong>2,900 ₪</strong> למשתתף, בתשלום חד־פעמי</dd>
            </div>
          </dl>
          <a className={styles.cta} href={course.whatsappUrl}>לפרטים נוספים והרשמה בוואטסאפ</a>
        </div>
        <img
          className={styles.image}
          src={hero.url}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          fetchPriority="high"
        />
      </section>
      <section className={styles.program} aria-labelledby="course-program">
        <h2 id="course-program">תוכנית הקורס</h2>
        <div className={styles.programLayout}>
          <ol className={styles.days}>
            {course.days.map((day) => (
              <li key={day.title}>
                <h3>{day.title}</h3>
                <ul>
                  {day.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <img
            className={styles.image}
            src="/images/paludarium-course-waterfall-poster.webp"
            alt="כרזת הקורס עם פלודריום וצמחייה מסביב למפל מים"
            width={720}
            height={1280}
            loading="lazy"
          />
        </div>
      </section>
    </main>
  );
}
