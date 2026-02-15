import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/jobs - List jobs with filters
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);

        // Parse query parameters
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const search = searchParams.get('search') || '';
        const category = searchParams.get('category') || '';
        const qualification = searchParams.get('qualification') || '';
        const state = searchParams.get('state') || '';
        const district = searchParams.get('district') || '';
        const employmentType = searchParams.get('type') || '';
        const isLocum = searchParams.get('locum'); // 'true' | 'false' | null
        const minExp = searchParams.get('minExp');
        const minSalary = searchParams.get('minSalary');
        const maxSalary = searchParams.get('maxSalary');
        const sortBy = searchParams.get('sortBy') || 'createdAt';
        const sortOrder = searchParams.get('sortOrder') || 'desc';

        // Build where clause
        const where: any = {
            status: 'ACTIVE',
        };

        if (search) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
                { employer: { organizationName: { contains: search, mode: 'insensitive' } } },
            ];
        }

        if (category) {
            where.category = { in: category.split(',') };
        }

        if (qualification) {
            where.qualification = qualification;
        }

        if (state) {
            where.state = state;
        }

        if (district) {
            where.district = district;
        }

        if (employmentType) {
            where.employmentType = employmentType;
        }

        if (isLocum === 'true') {
            where.isLocum = true;
        } else if (isLocum === 'false') {
            where.isLocum = false;
        }

        if (minExp) {
            where.minExperience = { gte: parseInt(minExp) };
        }

        if (minSalary) {
            where.salaryMin = { gte: parseFloat(minSalary) };
        }

        if (maxSalary) {
            where.salaryMax = { lte: parseFloat(maxSalary) };
        }

        // Get total count
        const total = await prisma.job.count({ where });

        // Get jobs
        const jobs = await prisma.job.findMany({
            where,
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
                _count: {
                    select: {
                        applications: true,
                    },
                },
            },
            orderBy: {
                [sortBy]: sortOrder,
            },
            skip: (page - 1) * limit,
            take: limit,
        });

        return NextResponse.json({
            jobs,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json(
            { error: 'Failed to fetch jobs' },
            { status: 500 }
        );
    }
}

// POST /api/jobs - Create a new job (employers only)
export async function POST(request: NextRequest) {
    try {
        // Check authentication
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'EMPLOYER') {
            return NextResponse.json({ error: 'Only employers can post jobs' }, { status: 403 });
        }

        // Get employer profile
        const employer = await prisma.employerProfile.findUnique({
            where: { userId: payload.userId },
        });

        if (!employer) {
            return NextResponse.json({ error: 'Employer profile not found' }, { status: 404 });
        }

        const body = await request.json();
        const {
            title,
            category,
            qualification,
            description,
            requirements,
            location,
            district,
            state,
            mapLocationLink,
            employmentType,
            isLocum,
            numberOfVacancies,
            minExperience,
            maxExperience,
            salaryMin,
            salaryMax,
            salaryNegotiable,
            inTime,
            outTime,
            foodProvided,
            accommodationProvided,
            transportProvided,
            otherBenefits,
            expiresAt,
        } = body;

        // Validation
        if (!title || !category || !qualification || !description || !district || !state || !employmentType) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Create job
        const job = await prisma.job.create({
            data: {
                employerId: employer.id,
                title,
                category,
                qualification,
                description,
                requirements: requirements || null,
                location: location || `${district}, ${state}`,
                district,
                state,
                mapLocationLink: mapLocationLink || null,
                employmentType,
                isLocum: isLocum || false,
                numberOfVacancies: numberOfVacancies || 1,
                minExperience: minExperience || 0,
                maxExperience: maxExperience || null,
                salaryMin: salaryMin ? parseFloat(salaryMin) : null,
                salaryMax: salaryMax ? parseFloat(salaryMax) : null,
                salaryNegotiable: salaryNegotiable || false,
                inTime: inTime || null,
                outTime: outTime || null,
                foodProvided: foodProvided || false,
                accommodationProvided: accommodationProvided || false,
                transportProvided: transportProvided || false,
                otherBenefits: otherBenefits || [],
                status: 'ACTIVE',
                expiresAt: expiresAt ? new Date(expiresAt) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days default
            },
            include: {
                employer: {
                    select: {
                        organizationName: true,
                        logoUrl: true,
                    },
                },
            },
        });

        return NextResponse.json({
            success: true,
            job,
        });
    } catch (error) {
        console.error('Error creating job:', error);
        return NextResponse.json(
            { error: 'Failed to create job' },
            { status: 500 }
        );
    }
}
