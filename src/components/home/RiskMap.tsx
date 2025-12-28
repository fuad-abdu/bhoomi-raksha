import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin } from 'lucide-react';

const RiskMap = () => {
  const { t, language } = useLanguage();

  // Simulated risk zone data points for Wayanad
  const riskZones = [
    { id: 1, name: 'Meppadi', level: 'critical', x: 35, y: 30 },
    { id: 2, name: 'Vythiri', level: 'high', x: 55, y: 45 },
    { id: 3, name: 'Kalpetta', level: 'moderate', x: 45, y: 55 },
    { id: 4, name: 'Sulthan Bathery', level: 'low', x: 70, y: 60 },
    { id: 5, name: 'Mananthavady', level: 'high', x: 25, y: 50 },
    { id: 6, name: 'Pulpally', level: 'moderate', x: 60, y: 35 },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-risk-critical';
      case 'high': return 'bg-risk-high';
      case 'moderate': return 'bg-risk-moderate';
      case 'low': return 'bg-risk-low';
      default: return 'bg-risk-safe';
    }
  };

  const getPulseColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-risk-critical/40';
      case 'high': return 'bg-risk-high/40';
      default: return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-card rounded-2xl shadow-elevated overflow-hidden"
    >
      {/* Map Header */}
      <div className="p-4 lg:p-6 border-b border-border">
        <h3 className={`text-xl font-bold text-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
          {t('map.title')}
        </h3>
        <p className="text-sm text-muted-foreground">Wayanad District, Kerala</p>
      </div>

      {/* Map Container */}
      <div className="relative aspect-[4/3] lg:aspect-video bg-accent/30">
        {/* Simulated topographic background */}
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="topo" patternUnits="userSpaceOnUse" width="20" height="20">
                <path d="M0,10 Q5,5 10,10 T20,10" stroke="currentColor" fill="none" strokeWidth="0.5" className="text-primary/30" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#topo)" />
            {/* Contour lines */}
            <ellipse cx="40" cy="40" rx="25" ry="20" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-primary/20" />
            <ellipse cx="40" cy="40" rx="18" ry="14" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-primary/20" />
            <ellipse cx="65" cy="55" rx="20" ry="15" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-primary/20" />
          </svg>
        </div>

        {/* Risk Zone Markers */}
        {riskZones.map((zone, index) => (
          <motion.div
            key={zone.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="absolute group cursor-pointer"
            style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            {/* Pulse effect for high/critical */}
            {(zone.level === 'critical' || zone.level === 'high') && (
              <div className={`absolute inset-0 -m-4 rounded-full ${getPulseColor(zone.level)} animate-ping`} />
            )}
            
            {/* Marker */}
            <div className={`relative w-8 h-8 lg:w-10 lg:h-10 rounded-full ${getLevelColor(zone.level)} flex items-center justify-center shadow-lg border-2 border-primary-foreground/30`}>
              <MapPin className="w-4 h-4 lg:w-5 lg:h-5 text-primary-foreground" />
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-foreground text-background rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
              {zone.name}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground" />
            </div>
          </motion.div>
        ))}

        {/* District boundary indication */}
        <div className="absolute inset-4 lg:inset-8 border-2 border-dashed border-primary/20 rounded-xl" />
      </div>

      {/* Legend */}
      <div className="p-4 lg:p-6 bg-muted/50">
        <h4 className={`text-sm font-semibold text-foreground mb-3 ${language === 'ml' ? 'font-malayalam' : ''}`}>
          {t('map.legend')}
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-risk-critical" />
            <span className={`text-xs ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('map.redZone')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-risk-high" />
            <span className={`text-xs ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('map.orangeZone')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-risk-moderate" />
            <span className={`text-xs ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('map.yellowZone')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-risk-low" />
            <span className={`text-xs ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('map.greenZone')}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RiskMap;
