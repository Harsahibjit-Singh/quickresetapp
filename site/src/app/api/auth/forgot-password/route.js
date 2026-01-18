import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import sendEmail from '@/lib/nodemailer';

export async function POST(req) {
  try {
    await dbConnect();
    const { email } = await req.json();

    // 1. Find User
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "Email not sent" }, { status: 404 });
    }

    // 2. Generate Reset Token
    // We create a random hex string
    const resetToken = crypto.randomBytes(20).toString('hex');

    // 3. Hash token and save to DB
    // We hash it so even if your DB is hacked, the tokens are safe
    user.resetPasswordToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    // Set expiration to 10 minutes from now
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; 

    await user.save();

    // 4. Create Reset URL
    // Point this to your FRONTEND page
    const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    const message = `
      <h1>Password Reset Request</h1>
      <p>You requested a password reset for Quick Reset.</p>
      <p>Please click the link below to set a new password:</p>
      <a href="${resetUrl}" clicktracking=off>${resetUrl}</a>
      <p>This link expires in 10 minutes.</p>
    `;

    try {
      await sendEmail({
        email: user.email,
        subject: 'Password Reset Token',
        message
      });

      return NextResponse.json({ success: true, data: "Email sent" });
    } catch (err) {
      // If email fails, clear the fields so user can try again
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save();

      return NextResponse.json({ message: "Email could not be sent" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}