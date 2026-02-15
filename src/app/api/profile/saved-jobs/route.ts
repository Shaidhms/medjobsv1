import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/profile/saved-jobs - Get user's saved jobs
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

        const savedJobs = await prisma.savedJob.findMany({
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
            orderBy: { savedAt: 'desc' },
        });

        return NextResponse.json({
            savedJobs: savedJobs.map(s => ({
                ...s.job,
                savedAt: s.savedAt,
            })),
        });
    } catch (error) {
        console.error('Saved jobs error:', error);
        return NextResponse.json({ error: 'Failed to fetch saved jobs' }, { status: 500 });
    }
}
