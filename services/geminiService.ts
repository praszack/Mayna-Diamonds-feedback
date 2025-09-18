import { GoogleGenerativeAI } from "@google/generative-ai";
import type { FeedbackData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const genAI = new GoogleGenerativeAI(API_KEY || '');

const constructFeedbackSummary = (data: FeedbackData): string => {
  let summary = `The customer rated their experience ${data.rating} out of 5 stars.`;
  if (data.purchase) {
    switch (data.purchase) {
      case 'Yes':
        summary += ' They made a purchase.';
        break;
      case 'No':
        summary += ' They did not make a purchase today.';
        break;
      case 'Considering':
        summary += ' They are considering a purchase.';
        break;
    }
  }
  if (data.reason && data.reason.length > 0) {
    summary += ` They mentioned that the following stood out: ${data.reason.join(', ')}.`;
  }
  if (data.jewelTypes && data.jewelTypes.length > 0) {
    summary += ` They are considering these types of jewels: ${data.jewelTypes.join(', ')}.`;
  }
  return summary;
};

export const generateThankYouNote = async (feedbackData: FeedbackData): Promise<string> => {
  if (!API_KEY) {
    return "Thank you for sharing your experience with us. We value your feedback and look forward to serving you again.";
  }
  
  const feedbackSummary = constructFeedbackSummary(feedbackData);
  const prompt = `A customer at our luxury jewelry store, MAYNA DIAMONDS, left the following feedback: "${feedbackSummary}". Write a short (2-3 sentences), elegant, and heartfelt thank-you note to them, reflecting the luxury and craftsmanship of our brand. Do not use markdown.`;

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const response = await model.generateContent(prompt);
    return response.response.text();
  } catch (error) {
    console.error("Error generating thank you note:", error);
    // Provide a graceful fallback message
    return "Thank you for your thoughtful feedback. It means the world to us and helps us continue to provide exceptional experiences.";
  }
};