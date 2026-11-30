import { ContactForm } from '../../components/contact-form';
import styles from './workshops.module.css';

const title = 'סדנת טרריום לחברות וקורס פלודריום | Bioloark';
const description = 'סדנת הכנת טרריום ליום גיבוש, אצלכם בכל הארץ, לקבוצות של 10 ומעלה. קורס פלודריום למתקדמים בן 3 ימים, ל־5 משתתפים, עם בניית מפל ופלודריום אישי.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/workshops' },
  openGraph: { title, description, images: [{ url: '/images/workshop-team-building.webp', width: 960, height: 1280, alt: 'משתתפים בונים טרריומים סביב שולחן בסדנת Bioloark' }] },
};

export default function WorkshopsPage() {
  return (
    <main className={`internal-page ${styles.page}`}>
      <header className={styles.heading}>
        <h1>סדנאות טרריום ופלודריום</h1>
        <p className={styles.intro}>
          <a href="#workshop-booking">סדנת טרריום לחברות וארגונים</a> מגיעה אליכם עם כל הציוד. ב<a href="#paludarium-course">קורס פלודריום למתקדמים</a> בונים פלודריום אישי עם מפל מים בשלושה ימים.
        </p>
      </header>
      <div className={styles.offers}>
        <section id="workshop-booking" className={styles.offer} aria-labelledby="terrarium-workshop-title">
          <img className={styles.cover} src="/images/workshop-team-building.webp" alt="משתתפים בונים טרריומים סביב שולחן בסדנת Bioloark" width={960} height={1280} fetchPriority="high" />
          <div className={styles.details}>
            <h2 id="terrarium-workshop-title">סדנת טרריום עד אליכם</h2>
            <p><strong>לחברות וארגונים · לפחות ל־10 אנשים</strong></p>
            <p>מארגנים יום גיבוש לצוות? אני מגיע למשרד או למקום שתבחרו בכל הארץ, עם כלי זכוכית, מצע, טחב, צמחים וכלי עבודה. אתם מארגנים מקום לקבוצה, ואני מדריך אתכם איך לבנות את שכבות המצע, לסדר את הצמחים ולשתול את הטרריום.</p>
            <div className={`${styles.photos} ${styles.processPhotos}`}>
              <img src="/images/workshop-planted-base.webp" alt="בסיס טרריום עם גזע, טחב וצמחים שנשתלו בסדנה" width={720} height={1280} loading="lazy" />
              <img src="/images/workshop-participant-terrarium.webp" alt="משתתפת בסדנה מחזיקה טרריום תחת כיפת זכוכית" width={820} height={1280} loading="lazy" />
            </div>
            <div className={styles.photos}>
              <img src="/images/workshop-moss-dome.webp" alt="טרריום של Bioloark עם צוק מכוסה מוס תחת כיפת זכוכית" width={928} height={1152} loading="lazy" />
              <img src="/images/workshop-terrarium-trio.webp" alt="שלוש כיפות זכוכית עם נופי סלעים ומוס של Bioloark" width={1194} height={861} loading="lazy" />
            </div>
            <p>קובעים תאריך עם הקבוצה שלכם. ספרו לי באיזה יישוב תתקיים הסדנה, כמה אנשים צפויים להגיע ואיזה תאריך מתאים לכם.</p>
            <div className={styles.actions}>
              <ContactForm triggerLabel="לתיאום סדנת טרריום" />
              <a href={`https://wa.me/972522233640?text=${encodeURIComponent('שלום, אשמח לתאם סדנת טרריום שמגיעה אלינו. היישוב, מספר המשתתפים והתאריך המועדף:')}`}>לתיאום סדנה ב־WhatsApp</a>
            </div>
          </div>
        </section>
        <section id="paludarium-course" className={`${styles.offer} ${styles.course}`} aria-labelledby="paludarium-course-title">
          <img className={styles.cover} src="/images/paludarium-course-poster.webp" alt="כרזה לקורס למתקדמים עם מפל וסרטן ערפד. שלושה ימים, חמישה משתתפים בלבד." width={770} height={1280} loading="lazy" />
          <div className={styles.details}>
            <h2 id="paludarium-course-title">קורס פלודריום למתקדמים</h2>
            <p><strong>שלושה ימים · קורס ל־5 אנשים בלבד · פלודריום אישי לכל משתתף</strong></p>
            <p>זה קורס מעשי לבניית פלודריום עם מפל מים זורמים. בונים נוף מסלעים וגזעים, מתקינים משאבה שמחזירה מים מהבריכה אל ראש המפל, ושותלים מסביב. בסוף הקורס כל משתתף לוקח הביתה את הפלודריום שבנה.</p>
            <ol className={styles.courseDays}>
              <li><h3>יום 1 — מצע וצמחים</h3><p>מכירים את מבנה הפלודריום, מרכיבים שכבות מצע ומתאימים את המצע לצמחים ולתנאי הגידול.</p></li>
              <li><h3>יום 2 — סלעים ומפל</h3><p>מדביקים סלעים, משלבים גזעים וטחב, בונים את מסלול המים ומתקינים משאבה.</p></li>
              <li><h3>יום 3 — שתילה ותחזוקה</h3><p>שותלים, מוסיפים מים ומכירים ספרינגטיילס. מדברים על איכות המים, תחזוקה ותנאי הגידול של סרטני ערפד.</p></li>
            </ol>
            <p>פנו אליי לבירור מועד המחזור הקרוב.</p>
            <a className={styles.cta} href={`https://wa.me/972522233640?text=${encodeURIComponent('שלום, אשמח לקבל פרטים על קורס פלודריום למתקדמים בשלושה ימים.')}`}>לבירור מועד הקורס ב־WhatsApp</a>
          </div>
        </section>
      </div>
    </main>
  );
}
