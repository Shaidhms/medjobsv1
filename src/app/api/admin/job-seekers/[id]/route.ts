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

        const jobSeeker = await prisma.jobSeekerProfile.findUnique({
            where: { id },
            include: {
                user: { select: { email: true, createdAt: true, emailVerified: true } },
                applications: {
                    include: {
                        job: {
                            include: {
                                employer: { select: { organizationName: true, logoUrl: true } },
                            },
                        },
                    },
                    orderBy: { appliedAt: 'desc' },
                },
            },
        });

        if (!jobSeeker) {
            return NextResponse.json({ error: 'Job seeker not found' }, { status: 404 });
        }

        return NextResponse.json({ jobSeeker });
    } catch (error) {
        console.error('Admin job seeker detail error:', error);
        return NextResponse.json({ error: 'Failed to fetch job seeker' }, { status: 500 });
    }
}
