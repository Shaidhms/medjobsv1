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

        const employer = await prisma.employerProfile.findUnique({
            where: { id },
            include: {
                user: { select: { email: true, createdAt: true, emailVerified: true } },
                jobs: {
                    include: {
                        _count: { select: { applications: true } },
                    },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        if (!employer) {
            return NextResponse.json({ error: 'Employer not found' }, { status: 404 });
        }

        return NextResponse.json({ employer });
    } catch (error) {
        console.error('Admin employer detail error:', error);
        return NextResponse.json({ error: 'Failed to fetch employer' }, { status: 500 });
    }
}
