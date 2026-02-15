import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/employer/jobs - Get employer's posted jobs
export async function GET(request: NextRequest) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'EMPLOYER') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const profile = await prisma.employerProfile.findUnique({
            where: { userId: payload.userId },
        });

        if (!profile) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        const jobs = await prisma.job.findMany({
            where: { employerId: profile.id },
            include: {
                _count: {
                    select: { applications: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json({ jobs });
    } catch (error) {
        console.error('Employer jobs error:', error);
        return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
    }
}
