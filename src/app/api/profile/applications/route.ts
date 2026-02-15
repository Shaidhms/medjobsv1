import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/profile/applications - Get user's job applications
export async function GET(request: NextRequest) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'JOB_SEEKER') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const profile = await prisma.jobSeekerProfile.findUnique({
            where: { userId: payload.userId },
        });

        if (!profile) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        const applications = await prisma.application.findMany({
            where: { jobSeekerId: profile.id },
            include: {
                job: {
                    include: {
                        employer: {
                            select: {
                                id: true,
                                organizationName: true,
                                logoUrl: true,
                                district: true,
                                state: true,
                                verified: true,
                            },
                        },
                    },
                },
            },
            orderBy: { appliedAt: 'desc' },
        });

        return NextResponse.json({
            applications: applications.map(app => ({
                id: app.id,
                status: app.status,
                appliedAt: app.appliedAt,
                coverLetter: app.coverLetter,
                job: app.job,
            })),
        });
    } catch (error) {
        console.error('Applications error:', error);
        return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
    }
}
