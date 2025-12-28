import { Link } from 'react-router-dom';
import { Mountain, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <Mountain className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className={`text-xl font-bold ${language === 'ml' ? 'font-malayalam' : ''}`}>
                  {language === 'ml' ? 'ഭൂമി രക്ഷ' : 'BHOOMI RAKSHA'}
                </h3>
              </div>
            </div>
            <p className={`text-primary-foreground/80 text-sm leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {t('footer.tagline')}
            </p>
            <div className="mt-4 px-4 py-3 bg-risk-critical/90 rounded-lg inline-flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <span className="font-bold text-lg">{t('footer.emergency')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-semibold text-lg mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {t('footer.links')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/early-warning" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.earlyWarning')}
                </Link>
              </li>
              <li>
                <Link to="/report" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.report')}
                </Link>
              </li>
              <li>
                <Link to="/expert" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.expert')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className={`font-semibold text-lg mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {t('footer.resources')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/local-knowledge" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.localKnowledge')}
                </Link>
              </li>
              <li>
                <Link to="/student" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.studentMode')}
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.sustainability')}
                </Link>
              </li>
              <li>
                <Link to="/future" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {t('nav.limitations')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`font-semibold text-lg mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {t('footer.contact')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-primary-foreground/80">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">District Disaster Management Office, Wayanad, Kerala</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/80">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">+91-4936-202357</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/80">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">ddma.wayanad@kerala.gov.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className={`text-primary-foreground/60 text-sm ${language === 'ml' ? 'font-malayalam' : ''}`}>
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
