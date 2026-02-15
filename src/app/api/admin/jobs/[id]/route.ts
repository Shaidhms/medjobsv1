import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'ADMIN') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const { id } = await params;

        const job = await prisma.job.findUnique({
            where: { id },
            include: {
                employer: {
                    select: {
                        id: true,
                        organizationName: true,
                        logoUrl: true,
                        category: true,
                        district: true,
                        state: true,
                        verified: true,
                    },
                },
                applications: {
                    include: {
                        jobSeeker: {
                            select: {
                                id: true,
                                fullName: true,
                                photoUrl: true,
                                category: true,
                                qualification: true,
                                yearsExperience: true,
                                district: true,
                                state: true,
                            },
                        },
                    },
                    orderBy: { appliedAt: 'desc' },
                },
                _count: { select: { applications: true, savedBy: true } },
            },
        });

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        return NextResponse.json({ job });
    } catch (error) {
        console.error('Admin job detail error:', error);
        return NextResponse.json({ error: 'Failed to fetch job' }, { status: 500 });
    }
}
