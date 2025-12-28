import { motion } from 'framer-motion';
import { Leaf, FileText, Users, Trees, Database } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';

const Sustainability = () => {
  const { t, language } = useLanguage();
  const cards = [
    { icon: FileText, title: t('sustain.paperless'), desc: t('sustain.paperlessDesc'), color: 'bg-risk-safe' },
    { icon: Users, title: t('sustain.community'), desc: t('sustain.communityDesc'), color: 'bg-secondary' },
    { icon: Trees, title: t('sustain.nature'), desc: t('sustain.natureDesc'), color: 'bg-primary' },
    { icon: Database, title: t('sustain.data'), desc: t('sustain.dataDesc'), color: 'bg-risk-low' },
  ];

  return (
    <Layout>
      <section className="py-12 lg:py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full mb-6">
              <Leaf className="w-5 h-5" />
              <span>Sustainability</span>
            </div>
            <h1 className={`text-4xl lg:text-5xl font-extrabold mb-6 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('sustain.title')}</h1>
            <p className={`text-lg text-primary-foreground/90 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('sustain.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-2xl p-6 shadow-card border border-border">
                <div className={`w-14 h-14 rounded-xl ${card.color} flex items-center justify-center mb-4`}>
                  <card.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>{card.title}</h3>
                <p className={`text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Sustainability;
