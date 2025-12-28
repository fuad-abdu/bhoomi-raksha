import { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

// Wayanad district center
const center = {
  lat: 11.6854,
  lng: 76.1320,
};

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  mapTypeControl: true,
  streetViewControl: false,
  styles: [
    {
      featureType: 'landscape.natural',
      elementType: 'geometry.fill',
      stylers: [{ color: '#c8e6c9' }],
    },
    {
      featureType: 'water',
      elementType: 'geometry.fill',
      stylers: [{ color: '#b3e5fc' }],
    },
    {
      featureType: 'poi.park',
      elementType: 'geometry.fill',
      stylers: [{ color: '#a5d6a7' }],
    },
  ],
};

// Risk zones in Wayanad
const riskZones = [
  { id: 1, name: 'Meppadi', level: 'critical', lat: 11.5500, lng: 76.1500, description: 'High landslide risk area' },
  { id: 2, name: 'Vythiri', level: 'high', lat: 11.5447, lng: 76.0397, description: 'Elevated risk during monsoon' },
  { id: 3, name: 'Kalpetta', level: 'moderate', lat: 11.6086, lng: 76.0831, description: 'Monitor during heavy rain' },
  { id: 4, name: 'Sulthan Bathery', level: 'low', lat: 11.6645, lng: 76.2569, description: 'Relatively stable terrain' },
  { id: 5, name: 'Mananthavady', level: 'high', lat: 11.8000, lng: 76.0000, description: 'Prone to soil erosion' },
  { id: 6, name: 'Pulpally', level: 'moderate', lat: 11.7833, lng: 76.1667, description: 'Seasonal risk zone' },
];

const getMarkerIcon = (level: string) => {
  const colors: Record<string, string> = {
    critical: '#ef4444',
    high: '#f97316',
    moderate: '#eab308',
    low: '#84cc16',
    safe: '#22c55e',
  };
  return {
    path: 'M12 0C7.58 0 4 3.58 4 8c0 5.25 8 13 8 13s8-7.75 8-13c0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z',
    fillColor: colors[level] || colors.safe,
    fillOpacity: 1,
    strokeColor: '#ffffff',
    strokeWeight: 2,
    scale: 1.8,
    anchor: { x: 12, y: 24 } as google.maps.Point,
  };
};

const GoogleRiskMap = () => {
  const { t, language } = useLanguage();
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('google_maps_api_key') || '');
  const [tempKey, setTempKey] = useState('');
  const [selectedZone, setSelectedZone] = useState<typeof riskZones[0] | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  const handleSaveKey = () => {
    if (tempKey.trim()) {
      localStorage.setItem('google_maps_api_key', tempKey.trim());
      setApiKey(tempKey.trim());
    }
  };

  const onMapClick = useCallback(() => {
    setSelectedZone(null);
  }, []);

  // If no API key is set, show input form
  if (!apiKey) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card rounded-2xl shadow-elevated overflow-hidden"
      >
        <div className="p-4 lg:p-6 border-b border-border">
          <h3 className={`text-xl font-bold text-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
            {t('map.title')}
          </h3>
          <p className="text-sm text-muted-foreground">Wayanad District, Kerala</p>
        </div>

        <div className="aspect-[4/3] lg:aspect-video bg-muted/50 flex items-center justify-center p-8">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h4 className="text-lg font-bold text-foreground mb-2">
              {language === 'ml' ? 'Google Maps API കീ ആവശ്യമാണ്' : 'Google Maps API Key Required'}
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              {language === 'ml' 
                ? 'മാപ്പ് പ്രദർശിപ്പിക്കാൻ നിങ്ങളുടെ Google Maps API കീ നൽകുക' 
                : 'Enter your Google Maps API key to display the interactive map'}
            </p>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Enter API Key..."
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleSaveKey} disabled={!tempKey.trim()}>
                {language === 'ml' ? 'സേവ് ചെയ്യുക' : 'Save'}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Get your API key from{' '}
              <a 
                href="https://console.cloud.google.com/apis/credentials" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google Cloud Console
              </a>
            </p>
          </div>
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
  }

  if (loadError) {
    return (
      <div className="bg-card rounded-2xl shadow-elevated p-8 text-center">
        <AlertTriangle className="w-12 h-12 text-risk-high mx-auto mb-4" />
        <h3 className="text-lg font-bold text-foreground mb-2">Failed to load Google Maps</h3>
        <p className="text-sm text-muted-foreground mb-4">Please check your API key and try again.</p>
        <Button 
          variant="outline" 
          onClick={() => {
            localStorage.removeItem('google_maps_api_key');
            setApiKey('');
          }}
        >
          Reset API Key
        </Button>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="bg-card rounded-2xl shadow-elevated overflow-hidden">
        <div className="p-4 lg:p-6 border-b border-border">
          <h3 className="text-xl font-bold text-foreground">{t('map.title')}</h3>
        </div>
        <div className="aspect-[4/3] lg:aspect-video bg-muted/50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-muted-foreground">Loading map...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-card rounded-2xl shadow-elevated overflow-hidden"
    >
      {/* Map Header */}
      <div className="p-4 lg:p-6 border-b border-border flex items-center justify-between">
        <div>
          <h3 className={`text-xl font-bold text-foreground ${language === 'ml' ? 'font-malayalam' : ''}`}>
            {t('map.title')}
          </h3>
          <p className="text-sm text-muted-foreground">Wayanad District, Kerala</p>
        </div>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => {
            localStorage.removeItem('google_maps_api_key');
            setApiKey('');
          }}
        >
          Change API Key
        </Button>
      </div>

      {/* Google Map */}
      <div className="aspect-[4/3] lg:aspect-video">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={10}
          options={mapOptions}
          onClick={onMapClick}
        >
          {riskZones.map((zone) => (
            <Marker
              key={zone.id}
              position={{ lat: zone.lat, lng: zone.lng }}
              icon={getMarkerIcon(zone.level)}
              onClick={() => setSelectedZone(zone)}
            />
          ))}

          {selectedZone && (
            <InfoWindow
              position={{ lat: selectedZone.lat, lng: selectedZone.lng }}
              onCloseClick={() => setSelectedZone(null)}
            >
              <div className="p-2 min-w-[150px]">
                <h4 className="font-bold text-foreground">{selectedZone.name}</h4>
                <span 
                  className={`inline-block px-2 py-0.5 rounded text-xs font-medium mt-1 mb-2 ${
                    selectedZone.level === 'critical' ? 'bg-red-100 text-red-700' :
                    selectedZone.level === 'high' ? 'bg-orange-100 text-orange-700' :
                    selectedZone.level === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}
                >
                  {selectedZone.level.charAt(0).toUpperCase() + selectedZone.level.slice(1)} Risk
                </span>
                <p className="text-xs text-gray-600">{selectedZone.description}</p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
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

export default GoogleRiskMap;
