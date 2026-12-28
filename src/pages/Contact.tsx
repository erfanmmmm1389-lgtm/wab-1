import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ChevronDown, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'مدت زمان ارسال سفارش‌ها در تهران و شهرستان چقدر است؟',
      a: 'سفارش‌های تهران در صورت انتخاب پیک فوری ظرف ۳ ساعت و با پست پیشتاز ظرف ۲۴ تا ۴۸ ساعت کاری تحویل می‌شوند. برای سایر استان‌ها ارسال با پست پیشتاز بین ۲ الی ۳ روز کاری و با تیپاکس ظرف ۲۴ الی ۴۸ ساعت زمان می‌برد.',
    },
    {
      q: 'شرایط تعویض سایز یا مدل چگونه است؟',
      a: 'شما تا ۷ روز کاری پس از تحویل کالا فرصت دارید در صورتی که تگ لباس جدا نشده و لباس بوی عطر یا آثار شست‌وشو به خود نگرفته باشد، درخواست تعویض سایز یا مدل را از طریق تماس یا واتس‌اپ پشتیبانی ثبت نمایید.',
    },
    {
      q: 'چگونه بهترین سایز را انتخاب کنم؟',
      a: 'در تمامی صفحات محصول، جدول دقیق راهنمای سایز با ابعاد سانتی‌متری دور سینه، عرض شانه و قد قرار داده شده است. همچنین اکثر کارهای ریون الگوی اورسایز دارند؛ اگر فیت جذب می‌پسندید، یک سایز کوچک‌تر انتخاب فرمایید.',
    },
    {
      q: 'آیا امکان خرید حضوری در استودیو ریون وجود دارد؟',
      a: 'شوروم مرکزی ریون در تهران واقع در خیابان ولیعصر جهت پرو و بازدید حضوری از شنبه تا پنج‌شنبه بین ساعات ۱۱ الی ۲۰ با هماهنگی قبلی پذیرای شماست.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-12 space-y-16">
      {/* Header */}
      <div className="border-b border-neutral-200 pb-6 max-w-2xl">
        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
          CONNECT WITH RAVEN
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight mt-2">
          تماس با استودیو و پشتیبانی
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-neutral-500 leading-relaxed">
          تیم استودیو ریون آماده پاسخگویی به پرسش‌ها، مشاوره سایزبندی و پیگیری دقیق سفارش‌های شماست.
        </p>
      </div>

      {/* Info Cards + Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#FBFBF9] border border-neutral-300 p-6 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 font-bold text-sm">
              <MapPin className="w-4 h-4 text-neutral-900" />
              <span>شوروم و استودیو مرکزی</span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              تهران، خیابان ولیعصر، بالاتر از پارک وی، کوچه فرشته، پلاک ۱۴، طبقه دوم
            </p>
          </div>

          <div className="bg-[#FBFBF9] border border-neutral-300 p-6 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 font-bold text-sm">
              <Phone className="w-4 h-4 text-neutral-900" />
              <span>شماره‌های تماس پشتیبانی</span>
            </div>
            <div className="space-y-1 text-xs text-neutral-700">
              <div className="flex justify-between" dir="ltr">
                <span className="font-mono font-semibold">021 - 8842 9011</span>
                <span className="text-neutral-500">:دفتر مرکزی</span>
              </div>
              <div className="flex justify-between" dir="ltr">
                <span className="font-mono font-semibold">0912 - 000 8940</span>
                <span className="text-neutral-500">:پشتیبانی واتس‌اپ و تلگرام</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FBFBF9] border border-neutral-300 p-6 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 font-bold text-sm">
              <Clock className="w-4 h-4 text-neutral-900" />
              <span>ساعات پاسخگویی</span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              شنبه تا پنج‌شنبه: ۱۰:۰۰ الی ۲۰:۰۰
              <br />
              جمعه‌ها و تعطیلات رسمی: پشتیبانی آنلاین از طریق تلگرام
            </p>
          </div>

          <div className="bg-[#FBFBF9] border border-neutral-300 p-6 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 font-bold text-sm">
              <Mail className="w-4 h-4 text-neutral-900" />
              <span>پست الکترونیکی</span>
            </div>
            <p className="text-xs text-neutral-700 font-mono" dir="ltr">
              studio@raven-clothing.ir
            </p>
          </div>
        </div>

        {/* Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-neutral-300 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-neutral-900 mb-1">
            ارسال پیام به تیم طراحی و پشتیبانی
          </h2>
          <p className="text-xs text-neutral-500 mb-6">
            فرم زیر را تکمیل کنید؛ معمولاً در کمتر از چند ساعت پاسخگوی شما خواهیم بود.
          </p>

          {formSubmitted ? (
            <div className="p-6 bg-neutral-100 border border-neutral-300 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-neutral-900 mx-auto" />
              <h3 className="text-sm font-bold text-neutral-900">پیام شما با موفقیت ثبت شد</h3>
              <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                همکاران ما در استودیو ریون پیام شما را مطالعه کرده و از طریق ایمیل یا تماس تلفنی پاسخ خواهند داد.
              </p>
              <button
                type="button"
                onClick={() => setFormSubmitted(false)}
                className="text-xs font-semibold text-neutral-900 underline underline-offset-4 pt-2"
              >
                ارسال پیام دیگر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-neutral-800 mb-1.5">
                    نام و نام خانوادگی <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="مثال: کیوان ناصری"
                    className="w-full bg-[#FBFBF9] border border-neutral-300 px-3 py-2.5 text-xs text-neutral-900 focus:outline-hidden focus:border-black"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-800 mb-1.5">
                    ایمیل <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full bg-[#FBFBF9] border border-neutral-300 px-3 py-2.5 text-xs text-neutral-900 text-right focus:outline-hidden focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-neutral-800 mb-1.5">
                  موضوع پیام
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="مشاوره سایز، پیگیری ارسال، همکاری..."
                  className="w-full bg-[#FBFBF9] border border-neutral-300 px-3 py-2.5 text-xs text-neutral-900 focus:outline-hidden focus:border-black"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-800 mb-1.5">
                  متن پیام <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="پیام یا پرسش خود را اینجا بنویسید..."
                  className="w-full bg-[#FBFBF9] border border-neutral-300 px-3 py-2.5 text-xs text-neutral-900 focus:outline-hidden focus:border-black"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ارسال پیام</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="pt-8 border-t border-neutral-200">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
            پرسش‌های متداول
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            پاسخ سریع به رایج‌ترین سوالات درباره ثبت سفارش، سایزبندی و ارسال
          </p>
        </div>

        <div className="space-y-3 max-w-3xl">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={index}
                className="border border-neutral-300 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-4 sm:p-5 text-right flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-neutral-900"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
