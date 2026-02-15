import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

export async function GET() {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'ADMIN') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const [
            totalUsers,
            totalJobs,
            totalApplications,
            totalEmployers,
            totalJobSeekers,
            activeJobs,
            jobsByStatus,
            applicationsByStatus,
            recentUsers,
            recentJobs,
        ] = await Promise.all([
            prisma.user.count(),
            prisma.job.count(),
            prisma.application.count(),
            prisma.user.count({ where: { role: 'EMPLOYER' } }),
            prisma.user.count({ where: { role: 'JOB_SEEKER' } }),
            prisma.job.count({ where: { status: 'ACTIVE' } }),
            prisma.job.groupBy({ by: ['status'], _count: true }),
            prisma.application.groupBy({ by: ['status'], _count: true }),
            prisma.user.findMany({
                take: 10,
                orderBy: { createdAt: 'desc' },
                select: { id: true, email: true, role: true, createdAt: true },
            }),
            prisma.job.findMany({
                take: 10,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    title: true,
                    status: true,
                    createdAt: true,
                    employer: { select: { organizationName: true } },
                },
            }),
        ]);

        return NextResponse.json({
            totalUsers,
            totalJobs,
            totalApplications,
            totalEmployers,
            totalJobSeekers,
            activeJobs,
            jobsByStatus,
            applicationsByStatus,
            recentUsers,
            recentJobs,
        });
    } catch (error) {
        console.error('Admin stats error:', error);
        return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
    }
}
