import { motion } from 'framer-motion';
import { GraduationCap, CheckSquare, Leaf, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';

const Student = () => {
  const { t, language } = useLanguage();
  const checklist = [language === 'ml' ? 'മണ്ണിൽ വിള്ളലുകൾ പരിശോധിക്കുക' : 'Check for cracks in soil', language === 'ml' ? 'മരങ്ങൾ ചരിഞ്ഞിട്ടുണ്ടോ നോക്കുക' : 'Look for tilting trees', language === 'ml' ? 'പുതിയ ജലപ്രവാഹം ശ്രദ്ധിക്കുക' : 'Notice new water flow', language === 'ml' ? 'അസാധാരണ ശബ്ദങ്ങൾ കേൾക്കുക' : 'Listen for unusual sounds'];
  const badges = ['🌱 Nature Observer', '🔍 Risk Spotter', '📸 Photo Reporter', '🎓 Safety Champion'];

  return (
    <Layout>
      <section className="py-12 lg:py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full mb-6">
              <GraduationCap className="w-5 h-5" />
              <span>For Students</span>
            </div>
            <h1 className={`text-4xl lg:text-5xl font-extrabold mb-6 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('student.title')}</h1>
            <p className={`text-lg text-primary-foreground/90 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('student.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center gap-3 mb-6">
                <CheckSquare className="w-8 h-8 text-primary" />
                <h2 className={`text-xl font-bold ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('student.checklist')}</h2>
              </div>
              <ul className="space-y-3">
                {checklist.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className="w-6 h-6 rounded border-2 border-primary" />
                    <span className={language === 'ml' ? 'font-malayalam' : ''}>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-8 h-8 text-risk-moderate" />
                <h2 className={`text-xl font-bold ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('student.badges')}</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {badges.map((badge, i) => (
                  <div key={i} className="p-4 bg-muted/50 rounded-xl text-center">
                    <span className="text-3xl block mb-2">{badge.split(' ')[0]}</span>
                    <span className="text-sm font-medium">{badge.split(' ').slice(1).join(' ')}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 bg-risk-safe text-primary-foreground rounded-2xl p-8 text-center">
            <Leaf className="w-12 h-12 mx-auto mb-4" />
            <p className={`text-xl font-semibold ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('student.message')}</p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Student;
