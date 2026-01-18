import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { verifyAuth } from '@/lib/auth';

export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const { userId } = verifyAuth(req);
    const contactId = params.id; // The specific contact's ID

    await User.findByIdAndUpdate(
      userId,
      { $pull: { emergencyContacts: { _id: contactId } } }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ message: "Error deleting contact" }, { status: 500 });
  }
}