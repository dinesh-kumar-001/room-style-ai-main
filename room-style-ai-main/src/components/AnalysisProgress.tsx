import React from 'react';
import { Check, Loader2, Circle } from 'lucide-react';
import { FeatureExtractionStep } from '@/types/interior';

interface AnalysisProgressProps {
  steps: FeatureExtractionStep[];
}

const AnalysisProgress: React.FC<AnalysisProgressProps> = ({ steps }) => {
  const completedCount = steps.filter(s => s.status === 'complete').length;
  const progress = (completedCount / steps.length) * 100;

  return (
    <div className="w-full bg-card rounded-2xl p-8 shadow-medium animate-scale-in">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-2xl text-foreground">
          Analyzing Your Space
        </h3>
        <span className="text-sm font-medium text-primary">
          {completedCount}/{steps.length} complete
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-secondary rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary to-terracotta rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Steps list */}
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div 
            key={step.name}
            className={`
              flex items-start gap-4 p-4 rounded-xl transition-all duration-300
              ${step.status === 'processing' ? 'bg-primary/5 border border-primary/20' : ''}
              ${step.status === 'complete' ? 'bg-sage-light/50' : ''}
            `}
            style={{ 
              animationDelay: `${index * 100}ms`,
              opacity: step.status === 'pending' ? 0.5 : 1
            }}
          >
            <div className="flex-shrink-0 mt-0.5">
              {step.status === 'complete' && (
                <div className="w-6 h-6 rounded-full bg-sage flex items-center justify-center">
                  <Check className="w-4 h-4 text-charcoal" />
                </div>
              )}
              {step.status === 'processing' && (
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                </div>
              )}
              {step.status === 'pending' && (
                <div className="w-6 h-6 rounded-full border-2 border-border flex items-center justify-center">
                  <Circle className="w-3 h-3 text-muted-foreground" />
                </div>
              )}
            </div>
            
            <div className="flex-grow min-w-0">
              <h4 className="font-medium text-foreground mb-1">{step.name}</h4>
              <p className="text-sm text-muted-foreground">{step.description}</p>
              {step.value && step.status === 'complete' && (
                <p className="text-sm text-primary mt-2 font-medium">
                  → {step.value}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Processing animation */}
      <div className="mt-8 flex items-center justify-center gap-2">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '200ms' }} />
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '400ms' }} />
      </div>
    </div>
  );
};

export default AnalysisProgress;
