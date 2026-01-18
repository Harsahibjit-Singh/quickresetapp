import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import MoodLog from '@/models/MoodLog';
import { verifyAuth } from '@/lib/auth';

// POST: Save a new mood log
export async function POST(req) {
  try {
    await dbConnect();
    // 1. Auth Check
    const { userId } = verifyAuth(req);

    const { emotion, severity, trigger } = await req.json();

    const newLog = await MoodLog.create({
      userId,
      emotion,
      severity,
      trigger
    });

    return NextResponse.json({ success: true, logId: newLog._id });
  } catch (error) {
    return NextResponse.json({ message: "Error saving mood" }, { status: 500 });
  }
}

// GET: Fetch user's history (Last 20 logs)
export async function GET(req) {
  try {
    await dbConnect();
    const { userId } = verifyAuth(req);

    const logs = await MoodLog.find({ userId })
      .sort({ createdAt: -1 }) // Newest first
      .limit(20);

    return NextResponse.json({ logs });
  } catch (error) {
    return NextResponse.json({ message: "Error fetching history" }, { status: 500 });
  }
}