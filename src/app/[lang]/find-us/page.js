'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getFindUs } from '@/lib/api';
import Banner from '@/components/Banner';
import Branch from '@/components/Branch';

/* ================= TRANSLATIONS ================= */

const TEXT = {
  en: {
    title: 'Find Us',
    subtitle:
      'Fill out the form below and our team will get back to you shortly.',
    name: 'Name',
    namePlaceholder: 'Your Name',
    phone: 'Phone (Saudi)',
    phonePlaceholder: '05XXXXXXXX',
    reason: 'Reason for Contact',
    selectReason: 'Select Reason',
    reasons: {
      price: 'Price Inquiry',
      test_drive: 'Book Test Drive',
      finance: 'Finance Options',
      availability: 'Car Availability',
      suggestion: 'Suggestion',
      complaint: 'Make a Complaint',
    },
    message: 'Message',
    messagePlaceholder: 'Your Message (optional)',
    submit: 'Submit',
    sending: 'Sending...',
    phoneError:
      'Please enter a valid Saudi phone number (05XXXXXXXX)',
    success:
      'Your request has been sent! We will contact you soon.',
    error: 'Something went wrong. Please try again.',
    contactPhone: '800 244 0228',
    callUs: 'Call us',
  },

  ar: {
    title: 'اعثر علينا',
    subtitle:
      'يرجى تعبئة النموذج أدناه وسيتواصل معك فريقنا قريباً.',
    name: 'الاسم',
    namePlaceholder: 'اسمك',
    phone: 'رقم الهاتف (السعودية)',
    phonePlaceholder: '05XXXXXXXX',
    reason: 'سبب التواصل',
    selectReason: 'اختر السبب',
    reasons: {
      price: 'استفسار عن السعر',
      test_drive: 'حجز تجربة قيادة',
      finance: 'خيارات التمويل',
      availability: 'توفر السيارة',
      suggestion: 'اقتراح',
      complaint: 'تقديم شكوى',
    },
    message: 'الرسالة',
    messagePlaceholder: 'رسالتك (اختياري)',
    submit: 'إرسال',
    sending: 'جاري الإرسال...',
    phoneError: 'يرجى إدخال رقم هاتف سعودي صحيح',
    success: 'تم إرسال طلبك بنجاح، سنتواصل معك قريباً.',
    error: 'حدث خطأ ما، يرجى المحاولة لاحقاً.',
    contactPhone: '800 244 0228',
    callUs: 'اتصل بنا',
  },
};

export default function FindUsPage() {
  const params = useParams();
  const lang = params?.lang === 'ar' ? 'ar' : 'en';
  const t = TEXT[lang];

  const [page, setPage] = useState(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    reason: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getFindUs()
      .then(setPage)
      .catch(() => setPage(null));
  }, []);

  const isSaudiPhone = (phone) =>
    /^(05\d{8}|\+9665\d{8})$/.test(phone);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isSaudiPhone(form.phone)) {
      setError(t.phoneError);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        'https://admin.sanabelauto.com/api/v1/callback-requests',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      );

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setSuccess(t.success);

      setForm({
        name: '',
        phone: '',
        reason: '',
        message: '',
      });
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-gray-50"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Banner */}
      {page?.banners?.length > 0 && (
        <Banner banners={page.banners} />
      )}

      <section className="container mx-auto px-4 py-16 md:px-0">
        {/* ===== BRANCHES ===== */}
        <div className="mt-16">
          <Branch />

       
        </div>

        {/* ===== FORM TITLE ===== */}
        <h1 className="mb-6 mt-12 text-center text-3xl font-bold text-black md:text-4xl">
          {t.subtitle}
        </h1>

        {/* ===== CONTACT FORM ===== */}
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg md:p-12">
          <form className="space-y-6" onSubmit={submit}>
            {/* Name */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {t.name}
              </label>

              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder={t.namePlaceholder}
                className="w-full rounded-xl border px-4 py-3 text-gray-700"
                value={form.name}
                onChange={(e) =>
                  handleChange('name', e.target.value)
                }
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {t.phone}
              </label>

              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                required
                placeholder={t.phonePlaceholder}
                className="w-full rounded-xl border px-4 py-3 text-gray-700"
                value={form.phone}
                onChange={(e) =>
                  handleChange('phone', e.target.value)
                }
              />
            </div>

            {/* Contact Reason */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {t.reason}
              </label>

              <select
                name="reason"
                required
                className="w-full rounded-xl border px-4 py-3 text-gray-700"
                value={form.reason}
                onChange={(e) =>
                  handleChange('reason', e.target.value)
                }
              >
                <option value="">
                  {t.selectReason}
                </option>

                <option value="price">
                  {t.reasons.price}
                </option>

                <option value="test_drive">
                  {t.reasons.test_drive}
                </option>

                <option value="finance">
                  {t.reasons.finance}
                </option>

                <option value="availability">
                  {t.reasons.availability}
                </option>

                <option value="suggestion">
                  {t.reasons.suggestion}
                </option>

                <option value="make_a_complaint">
                  {t.reasons.complaint}
                </option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {t.message}
              </label>

              <textarea
                name="message"
                placeholder={t.messagePlaceholder}
                rows={4}
                className="w-full rounded-xl border px-4 py-3 text-gray-700"
                value={form.message}
                onChange={(e) =>
                  handleChange('message', e.target.value)
                }
              />
            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div
                role="status"
                className="rounded-lg bg-green-50 px-4 py-2 text-sm text-green-600"
              >
                {success}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? t.sending : t.submit}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}