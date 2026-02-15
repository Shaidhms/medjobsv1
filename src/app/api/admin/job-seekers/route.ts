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
        const state = searchParams.get('state') || '';
        const district = searchParams.get('district') || '';
        const category = searchParams.get('category') || '';
        const qualification = searchParams.get('qualification') || '';
        const dateFrom = searchParams.get('dateFrom') || '';
        const dateTo = searchParams.get('dateTo') || '';

        const where: Prisma.JobSeekerProfileWhereInput = {};

        if (search) {
            where.OR = [
                { fullName: { contains: search, mode: 'insensitive' } },
                { user: { email: { contains: search, mode: 'insensitive' } } },
            ];
        }

        if (state) where.state = state;
        if (district) where.district = district;
        if (category) where.category = category as Prisma.EnumCategoryFilter;
        if (qualification) where.qualification = { contains: qualification, mode: 'insensitive' };

        if (dateFrom || dateTo) {
            where.createdAt = {};
            if (dateFrom) where.createdAt.gte = new Date(dateFrom);
            if (dateTo) where.createdAt.lte = new Date(dateTo + 'T23:59:59.999Z');
        }

        const [jobSeekers, total] = await Promise.all([
            prisma.jobSeekerProfile.findMany({
                where,
                include: {
                    user: { select: { email: true, createdAt: true, emailVerified: true } },
                    _count: { select: { applications: true } },
                },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.jobSeekerProfile.count({ where }),
        ]);

        return NextResponse.json({
            jobSeekers,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Admin job seekers error:', error);
        return NextResponse.json({ error: 'Failed to fetch job seekers' }, { status: 500 });
    }
}
