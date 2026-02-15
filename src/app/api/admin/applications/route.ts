import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';
import { Prisma } from '@prisma/client';

export async function GET(request: NextRequest) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'ADMIN') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const search = searchParams.get('search') || '';
        const status = searchParams.get('status') || '';
        const dateFrom = searchParams.get('dateFrom') || '';
        const dateTo = searchParams.get('dateTo') || '';

        const where: Prisma.ApplicationWhereInput = {};

        if (search) {
            where.OR = [
                { job: { title: { contains: search, mode: 'insensitive' } } },
                { jobSeeker: { fullName: { contains: search, mode: 'insensitive' } } },
            ];
        }

        if (status) where.status = status as Prisma.EnumApplicationStatusFilter;

        if (dateFrom || dateTo) {
            where.appliedAt = {};
            if (dateFrom) where.appliedAt.gte = new Date(dateFrom);
            if (dateTo) where.appliedAt.lte = new Date(dateTo + 'T23:59:59.999Z');
        }

        const [applications, total] = await Promise.all([
            prisma.application.findMany({
                where,
                include: {
                    job: {
                        select: {
                            id: true,
                            title: true,
                            category: true,
                            employer: { select: { organizationName: true } },
                        },
                    },
                    jobSeeker: {
                        select: {
                            id: true,
                            fullName: true,
                            category: true,
                            qualification: true,
                        },
                    },
                },
                orderBy: { appliedAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.application.count({ where }),
        ]);

        return NextResponse.json({
            applications,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Admin applications error:', error);
        return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
    }
}
