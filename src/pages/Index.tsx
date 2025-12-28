import { Link } from 'react-router-dom';
import { color, motion } from 'framer-motion';
import { CloudRain, Droplets, AlertTriangle, MapPin, FileWarning } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import AlertBanner from '@/components/home/AlertBanner';
import DataCard from '@/components/home/DataCard';
import GoogleRiskMap from '@/components/home/GoogleRiskMap';
import heroImage from '@/assets/hero-kerala-hills.jpg';

const Index = () => {
  const { t, language } = useLanguage();

  return (
    <Layout>
      <AlertBanner level="warning" />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Kerala Western Ghats" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/90 text-primary-foreground rounded-full text-sm font-medium mb-6">
                <MapPin className="w-4 h-4" />
                Wayanad, Kerala
              </span>
              
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('hero.title')}
              </h1>
              
              <p className={`text-xl lg:text-2xl text-primary-foreground/90 font-semibold mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('hero.subtitle')}
              </p>
              
              <p className={`text-base lg:text-lg text-primary-foreground/80 mb-8 leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('hero.description')}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/report">
                  <Button 
                    size="lg" 
                    className="bg-risk-high hover:bg-risk-critical text-primary-foreground px-8 py-6 text-lg font-semibold shadow-elevated"
                  >
                    <FileWarning className="w-5 h-5 mr-2" />
                    {t('hero.reportBtn')}
                  </Button>
                </Link>
                <a href="#risk-map">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-lg"
                    style={{ color: "black" }}
                  >
                    <MapPin className="w-5 h-5 mr-2" />
                    {t('hero.mapBtn')}
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Data Cards Section */}
      <section className="py-12 lg:py-16 -mt-16 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            <DataCard
              title={t('data.rainfall')}
              value={45.2}
              unit={t('data.mm')}
              icon={CloudRain}
              status="moderate"
              lastUpdated={`${t('data.lastUpdated')}: 10 min ago`}
              delay={0.1}
            />
            <DataCard
              title={t('data.soilMoisture')}
              value={72}
              unit={t('data.percent')}
              icon={Droplets}
              status="high"
              lastUpdated={`${t('data.lastUpdated')}: 30 min ago`}
              delay={0.2}
            />
            <DataCard
              title={t('data.riskStatus')}
              value={language === 'ml' ? 'ഉയർന്നത്' : 'High'}
              icon={AlertTriangle}
              status="high"
              lastUpdated={`${t('data.lastUpdated')}: 5 min ago`}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Risk Map Section */}
      <section id="risk-map" className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <GoogleRiskMap />
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 lg:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className={`text-3xl lg:text-4xl font-bold text-foreground mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {language === 'ml' ? 'എന്താണ് ചെയ്യേണ്ടത്' : 'What You Can Do'}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === 'ml' 
                ? 'നിങ്ങളുടെ സമൂഹത്തെ സുരക്ഷിതമാക്കാൻ ഈ ലളിതമായ ഘട്ടങ്ങൾ പിന്തുടരുക'
                : 'Follow these simple steps to help keep your community safe'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: language === 'ml' ? 'നിരീക്ഷിക്കുക' : 'Observe',
                description: language === 'ml' 
                  ? 'നിങ്ങളുടെ ചുറ്റുപാടിലെ മാറ്റങ്ങൾ ശ്രദ്ധിക്കുക - വിള്ളലുകൾ, ജലപ്രവാഹം, ചരിഞ്ഞ മരങ്ങൾ'
                  : 'Watch for changes in your surroundings - cracks, water flow, tilting trees',
                icon: '👁️',
                link: '/early-warning',
              },
              {
                title: language === 'ml' ? 'റിപ്പോർട്ട് ചെയ്യുക' : 'Report',
                description: language === 'ml'
                  ? 'അസാധാരണമായ എന്തെങ്കിലും കണ്ടാൽ, ഫോട്ടോയും വിവരണവും ഉൾപ്പെടുത്തി റിപ്പോർട്ട് ചെയ്യുക'
                  : 'If you see something unusual, report it with photo and description',
                icon: '📸',
                link: '/report',
              },
              {
                title: language === 'ml' ? 'പങ്കിടുക' : 'Share',
                description: language === 'ml'
                  ? 'നിങ്ങളുടെ അയൽക്കാരോടും കുടുംബത്തോടും മുന്നറിയിപ്പുകൾ പങ്കിടുക'
                  : 'Share warnings with your neighbors and family members',
                icon: '📢',
                link: '/expert',
              },
            ].map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={action.link} className="block group">
                  <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-elevated transition-all border border-border group-hover:border-primary/30">
                    <div className="text-5xl mb-4">{action.icon}</div>
                    <h3 className={`text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {action.title}
                    </h3>
                    <p className={`text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {action.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
