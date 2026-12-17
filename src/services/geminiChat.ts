import { getToken } from 'firebase/app-check';
import { appCheck } from './firebase';

export interface GeminiChatHistoryEntry {
  role: 'user' | 'model';
  text: string;
}

export const requestGeminiReply = async (
  message: string,
  history: GeminiChatHistoryEntry[]
): Promise<string> => {
  if (!appCheck) {
    throw new Error('Firebase App Check is not configured');
  }

  const { token } = await getToken(appCheck);
  const response = await fetch('/api/gemini-chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Firebase-AppCheck': token
    },
    body: JSON.stringify({ message, history })
  });

  if (!response.ok) {
    throw new Error(`Gemini chat request failed with status ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (
    typeof payload !== 'object' ||
    payload === null ||
    !('text' in payload) ||
    typeof payload.text !== 'string' ||
    !payload.text.trim()
  ) {
    throw new Error('Gemini chat returned an invalid response');
  }

  return payload.text.trim();
};
