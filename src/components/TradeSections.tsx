

type Locale = 'en' | 'ar' | 'pl' | 'fr' | 'tr';
const pick = (locale: string): Locale => (['en','ar','pl','fr','tr'].includes(locale) ? locale as Locale : 'en');

const items: { img?: string; img2?: string; icon?: string; zoom?: number; protrude?: boolean; names: Record<Locale, string> }[] = [
  { img: '/images/products/media-generation-exactly-two-large-natural-medj-0-d370c3ed-6a38-458b-807d-d2a2a32a0d0f.webp', names: { en: 'Premium Dates', ar: 'تمور فاخرة', pl: 'Daktyle premium', fr: 'Dattes premium', tr: 'Premium Hurma' } },
  { img: 'https://nocischkvnhxkzpaockq.supabase.co/storage/v1/object/public/media/1798333501133-1yr7qm.jpg', protrude: true, zoom: 1, names: { en: 'Pickled Olives', ar: 'زيتون مخلل', pl: 'Oliwki marynowane', fr: 'Olives marinées', tr: 'Salamura Zeytin' } },
  
  { img: '/images/products/1000275454_2_77cc.jpg', zoom: 1.9, names: { en: 'EVOO', ar: 'زيت زيتون بكر ممتاز', pl: 'Oliwa extra virgin', fr: "Huile d'olive extra vierge", tr: 'Sızma Zeytinyağı' } },
  { img: '/images/products/media-generation-recreate-first-image-mixed-pic-0-cecb5d73-45ad-4230-973f-de2c63183136.webp', protrude: true, zoom: 1, names: { en: 'Mixed Pickles', ar: 'مخلل مشكل', pl: 'Pikle mieszane', fr: 'Pickles mixtes', tr: 'Karışık Turşu' } },   
  { img: '/images/products/media-generation-recreate-first-image-hibiscus-0-3cef53e9-e553-4cf2-acd1-92581e2b0143.webp', protrude: true, zoom: 1, names: { en: 'Herbs', ar: 'أعشاب', pl: 'Zioła', fr: 'Herbes', tr: 'Otlar' } }, { img: '/images/products/media-generation-recreate-first-image-spices-ex-0-64de49a2-45b1-4397-abfd-a8d364ab63a0.webp', protrude: true, names: { en: 'Spices', ar: 'توابل', pl: 'Przyprawy', fr: 'Épices', tr: 'Baharatlar' } },
  { img: '/images/products/media-generation-recreate-first-image-spices-ex-0-64de49a2-45b1-4397-abfd-a8d364ab63a0.webp', protrude: true, zoom: 1, names: { en: 'Spices', ar: 'توابل', pl: 'Przyprawy', fr: 'Épices', tr: 'Baharatlar' } }, { img: 'https://nocischkvnhxkzpaockq.supabase.co/storage/v1/object/public/media/1798306042442-m54wbt.jpg', names: { en: 'Honey', ar: 'عسل', pl: 'Miód', fr: 'Miel', tr: 'Bal' } }, { img: '/images/products/media-generation-recreate-first-image-cargo-shi-0-8cea58d9-97f4-4dc9-9a4e-b08dd8a4605f.webp', protrude: true, zoom: 1, names: { en: 'Exporting worldwide', ar: 'تصدير إلى جميع أنحاء العالم', pl: 'Eksport na cały świat', fr: 'Exportation dans le monde entier', tr: 'Dünya çapında ihracat' } },
  { img: 'https://nocischkvnhxkzpaockq.supabase.co/storage/v1/object/public/media/1798306042442-m54wbt.jpg', names: { en: 'Honey', ar: 'عسل', pl: 'Miód', fr: 'Miel', tr: 'Bal' } }, { img: '/images/products/media-generation-recreate-first-image-cargo-shi-0-8cea58d9-97f4-4dc9-9a4e-b08dd8a4605f.webp', protrude: true, zoom: 1, names: { en: 'Exporting worldwide', ar: 'تصدير إلى جميع أنحاء العالم', pl: 'Eksport na cały świat', fr: 'Exportation dans le monde entier', tr: 'Dünya çapında ihracat' } }, { img: '/images/products/media-generation-recreate-first-image-cargo-shi-0-8cea58d9-97f4-4dc9-9a4e-b08dd8a4605f.webp', protrude: true, zoom: 1, names: { en: 'Exporting worldwide', ar: 'تصدير إلى جميع أنحاء العالم', pl: 'Eksport na cały świat', fr: 'Exportation dans le monde entier', tr: 'Dünya çapında ihracat' } },
];

