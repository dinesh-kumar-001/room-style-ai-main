export type DesignStyle = 
  | 'modern'
  | 'minimalist'
  | 'traditional'
  | 'contemporary'
  | 'scandinavian'
  | 'industrial'
  | 'bohemian'
  | 'coastal';

export type AlgorithmType = 'rf' | 'fcn';

export interface ColorScheme {
  name: string;
  colors: string[];
  description: string;
}

export interface FurnitureRecommendation {
  type: string;
  style: string;
  placement: string;
  material: string;
}

export interface LightingRecommendation {
  type: string;
  style: string;
  placement: string;
  intensity: string;
}

export interface DecorRecommendation {
  category: string;
  items: string[];
  placement: string;
}

export interface AlgorithmMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  processingTime: number; // in milliseconds
  creativityScore: number; // 0-1 scale measuring recommendation diversity
  efficiencyScore: number; // 0-1 scale measuring resource usage
}

export interface AlgorithmComparison {
  rf: AlgorithmMetrics;
  fcn: AlgorithmMetrics;
}

export interface AnalysisResult {
  designStyle: DesignStyle;
  confidence: number;
  algorithm: AlgorithmType;
  features: {
    dominantColors: string[];
    roomType: string;
    lightingQuality: string;
    spaceUtilization: string;
    furniturePresent: string[];
  };
  recommendations: {
    colorSchemes: ColorScheme[];
    furniture: FurnitureRecommendation[];
    lighting: LightingRecommendation[];
    decor: DecorRecommendation[];
    flooring: string;
    wallTreatment: string;
  };
  metrics: AlgorithmMetrics;
}

export interface ComparisonResult {
  rfResult: AnalysisResult;
  fcnResult: AnalysisResult;
  comparison: AlgorithmComparison;
  winner: {
    creativity: AlgorithmType;
    efficiency: AlgorithmType;
    accuracy: AlgorithmType;
    overall: AlgorithmType;
  };
}

export interface FeatureExtractionStep {
  name: string;
  description: string;
  status: 'pending' | 'processing' | 'complete';
  value?: string;
  algorithm?: AlgorithmType;
}
