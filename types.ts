
export enum UserRole {
  HOST = 'HOST',
  RECEIVER = 'RECEIVER',
  IDLE = 'IDLE'
}

export interface PeerInfo {
  id: string;
  name: string;
  latency: number;
  status: 'connected' | 'reconnecting' | 'disconnected';
}

export interface GeminiAnalysisResult {
  summary: string;
  tags: string[];
  suggestions: string[];
}

export interface ConnectionConfig {
  hostIp: string;
  userName: string;
}
