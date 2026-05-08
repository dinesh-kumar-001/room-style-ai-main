import React from 'react';
import { AnalysisResult } from '@/types/interior';
import { styleDescriptions } from '@/lib/interiorAnalyzer';
import { Palette, Sofa, Lightbulb, Frame, BarChart3, Clock, Zap, Target, TreeDeciduous, Network } from 'lucide-react';

interface ResultsDisplayProps {
  result: AnalysisResult;
  imageUrl: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, imageUrl }) => {
  const styleTitle = result.designStyle.charAt(0).toUpperCase() + result.designStyle.slice(1);
  const isRF = result.algorithm === 'rf';
  const AlgorithmIcon = isRF ? TreeDeciduous : Network;
  const algorithmName = isRF ? 'Random Forest' : 'Fully Convolutional Network';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section - Style Classification */}
      <div className="relative overflow-hidden rounded-3xl bg-card shadow-elevated">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative p-8 md:p-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Image preview */}
            <div className="lg:w-1/3">
              <div className="relative overflow-hidden rounded-2xl shadow-medium">
                <img 
                  src={imageUrl} 
                  alt="Analyzed room" 
                  className="w-full h-64 lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              </div>
            </div>

            {/* Classification result */}
            <div className="lg:w-2/3 flex flex-col justify-center">
              <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
                Design Style Detected
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                {styleTitle}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-xl">
                {styleDescriptions[result.designStyle]}
              </p>
              
              {/* Confidence meter */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">Confidence:</span>
                <div className="flex-grow max-w-xs h-3 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-sage to-primary rounded-full transition-all duration-1000"
                    style={{ width: `${result.confidence * 100}%` }}
                  />
                </div>
                <span className="text-lg font-semibold text-primary">
                  {(result.confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Color Schemes */}
        <div className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-primary/10">
              <Palette className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-xl text-foreground">Color Schemes</h3>
          </div>
          
          <div className="space-y-6">
            {result.recommendations.colorSchemes.map((scheme, idx) => (
              <div key={idx} className="space-y-3">
                <h4 className="font-medium text-foreground">{scheme.name}</h4>
                <div className="flex gap-2">
                  {scheme.colors.map((color, colorIdx) => (
                    <div 
                      key={colorIdx}
                      className="w-12 h-12 rounded-xl shadow-soft transition-transform hover:scale-110"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{scheme.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Furniture Recommendations */}
        <div className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-accent/20">
              <Sofa className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-display text-xl text-foreground">Furniture</h3>
          </div>
          
          <div className="space-y-4">
            {result.recommendations.furniture.map((item, idx) => (
              <div key={idx} className="p-4 bg-secondary/50 rounded-xl">
                <h4 className="font-medium text-foreground mb-2">{item.type}</h4>
                <p className="text-sm text-muted-foreground mb-1">
                  <span className="text-charcoal-light">Style:</span> {item.style}
                </p>
                <p className="text-sm text-muted-foreground mb-1">
                  <span className="text-charcoal-light">Material:</span> {item.material}
                </p>
                <p className="text-sm text-primary">
                  <span className="text-charcoal-light">Placement:</span> {item.placement}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Lighting Recommendations */}
        <div className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-brass-light">
              <Lightbulb className="w-5 h-5 text-brass" />
            </div>
            <h3 className="font-display text-xl text-foreground">Lighting</h3>
          </div>
          
          <div className="space-y-4">
            {result.recommendations.lighting.map((item, idx) => (
              <div key={idx} className="p-4 bg-secondary/50 rounded-xl">
                <h4 className="font-medium text-foreground mb-2">{item.type}</h4>
                <p className="text-sm text-muted-foreground mb-1">
                  <span className="text-charcoal-light">Style:</span> {item.style}
                </p>
                <p className="text-sm text-muted-foreground mb-1">
                  <span className="text-charcoal-light">Placement:</span> {item.placement}
                </p>
                <p className="text-sm text-primary">
                  <span className="text-charcoal-light">Intensity:</span> {item.intensity}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Decor & Finishing */}
        <div className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-sage-light">
              <Frame className="w-5 h-5 text-sage" />
            </div>
            <h3 className="font-display text-xl text-foreground">Decor & Finishing</h3>
          </div>
          
          <div className="space-y-4">
            {result.recommendations.decor.map((item, idx) => (
              <div key={idx} className="p-4 bg-secondary/50 rounded-xl">
                <h4 className="font-medium text-foreground mb-2">{item.category}</h4>
                <div className="flex flex-wrap gap-2 mb-2">
                  {item.items.map((i, iIdx) => (
                    <span 
                      key={iIdx}
                      className="px-3 py-1 text-xs bg-card rounded-full text-muted-foreground border border-border"
                    >
                      {i}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-primary">{item.placement}</p>
              </div>
            ))}
            
            <div className="p-4 bg-terracotta-light/30 rounded-xl border border-terracotta/20">
              <h4 className="font-medium text-foreground mb-2">Flooring</h4>
              <p className="text-sm text-muted-foreground">{result.recommendations.flooring}</p>
            </div>
            
            <div className="p-4 bg-sage-light/50 rounded-xl border border-sage/20">
              <h4 className="font-medium text-foreground mb-2">Wall Treatment</h4>
              <p className="text-sm text-muted-foreground">{result.recommendations.wallTreatment}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Model Metrics */}
      <div className="bg-card rounded-2xl p-6 shadow-soft">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-primary/10">
            <BarChart3 className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl text-foreground">
            {algorithmName} Performance Metrics
          </h3>
          <div className={`ml-auto flex items-center gap-2 px-3 py-1 rounded-full ${isRF ? 'bg-primary/10 text-primary' : 'bg-accent/20 text-accent'}`}>
            <AlgorithmIcon className="w-4 h-4" />
            <span className="text-sm font-medium">{isRF ? 'RF' : 'FCN'}</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Accuracy', value: result.metrics.accuracy, icon: Target },
            { label: 'Precision', value: result.metrics.precision, icon: Target },
            { label: 'Recall', value: result.metrics.recall, icon: Target },
            { label: 'F1 Score', value: result.metrics.f1Score, icon: Target }
          ].map((metric, idx) => (
            <div key={idx} className="text-center p-4 bg-secondary/50 rounded-xl">
              <div className="relative w-16 h-16 mx-auto mb-3">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="hsl(var(--secondary))"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="3"
                    strokeDasharray={`${metric.value * 100}, 100`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-foreground">
                  {(metric.value * 100).toFixed(0)}%
                </span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">{metric.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center p-3 bg-secondary/30 rounded-xl">
            <Clock className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
            <span className="text-xs text-muted-foreground block">Processing Time</span>
            <span className="font-semibold text-foreground">{(result.metrics.processingTime / 1000).toFixed(1)}s</span>
          </div>
          <div className="text-center p-3 bg-secondary/30 rounded-xl">
            <Lightbulb className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
            <span className="text-xs text-muted-foreground block">Creativity</span>
            <span className="font-semibold text-foreground">{(result.metrics.creativityScore * 100).toFixed(0)}%</span>
          </div>
          <div className="text-center p-3 bg-secondary/30 rounded-xl">
            <Zap className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
            <span className="text-xs text-muted-foreground block">Efficiency</span>
            <span className="font-semibold text-foreground">{(result.metrics.efficiencyScore * 100).toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
