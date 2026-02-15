import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/jobs/[id] - Get job details
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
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
                        institutionType: true,
                        numberOfBeds: true,
                        address: true,
                        district: true,
                        state: true,
                        mapLocationLink: true,
                        contactPhone: true,
                        website: true,
                        aboutInstitution: true,
                        verified: true,
                    },
                },
                _count: {
                    select: {
                        applications: true,
                    },
                },
            },
        });

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        // Check if current user has applied/saved this job
        let hasApplied = false;
        let hasSaved = false;

        const token = await getAuthCookie();
        if (token) {
            const payload = verifyToken(token);
            if (payload && payload.role === 'JOB_SEEKER') {
                const profile = await prisma.jobSeekerProfile.findUnique({
                    where: { userId: payload.userId },
                });

                if (profile) {
                    const application = await prisma.application.findUnique({
                        where: {
                            jobId_jobSeekerId: {
                                jobId: id,
                                jobSeekerId: profile.id,
                            },
                        },
                    });
                    hasApplied = !!application;

                    const saved = await prisma.savedJob.findUnique({
                        where: {
                            jobId_jobSeekerId: {
                                jobId: id,
                                jobSeekerId: profile.id,
                            },
                        },
                    });
                    hasSaved = !!saved;
                }
            }
        }

        return NextResponse.json({
            job,
            hasApplied,
            hasSaved,
        });
    } catch (error) {
        console.error('Error fetching job:', error);
        return NextResponse.json({ error: 'Failed to fetch job' }, { status: 500 });
    }
}

// PUT /api/jobs/[id] - Update job (employer only)
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const token = await getAuthCookie();

        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'EMPLOYER') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Verify job ownership
        const job = await prisma.job.findUnique({
            where: { id },
            include: { employer: true },
        });

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        if (job.employer.userId !== payload.userId) {
            return NextResponse.json({ error: 'Not authorized to edit this job' }, { status: 403 });
        }

        const body = await request.json();

        const updatedJob = await prisma.job.update({
            where: { id },
            data: {
                title: body.title,
                category: body.category,
                qualification: body.qualification,
                description: body.description,
                requirements: body.requirements,
                location: body.location,
                district: body.district,
                state: body.state,
                employmentType: body.employmentType,
                isLocum: body.isLocum,
                numberOfVacancies: body.numberOfVacancies,
                minExperience: body.minExperience,
                maxExperience: body.maxExperience,
                salaryMin: body.salaryMin,
                salaryMax: body.salaryMax,
                salaryNegotiable: body.salaryNegotiable,
                inTime: body.inTime,
                outTime: body.outTime,
                foodProvided: body.foodProvided,
                accommodationProvided: body.accommodationProvided,
                transportProvided: body.transportProvided,
                otherBenefits: body.otherBenefits,
                status: body.status,
                expiresAt: body.expiresAt ? new Date(body.expiresAt) : undefined,
            },
        });

        return NextResponse.json({ success: true, job: updatedJob });
    } catch (error) {
        console.error('Error updating job:', error);
        return NextResponse.json({ error: 'Failed to update job' }, { status: 500 });
    }
}

// DELETE /api/jobs/[id] - Delete job (employer only)
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const token = await getAuthCookie();

        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'EMPLOYER') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Verify job ownership
        const job = await prisma.job.findUnique({
            where: { id },
            include: { employer: true },
        });

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        if (job.employer.userId !== payload.userId) {
            return NextResponse.json({ error: 'Not authorized to delete this job' }, { status: 403 });
        }

        await prisma.job.delete({ where: { id } });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting job:', error);
        return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
    }
}
