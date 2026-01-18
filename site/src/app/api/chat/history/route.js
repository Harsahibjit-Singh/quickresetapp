import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import ChatSession from '@/models/ChatSession';
import { verifyAuth } from '@/lib/auth';

export async function GET(req) {
  try {
    await dbConnect();

    // 1. Auth Check
    let userId;
    try {
      const decoded = verifyAuth(req);
      userId = decoded.userId;
    } catch (err) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // 2. Fetch Session
    const session = await ChatSession.findOne({ userId });

    if (!session) {
      return NextResponse.json({ messages: [] });
    }

    // 3. Return Messages
    // We return them exactly as stored so the Frontend can map over them easily
    return NextResponse.json({ 
      messages: session.messages 
    });

  } catch (error) {
    console.error("History Error:", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}