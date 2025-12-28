import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mountain, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/early-warning', label: t('nav.earlyWarning') },
    { path: '/report', label: t('nav.report') },
    { path: '/expert', label: t('nav.expert') },
    { path: '/local-knowledge', label: t('nav.localKnowledge') },
    { path: '/student', label: t('nav.studentMode') },
    { path: '/sustainability', label: t('nav.sustainability') },
    { path: '/future', label: t('nav.limitations') },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ml' : 'en');
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl overflow-hidden flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform bg-white">
              <img src="/logo.png" alt="Bhoomi Saathi logo" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-lg lg:text-xl font-bold text-primary ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {language === 'ml' ? 'ഭൂമി രക്ഷ' : 'BHOOMI RAKSHA'}
              </h1>
              <p className="text-xs text-muted-foreground -mt-1 hidden lg:block">
                Landslide Early Warning
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(link.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                } ${language === 'ml' ? 'font-malayalam' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 lg:gap-3">
            {/* Language Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 border-primary/20 hover:border-primary hover:bg-primary/5"
            >
              <Globe className="w-4 h-4" />
              <span className="font-semibold">
                {language === 'en' ? 'മലയാളം' : 'EN'}
              </span>
            </Button>

            {/* Report CTA - Desktop */}
            <Link to="/report" className="hidden lg:block">
              <Button variant="default" size="sm" className="bg-risk-high hover:bg-risk-critical shadow-soft">
                {t('hero.reportBtn')}
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden border-t border-border bg-background"
          >
            <div className="container mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                      isActive(link.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                    } ${language === 'ml' ? 'font-malayalam' : ''}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-2"
              >
                <Link to="/report" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-risk-high hover:bg-risk-critical">
                    {t('hero.reportBtn')}
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
