import { motion } from 'framer-motion';
import { MapPin, BookOpen, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';

const LocalKnowledge = () => {
  const { t, language } = useLanguage();

  const stories = [
    { name: language === 'ml' ? 'കുഞ്ഞിരാമൻ, മേപ്പാടി' : 'Kunhiraman, Meppadi', year: '1985', story: language === 'ml' ? 'മഴ തുടങ്ങി മൂന്ന് ദിവസം കഴിഞ്ഞപ്പോൾ കുന്നിൻ മുകളിൽ നിന്ന് വെള്ളം വരാൻ തുടങ്ങി...' : 'Three days after the rain started, water began flowing from the hilltop...' },
    { name: language === 'ml' ? 'ലക്ഷ്മി, വൈത്തിരി' : 'Lakshmi, Vythiri', year: '2018', story: language === 'ml' ? 'മരങ്ങൾ ചരിയാൻ തുടങ്ങിയപ്പോൾ ഞങ്ങൾ മനസ്സിലാക്കി...' : 'When the trees started tilting, we understood...' },
    { name: language === 'ml' ? 'മോഹനൻ, പുൽപ്പള്ളി' : 'Mohanan, Pulpally', year: '2020', story: language === 'ml' ? 'രാത്രി ഇരമ്പൽ ശബ്ദം കേട്ടു, പിറ്റേന്ന് രാവിലെ...' : 'We heard rumbling sounds at night, the next morning...' },
  ];

  return (
    <Layout>
      <section className="py-12 lg:py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full mb-6">
              <Users className="w-5 h-5" />
              <span>Community Wisdom</span>
            </div>
            <h1 className={`text-4xl lg:text-5xl font-extrabold mb-6 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('local.title')}</h1>
            <p className={`text-lg text-primary-foreground/90 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('local.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <p className={`text-center text-muted-foreground max-w-2xl mx-auto mb-12 ${language === 'ml' ? 'font-malayalam' : ''}`}>{t('local.intro')}</p>
          <div className="space-y-6">
            {stories.map((story, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-2xl p-6 shadow-card border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary-foreground flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`font-bold text-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>{story.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{story.year}</p>
                    <p className={`text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>{story.story}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LocalKnowledge;
