import React from 'react';
import { ComparisonResult, AlgorithmType } from '@/types/interior';
import { styleDescriptions } from '@/lib/interiorAnalyzer';
import { BarChart3, Zap, Lightbulb, Trophy, Clock, Target, TreeDeciduous, Network } from 'lucide-react';

interface AlgorithmComparisonProps {
  comparison: ComparisonResult;
  imageUrl: string;
}

const AlgorithmComparison: React.FC<AlgorithmComparisonProps> = ({ comparison, imageUrl }) => {
  const { rfResult, fcnResult, winner } = comparison;

  const getAlgorithmLabel = (algo: AlgorithmType) => algo === 'rf' ? 'Random Forest' : 'FCN';
  const getAlgorithmIcon = (algo: AlgorithmType) => algo === 'rf' ? TreeDeciduous : Network;

  const MetricBar = ({ label, rfValue, fcnValue, unit = '%', higherBetter = true }: {
    label: string;
    rfValue: number;
    fcnValue: number;
    unit?: string;
    higherBetter?: boolean;
  }) => {
    const rfWins = higherBetter ? rfValue > fcnValue : rfValue < fcnValue;
    const displayRf = unit === '%' ? (rfValue * 100).toFixed(1) : rfValue.toFixed(0);
    const displayFcn = unit === '%' ? (fcnValue * 100).toFixed(1) : fcnValue.toFixed(0);

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{label}</span>
          <div className="flex gap-4">
            <span className={`font-medium ${rfWins ? 'text-primary' : 'text-muted-foreground'}`}>
              RF: {displayRf}{unit}
            </span>
            <span className={`font-medium ${!rfWins ? 'text-accent' : 'text-muted-foreground'}`}>
              FCN: {displayFcn}{unit}
            </span>
          </div>
        </div>
        <div className="flex gap-2 h-3">
          <div className="flex-1 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${rfWins ? 'bg-primary' : 'bg-primary/50'}`}
              style={{ width: `${Math.min(rfValue * 100, 100)}%` }}
            />
          </div>
          <div className="flex-1 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${!rfWins ? 'bg-accent' : 'bg-accent/50'}`}
              style={{ width: `${Math.min(fcnValue * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with image */}
      <div className="relative overflow-hidden rounded-3xl bg-card shadow-elevated">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative p-8 md:p-12">
          <div className="flex flex-col lg:flex-row gap-8">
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

            <div className="lg:w-2/3 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary uppercase tracking-wider mb-4">
                <BarChart3 className="w-4 h-4" />
                Algorithm Comparison Study
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                RF vs FCN Performance Analysis
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Comparing creativity and efficiency of Random Forest and Fully Convolutional Network 
                algorithms for interior design style classification and recommendation generation.
              </p>
              
              {/* Winner badge */}
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-brass-light/30 to-transparent rounded-xl border border-brass/20">
                <Trophy className="w-6 h-6 text-brass" />
                <div>
                  <span className="text-sm text-muted-foreground">Overall Winner:</span>
                  <span className="ml-2 font-display text-lg text-foreground">
                    {getAlgorithmLabel(winner.overall)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-side style detection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[
          { result: rfResult, type: 'rf' as AlgorithmType, color: 'primary' },
          { result: fcnResult, type: 'fcn' as AlgorithmType, color: 'accent' }
        ].map(({ result, type, color }) => {
          const Icon = getAlgorithmIcon(type);
          const styleTitle = result.designStyle.charAt(0).toUpperCase() + result.designStyle.slice(1);
          
          return (
            <div key={type} className={`bg-card rounded-2xl p-6 shadow-soft border-2 ${winner.overall === type ? 'border-brass/30' : 'border-transparent'}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-xl bg-${color}/10`}>
                  <Icon className={`w-5 h-5 text-${color}`} />
                </div>
                <div>
                  <h3 className="font-display text-xl text-foreground">{getAlgorithmLabel(type)}</h3>
                  <p className="text-sm text-muted-foreground">
                    {type === 'rf' ? 'Ensemble Decision Trees' : 'Deep Neural Network'}
                  </p>
                </div>
                {winner.overall === type && (
                  <Trophy className="w-5 h-5 text-brass ml-auto" />
                )}
              </div>
              
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-muted-foreground">Detected Style:</span>
                  <h4 className="font-display text-2xl text-foreground">{styleTitle}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {styleDescriptions[result.designStyle]}
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">Confidence:</span>
                  <div className="flex-grow h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-${color} to-${color}/70 rounded-full transition-all duration-1000`}
                      style={{ width: `${result.confidence * 100}%` }}
                    />
                  </div>
                  <span className={`text-lg font-semibold text-${color}`}>
                    {(result.confidence * 100).toFixed(1)}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
                  <div className="text-center p-3 bg-secondary/50 rounded-xl">
                    <Clock className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground block">Processing</span>
                    <span className="font-semibold text-foreground">
                      {(result.metrics.processingTime / 1000).toFixed(1)}s
                    </span>
                  </div>
                  <div className="text-center p-3 bg-secondary/50 rounded-xl">
                    <Target className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground block">F1 Score</span>
                    <span className="font-semibold text-foreground">
                      {(result.metrics.f1Score * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed metrics comparison */}
      <div className="bg-card rounded-2xl p-6 shadow-soft">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-primary/10">
            <BarChart3 className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl text-foreground">Performance Metrics Comparison</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Classification Metrics</h4>
            <MetricBar label="Accuracy" rfValue={comparison.comparison.rf.accuracy} fcnValue={comparison.comparison.fcn.accuracy} />
            <MetricBar label="Precision" rfValue={comparison.comparison.rf.precision} fcnValue={comparison.comparison.fcn.precision} />
            <MetricBar label="Recall" rfValue={comparison.comparison.rf.recall} fcnValue={comparison.comparison.fcn.recall} />
            <MetricBar label="F1 Score" rfValue={comparison.comparison.rf.f1Score} fcnValue={comparison.comparison.fcn.f1Score} />
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Creativity & Efficiency</h4>
            <MetricBar label="Creativity Score" rfValue={comparison.comparison.rf.creativityScore} fcnValue={comparison.comparison.fcn.creativityScore} />
            <MetricBar label="Efficiency Score" rfValue={comparison.comparison.rf.efficiencyScore} fcnValue={comparison.comparison.fcn.efficiencyScore} />
            <MetricBar 
              label="Processing Time" 
              rfValue={comparison.comparison.rf.processingTime} 
              fcnValue={comparison.comparison.fcn.processingTime} 
              unit="ms"
              higherBetter={false}
            />
          </div>
        </div>
      </div>

      {/* Winner categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { category: 'Accuracy', winner: winner.accuracy, icon: Target, desc: 'Higher classification accuracy' },
          { category: 'Creativity', winner: winner.creativity, icon: Lightbulb, desc: 'More diverse recommendations' },
          { category: 'Efficiency', winner: winner.efficiency, icon: Zap, desc: 'Faster processing time' },
          { category: 'Overall', winner: winner.overall, icon: Trophy, desc: 'Best combined performance' }
        ].map(({ category, winner: categoryWinner, icon: Icon, desc }) => {
          const WinnerIcon = getAlgorithmIcon(categoryWinner);
          return (
            <div key={category} className="bg-card rounded-xl p-4 shadow-soft text-center">
              <Icon className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
              <h4 className="font-medium text-foreground mb-1">{category}</h4>
              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm ${categoryWinner === 'rf' ? 'bg-primary/10 text-primary' : 'bg-accent/20 text-accent'}`}>
                <WinnerIcon className="w-3 h-3" />
                {getAlgorithmLabel(categoryWinner)}
              </div>
              <p className="text-xs text-muted-foreground mt-2">{desc}</p>
            </div>
          );
        })}
      </div>

      {/* Research insights */}
      <div className="bg-gradient-to-br from-card to-secondary/30 rounded-2xl p-6 shadow-soft">
        <h3 className="font-display text-xl text-foreground mb-4">Research Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-3">
            <h4 className="font-medium text-primary flex items-center gap-2">
              <TreeDeciduous className="w-4 h-4" />
              Random Forest Strengths
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Faster inference time ({(comparison.comparison.rf.processingTime / 1000).toFixed(1)}s vs {(comparison.comparison.fcn.processingTime / 1000).toFixed(1)}s)</li>
              <li>• Lower computational resource requirements</li>
              <li>• Better interpretability of feature importance</li>
              <li>• Robust to overfitting with proper ensemble size</li>
              <li>• Efficient for real-time applications</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-medium text-accent flex items-center gap-2">
              <Network className="w-4 h-4" />
              FCN Strengths
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Higher classification accuracy ({(comparison.comparison.fcn.accuracy * 100).toFixed(1)}% vs {(comparison.comparison.rf.accuracy * 100).toFixed(1)}%)</li>
              <li>• Captures complex spatial hierarchies</li>
              <li>• Better feature learning from raw pixels</li>
              <li>• More creative and diverse recommendations</li>
              <li>• Scales well with more training data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmComparison;
