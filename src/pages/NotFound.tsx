import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/media/PageHero';

const NotFound: React.FC = () => {
  React.useEffect(() => {
    document.title = 'الصفحة غير موجودة | MD1USD';
  }, []);

  const links = [
    { to: '/', label: '🏠 الرئيسية' },
    { to: '/security', label: '🔐 الأمان والعقود الرسمية' },
    { to: '/networks/comparison', label: '🌐 مقارنة الشبكات' },
    { to: '/guides', label: '📚 الأدلة والمقالات' },
    { to: '/support/faq', label: '❓ الأسئلة الشائعة' },
  ];

  return (
    <div className="min-h-screen bg-black-950">
      <PageHero
        emoji="🧭"
        title="404 — الصفحة غير موجودة"
        subtitle="الرابط الذي تبحث عنه غير موجود أو تغيّر. عد إلى أحد الأقسام الرئيسية التالية:"
      />
      <section className="py-20 bg-black-900">
        <div className="container-custom max-w-xl mx-auto grid gap-4 text-center">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block rounded-lg border border-gold-500/30 bg-black-800 px-4 py-3 font-bold text-gold-500 transition-colors hover:bg-gold-500 hover:text-black-900"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default NotFound;
