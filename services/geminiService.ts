import { GoogleGenAI, Type, Schema } from '@google/genai';
import { Category, TriviaQuestion } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing in environment variables.");
    // Fallback or error handling - in this strict prompt env, we assume it exists or app breaks gracefully.
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

// Define the response schema for strict JSON typing
const questionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "The trivia question text.",
    },
    answer: {
      type: Type.STRING,
      description: "The correct answer to the question.",
    },
    hint: {
      type: Type.STRING,
      description: "A helpful hint that doesn't give away the answer completely.",
    },
    difficulty: {
      type: Type.STRING,
      enum: ["Easy", "Medium", "Hard"],
      description: "The difficulty level of the question.",
    },
    category: {
      type: Type.STRING,
      description: "The specific sub-topic or category of the question.",
    }
  },
  required: ["question", "answer", "hint", "difficulty", "category"],
};

export const fetchTriviaQuestion = async (
  category: Category,
  history: string[]
): Promise<TriviaQuestion> => {
  const ai = getClient();
  
  const categoryPrompt = category === Category.MIXED 
    ? "general knowledge, pop culture, science, history, or movies" 
    : category;

  // We pass a small sample of history to avoid repeats, but not the whole list to save tokens
  const recentHistory = history.slice(-20).join(" | ");

  const prompt = `
    Generate a challenging and interesting trivia question about ${categoryPrompt}.
    Ensure the question is not one of these: ${recentHistory}.
    The answer should be concise.
    The hint should be helpful but obscure enough to require thought.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: questionSchema,
        temperature: 1.1, // Higher temperature for more variety
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text) as TriviaQuestion;
    return data;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback question if API fails
    return {
      question: "Which planet is known as the Red Planet?",
      answer: "Mars",
      hint: "It's the fourth planet from the Sun.",
      category: "Science",
      difficulty: "Easy"
    };
  }
};
