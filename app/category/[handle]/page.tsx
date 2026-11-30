import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryFilter } from '../../../components/category-filter';
import { CollectionBrowser } from '../../../components/collection-browser';
import { getCollection, previewCollections } from '../../../lib/commerce';
import styles from './category.module.css';

const readyTerrariums = {
  handle: 'טרריומים-מעוצבים',
  title: 'טרריומים מעוצבים לקנייה',
  description: 'טרריומים מעוצבים עם צמחים חיים במשלוח עד הבית או באיסוף בתל אביב. בחרו בין עיצובי יער עם מוס, טרריומים עם צמחים טורפים ודגמים עם תאורה.',
};

const glassTerrariums = {
  handle: 'טרריומים-כלי-זכוכית-ותאורה-1',
  title: 'כלי זכוכית לטרריום ותאורת גידול',
  description: 'כלי זכוכית לבניית טרריום בבית, כולל דגמים עם תאורה מובנית וגופי תאורה נפרדים. השוו בין צורת הכלי, המידות והציוד שכלול בדגם.',
};

const terrariumPlants = {
  handle: 'rare-plants',
  title: 'צמחים לטרריום',
  description: 'צמחים לטרריום במשלוח לכל הארץ או באיסוף בתל אביב. בחרו מוס חי וספגנום, פיקוס זוחל, שרכים, ביגוניות, סחלבי תכשיט וצמחים טורפים.',
};

const terrariumMoss = {
  handle: 'מוס',
  title: 'מוס חי לטרריום וספגנום',
  description: 'מוס וטחב חי לטרריום במשלוח לכל הארץ או באיסוף בתל אביב, כולל כריות מוס וספגנום חי. בדקו בתיאור המוצר אם הוא חי או מיובש ולמה הוא מתאים.',
};

const terrariumSubstrates = {
  handle: 'מצע-אדמה-ופחם',
  title: 'מצע לטרריום ולפלודריום',
  description: 'מצעים לקנייה ב־Bioloark, מתערובת מוכנה לטרריום ורכיבים כמו כבול ופרלייט, ועד DOOA Jungle Soil ו־Jungle Base לשתילה בפלודריום.',
};

const categoryCopy = new Map([
  [readyTerrariums.handle, readyTerrariums],
  [glassTerrariums.handle, glassTerrariums],
  [terrariumPlants.handle, terrariumPlants],
  [terrariumMoss.handle, terrariumMoss],
  [terrariumSubstrates.handle, terrariumSubstrates],
]);

const plantCategoryImages = new Map([
  [terrariumPlants.handle, {
    url: '/images/terrarium-plants-moss.webp',
    alt: 'מוס ירוק וענפים משני צדי טרריום זכוכית גלילי, מעל שכבות המצע',
    width: 768,
    height: 1280,
  }],
  [terrariumMoss.handle, {
    url: '/images/terrarium-live-moss-cushion.webp',
    alt: 'כרית מוס ירוקה עם טיפות מים בכף יד',
    width: 1024,
    height: 1024,
  }],
]);

const categoryFilters: Record<string, { title: string; href: string }[]> = {
  'all-products': [
    { title: 'הכל לטרריום', href: '/category/כלים-להכנה' },
    { title: 'צמחים', href: '/category/rare-plants' },
    { title: 'יצירות מוכנות', href: '/category/טרריומים-מעוצבים' },
  ],
  'כלים-להכנה': [
    { title: 'מצע אדמה ופחם', href: '/category/מצע-אדמה-ופחם' },
    { title: 'סלעים וגזעים', href: '/category/סלעים-וגזעים' },
    { title: 'כלי זכוכית ותאורה', href: '/category/טרריומים-כלי-זכוכית-ותאורה-1' },
  ],
  'rare-plants': [
    { title: 'מוס חי וספגנום', href: '/category/מוס' },
    { title: 'שרכים', href: '/category/שרכים' },
    { title: 'ביגוניות וסחלבים', href: '/category/ביגוניות-וסחלבים' },
    { title: 'מטפסים ומתפשטים', href: '/category/מטפסים' },
    { title: 'צמחים טורפים', href: '/category/צמחים-טורפים' },
  ],
  'טרריומים-מעוצבים': [
    { title: 'טרריום נוף', href: '/category/טרריום-נוף' },
    { title: 'טרריום טורפים', href: '/category/טרריום-טורפים' },
  ],
};

