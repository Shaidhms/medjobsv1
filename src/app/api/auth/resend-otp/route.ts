import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { generateOTP } from '@/lib/auth';
import { sendOTPEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId } = body;

        if (!userId) {
            return NextResponse.json(
                { error: 'User ID is required' },
                { status: 400 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        if (user.emailVerified) {
            return NextResponse.json(
                { error: 'Email already verified' },
                { status: 400 }
            );
        }

        // Generate new OTP
        const otpCode = generateOTP();
        const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        await prisma.user.update({
            where: { id: userId },
            data: {
                otpCode,
                otpExpiresAt,
            },
        });

        // Send OTP email
        const emailResult = await sendOTPEmail(user.email, otpCode);
        if (!emailResult.success) {
            console.log(`New OTP for ${user.email}: ${otpCode}`); // Fallback to console
        }

        return NextResponse.json({
            success: true,
            message: 'OTP resent successfully',
        });

    } catch (error) {
        console.error('Resend OTP error:', error);
        return NextResponse.json(
            { error: 'Failed to resend OTP. Please try again.' },
            { status: 500 }
        );
    }
}
