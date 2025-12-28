import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

interface AlertBannerProps {
  level?: 'warning' | 'danger' | 'info';
}

const AlertBanner = ({ level = 'warning' }: AlertBannerProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const { t, language } = useLanguage();

  if (!isVisible) return null;

  const bgColor = level === 'danger' 
    ? 'bg-risk-critical' 
    : level === 'warning' 
    ? 'bg-risk-high' 
    : 'bg-risk-moderate';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className={`${bgColor} text-primary-foreground`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-primary-foreground/20 rounded-full animate-pulse-alert">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className={language === 'ml' ? 'font-malayalam' : ''}>
                <span className="font-bold mr-2">{t('alert.title')}:</span>
                <span className="text-sm lg:text-base">{t('alert.message')}</span>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 hover:bg-primary-foreground/20 rounded-full transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AlertBanner;
