
export interface ClientData {
  fullName: string;
  cpf: string;
  birthDate: string;
  whatsapp: string;
  city: string;
  serviceType: string;
  category: string;
}

export interface SimulationResult {
  approved: boolean;
  score: number;
  recommendedLimit: number;
  analysis: string;
  riskLevel: 'Baixo' | 'Médio' | 'Alto';
  suggestions: string[];
  imageUrl?: string;
}

export enum Step {
  FORM = 0,
  PROCESSING = 1,
  RESULT = 2,
  DOC_UPLOAD = 3,
  RENACH_ISSUANCE = 4,
  VIEW_RENACH = 5,
  CNH_PREVIEW = 6,
  LOADING_FINAL = 7,
  GLITCH_ERROR = 8,
  TAX_GUIDE = 9,
  PIX_PAYMENT = 10,
  PROOF_UPLOAD = 11,
  FINAL_CONFIRMATION = 12
}
