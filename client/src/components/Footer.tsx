import React from 'react';
import { Link } from 'wouter';
import { useI18n } from '@/hooks/useI18n';
import { Glasses, Facebook, Twitter, Linkedin, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useI18n();

  const productLinks = [
    { href: '/products/basic', label: t('products.basic.name') },
    { href: '/products/pro', label: t('products.pro.name') },
    { href: '/products/education', label: t('products.education.name') },
    { href: '/store', label: 'Accessories' },
  ];

  const supportLinks = [
    { href: '/support/manual', label: 'User Manual' },
    { href: '/training', label: t('navigation.training') },
    { href: '/support/warranty', label: 'Warranty' },
    { href: '/contact', label: t('navigation.contact') },
  ];

  const companyLinks = [
    { href: '/about', label: t('navigation.about') },
    { href: '/careers', label: 'Careers' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ];

  const socialLinks = [
    { href: '#', icon: Facebook, label: 'Facebook' },
    { href: '#', icon: Twitter, label: 'Twitter' },
    { href: '#', icon: Linkedin, label: 'LinkedIn' },
    { href: '#', icon: Youtube, label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-900 text-white" role="contentinfo">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <Glasses className="text-white h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold">Techno Vision</span>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded p-1"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('footer.products')}</h3>
            <ul className="space-y-3" role="list">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
                    data-testid={`link-footer-${link.href.replace('/', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('footer.support')}</h3>
            <ul className="space-y-3" role="list">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
                    data-testid={`link-footer-${link.href.replace('/', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('footer.company')}</h3>
            <ul className="space-y-3 mb-6" role="list">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
                    data-testid={`link-footer-${link.href.replace('/', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-4 w-4 text-primary-400" aria-hidden="true" />
                <span>+20 123 456 7890</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-4 w-4 text-primary-400" aria-hidden="true" />
                <span>support@technovision.eg</span>
              </div>
              <div className="flex items-start space-x-3 text-gray-400">
                <MapPin className="h-4 w-4 text-primary-400 mt-0.5" aria-hidden="true" />
                <span>Cairo, Egypt</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            {t('footer.copyright')}
          </p>
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <Link 
              href="/accessibility"
              className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
              data-testid="link-accessibility-statement"
            >
              {t('footer.accessibility_statement')}
            </Link>
            <span className="text-primary-400 font-medium">
              {t('footer.wcag_compliant')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
