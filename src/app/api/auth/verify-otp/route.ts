import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { generateToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userId, otp } = body;

        if (!userId || !otp) {
            return NextResponse.json(
                { error: 'User ID and OTP are required' },
                { status: 400 }
            );
        }

        // Find user
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                jobSeekerProfile: true,
                employerProfile: true,
            },
        });

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // Check if already verified
        if (user.emailVerified) {
            return NextResponse.json(
                { error: 'Email already verified' },
                { status: 400 }
            );
        }

        // Verify OTP
        if (!user.otpCode || user.otpCode !== otp) {
            return NextResponse.json(
                { error: 'Invalid OTP' },
                { status: 401 }
            );
        }

        // Check if OTP is expired
        if (!user.otpExpiresAt || new Date() > user.otpExpiresAt) {
            return NextResponse.json(
                { error: 'OTP has expired. Please request a new one.' },
                { status: 401 }
            );
        }

        // Mark email as verified
        await prisma.user.update({
            where: { id: userId },
            data: {
                emailVerified: new Date(),
                otpCode: null,
                otpExpiresAt: null,
            },
        });

        // Generate token and auto-login
        const token = generateToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        await setAuthCookie(token);

        // Prepare profile response
        let profile = null;
        if (user.role === 'JOB_SEEKER' && user.jobSeekerProfile) {
            profile = {
                id: user.jobSeekerProfile.id,
                fullName: user.jobSeekerProfile.fullName,
                phone: user.jobSeekerProfile.phone,
                photoUrl: user.jobSeekerProfile.photoUrl,
                category: user.jobSeekerProfile.category,
                qualification: user.jobSeekerProfile.qualification,
            };
        } else if (user.role === 'EMPLOYER' && user.employerProfile) {
            profile = {
                id: user.employerProfile.id,
                organizationName: user.employerProfile.organizationName,
                logoUrl: user.employerProfile.logoUrl,
                category: user.employerProfile.category,
                verified: user.employerProfile.verified,
            };
        }

        return NextResponse.json({
            success: true,
            message: 'Email verified successfully',
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                emailVerified: true,
                profile,
            },
        });

    } catch (error) {
        console.error('OTP verification error:', error);
        return NextResponse.json(
            { error: 'Verification failed. Please try again.' },
            { status: 500 }
        );
    }
}
