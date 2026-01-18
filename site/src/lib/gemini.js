import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.GEMINI_API_KEY) {
  throw new Error('Missing GEMINI_API_KEY environment variable');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// We use 'gemini-1.5-flash' because it is optimized for speed and low latency
// which is critical for a panic attack app.
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export default model;