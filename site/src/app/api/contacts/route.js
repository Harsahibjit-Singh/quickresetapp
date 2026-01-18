import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { verifyAuth } from '@/lib/auth';

// GET: List all contacts
export async function GET(req) {
  try {
    await dbConnect();
    const { userId } = verifyAuth(req);

    const user = await User.findById(userId).select('emergencyContacts');
    return NextResponse.json({ contacts: user.emergencyContacts });
  } catch (error) {
    return NextResponse.json({ message: "Error fetching contacts" }, { status: 500 });
  }
}

// POST: Add a new contact
export async function POST(req) {
  try {
    await dbConnect();
    const { userId } = verifyAuth(req);
    const { name, phone } = await req.json();

    const user = await User.findByIdAndUpdate(
      userId,
      { $push: { emergencyContacts: { name, phone } } },
      { new: true } // Return updated doc
    );

    return NextResponse.json({ contacts: user.emergencyContacts });
  } catch (error) {
    return NextResponse.json({ message: "Error adding contact" }, { status: 500 });
  }
}