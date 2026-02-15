import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { isValidEmail } from '@/lib/auth';
import { sendPasswordResetEmail } from '@/lib/email';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email || !isValidEmail(email)) {
            return NextResponse.json(
                { error: 'Please provide a valid email address' },
                { status: 400 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
            include: {
                employerProfile: { select: { contactPerson: true } },
                jobSeekerProfile: { select: { fullName: true } },
            },
        });

        // Always return success to prevent email enumeration
        if (!user) {
            return NextResponse.json({
                success: true,
                message: 'If an account with that email exists, we have sent a password reset link.',
            });
        }

        const resetToken = crypto.randomUUID();
        const resetTokenExp = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

        await prisma.user.update({
            where: { id: user.id },
            data: { resetToken, resetTokenExp },
        });

        const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
        const resetLink = `${appUrl}/reset-password?token=${resetToken}`;
        const name = user.employerProfile?.contactPerson || user.jobSeekerProfile?.fullName;

        await sendPasswordResetEmail(email, resetLink, name || undefined);

        return NextResponse.json({
            success: true,
            message: 'If an account with that email exists, we have sent a password reset link.',
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        return NextResponse.json(
            { error: 'Something went wrong. Please try again.' },
            { status: 500 }
        );
    }
}
