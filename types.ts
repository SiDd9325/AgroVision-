export interface Disease {
  name: string;
  imageUrl: string;
  description: string;
  prevention: string[];
  treatment: string[];
}

export interface Prediction {
  disease: string;
  confidence: number;
  details?: Disease;
}
