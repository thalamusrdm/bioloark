import type { Metadata } from 'next';
import { DeliveryEligibilityChecker } from '../../components/delivery-eligibility-checker';

export const metadata: Metadata = {
  title: 'משלוחים עד הבית ואיסוף עצמי | Bioloark',
  description: 'אפשר להזמין טרריומים מעוצבים, צמחים לטרריום, מוס חי וציוד במשלוח לכל הארץ או לאסוף בתל אביב. כל מוצר שבמלאי זמין בשתי האפשרויות.',
  alternates: { canonical: '/delivery-check' },
};

const shippingData = {
  '@context': 'https://schema.org',
  '@type': 'OnlineStore',
  name: 'Bioloark',
  url: 'https://www.bioloark.co.il/',
  hasShippingService: {
    '@type': 'ShippingService',
    name: 'משלוח עד הבית בישראל',
    fulfillmentType: 'https://schema.org/FulfillmentTypeDelivery',
    shippingConditions: {
      '@type': 'ShippingConditions',
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IL' },
    },
  },
};

export default function DeliveryCheckPage() {
  return (
    <main className="internal-page delivery-check-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(shippingData) }} />
      <div className="delivery-check-card">
        <header className="delivery-check-intro">
          <h1>משלוחים עד הבית ואיסוף עצמי</h1>
          <p>כל מוצר שבמלאי זמין למשלוח לכל הארץ או לאיסוף עצמי מהסטודיו במאפו 13, תל אביב.</p>
        </header>
        <section className="shipping-options" aria-labelledby="shipping-products">
          <h2 id="shipping-products">מה אפשר להזמין במשלוח?</h2>
          <ul>
            <li><a href="/category/rare-plants">צמחים לטרריום במשלוח</a>, כולל <a href="/category/מוס">מוס וטחב חי</a>.</li>
            <li><a href="/category/טרריומים-מעוצבים">טרריומים מעוצבים במשלוח עד הבית</a>.</li>
            <li><a href="/category/כלים-להכנה">ציוד לטרריום במשלוח</a>, כולל כלי זכוכית, מצעים ותאורה.</li>
          </ul>
          <h2>איך בוחרים משלוח או איסוף?</h2>
          <p>הוסיפו את המוצרים לסל ועברו לקופה. למשלוח, הזינו כתובת כדי לראות את האפשרויות ואת העלות לפני התשלום. לאיסוף עצמי, בחרו באפשרות האיסוף בקופה.</p>
        </section>
        <DeliveryEligibilityChecker />
      </div>
    </main>
  );
}
