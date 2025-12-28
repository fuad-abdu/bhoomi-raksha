import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ml';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.earlyWarning': 'Early Warning',
    'nav.report': 'Report Incident',
    'nav.expert': 'Expert Connect',
    'nav.localKnowledge': 'Local Knowledge',
    'nav.studentMode': 'Student Mode',
    'nav.sustainability': 'Sustainability',
    'nav.limitations': 'Future Scope',
    
    // Hero
    'hero.title': 'BHOOMI RAKSHA',
    'hero.subtitle': 'Landslide Early Warning & Community Support',
    'hero.description': 'Protecting lives through community vigilance, scientific monitoring, and early warning systems in Kerala\'s landslide-prone regions.',
    'hero.reportBtn': 'Report Incident',
    'hero.mapBtn': 'View Risk Map',
    
    // Alert
    'alert.title': 'Weather Advisory',
    'alert.message': 'Heavy rainfall expected in Wayanad district. Stay alert and avoid hill slopes.',
    
    // Data Cards
    'data.rainfall': 'Rainfall Intensity',
    'data.soilMoisture': 'Soil Moisture',
    'data.riskStatus': 'Current Risk',
    'data.lastUpdated': 'Last updated',
    'data.mm': 'mm/hr',
    'data.percent': '%',
    
    // Risk Levels
    'risk.safe': 'Safe',
    'risk.low': 'Low',
    'risk.moderate': 'Moderate',
    'risk.high': 'High',
    'risk.critical': 'Critical',
    
    // Map
    'map.title': 'Live Risk Map',
    'map.legend': 'Risk Zones',
    'map.redZone': 'Critical Risk',
    'map.orangeZone': 'High Risk',
    'map.yellowZone': 'Moderate Risk',
    'map.greenZone': 'Low Risk',
    
    // Early Warning
    'warning.title': 'Early Warning System',
    'warning.subtitle': 'Understanding how we predict landslide risks',
    'warning.intro': 'Our early warning system combines multiple data sources to predict landslide risks before they happen, giving communities time to prepare and evacuate if needed.',
    'warning.sources': 'Data Sources',
    'warning.imd': 'IMD Rainfall Data',
    'warning.imdDesc': 'Real-time rainfall monitoring from India Meteorological Department stations across Kerala.',
    'warning.soil': 'Soil Moisture Index',
    'warning.soilDesc': 'Ground sensors measuring water saturation levels in vulnerable slopes.',
    'warning.history': 'Historical Records',
    'warning.historyDesc': 'Past landslide data helping identify high-risk zones and patterns.',
    'warning.alertLogic': 'How Alerts Work',
    'warning.alertDesc': 'When rainfall exceeds 100mm in 24 hours and soil moisture reaches 85%, our system triggers warnings.',
    
    // Reporting
    'report.title': 'Community Reporting',
    'report.subtitle': 'Your observations help protect the community',
    'report.intro': 'Report signs of potential landslides like cracks in soil, unusual water flow, or tilting trees. Your reports help update our risk maps in real-time.',
    'report.uploadPhoto': 'Upload Photo',
    'report.description': 'Description',
    'report.descPlaceholder': 'Describe what you observed (cracks, water flow, soil movement, etc.)',
    'report.location': 'Location',
    'report.locationAuto': 'GPS location will be captured automatically',
    'report.submit': 'Submit Report',
    'report.success': 'Report Submitted Successfully',
    'report.successMsg': 'Thank you! Your report will be reviewed by our team and used to update risk assessments.',
    'report.instructions': 'What to Report',
    'report.inst1': 'Cracks in ground or walls',
    'report.inst2': 'Unusual water springs or flow',
    'report.inst3': 'Tilting trees or poles',
    'report.inst4': 'Bulging ground',
    'report.inst5': 'Rumbling sounds from hills',
    
    // Expert Connect
    'expert.title': 'Expert Connect',
    'expert.subtitle': 'Learn from geologists and ecologists',
    'expert.videoTitle': 'Educational Videos',
    'expert.listenMl': 'Listen in Malayalam',
    'expert.listenEn': 'Listen in English',
    'expert.safetyTitle': 'Safety Guidelines',
    'expert.beforeRain': 'Before Heavy Rain',
    'expert.duringRain': 'During Heavy Rain',
    'expert.before1': 'Check weather forecasts regularly',
    'expert.before2': 'Keep emergency bag ready',
    'expert.before3': 'Know your evacuation route',
    'expert.before4': 'Store important documents safely',
    'expert.during1': 'Stay away from slopes',
    'expert.during2': 'Listen for unusual sounds',
    'expert.during3': 'Be ready to evacuate',
    'expert.during4': 'Keep phone charged',
    
    // Local Knowledge
    'local.title': 'Local Knowledge + Science',
    'local.subtitle': 'Community wisdom meets modern research',
    'local.intro': 'For generations, local communities have observed signs of landslides. We combine this valuable knowledge with scientific data.',
    'local.storyTitle': 'Community Stories',
    'local.scienceTitle': 'Scientific Context',
    
    // Student Mode
    'student.title': 'Student & School Mode',
    'student.subtitle': 'Young guardians of the land',
    'student.intro': 'Students play a vital role in disaster awareness. Learn to observe, report, and protect your community!',
    'student.checklist': 'Landslide Observation Checklist',
    'student.activities': 'Green Monitoring Activities',
    'student.badges': 'Earn Eco-Points',
    'student.message': 'Children are powerful observers! Your keen eyes can help save lives.',
    
    // Sustainability
    'sustain.title': 'Sustainability',
    'sustain.subtitle': 'Building resilient communities',
    'sustain.paperless': 'Paperless Reporting',
    'sustain.paperlessDesc': 'All reports are digital, reducing environmental impact.',
    'sustain.community': 'Community Participation',
    'sustain.communityDesc': 'Local involvement ensures sustainable monitoring.',
    'sustain.nature': 'Nature-Based Solutions',
    'sustain.natureDesc': 'Promoting vegetation and natural slope protection.',
    'sustain.data': 'Long-term Data',
    'sustain.dataDesc': 'Building historical records for future generations.',
    
    // Limitations
    'limit.title': 'Limitations & Future Scope',
    'limit.current': 'Current Limitations',
    'limit.future': 'Future Developments',
    'limit.internet': 'Internet Connectivity',
    'limit.internetDesc': 'Some remote areas have limited network access.',
    'limit.verify': 'Expert Verification',
    'limit.verifyDesc': 'Initial reports require expert verification which takes time.',
    'limit.training': 'Training Required',
    'limit.trainingDesc': 'Community members need orientation for effective reporting.',
    'limit.offline': 'Offline Reporting',
    'limit.offlineDesc': 'Mobile app for areas with poor connectivity.',
    'limit.panchayat': 'Panchayat Data Centers',
    'limit.panchayatDesc': 'Local offices as information hubs.',
    'limit.ai': 'AI-Powered Analysis',
    'limit.aiDesc': 'Machine learning for better predictions.',
    
    // Footer
    'footer.tagline': 'Protecting communities through early warning',
    'footer.emergency': 'Emergency: 1077',
    'footer.links': 'Quick Links',
    'footer.resources': 'Resources',
    'footer.contact': 'Contact',
    'footer.copyright': '© 2024 Bhoomi Raksha. A community initiative.',
  },
  ml: {
    // Navigation
    'nav.home': 'ഹോം',
    'nav.earlyWarning': 'മുന്നറിയിപ്പ്',
    'nav.report': 'റിപ്പോർട്ട്',
    'nav.expert': 'വിദഗ്ധർ',
    'nav.localKnowledge': 'പ്രാദേശിക അറിവ്',
    'nav.studentMode': 'വിദ്യാർത്ഥി മോഡ്',
    'nav.sustainability': 'സുസ്ഥിരത',
    'nav.limitations': 'ഭാവി പദ്ധതി',
    
    // Hero
    'hero.title': 'ഭൂമി രക്ഷ',
    'hero.subtitle': 'ഉരുൾപൊട്ടൽ മുന്നറിയിപ്പ് & സമൂഹ സഹായം',
    'hero.description': 'കേരളത്തിലെ ഉരുൾപൊട്ടൽ സാധ്യതയുള്ള പ്രദേശങ്ങളിൽ സമൂഹ ജാഗ്രത, ശാസ്ത്രീയ നിരീക്ഷണം, മുന്നറിയിപ്പ് സംവിധാനങ്ങൾ എന്നിവയിലൂടെ ജീവൻ സംരക്ഷിക്കുന്നു.',
    'hero.reportBtn': 'സംഭവം റിപ്പോർട്ട് ചെയ്യുക',
    'hero.mapBtn': 'റിസ്ക് മാപ്പ് കാണുക',
    
    // Alert
    'alert.title': 'കാലാവസ്ഥാ മുന്നറിയിപ്പ്',
    'alert.message': 'വയനാട് ജില്ലയിൽ കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു. ജാഗ്രത പാലിക്കുക, കുന്നിൻ ചരിവുകൾ ഒഴിവാക്കുക.',
    
    // Data Cards
    'data.rainfall': 'മഴയുടെ തീവ്രത',
    'data.soilMoisture': 'മണ്ണിലെ ഈർപ്പം',
    'data.riskStatus': 'നിലവിലെ അപകടസാധ്യത',
    'data.lastUpdated': 'അവസാനം പുതുക്കിയത്',
    'data.mm': 'മി.മി./മണിക്കൂർ',
    'data.percent': '%',
    
    // Risk Levels
    'risk.safe': 'സുരക്ഷിതം',
    'risk.low': 'കുറവ്',
    'risk.moderate': 'മിതമായ',
    'risk.high': 'ഉയർന്നത്',
    'risk.critical': 'അതീവ ഗുരുതരം',
    
    // Map
    'map.title': 'തത്സമയ റിസ്ക് മാപ്പ്',
    'map.legend': 'അപകട മേഖലകൾ',
    'map.redZone': 'അതീവ അപകടം',
    'map.orangeZone': 'ഉയർന്ന അപകടം',
    'map.yellowZone': 'മിതമായ അപകടം',
    'map.greenZone': 'കുറഞ്ഞ അപകടം',
    
    // Early Warning
    'warning.title': 'മുന്നറിയിപ്പ് സംവിധാനം',
    'warning.subtitle': 'ഉരുൾപൊട്ടൽ അപകടങ്ങൾ എങ്ങനെ പ്രവചിക്കുന്നു എന്ന് മനസ്സിലാക്കാം',
    'warning.intro': 'ഞങ്ങളുടെ മുന്നറിയിപ്പ് സംവിധാനം ഉരുൾപൊട്ടൽ അപകടങ്ങൾ സംഭവിക്കുന്നതിന് മുമ്പ് പ്രവചിക്കാൻ ഒന്നിലധികം ഡാറ്റ ഉറവിടങ്ങൾ സംയോജിപ്പിക്കുന്നു.',
    'warning.sources': 'ഡാറ്റ ഉറവിടങ്ങൾ',
    'warning.imd': 'IMD മഴ ഡാറ്റ',
    'warning.imdDesc': 'കേരളത്തിലുടനീളമുള്ള ഇന്ത്യൻ കാലാവസ്ഥാ വകുപ്പ് സ്റ്റേഷനുകളിൽ നിന്നുള്ള തത്സമയ മഴ നിരീക്ഷണം.',
    'warning.soil': 'മണ്ണിലെ ഈർപ്പ സൂചിക',
    'warning.soilDesc': 'ദുർബലമായ ചരിവുകളിൽ ജല സാച്ചുറേഷൻ അളവുകൾ അളക്കുന്ന ഗ്രൗണ്ട് സെൻസറുകൾ.',
    'warning.history': 'ചരിത്ര രേഖകൾ',
    'warning.historyDesc': 'ഉയർന്ന അപകട മേഖലകളും പാറ്റേണുകളും തിരിച്ചറിയാൻ സഹായിക്കുന്ന മുൻകാല ഉരുൾപൊട്ടൽ ഡാറ്റ.',
    'warning.alertLogic': 'അലേർട്ടുകൾ എങ്ങനെ പ്രവർത്തിക്കുന്നു',
    'warning.alertDesc': '24 മണിക്കൂറിനുള്ളിൽ മഴ 100mm കവിയുകയും മണ്ണിലെ ഈർപ്പം 85% എത്തുകയും ചെയ്യുമ്പോൾ, ഞങ്ങളുടെ സംവിധാനം മുന്നറിയിപ്പുകൾ ട്രിഗർ ചെയ്യുന്നു.',
    
    // Reporting
    'report.title': 'സമൂഹ റിപ്പോർട്ടിംഗ്',
    'report.subtitle': 'നിങ്ങളുടെ നിരീക്ഷണങ്ങൾ സമൂഹത്തെ സംരക്ഷിക്കാൻ സഹായിക്കുന്നു',
    'report.intro': 'മണ്ണിലെ വിള്ളലുകൾ, അസാധാരണ ജലപ്രവാഹം, ചരിഞ്ഞ മരങ്ങൾ എന്നിവ പോലുള്ള സാധ്യതയുള്ള ഉരുൾപൊട്ടലിന്റെ ലക്ഷണങ്ങൾ റിപ്പോർട്ട് ചെയ്യുക.',
    'report.uploadPhoto': 'ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക',
    'report.description': 'വിവരണം',
    'report.descPlaceholder': 'നിങ്ങൾ നിരീക്ഷിച്ചത് വിവരിക്കുക (വിള്ളലുകൾ, ജലപ്രവാഹം, മണ്ണിന്റെ ചലനം മുതലായവ)',
    'report.location': 'സ്ഥാനം',
    'report.locationAuto': 'GPS ലൊക്കേഷൻ സ്വയമേവ ക്യാപ്ചർ ചെയ്യും',
    'report.submit': 'റിപ്പോർട്ട് സമർപ്പിക്കുക',
    'report.success': 'റിപ്പോർട്ട് വിജയകരമായി സമർപ്പിച്ചു',
    'report.successMsg': 'നന്ദി! നിങ്ങളുടെ റിപ്പോർട്ട് ഞങ്ങളുടെ ടീം അവലോകനം ചെയ്യും.',
    'report.instructions': 'എന്താണ് റിപ്പോർട്ട് ചെയ്യേണ്ടത്',
    'report.inst1': 'മണ്ണിലോ ചുവരുകളിലോ വിള്ളലുകൾ',
    'report.inst2': 'അസാധാരണ ജല ഉറവകളോ പ്രവാഹമോ',
    'report.inst3': 'ചരിഞ്ഞ മരങ്ങൾ അല്ലെങ്കിൽ തൂണുകൾ',
    'report.inst4': 'വീർത്ത ഭൂമി',
    'report.inst5': 'കുന്നുകളിൽ നിന്നുള്ള ഇരമ്പൽ ശബ്ദങ്ങൾ',
    
    // Expert Connect
    'expert.title': 'വിദഗ്ധ ബന്ധം',
    'expert.subtitle': 'ഭൂഗർഭശാസ്ത്രജ്ഞരിൽ നിന്നും പരിസ്ഥിതി ശാസ്ത്രജ്ഞരിൽ നിന്നും പഠിക്കുക',
    'expert.videoTitle': 'വിദ്യാഭ്യാസ വീഡിയോകൾ',
    'expert.listenMl': 'മലയാളത്തിൽ കേൾക്കുക',
    'expert.listenEn': 'ഇംഗ്ലീഷിൽ കേൾക്കുക',
    'expert.safetyTitle': 'സുരക്ഷാ മാർഗ്ഗനിർദ്ദേശങ്ങൾ',
    'expert.beforeRain': 'കനത്ത മഴയ്ക്ക് മുമ്പ്',
    'expert.duringRain': 'കനത്ത മഴയിൽ',
    'expert.before1': 'കാലാവസ്ഥാ പ്രവചനങ്ങൾ പതിവായി പരിശോധിക്കുക',
    'expert.before2': 'അടിയന്തര ബാഗ് തയ്യാറാക്കി വയ്ക്കുക',
    'expert.before3': 'നിങ്ങളുടെ ഒഴിപ്പിക്കൽ വഴി അറിയുക',
    'expert.before4': 'പ്രധാന രേഖകൾ സുരക്ഷിതമായി സൂക്ഷിക്കുക',
    'expert.during1': 'ചരിവുകളിൽ നിന്ന് അകന്നു നിൽക്കുക',
    'expert.during2': 'അസാധാരണ ശബ്ദങ്ങൾ ശ്രദ്ധിക്കുക',
    'expert.during3': 'ഒഴിഞ്ഞുപോകാൻ തയ്യാറായിരിക്കുക',
    'expert.during4': 'ഫോൺ ചാർജ് ചെയ്തു വയ്ക്കുക',
    
    // Local Knowledge
    'local.title': 'പ്രാദേശിക അറിവ് + ശാസ്ത്രം',
    'local.subtitle': 'സമൂഹ ജ്ഞാനവും ആധുനിക ഗവേഷണവും',
    'local.intro': 'തലമുറകളായി, പ്രാദേശിക സമൂഹങ്ങൾ ഉരുൾപൊട്ടലിന്റെ ലക്ഷണങ്ങൾ നിരീക്ഷിച്ചിട്ടുണ്ട്. ഈ വിലപ്പെട്ട അറിവ് ശാസ്ത്രീയ ഡാറ്റയുമായി സംയോജിപ്പിക്കുന്നു.',
    'local.storyTitle': 'സമൂഹ കഥകൾ',
    'local.scienceTitle': 'ശാസ്ത്രീയ പശ്ചാത്തലം',
    
    // Student Mode
    'student.title': 'വിദ്യാർത്ഥി & സ്കൂൾ മോഡ്',
    'student.subtitle': 'ഭൂമിയുടെ യുവ കാവൽക്കാർ',
    'student.intro': 'ദുരന്ത അവബോധത്തിൽ വിദ്യാർത്ഥികൾ സുപ്രധാന പങ്ക് വഹിക്കുന്നു. നിരീക്ഷിക്കാനും, റിപ്പോർട്ട് ചെയ്യാനും, നിങ്ങളുടെ സമൂഹത്തെ സംരക്ഷിക്കാനും പഠിക്കുക!',
    'student.checklist': 'ഉരുൾപൊട്ടൽ നിരീക്ഷണ ചെക്ക്‌ലിസ്റ്റ്',
    'student.activities': 'ഹരിത നിരീക്ഷണ പ്രവർത്തനങ്ങൾ',
    'student.badges': 'ഇക്കോ പോയിന്റുകൾ നേടുക',
    'student.message': 'കുട്ടികൾ ശക്തരായ നിരീക്ഷകരാണ്! നിങ്ങളുടെ സൂക്ഷ്മ കണ്ണുകൾ ജീവൻ രക്ഷിക്കാൻ സഹായിക്കും.',
    
    // Sustainability
    'sustain.title': 'സുസ്ഥിരത',
    'sustain.subtitle': 'പ്രതിരോധശേഷിയുള്ള സമൂഹങ്ങൾ കെട്ടിപ്പടുക്കുന്നു',
    'sustain.paperless': 'പേപ്പർലെസ് റിപ്പോർട്ടിംഗ്',
    'sustain.paperlessDesc': 'എല്ലാ റിപ്പോർട്ടുകളും ഡിജിറ്റൽ ആണ്, പരിസ്ഥിതി ആഘാതം കുറയ്ക്കുന്നു.',
    'sustain.community': 'സമൂഹ പങ്കാളിത്തം',
    'sustain.communityDesc': 'പ്രാദേശിക പങ്കാളിത്തം സുസ്ഥിര നിരീക്ഷണം ഉറപ്പാക്കുന്നു.',
    'sustain.nature': 'പ്രകൃതി അധിഷ്ഠിത പരിഹാരങ്ങൾ',
    'sustain.natureDesc': 'സസ്യങ്ങളും സ്വാഭാവിക ചരിവ് സംരക്ഷണവും പ്രോത്സാഹിപ്പിക്കുന്നു.',
    'sustain.data': 'ദീർഘകാല ഡാറ്റ',
    'sustain.dataDesc': 'ഭാവി തലമുറകൾക്കായി ചരിത്ര രേഖകൾ നിർമ്മിക്കുന്നു.',
    
    // Limitations
    'limit.title': 'പരിമിതികളും ഭാവി സാധ്യതകളും',
    'limit.current': 'നിലവിലെ പരിമിതികൾ',
    'limit.future': 'ഭാവി വികസനങ്ങൾ',
    'limit.internet': 'ഇന്റർനെറ്റ് കണക്റ്റിവിറ്റി',
    'limit.internetDesc': 'ചില വിദൂര പ്രദേശങ്ങളിൽ പരിമിതമായ നെറ്റ്‌വർക്ക് ആക്‌സസ് ഉണ്ട്.',
    'limit.verify': 'വിദഗ്ധ പരിശോധന',
    'limit.verifyDesc': 'പ്രാരംഭ റിപ്പോർട്ടുകൾക്ക് വിദഗ്ധ പരിശോധന ആവശ്യമാണ്.',
    'limit.training': 'പരിശീലനം ആവശ്യമാണ്',
    'limit.trainingDesc': 'ഫലപ്രദമായ റിപ്പോർട്ടിംഗിന് സമൂഹാംഗങ്ങൾക്ക് ഓറിയന്റേഷൻ ആവശ്യമാണ്.',
    'limit.offline': 'ഓഫ്‌ലൈൻ റിപ്പോർട്ടിംഗ്',
    'limit.offlineDesc': 'മോശം കണക്റ്റിവിറ്റിയുള്ള പ്രദേശങ്ങൾക്കായി മൊബൈൽ ആപ്പ്.',
    'limit.panchayat': 'പഞ്ചായത്ത് ഡാറ്റ സെന്ററുകൾ',
    'limit.panchayatDesc': 'വിവര കേന്ദ്രങ്ങളായി പ്രാദേശിക ഓഫീസുകൾ.',
    'limit.ai': 'AI അധിഷ്ഠിത വിശകലനം',
    'limit.aiDesc': 'മെച്ചപ്പെട്ട പ്രവചനങ്ങൾക്കായി മെഷീൻ ലേണിംഗ്.',
    
    // Footer
    'footer.tagline': 'മുന്നറിയിപ്പിലൂടെ സമൂഹങ്ങളെ സംരക്ഷിക്കുന്നു',
    'footer.emergency': 'അടിയന്തരം: 1077',
    'footer.links': 'ദ്രുത ലിങ്കുകൾ',
    'footer.resources': 'വിഭവങ്ങൾ',
    'footer.contact': 'ബന്ധപ്പെടുക',
    'footer.copyright': '© 2024 ഭൂമി രക്ഷ. ഒരു സമൂഹ സംരംഭം.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Auto-detect language based on browser/region (simplified)
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.includes('ml') || browserLang.includes('mal')) {
      setLanguage('ml');
    }
  }, []);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
