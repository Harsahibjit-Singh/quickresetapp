import { NextResponse } from 'next/server';
import model from '@/lib/gemini';
import dbConnect from '@/lib/db';
import ChatSession from '@/models/ChatSession';
import { verifyAuth } from '@/lib/auth'; // Ensure user is logged in

// 1. Safety Guard
const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'end it all', 'die', 'hurt myself', 
  'cutting', 'overdose', 'better off dead'
];

function checkCrisis(text) {
  const lowerText = text.toLowerCase();
  return CRISIS_KEYWORDS.some((keyword) => lowerText.includes(keyword));
}

export async function POST(req) {
  try {
    await dbConnect();
    
    // 2. Authentication Check
    let userId;
    try {
      const decoded = verifyAuth(req);
      userId = decoded.userId;
    } catch (err) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { message } = await req.json();

    // 3. Crisis Check
    if (checkCrisis(message)) {
      return NextResponse.json({
        reply: "I am hearing that you are in deep pain. I am an AI and cannot keep you safe. Please call 988 or reach out to a trusted friend right now.",
        isCrisis: true,
        suggestedAction: "emergency_contact"
      });
    }

    // 4. Get Conversation History (Memory)
    // We find the user's session and get the last 5 messages to send to Gemini
    let session = await ChatSession.findOne({ userId });
    
    // If no session exists, create one
    if (!session) {
      session = await ChatSession.create({ userId, messages: [] });
    }

    // Format history for Gemini SDK
    // Gemini expects: [{ role: "user", parts: [{ text: "..." }] }, ...]
    const history = session.messages.slice(-5).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    // 5. Start Chat with History
    const chat = model.startChat({
      history: history,
      generationConfig: {
        maxOutputTokens: 100, // Keep it short/fast
      },
    });

    // 6. System Instruction via Prompt Injection
    // (Gemini Flash sometimes ignores system instructions in history, so we append it to the message)
    const prompt = `
      [System: You are 'Quick Reset', a calm, grounding friend. Keep answers under 3 sentences. Focus on immediate relief. Do not be a therapist.]
      User: ${message}
    `;

    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    const aiReply = response.text();

    // 7. Save New Messages to DB
    session.messages.push({ role: 'user', text: message });
    session.messages.push({ role: 'model', text: aiReply });
    await session.save();

    return NextResponse.json({ 
      reply: aiReply, 
      isCrisis: false 
    });

  } catch (error) {
    console.error("Chat Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}