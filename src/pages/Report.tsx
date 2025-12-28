import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin, Send, CheckCircle, AlertCircle, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import Layout from '@/components/layout/Layout';

const Report = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [photo, setPhoto] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const instructions = [
    t('report.inst1'),
    t('report.inst2'),
    t('report.inst3'),
    t('report.inst4'),
    t('report.inst5'),
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!description.trim()) {
      toast({
        title: language === 'ml' ? 'വിവരണം ആവശ്യമാണ്' : 'Description Required',
        description: language === 'ml' ? 'ദയവായി നിങ്ങളുടെ നിരീക്ഷണം വിവരിക്കുക' : 'Please describe your observation',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: t('report.success'),
      description: t('report.successMsg'),
    });
  };

  if (isSubmitted) {
    return (
      <Layout>
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="w-20 h-20 rounded-full bg-risk-safe mx-auto mb-6 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className={`text-3xl font-bold text-foreground mb-4 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('report.success')}
              </h1>
              <p className={`text-muted-foreground mb-8 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('report.successMsg')}
              </p>
              <Button
                onClick={() => {
                  setIsSubmitted(false);
                  setPhoto(null);
                  setDescription('');
                }}
                size="lg"
              >
                {language === 'ml' ? 'മറ്റൊന്ന് റിപ്പോർട്ട് ചെയ്യുക' : 'Submit Another Report'}
              </Button>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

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
                <Camera className="w-5 h-5" />
                <span className="font-medium">Community Reporting</span>
              </div>
              <h1 className={`text-4xl lg:text-5xl font-extrabold mb-6 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('report.title')}
              </h1>
              <p className={`text-lg lg:text-xl text-primary-foreground/90 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                {t('report.subtitle')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <p className={`text-center text-muted-foreground mb-12 max-w-2xl mx-auto ${language === 'ml' ? 'font-malayalam' : ''}`}>
              {t('report.intro')}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Instructions */}
              <div className="lg:col-span-1">
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border sticky top-24">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-risk-high flex items-center justify-center">
                      <AlertCircle className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h3 className={`font-bold text-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {t('report.instructions')}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold flex-shrink-0">
                          {index + 1}
                        </span>
                        <span className={`text-sm text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
                          {instruction}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 lg:p-8 shadow-card border border-border">
                  {/* Photo Upload */}
                  <div className="mb-6">
                    <label className={`block text-sm font-semibold text-foreground mb-3 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {t('report.uploadPhoto')}
                    </label>
                    {photo ? (
                      <div className="relative">
                        <img 
                          src={photo} 
                          alt="Uploaded" 
                          className="w-full h-64 object-cover rounded-xl"
                        />
                        <button
                          type="button"
                          onClick={() => setPhoto(null)}
                          className="absolute top-3 right-3 p-2 bg-foreground/80 text-background rounded-full hover:bg-foreground transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition-all">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-10 h-10 text-muted-foreground mb-3" />
                          <p className="text-sm text-muted-foreground">
                            {language === 'ml' ? 'ക്ലിക്ക് ചെയ്ത് ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക' : 'Click to upload photo'}
                          </p>
                        </div>
                        <input 
                          type="file" 
                          className="hidden" 
                          accept="image/*"
                          onChange={handlePhotoUpload}
                        />
                      </label>
                    )}
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <label className={`block text-sm font-semibold text-foreground mb-3 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {t('report.description')} *
                    </label>
                    <Textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder={t('report.descPlaceholder')}
                      className={`min-h-[120px] ${language === 'ml' ? 'font-malayalam' : ''}`}
                    />
                  </div>

                  {/* Location */}
                  <div className="mb-8">
                    <label className={`block text-sm font-semibold text-foreground mb-3 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {t('report.location')}
                    </label>
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">11.6854° N, 76.1320° E</p>
                        <p className={`text-xs text-muted-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
                          {t('report.locationAuto')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-risk-high hover:bg-risk-critical"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        {language === 'ml' ? 'സമർപ്പിക്കുന്നു...' : 'Submitting...'}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        {t('report.submit')}
                      </span>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Report;
