import React, { useState, useCallback } from 'react';
import { Sparkles, RefreshCw, ArrowRight, GitCompare, TreeDeciduous, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImageUploader from '@/components/ImageUploader';
import AnalysisProgress from '@/components/AnalysisProgress';
import ResultsDisplay from '@/components/ResultsDisplay';
import AlgorithmComparison from '@/components/AlgorithmComparison';
import { AnalysisResult, FeatureExtractionStep, AlgorithmType, ComparisonResult } from '@/types/interior';
import { simulateAnalysis, getFeatureExtractionSteps, simulateComparison, getComparisonSteps } from '@/lib/interiorAnalyzer';

type AppState = 'upload' | 'analyzing' | 'results';
type AnalysisMode = 'single' | 'comparison';

const Index: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('upload');
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('comparison');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmType>('rf');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [steps, setSteps] = useState<FeatureExtractionStep[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [comparisonResult, setComparisonResult] = useState<ComparisonResult | null>(null);

  const handleImageSelect = useCallback((url: string) => {
    setImageUrl(url);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!imageUrl) return;
    
    setAppState('analyzing');
    
    if (analysisMode === 'comparison') {
      setSteps(getComparisonSteps());
      const comparison = await simulateComparison(imageUrl, (updatedSteps) => {
        setSteps([...updatedSteps]);
      });
      setComparisonResult(comparison);
    } else {
      setSteps(getFeatureExtractionSteps(selectedAlgorithm));
      const analysisResult = await simulateAnalysis(imageUrl, (updatedSteps) => {
        setSteps([...updatedSteps]);
      }, selectedAlgorithm);
      setResult(analysisResult);
    }
    
    setTimeout(() => {
      setAppState('results');
    }, 500);
  }, [imageUrl, analysisMode, selectedAlgorithm]);

  const handleReset = useCallback(() => {
    setAppState('upload');
    setImageUrl(null);
    setSteps([]);
    setResult(null);
    setComparisonResult(null);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-terracotta">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-display text-xl text-foreground">Interior AI</span>
              <span className="hidden md:inline text-sm text-muted-foreground ml-2">RF vs FCN Study</span>
            </div>
          </div>
          
          {appState === 'results' && (
            <Button variant="elegant" onClick={handleReset}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Analyze New Image
            </Button>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        {appState === 'upload' && (
          <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Research Project: Algorithm Comparison
            </span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
              Enhancing Creativity & Efficiency of AI on
              <span className="text-gradient-warm block mt-2">Interior Design Using RF vs FCN</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Compare Random Forest and Fully Convolutional Network algorithms for interior 
              design style classification, analyzing creativity, efficiency, and accuracy metrics.
            </p>
          </div>
        )}

        {/* Main Content Area */}
        <div className="max-w-5xl mx-auto">
          {appState === 'upload' && (
            <div className="space-y-8">
              {/* Analysis Mode Selection */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setAnalysisMode('comparison')}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
                    analysisMode === 'comparison'
                      ? 'border-primary bg-primary/5 shadow-soft'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <GitCompare className={`w-5 h-5 ${analysisMode === 'comparison' ? 'text-primary' : 'text-muted-foreground'}`} />
                  <div className="text-left">
                    <span className={`font-medium block ${analysisMode === 'comparison' ? 'text-primary' : 'text-foreground'}`}>
                      Compare RF vs FCN
                    </span>
                    <span className="text-sm text-muted-foreground">Side-by-side analysis</span>
                  </div>
                </button>

                <button
                  onClick={() => setAnalysisMode('single')}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
                    analysisMode === 'single'
                      ? 'border-primary bg-primary/5 shadow-soft'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <Sparkles className={`w-5 h-5 ${analysisMode === 'single' ? 'text-primary' : 'text-muted-foreground'}`} />
                  <div className="text-left">
                    <span className={`font-medium block ${analysisMode === 'single' ? 'text-primary' : 'text-foreground'}`}>
                      Single Algorithm
                    </span>
                    <span className="text-sm text-muted-foreground">Detailed analysis</span>
                  </div>
                </button>
              </div>

              {/* Algorithm Selection for Single Mode */}
              {analysisMode === 'single' && (
                <div className="flex gap-4 justify-center animate-fade-in">
                  <button
                    onClick={() => setSelectedAlgorithm('rf')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                      selectedAlgorithm === 'rf'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-card text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <TreeDeciduous className="w-4 h-4" />
                    Random Forest
                  </button>
                  <button
                    onClick={() => setSelectedAlgorithm('fcn')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                      selectedAlgorithm === 'fcn'
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border bg-card text-muted-foreground hover:border-accent/50'
                    }`}
                  >
                    <Network className="w-4 h-4" />
                    FCN
                  </button>
                </div>
              )}

              <ImageUploader 
                onImageSelect={handleImageSelect}
                disabled={false}
              />
              
              {imageUrl && (
                <div className="flex justify-center animate-slide-up">
                  <Button 
                    variant="hero" 
                    size="xl" 
                    onClick={handleAnalyze}
                    className="group"
                  >
                    {analysisMode === 'comparison' ? (
                      <>
                        <GitCompare className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                        Compare Algorithms
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                        Analyze with {selectedAlgorithm === 'rf' ? 'Random Forest' : 'FCN'}
                      </>
                    )}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              )}
            </div>
          )}

          {appState === 'analyzing' && (
            <div className="space-y-8">
              {imageUrl && (
                <div className="relative overflow-hidden rounded-2xl shadow-elevated max-w-md mx-auto">
                  <img 
                    src={imageUrl} 
                    alt="Analyzing" 
                    className="w-full h-64 object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    <span className="text-sm text-primary-foreground/90 font-medium">
                      {analysisMode === 'comparison' 
                        ? 'Running RF and FCN comparison...' 
                        : `Analyzing with ${selectedAlgorithm === 'rf' ? 'Random Forest' : 'FCN'}...`}
                    </span>
                  </div>
                </div>
              )}
              <AnalysisProgress steps={steps} />
            </div>
          )}

          {appState === 'results' && imageUrl && (
            analysisMode === 'comparison' && comparisonResult ? (
              <AlgorithmComparison comparison={comparisonResult} imageUrl={imageUrl} />
            ) : result ? (
              <ResultsDisplay result={result} imageUrl={imageUrl} />
            ) : null
          )}
        </div>

        {/* Features Section (only on upload page) */}
        {appState === 'upload' && (
          <div className="max-w-5xl mx-auto mt-24">
            <h2 className="font-display text-2xl text-center text-foreground mb-4">
              Research Methodology
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              This study compares two machine learning approaches for interior design classification
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: TreeDeciduous,
                  title: 'Random Forest (RF)',
                  description: 'Ensemble of 100 decision trees using extracted features: color histograms, edge detection, texture analysis (GLCM), and spatial features.',
                  pros: ['Fast inference', 'Interpretable', 'Low compute']
                },
                {
                  icon: Network,
                  title: 'Fully Convolutional Network (FCN)',
                  description: 'Deep learning architecture with convolutional layers for hierarchical feature learning directly from pixel data.',
                  pros: ['High accuracy', 'Learned features', 'Creative output']
                }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="relative p-6 bg-card rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-xl ${idx === 0 ? 'bg-primary/10' : 'bg-accent/20'}`}>
                      <item.icon className={`w-5 h-5 ${idx === 0 ? 'text-primary' : 'text-accent'}`} />
                    </div>
                    <h3 className="font-display text-xl text-foreground">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.pros.map((pro, proIdx) => (
                      <span 
                        key={proIdx}
                        className={`px-3 py-1 text-xs rounded-full ${idx === 0 ? 'bg-primary/10 text-primary' : 'bg-accent/20 text-accent'}`}
                      >
                        {pro}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Evaluation metrics info */}
            <div className="mt-12 p-6 bg-card rounded-2xl shadow-soft">
              <h3 className="font-display text-lg text-foreground mb-4 text-center">Evaluation Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {[
                  { label: 'Accuracy', desc: 'Overall correct predictions' },
                  { label: 'Precision', desc: 'True positives / predicted positives' },
                  { label: 'Recall', desc: 'True positives / actual positives' },
                  { label: 'F1 Score', desc: 'Harmonic mean of precision & recall' },
                  { label: 'Creativity', desc: 'Recommendation diversity index' },
                  { label: 'Efficiency', desc: 'Processing speed & resources' },
                  { label: 'Confidence', desc: 'Model prediction certainty' },
                  { label: 'Processing Time', desc: 'End-to-end inference speed' }
                ].map((metric, idx) => (
                  <div key={idx} className="p-3">
                    <span className="font-medium text-foreground block">{metric.label}</span>
                    <span className="text-xs text-muted-foreground">{metric.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-24 py-8 bg-card/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="font-medium text-foreground mb-1">
            Enhancing Creativity and Efficiency of AI on Interior Design
          </p>
          <p>Using Random Forest Algorithm in Comparison with FCN</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
