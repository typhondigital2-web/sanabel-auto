'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getFindUs } from '@/lib/api';
import Banner from '@/components/Banner';

/* ================= TRANSLATIONS ================= */

const TEXT = {
  en: {
    title: 'Find Us',
    subtitle: 'Select a city and branch to view the location.',
    openMap: 'Open in Google Maps',
    contactPhone: '800 244 0228',
    callUs: 'Call us',
  },
  ar: {
    title: 'اعثر علينا',
    subtitle: 'اختر المدينة والفرع لعرض الموقع.',
    openMap: 'افتح الموقع على خرائط Google',
    contactPhone: '800 244 0228',
    callUs: 'اتصل بنا',
  },
};

/* ================= BRANCH DATA ================= */

const BRANCHES = [
  {
    city: { en: 'Jeddah', ar: 'جدة' },
    locations: [
      {
        name: { en: 'Al Sulimaniya', ar: 'السليمانية' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Jeddah+Sulimaniya&output=embed',
        link: 'https://maps.app.goo.gl/MoPpz356Dyeo1xYE6',
      },
      {
        name: { en: 'Car Gate', ar: 'كار جيت' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Jeddah+Car+Gate&output=embed',
        link: 'https://maps.app.goo.gl/x63RBHiURhkrxDUd6',
      },
      {
        name: { en: 'An Nahdah', ar: 'النهضة' },
        embed:
          'https://www.google.com/maps?q=J469%2BXQQ,+An+Nahdah,+Jeddah,+Saudi+Arabia&output=embed',
        link: 'https://maps.app.goo.gl/MvTjZDFHxNRKkT8JA',
      },
    ],
  },
  {
    city: { en: 'Riyadh', ar: 'الرياض' },
    locations: [
      {
        name: { en: 'Khurais', ar: 'خريص' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Riyadh+Khurais&output=embed',
        link: 'https://maps.app.goo.gl/YbK6qJhE4asoq5Zc7',
      },
      {
        name: { en: 'North Ring Road', ar: 'الدائري الشمالي' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Riyadh+North+Ring+Road&output=embed',
        link: 'https://maps.app.goo.gl/2rCaT814idCoutE67',
      },
    ],
  },
  {
    city: { en: 'Dammam', ar: 'الدمام' },
    locations: [
      {
        name: { en: 'Main Branch', ar: 'الفرع الرئيسي' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Dammam&output=embed',
        link: 'https://maps.app.goo.gl/qAr6RaNZHa45NXS66',
      },
    ],
  },
  {
    city: { en: 'Makkah', ar: 'مكة' },
    locations: [
      {
        name: { en: 'Main Branch', ar: 'الفرع الرئيسي' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Makkah&output=embed',
        link: 'https://maps.app.goo.gl/fMbXCchNSzDuoxnf6',
      },
    ],
  },
  {
    city: { en: 'Medina', ar: 'المدينة' },
    locations: [
      {
        name: { en: 'Main Branch', ar: 'الفرع الرئيسي' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Medina&output=embed',
        link: 'https://maps.app.goo.gl/Rf1NY4mr2E7TL1Df7',
      },
    ],
  },
  {
    city: { en: 'Jizan', ar: 'جازان' },
    locations: [
      {
        name: { en: 'Main Branch', ar: 'الفرع الرئيسي' },
        embed:
          'https://www.google.com/maps?q=Sanabel+Auto+Jizan&output=embed',
        link: 'https://maps.app.goo.gl/DqDwDwhmqkEjWgGWA',
      },
    ],
  },
];

/* ================= PAGE ================= */

export default function Branch() {
  const params = useParams();
  const lang = params?.lang === 'ar' ? 'ar' : 'en';
  const t = TEXT[lang];

  const [page, setPage] = useState(null);
  const [activeCity, setActiveCity] = useState(0);
  const [selectedBranch, setSelectedBranch] = useState(
    BRANCHES[0].locations[0]
  );

  useEffect(() => {
    getFindUs()
      .then(setPage)
      .catch(() => setPage(null));
  }, []);

  return (
    <div
      className="min-h-screen bg-gray-50"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {page?.banners?.length > 0 && (
        <Banner banners={page.banners} />
      )}

      <section className="container mx-auto px-4 py-5">
        {/* ===== TITLE & SUBTITLE ===== */}
        <div className="mb-6 text-center">
          <h1 className="mb-3 text-4xl font-bold text-black">
            {t.title}
          </h1>

          <p className="text-gray-600">
            {t.subtitle}
          </p>

          {/* ===== CONTACT NUMBER ===== */}
          <div className="mt-4">
            <a
              href="tel:8002440228"
              dir="ltr"
              className="inline-block text-xl font-bold text-gray-800 transition-colors hover:text-indigo-600"
              aria-label="Call Sanabel Auto at 800 244 0228"
            >
              {t.contactPhone}
            </a>

            <p className="mt-1 text-sm text-gray-500">
              {t.callUs}
            </p>
          </div>
        </div>

        {/* ===== CITY SELECTION ===== */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {BRANCHES.map((city, index) => (
            <button
              key={city.city.en}
              type="button"
              onClick={() => {
                setActiveCity(index);
                setSelectedBranch(city.locations[0]);
              }}
              className={`rounded-full border px-6 py-3 font-medium transition-colors ${
                activeCity === index
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:border-indigo-500'
              }`}
            >
              {city.city[lang]}
            </button>
          ))}
        </div>

        {/* ===== BRANCHES & MAP ===== */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Branch List */}
          <div className="space-y-4">
            {BRANCHES[activeCity].locations.map((branch) => (
              <button
                key={branch.name.en}
                type="button"
                onClick={() => setSelectedBranch(branch)}
                className={`w-full rounded-xl border p-5 text-start transition-colors ${
                  selectedBranch === branch
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'bg-white hover:border-indigo-400'
                }`}
              >
                <div className="font-semibold text-black">
                  {branch.name[lang]}
                </div>
              </button>
            ))}
          </div>

          {/* Google Maps */}
          <div>
            <div className="h-[420px] overflow-hidden rounded-2xl bg-white shadow">
              <iframe
                title={`${selectedBranch.name[lang]} - Sanabel Auto`}
                className="h-full w-full"
                src={selectedBranch.embed}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-4 text-center">
              <a
                href={selectedBranch.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:underline"
              >
                {t.openMap}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