export function ProductMarquee({ locale }: { locale: string }) {
  const lang = pick(locale);
  const loop = [...items, ...items];
  return (
    <section dir="ltr" aria-label="Products" style={{ overflowX: 'hidden', overflowY: 'visible', padding: '10px 0', background: '#f7c948', color: '#1a1a1a', opacity: 1, visibility: 'visible', minHeight: 76 }}>
      <style>{`@keyframes cc-marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}.cc-track{display:flex!important;opacity:1!important;visibility:visible!important}`}</style>
      <div className="cc-track" style={{ display: 'flex', gap: 36, alignItems: 'center', width: 'max-content', minWidth: '100%', paddingInline: 18, opacity: 1, visibility: 'visible', animation: 'cc-marquee 40s linear infinite', willChange: 'transform' }}>
        {loop.map((item, i) => (
          <figure key={i} style={{ display: 'flex', flex: '0 0 auto', alignItems: 'center', gap: 10, margin: 0, opacity: 1, visibility: 'visible' }}>
            {item.img ? <span style={{ width: item.protrude ? 92 : 56, height: item.protrude ? 84 : 56, marginBlock: item.protrude ? -14 : 0, borderRadius: item.protrude ? 14 : '50%', overflow: item.protrude ? 'visible' : 'hidden', flex: '0 0 auto', display: 'block', position: 'relative', zIndex: item.protrude ? 2 : 1 }}><img src={item.img} alt="" width={56} height={56} loading="eager" style={{ display: 'block', objectFit: item.protrude ? 'contain' : 'cover', objectPosition: 'center', transform: `scale(${item.zoom ?? 1})`, borderRadius: item.protrude ? 14 : '50%', width: item.protrude ? 92 : 56, height: item.protrude ? 84 : 56, flex: '0 0 auto', opacity: 1, visibility: 'visible', filter: item.protrude ? 'drop-shadow(0 6px 8px rgba(0,0,0,.25))' : undefined }} /></span> : <span aria-hidden="true" style={{ fontSize: 34, lineHeight: 1, width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>{item.icon}</span>}{item.img2 ? <img src={item.img2} alt="" width={56} height={56} loading="eager" style={{ display: 'block', objectFit: 'cover', borderRadius: '50%', width: 56, height: 56, flex: '0 0 auto', marginInlineStart: -26, border: '2px solid #f7c948', opacity: 1, visibility: 'visible' }} /> : null}
            <figcaption style={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', whiteSpace: 'nowrap', opacity: 1, visibility: 'visible' }}>{item.names[lang]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const copy: Record<Locale, { title: string; product: string; origin: string; packaging: string; quality: string; rows: [string, string, string][]; note: string }> = {
  en: { title: 'Specifications, origin & packaging', product: 'Product', origin: 'Origin', packaging: 'Packaging', quality: 'Quality', rows: [['Ajwa dates','Madinah, Saudi Arabia','Retail & bulk cartons; private label on request'],['Sukkari dates','Qassim, Saudi Arabia','Retail & bulk cartons; private label on request'],['Olives & olive oil','Egypt','Jars, tins & bulk formats; labels in your language'],['Other dates','Egypt / Saudi Arabia by variety','Retail & bulk cartons; private label on request']], note: 'Quality is checked batch by batch (grading, moisture and packing inspection) and confirmed in the quotation. We do not claim ISO certification.' },
  ar: { title: 'المواصفات والمنشأ والتغليف', product: 'المنتج', origin: 'المنشأ', packaging: 'التغليف', quality: 'الجودة', rows: [['تمر عجوة','المدينة المنورة، السعودية','كراتين تجزئة وجملة؛ علامة خاصة عند الطلب'],['تمر سكري','القصيم، السعودية','كراتين تجزئة وجملة؛ علامة خاصة عند الطلب'],['الزيتون وزيت الزيتون','مصر','برطمانات وعلب وأحجام جملة؛ ملصقات بلغتك'],['تمور أخرى','مصر / السعودية حسب الصنف','كراتين تجزئة وجملة؛ علامة خاصة عند الطلب']], note: 'تُفحص الجودة لكل دفعة (فرز ورطوبة وفحص تعبئة) وتُؤكَّد في عرض السعر. لا ندّعي شهادة ISO.' },
  pl: { title: 'Specyfikacja, pochodzenie i opakowanie', product: 'Produkt', origin: 'Pochodzenie', packaging: 'Opakowanie', quality: 'Jakość', rows: [['Daktyle Ajwa','Medyna, Arabia Saudyjska','Kartony detaliczne i hurtowe; marka własna na życzenie'],['Daktyle Sukkari','Kasim, Arabia Saudyjska','Kartony detaliczne i hurtowe; marka własna na życzenie'],['Oliwki i oliwa','Egipt','Słoiki, puszki i formaty hurtowe; etykiety w Twoim języku'],['Inne daktyle','Egipt / Arabia Saudyjska wg odmiany','Kartony detaliczne i hurtowe; marka własna na życzenie']], note: 'Jakość sprawdzamy partia po partii (sortowanie, wilgotność, kontrola pakowania) i potwierdzamy w ofercie. Nie deklarujemy certyfikatu ISO.' },
  fr: { title: 'Spécifications, origine et emballage', product: 'Produit', origin: 'Origine', packaging: 'Emballage', quality: 'Qualité', rows: [['Dattes Ajwa','Médine, Arabie saoudite','Cartons détail et vrac ; marque privée sur demande'],['Dattes Sukkari','Qassim, Arabie saoudite','Cartons détail et vrac ; marque privée sur demande'],["Olives et huile d'olive",'Égypte','Bocaux, boîtes et formats vrac ; étiquettes dans votre langue'],['Autres dattes','Égypte / Arabie saoudite selon variété','Cartons détail et vrac ; marque privée sur demande']], note: "La qualité est contrôlée lot par lot (calibrage, humidité, contrôle d'emballage) et confirmée dans le devis. Nous ne revendiquons pas de certification ISO." },
  tr: { title: 'Özellikler, menşe ve ambalaj', product: 'Ürün', origin: 'Menşe', packaging: 'Ambalaj', quality: 'Kalite', rows: [['Acve hurması','Medine, Suudi Arabistan','Perakende ve toplu kartonlar; isteğe bağlı özel marka'],['Sukkari hurması','Kasim, Suudi Arabistan','Perakende ve toplu kartonlar; isteğe bağlı özel marka'],['Zeytin ve zeytinyağı','Mısır','Kavanoz, teneke ve toplu formatlar; dilinizde etiket'],['Diğer hurmalar','Çeşide göre Mısır / Suudi Arabistan','Perakende ve toplu kartonlar; isteğe bağlı özel marka']], note: 'Kalite parti parti kontrol edilir (boylama, nem ve ambalaj kontrolü) ve teklifte teyit edilir. ISO sertifikası iddia etmiyoruz.' },
};

export function TradeSpecs({ locale }: { locale: string }) {
  const c = copy[pick(locale)];
  return (
    <section style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 16px', overflowX: 'auto' }}>
      <h2>{c.title}</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr>{[c.product, c.origin, c.packaging].map((h) => <th key={h} style={{ textAlign: 'start', padding: 10, borderBottom: '2px solid #ccc' }}>{h}</th>)}</tr></thead>
        <tbody>{c.rows.map((r) => <tr key={r[0]}>{r.map((cell, i) => <td key={i} style={{ padding: 10, borderBottom: '1px solid #e5e5e5' }}>{cell}</td>)}</tr>)}</tbody>
      </table>
      <p><strong>{c.quality}:</strong> {c.note}</p>
    </section>
  );
}