for (const handle of ['מצע-אדמה-ופחם', 'סלעים-וגזעים', 'טרריומים-כלי-זכוכית-ותאורה-1']) categoryFilters[handle] = categoryFilters['כלים-להכנה'];
for (const handle of ['מטפסים', 'שרכים', 'מוס', 'ביגוניות-וסחלבים', 'צמחים-טורפים']) categoryFilters[handle] = categoryFilters['rare-plants'];
for (const handle of ['טרריום-נוף', 'טרריום-טורפים']) categoryFilters[handle] = categoryFilters['טרריומים-מעוצבים'];

export async function generateStaticParams() { return previewCollections().map((collection) => ({ handle: collection.handle })); }
export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  const { collection } = await getCollection(handle);
  if (!collection) return {};
  const copy = categoryCopy.get(collection.handle);
  const image = plantCategoryImages.get(collection.handle);
  return {
    title: `${copy?.title ?? collection.title} | Bioloark`,
    description: copy?.description || collection.description || `קולקציית ${collection.title} של Bioloark`,
    alternates: { canonical: `/category/${collection.handle}` },
    ...(image && { openGraph: { images: [image] } }),
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params; const { collection, products } = await getCollection(handle); if (!collection) notFound();
  const filters = categoryFilters[decodeURIComponent(handle)] || [];
  const copy = categoryCopy.get(collection.handle);
  const image = plantCategoryImages.get(collection.handle);
  const title = copy?.title ?? collection.title;

  return (
    <main className="internal-page">
      <section className={`collection-hero${copy ? ` ${styles.readyHero}` : ''}${image ? ` ${styles.plantHero}` : ''}`}>
        {image ? (
          <>
            <div>
              <h1>{title}</h1>
              <p>{copy?.description}</p>
              {copy === terrariumPlants && <a href="/category/מוס">למוס ולטחב חי</a>}
            </div>
            <img src={image.url} alt={image.alt} width={image.width} height={image.height} fetchPriority="high" />
          </>
        ) : (
          <>
            <p className="eyebrow">BIOLOARK COLLECTION</p>
            <h1>{title}</h1>
            <p>{copy?.description || collection.description || 'פריטים שנבחרו בקפידה ליצירת עולמות בוטניים חיים.'}</p>
          </>
        )}
      </section>
      <section className="collection-body">
        {filters.length > 0 && <CategoryFilter filters={filters} currentHandle={decodeURIComponent(handle)} />}
        <div className="breadcrumbs"><a href="/">בית</a><span>/</span><span>{title}</span></div>
        <p className="shopping-delivery">כל מוצר שבמלאי זמין למשלוח לכל הארץ או לאיסוף בתל אביב. <a href="/delivery-check">פרטי משלוחים ואיסוף</a></p>
        <CollectionBrowser products={products} />
        {copy === terrariumSubstrates && (
          <section className={styles.buyingGuide} aria-labelledby="substrate-buying-guide">
            <h2 id="substrate-buying-guide">איזה מצע מתאים לכלי שלכם?</h2>
            <h3>לטרריום צמחייה</h3>
            <p>אפשר לבחור <a href="/product-page/מצע-טרריום-קלאסי-3-ליטר">תערובת מוכנה על בסיס כבול</a> או לערבב מצע עם פרלייט לאוורור. אם אתם מעדיפים גרגרים, אפשר לשקול מצע ייעודי כמו Jungle Soil לפי הצמחים. <a href="/blog/terrarium-substrate-layers">איך מסדרים שכבות מצע בטרריום</a></p>
            <h3>לפלודריום עם מפל</h3>
            <p>באזור השתילה בגדה אפשר לפרוס <a href="/product-page/dooa-jungle-base">Jungle Base</a> כשכבה תחתונה ולשתול ב־<a href="/product-page/untitled-oct11_20-19-38">DOOA Jungle Soil</a> מעליה. את הזרם מכוונים בחזרה לבריכה כדי שהמצע יישאר בגדה. <a href="/blog/paludarium-substrate-guide">איך בונים מצע לפלודריום עם מים זורמים</a></p>
          </section>
        )}
        {copy === terrariumPlants && (
          <section className={styles.buyingGuide} aria-labelledby="terrarium-plant-guide">
            <h2 id="terrarium-plant-guide">איך בוחרים צמחים לטרריום?</h2>
            <h3>מוס חי לטרריום</h3>
            <p>כשבונים נוף, אפשר להתחיל מהמוס. כרית מוס חיה מוסיפה גובה מקומי בין האבנים, וספגנום חי מתאים למי שמחפש טחב חי למקום לח. אם המטרה היא רכיב למצע, בדקו אם המוצר הוא ספגנום מיובש. <a href="/category/מוס">לכל המוסים והספגנום</a>.</p>
            <h3>צמחים קטנים, מטפסים וסחלבי תכשיט</h3>
            <p><a href="/product-page/פיקוס-פומילה-מינימה-ficus-pumila-minima">פיקוס פומילה ‘מינימה’</a> מתאים למי שמחפש צמח קטן שיכול לטפס לצד גזע. ביגוניות וסחלבי תכשיט כמו מקודס ולודיסיה מוסיפים עניין דרך העלווה. בחרו לפי גודל הכלי ותנאי האור והלחות. <a href="/category/מטפסים">לצמחים מטפסים</a> · <a href="/category/ביגוניות-וסחלבים">לביגוניות ולסחלבים</a> · <a href="/category/שרכים">לשרכים</a>.</p>
            <h3>צמחים טורפים</h3>
            <p>לדיונאה, לכדנית ולשופרית יש דרישות שונות. לפני שמשלבים אותם בטרריום סגור, בדקו את דרישות האור, המים והמצע של המין שבחרתם. <a href="/category/צמחים-טורפים">לצמחים הטורפים בקטלוג</a> · <a href="/blog/carnivorous-plants-care">למדריך הטיפול</a>.</p>
            <figure className={styles.plantPhoto}>
              <img src="/images/terrarium-carnivorous-planting.webp" alt="טרריום זכוכית מואר עם צמחים טורפים ומוס ירוק סביבם" width={1195} height={896} loading="lazy" />
            </figure>
            <p>בונים את הכלי הראשון שלכם? <a href="/blog/terrarium-guide">מדריך הטרריום למתחילים</a> יעזור לכם להתאים את הכלי, המצע והתאורה לצמחים.</p>
          </section>
        )}
        {copy === terrariumMoss && (
          <section className={styles.buyingGuide} aria-labelledby="terrarium-moss-guide">
            <h2 id="terrarium-moss-guide">איזה מוס מתאים לטרריום?</h2>
            <p>אם חיפשתם טחב חי לטרריום, כאן תמצאו את מה שאנחנו קוראים לו גם מוס חי.</p>
            <p><a href="/product-page/cushion-moss-terrarium">כרית מוס חיה</a> יוצרת גושים קטנים שאפשר לשלב בין סלעים וגזעים. <a href="/product-page/ספגנום-מוס-חי-new-zealand-sphagnum">ספגנום חי</a> הוא טחב אחר, שמתאים לאזורים לחים לפי הוראות הגידול שלו. ספגנום מיובש משמש בעיקר כרכיב שמחזיק לחות במצע. בדקו את סוג המוצר לפני הבחירה.</p>
            <p>מחפשים מה לשתול ליד המוס? <a href="/category/rare-plants">לכל הצמחים לטרריום</a>.</p>
          </section>
        )}
        {copy === readyTerrariums && (
          <section className={styles.buyingGuide} aria-labelledby="terrarium-buying-guide">
            <h2 id="terrarium-buying-guide">איך בוחרים טרריום מוכן?</h2>
            <ul>
              <li><strong>צמחייה.</strong> בחרו <a href="/category/טרריום-נוף">טרריום נוף</a> אם אתם אוהבים מראה של יער קטן. אם מעניינים אתכם צמחים כמו דיונאה וכדנית, ראו את דגמי <a href="/category/טרריום-טורפים">טרריום הטורפים</a> ואת הוראות הטיפול שלהם.</li>
              <li><strong>תאורה.</strong> בעמוד הדגם בדקו אם תאורה כלולה ואיפה היא מותקנת. אם אתם מתכננים להניח את הכלי בפינה עם מעט אור טבעי, בחרו דגם עם תאורת גידול מתאימה.</li>
              <li><strong>מידות.</strong> מדדו את רוחב המדף ואת הגובה הפנוי לפתיחת המכסה. בדקו את מפרט הדגם או פנו אלינו לבירור מידות.</li>
            </ul>
            {products.some((product) => product.handle === 'טרריום-צמחייה-בצורת-טיפה-מעוצב-עם-תאורה') && (
              <p>אם אתם מחפשים טרריום עם מנורה כלולה, ראו את <a href="/product-page/טרריום-צמחייה-בצורת-טיפה-מעוצב-עם-תאורה">דגם הטיפה עם תאורה</a>.</p>
            )}
            <p>חדש לכם? <a href="/blog/terrarium-guide">מדריך הטרריום למתחילים</a> מסביר איך לבחור מקום בבית ולטפל בצמחים.</p>
          </section>
        )}
        {copy === glassTerrariums && (
          <section className={styles.buyingGuide} aria-labelledby="terrarium-glass-guide">
            <h2 id="terrarium-glass-guide">איך בוחרים כלי זכוכית לטרריום?</h2>
            <ul>
              <li><strong>פתח ומכסה.</strong> פתח רחב מקל על השתילה והגיזום. לצמחים שאוהבים לחות, חפשו כלי עם מכסה ובדקו אם אפשר לכוון את האוורור.</li>
              <li><strong>מידות.</strong> מדדו את השטח הפנוי וגם את המרווח מעל הכלי. צריך מקום להרים את המכסה ולהגיע לצמחים.</li>
              <li><strong>תאורה.</strong> בדקו במפרט אם יש מנורה מובנית. אם בוחרים מנורה נפרדת, בדקו את המידות ואיך היא מתחברת לכלי.</li>
            </ul>
            {products.some((product) => product.handle === 'bioloark-bio-bottle-sd175') && (
              <p>לדוגמה, <a href="/product-page/bioloark-bio-bottle-sd175">כלי הזכוכית SD175</a> מגיע במידות 175 × 205 מ״מ וכולל תאורת LED ופתחי אוורור מתכווננים.</p>
            )}
            {products.some((product) => product.handle === 'bioloark-dl-05-terrarium-magnetic-light') && (
              <p>לכלי שכבר יש לכם, <a href="/product-page/bioloark-dl-05-terrarium-magnetic-light">תאורת DL-05</a> היא גוף מגנטי נפרד במידות 80 × 20 מ״מ, עם שלושה מצבי תאורה.</p>
            )}
            <p>מתלבטים מה מתאים למקום שבחרתם? קראו את <a href="/blog/terrarium-lighting-guide">מדריך התאורה לטרריום</a>.</p>
          </section>
        )}
      </section>
    </main>
  );
}
