import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import MoodLog from '@/models/MoodLog';
import { verifyAuth } from '@/lib/auth';

export async function PATCH(req, { params }) {
  try {
    await dbConnect();
    const { userId } = verifyAuth(req);
    const { id } = params; // The log ID from the URL

    const { wasResetHelpful, techniqueUsed } = await req.json();

    // Update log only if it belongs to this user
    const updatedLog = await MoodLog.findOneAndUpdate(
      { _id: id, userId }, 
      { wasResetHelpful, techniqueUsed },
      { new: true }
    );

    if (!updatedLog) {
      return NextResponse.json({ message: "Log not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, log: updatedLog });
  } catch (error) {
    return NextResponse.json({ message: "Error updating log" }, { status: 500 });
  }
}