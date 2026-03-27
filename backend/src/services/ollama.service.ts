import axios from 'axios';

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const DEFAULT_MODEL = process.env.OLLAMA_MODEL || 'llama3.1'; // Can be tweaked based on local hardware

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export const chatWithAgent = async (model: string = DEFAULT_MODEL, messages: ChatMessage[]): Promise<string> => {
  try {
    const response = await axios.post(`${OLLAMA_URL}/api/chat`, {
      model,
      messages,
      stream: false
    });
    
    return response.data.message.content;
  } catch (error) {
    console.error('Error communicating with Ollama:', error);
    throw new Error('Failed to connect to the Sanctuary Telemetry (Ollama Backend). Ensure Ollama is running.');
  }
};
