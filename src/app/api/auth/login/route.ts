import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { verifyPassword, generateToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password } = body;

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email and password are required' },
                { status: 400 }
            );
        }

        // Find user
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
            include: {
                jobSeekerProfile: true,
                employerProfile: true,
            },
        });

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        // Verify password
        const isValid = await verifyPassword(password, user.passwordHash);
        if (!isValid) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        // Check if email is verified
        if (!user.emailVerified) {
            return NextResponse.json(
                {
                    error: 'Please verify your email before logging in',
                    requiresVerification: true,
                    userId: user.id,
                },
                { status: 403 }
            );
        }

        // Generate token
        const token = generateToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        // Set cookie
        await setAuthCookie(token);

        // Prepare response based on user role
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
        } else if (user.role === 'ADMIN') {
            profile = { role: 'ADMIN' };
        }

        return NextResponse.json({
            success: true,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                emailVerified: !!user.emailVerified,
                profile,
            },
        });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Login failed. Please try again.' },
            { status: 500 }
        );
    }
}
