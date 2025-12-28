import { motion } from 'framer-motion';
import { CloudRain, Droplets, History, AlertTriangle, Shield, Bell } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import GoogleRiskMap from '@/components/home/GoogleRiskMap';

const EarlyWarning = () => {
  const { t, language } = useLanguage();

  const dataSources = [
    {
      icon: CloudRain,
      title: t('warning.imd'),
      description: t('warning.imdDesc'),
      color: 'bg-blue-500',
    },
    {
      icon: Droplets,
      title: t('warning.soil'),
      description: t('warning.soilDesc'),
      color: 'bg-secondary',
    },
    {
      icon: History,
      title: t('warning.history'),
      description: t('warning.historyDesc'),
      color: 'bg-primary',
    },
  ];

  const riskLevels = [
    { level: 'Safe', color: 'bg-risk-safe', description: 'Normal conditions', rainfall: '< 50mm', soil: '< 60%' },
    { level: 'Low', color: 'bg-risk-low', description: 'Light rainfall', rainfall: '50-80mm', soil: '60-70%' },
    { level: 'Moderate', color: 'bg-risk-moderate', description: 'Be alert', rainfall: '80-100mm', soil: '70-80%' },
    { level: 'High', color: 'bg-risk-high', description: 'Prepare to evacuate', rainfall: '100-150mm', soil: '80-90%' },
    { level: 'Critical', color: 'bg-risk-critical', description: 'Evacuate immediately', rainfall: '> 150mm', soil: '> 90%' },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full mb-6">
                <Bell className="w-5 h-5" />
                <span className="font-medium">Early Warning System</span>
              </div>
              <h1 className={`text-4xl lg:text-5xl font-extrabold mb-6 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('warning.title')}
              </h1>
              <p className={`text-lg lg:text-xl text-primary-foreground/90 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('warning.subtitle')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className={`text-lg text-muted-foreground leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}
            >
              {t('warning.intro')}
            </motion.p>
          </div>

          {/* Data Sources */}
          <div className="mb-20">
            <h2 className={`text-2xl lg:text-3xl font-bold text-foreground mb-8 text-center ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {t('warning.sources')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {dataSources.map((source, index) => (
                <motion.div
                  key={source.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 lg:p-8 shadow-card border border-border"
                >
                  <div className={`w-14 h-14 rounded-xl ${source.color} flex items-center justify-center mb-5`}>
                    <source.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className={`text-xl font-bold text-foreground mb-3 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                    {source.title}
                  </h3>
                  <p className={`text-muted-foreground leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                    {source.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Alert Logic */}
          <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-card border border-border mb-20">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 rounded-2xl bg-risk-high/10 flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-8 h-8 text-risk-high" />
              </div>
              <h2 className={`text-2xl lg:text-3xl font-bold text-foreground mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('warning.alertLogic')}
              </h2>
              <p className={`text-lg text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('warning.alertDesc')}
              </p>
            </div>
          </div>

          {/* Risk Levels */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 text-center">
              {language === 'ml' ? 'അപകട നിലകൾ' : 'Risk Levels'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {riskLevels.map((risk, index) => (
                <motion.div
                  key={risk.level}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card rounded-xl p-5 shadow-card border border-border text-center"
                >
                  <div className={`w-12 h-12 rounded-full ${risk.color} mx-auto mb-4 flex items-center justify-center`}>
                    <Shield className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{risk.level}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{risk.description}</p>
                  <div className="text-xs space-y-1">
                    <p className="text-foreground/70">Rain: {risk.rainfall}</p>
                    <p className="text-foreground/70">Soil: {risk.soil}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          
            {/* Live Risk Map */}
            <section id="live-risk-map" className="py-12 lg:py-20">
              <div className="container mx-auto px-4">
                <GoogleRiskMap />
              </div>
            </section>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EarlyWarning;
