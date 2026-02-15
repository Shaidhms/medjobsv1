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
        const dateFrom = searchParams.get('dateFrom') || '';
        const dateTo = searchParams.get('dateTo') || '';

        const where: Prisma.EmployerProfileWhereInput = {};

        if (search) {
            where.OR = [
                { organizationName: { contains: search, mode: 'insensitive' } },
                { user: { email: { contains: search, mode: 'insensitive' } } },
            ];
        }

        if (state) where.state = state;
        if (district) where.district = district;
        if (category) where.category = category as Prisma.EnumEmployerCategoryFilter;

        if (dateFrom || dateTo) {
            where.createdAt = {};
            if (dateFrom) where.createdAt.gte = new Date(dateFrom);
            if (dateTo) where.createdAt.lte = new Date(dateTo + 'T23:59:59.999Z');
        }

        const [employers, total] = await Promise.all([
            prisma.employerProfile.findMany({
                where,
                include: {
                    user: { select: { email: true, createdAt: true, emailVerified: true } },
                    _count: { select: { jobs: true } },
                },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.employerProfile.count({ where }),
        ]);

        return NextResponse.json({
            employers,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Admin employers error:', error);
        return NextResponse.json({ error: 'Failed to fetch employers' }, { status: 500 });
    }
}
