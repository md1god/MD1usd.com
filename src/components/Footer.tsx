import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const footerLinks = {
    product: [
      { label: 'التوكنوميكس', path: '/tokenomics' },
      { label: 'الأمان', path: '/security' },
      { label: 'الخارطة الطريقية', path: '/roadmap' },
      { label: 'الورقة البيضاء', path: '/whitepaper' },
    ],
    learn: [
      { label: 'مقدمة DeFi', path: '/learn/defi-101' },
      { label: 'أساسيات البلوكتشين', path: '/learn/blockchain-basics' },
      { label: 'دليل المحافظ', path: '/learn/wallet-guide' },
      { label: 'القاموس', path: '/learn/glossary' },
      { label: 'الأدلة والمقالات', path: '/guides' },
    ],
    community: [
      { label: 'المجتمع', path: '/community' },
      { label: 'السفراء', path: '/community/ambassadors' },
      { label: 'الأحداث', path: '/community/events' },
      { label: 'جدار المؤمنين', path: '/community/believers' },
    ],
    support: [
      { label: 'الأسئلة الشائعة', path: '/support/faq' },
      { label: 'الدعم الفني', path: '/support' },
      { label: 'اتصل بنا', path: '/contact' },
      { label: 'من نحن', path: '/about' },
    ],
  };

  const sisterLinks = [
    { label: 'منصة MDM1 الرئيسية', url: 'https://mdm1.org' },
    { label: 'الصراف الآلي (ATM)', url: 'https://mdm1.org/pages/ATM.html' },
    { label: 'لوحة النقاش', url: 'https://mdm1.org/pages/ideas.html' },
    { label: 'تسجيل الدخول / الانضمام', url: 'https://mdm1.org/pages/join.html' },
  ];

  const socialLinks = [
    { icon: '𝕏', label: 'X (Twitter)', url: 'https://x.com/MDm111000000' },
    { icon: '📘', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61591437517455' },
    { icon: '📸', label: 'Instagram', url: 'https://www.instagram.com/dido5999999/' },
    { icon: '🧵', label: 'Threads', url: 'https://www.threads.com/@dido5999999' },
    { icon: '📱', label: 'Telegram', url: 'https://t.me/md1god' },
    { icon: '▶', label: 'YouTube', url: 'https://www.youtube.com/@MD-m1' },
    { icon: '🎵', label: 'TikTok', url: 'https://tiktok.com/@md1usd' },
    { icon: '💬', label: 'Discord', url: 'https://discord.gg/ZmGBApH48' },
    { icon: '📌', label: 'Pinterest', url: 'https://www.pinterest.com/dido599999/' },
    { icon: '👽', label: 'Reddit', url: 'https://www.reddit.com/user/mdm111000000/' },
    { icon: '🐙', label: 'GitHub', url: 'https://github.com/md1god/MD1usd.com' },
  ];

  return (
    <footer className="bg-black-950 text-white border-t-2 border-gold-500">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity">
              <img src="/images/md1usd_logo.png" alt="MD1USD" className="w-10 h-10 object-contain" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-gold-500">MD1</span>
                <span className="text-xs text-blue-400">STABLECOIN</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm">
              عملة مستقرة مرتبطة بالدولار 1:1 وفق تصميم معلن، بعقود مفتوحة المصدر يمكن التحقق منها على البلوكتشين
            </p>
          </div>

          {/* Sister site links */}
          <div>
            <h4 className="text-blue-400 font-bold mb-4">منصة MDM1</h4>
            <ul className="space-y-2">
              {sisterLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-gold-500 font-bold mb-4">المنتج</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-gold-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn Links */}
          <div>
            <h4 className="text-blue-400 font-bold mb-4">التعليم</h4>
            <ul className="space-y-2">
              {footerLinks.learn.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h4 className="text-red-400 font-bold mb-4">المجتمع</h4>
            <ul className="space-y-2">
              {footerLinks.community.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-red-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-gold-500 font-bold mb-4">الدعم</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-gold-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact emails */}
        <div className="border-t border-gold-500/30 pt-8 mb-8 flex flex-wrap gap-6 text-sm">
          <a href="mailto:info@md1usd.com" className="text-gray-400 hover:text-gold-500 transition-colors">✉️ info@md1usd.com</a>
          <a href="mailto:info@mdm1.org" className="text-gray-400 hover:text-gold-500 transition-colors">✉️ info@mdm1.org</a>
        </div>

        {/* Social Links */}
        <div className="border-t border-gold-500/30 pt-8 mb-8">
          <h4 className="text-white font-bold mb-4">تابعنا على وسائل التواصل</h4>
          <div className="flex gap-4 flex-wrap">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center hover:bg-gold-500 hover:text-black-900 transition-all duration-300"
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Links */}
        <div className="border-t border-gold-500/30 pt-8">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} MD1USD. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6">
              <Link 
                to="/privacy" 
                className="text-gray-400 hover:text-gold-500 transition-colors text-sm"
              >
                سياسة الخصوصية
              </Link>
              <Link 
                to="/terms" 
                className="text-gray-400 hover:text-gold-500 transition-colors text-sm"
              >
                الشروط والأحكام
              </Link>
              <Link 
                to="/contact" 
                className="text-gray-400 hover:text-gold-500 transition-colors text-sm"
              >
                اتصل بنا
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black-900 border-t border-gold-500/30 py-4">
        <div className="container-custom text-center text-gray-500 text-sm">
          <p className="mb-2">
            تنبيه: المحتوى تعليمي ولا يمثل استشارة مالية أو استثمارية. الأصول الرقمية عالية المخاطر وقد تخسر فيها كامل المبلغ،
            ولا نعد بأي أرباح. راجع <Link to="/terms" className="underline">الشروط والأحكام</Link>.
          </p>
          <p>
            تم بناء MD1USD بواسطة مجتمع من المطورين والمتحمسين لتكنولوجيا البلوكتشين
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
