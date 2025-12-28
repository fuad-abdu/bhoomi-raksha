import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface DataCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  status?: 'safe' | 'low' | 'moderate' | 'high' | 'critical';
  lastUpdated?: string;
  delay?: number;
}

const DataCard = ({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  status = 'safe',
  lastUpdated,
  delay = 0 
}: DataCardProps) => {
  const statusColors = {
    safe: 'bg-risk-safe',
    low: 'bg-risk-low',
    moderate: 'bg-risk-moderate text-foreground',
    high: 'bg-risk-high',
    critical: 'bg-risk-critical',
  };

  const statusBorders = {
    safe: 'border-risk-safe/30',
    low: 'border-risk-low/30',
    moderate: 'border-risk-moderate/30',
    high: 'border-risk-high/30',
    critical: 'border-risk-critical/30',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`bg-card rounded-xl p-5 lg:p-6 shadow-card border-2 ${statusBorders[status]} hover:shadow-elevated transition-shadow`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-lg ${statusColors[status]}`}>
          <Icon className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl lg:text-4xl font-bold text-foreground">{value}</span>
          {unit && <span className="text-muted-foreground text-sm">{unit}</span>}
        </div>
        {lastUpdated && (
          <p className="text-xs text-muted-foreground mt-2">{lastUpdated}</p>
        )}
      </div>
    </motion.div>
  );
};

export default DataCard;
