import { motion } from 'framer-motion';
import { Video, Volume2, Shield, CloudRain, Umbrella, Battery, Phone, Home, AlertTriangle, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';

const Expert = () => {
  const { t, language } = useLanguage();

  const videos = [
    {
      title: language === 'ml' ? 'ഉരുൾപൊട്ടൽ എന്താണ്?' : 'What is a Landslide?',
      duration: '5:30',
      thumbnail: '🏔️',
    },
    {
      title: language === 'ml' ? 'മുന്നറിയിപ്പ് ലക്ഷണങ്ങൾ' : 'Warning Signs to Watch',
      duration: '7:15',
      thumbnail: '⚠️',
    },
    {
      title: language === 'ml' ? 'സുരക്ഷിത ഒഴിപ്പിക്കൽ' : 'Safe Evacuation Steps',
      duration: '4:45',
      thumbnail: '🚶',
    },
  ];

  const beforeRainTips = [
    { icon: CloudRain, text: t('expert.before1') },
    { icon: Shield, text: t('expert.before2') },
    { icon: MapPin, text: t('expert.before3') },
    { icon: Home, text: t('expert.before4') },
  ];

  const duringRainTips = [
    { icon: AlertTriangle, text: t('expert.during1') },
    { icon: Volume2, text: t('expert.during2') },
    { icon: Umbrella, text: t('expert.during3') },
    { icon: Battery, text: t('expert.during4') },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-12 lg:py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full mb-6">
                <Video className="w-5 h-5" />
                <span className="font-medium">Expert Guidance</span>
              </div>
              <h1 className={`text-4xl lg:text-5xl font-extrabold mb-6 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('expert.title')}
              </h1>
              <p className={`text-lg lg:text-xl text-primary-foreground/90 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('expert.subtitle')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Educational Videos */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <h2 className={`text-2xl lg:text-3xl font-bold text-foreground mb-8 text-center ${language === 'ml' ? 'font-malayalam' : ''}`}>
            {t('expert.videoTitle')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {videos.map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card border border-border group cursor-pointer"
              >
                <div className="aspect-video bg-muted flex items-center justify-center relative">
                  <span className="text-6xl">{video.thumbnail}</span>
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-t-transparent border-b-transparent border-l-primary-foreground ml-1" />
                    </div>
                  </div>
                  <span className="absolute bottom-3 right-3 px-2 py-1 bg-foreground/80 text-background text-xs rounded">
                    {video.duration}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className={`font-bold text-foreground mb-3 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                    {video.title}
                  </h3>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Volume2 className="w-4 h-4 mr-1" />
                      {t('expert.listenMl')}
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Volume2 className="w-4 h-4 mr-1" />
                      EN
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Guidelines */}
      <section className="py-12 lg:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className={`text-2xl lg:text-3xl font-bold text-foreground mb-12 text-center ${language === 'ml' ? 'font-malayalam' : ''}`}>
            {t('expert.safetyTitle')}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Before Rain */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 lg:p-8 shadow-card border border-border"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-risk-moderate flex items-center justify-center">
                  <CloudRain className="w-7 h-7 text-foreground" />
                </div>
                <h3 className={`text-xl font-bold text-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
                  {t('expert.beforeRain')}
                </h3>
              </div>
              <ul className="space-y-4">
                {beforeRainTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <tip.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className={`text-muted-foreground pt-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {tip.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* During Rain */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 lg:p-8 shadow-card border border-risk-high/30"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-risk-high flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className={`text-xl font-bold text-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
                  {t('expert.duringRain')}
                </h3>
              </div>
              <ul className="space-y-4">
                {duringRainTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-risk-high/10 flex items-center justify-center flex-shrink-0">
                      <tip.icon className="w-5 h-5 text-risk-high" />
                    </div>
                    <span className={`text-muted-foreground pt-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {tip.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Emergency Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-risk-critical rounded-2xl p-8 text-center text-primary-foreground"
          >
            <Phone className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              {language === 'ml' ? 'അടിയന്തര ഹെൽപ്‌ലൈൻ' : 'Emergency Helpline'}
            </h3>
            <p className="text-4xl font-extrabold">1077</p>
            <p className="text-primary-foreground/80 mt-2">
              {language === 'ml' ? 'ദുരന്ത നിവാരണ അതോറിറ്റി' : 'Disaster Management Authority'}
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Expert;
