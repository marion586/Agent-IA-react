import OpenAI from 'openai';
import { OPENAI_API_KEY } from '../config';
import { AnalysisResult } from '../types';

const client = new OpenAI({
  apiKey: OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export const analyzeImage = async (imageData: string): Promise<AnalysisResult> => {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this image and extract any questions you can see in the text, then provide clear answers to each question. If there are no visible questions, create 3-5 relevant questions about what you see in the image and answer them. Format your response as JSON with this structure: {\"questions\": [{\"question\": \"...\", \"answer\": \"...\"}], \"summary\": \"Brief description of the image content\"}"
            },
            {
              type: "image_url",
              image_url: {
                url: imageData
              }
            }
          ]
        }
      ],
      max_tokens: 1000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Try to parse JSON response
    try {
      return JSON.parse(content);
    } catch {
      // Fallback if response isn't JSON
      return {
        questions: [{
          question: "What do you see in this image?",
          answer: content
        }],
        summary: "AI analysis of the uploaded image"
      };
    }
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw new Error('Failed to analyze image. Please try again.');
  }
};