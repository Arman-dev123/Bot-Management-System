export interface AuthResponse {
  token: string;
  userId: string;
  name: string;
  email: string;
  expiresAt: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface Bot {
  id: string;
  botName: string;
  projectId: string;
  languageCode: string;
  createdDate: string;
  updatedDate: string;
}

export interface CreateBotRequest {
  botName: string;
  projectId: string;
  languageCode: string;
}

export interface ChatMessage {
  id?: string;
  botId: string;
  sender: 'user' | 'bot';
  message: string;
  timestamp: string;
}

export interface DashboardStats {
  totalBots: number;
  totalMessages: number;
  recentBots: Bot[];
}

export interface ApiError {
  message: string;
  details?: string;
  statusCode: number;
}
