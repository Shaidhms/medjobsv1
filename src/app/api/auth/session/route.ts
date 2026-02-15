import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

export async function GET() {
    try {
        const token = await getAuthCookie();

        if (!token) {
            return NextResponse.json(
                { user: null },
                { status: 401 }
            );
        }

        const payload = verifyToken(token);
        if (!payload) {
            return NextResponse.json(
                { user: null },
                { status: 401 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { id: payload.userId },
            include: {
                jobSeekerProfile: true,
                employerProfile: true,
            },
        });

        if (!user) {
            return NextResponse.json(
                { user: null },
                { status: 401 }
            );
        }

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
        } else if (user.role === 'ADMIN') {
            profile = { role: 'ADMIN' };
        }

        return NextResponse.json({
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                emailVerified: !!user.emailVerified,
                profile,
            },
        });

    } catch (error) {
        console.error('Session error:', error);
        return NextResponse.json(
            { user: null },
            { status: 401 }
        );
    }
}
