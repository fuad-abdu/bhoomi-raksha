import { motion } from 'framer-motion';
import { AlertCircle, Rocket, Wifi, Clock, GraduationCap, WifiOff, Building, Brain } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';

const Future = () => {
  const { t, language } = useLanguage();
  const limitations = [
    { icon: Wifi, title: t('limit.internet'), desc: t('limit.internetDesc') },
    { icon: Clock, title: t('limit.verify'), desc: t('limit.verifyDesc') },
    { icon: GraduationCap, title: t('limit.training'), desc: t('limit.trainingDesc') },
  ];
  const future = [
    { icon: WifiOff, title: t('limit.offline'), desc: t('limit.offlineDesc') },
    { icon: Building, title: t('limit.panchayat'), desc: t('limit.panchayatDesc') },
    { icon: Brain, title: t('limit.ai'), desc: t('limit.aiDesc') },
  ];

  return (
    <Layout>
      <section className="py-12 lg:py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full mb-6">
              <Rocket className="w-5 h-5" />
              <span>Future Scope</span>
            </div>
            <h1 className={`text-4xl lg:text-5xl font-extrabold mb-6 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('limit.title')}</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="w-8 h-8 text-risk-high" />
                <h2 className={`text-2xl font-bold ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('limit.current')}</h2>
              </div>
              <div className="space-y-4">
                {limitations.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card rounded-xl p-5 shadow-card border border-risk-high/20">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-risk-high/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-risk-high" />
                      </div>
                      <div>
                        <h3 className={`font-bold mb-1 ${language === 'ml' ? 'font-malayalam' : ''}`}>{item.title}</h3>
                        <p className={`text-sm text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>{item.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <Rocket className="w-8 h-8 text-risk-safe" />
                <h2 className={`text-2xl font-bold ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('limit.future')}</h2>
              </div>
              <div className="space-y-4">
                {future.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card rounded-xl p-5 shadow-card border border-risk-safe/20">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-risk-safe/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-risk-safe" />
                      </div>
                      <div>
                        <h3 className={`font-bold mb-1 ${language === 'ml' ? 'font-malayalam' : ''}`}>{item.title}</h3>
                        <p className={`text-sm text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>{item.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Future;
