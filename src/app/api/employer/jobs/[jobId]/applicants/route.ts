import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/employer/jobs/[jobId]/applicants - Get applicants for a job
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ jobId: string }> }
) {
    try {
        const { jobId } = await params;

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

        // Verify job belongs to employer
        const job = await prisma.job.findFirst({
            where: { id: jobId, employerId: profile.id },
        });

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        const applications = await prisma.application.findMany({
            where: { jobId },
            include: {
                jobSeeker: {
                    include: {
                        user: {
                            select: { email: true },
                        },
                    },
                },
            },
            orderBy: { appliedAt: 'desc' },
        });

        return NextResponse.json({
            job: { id: job.id, title: job.title },
            applications: applications.map(app => ({
                id: app.id,
                status: app.status,
                coverLetter: app.coverLetter,
                appliedAt: app.appliedAt,
                jobSeeker: {
                    id: app.jobSeeker.id,
                    fullName: app.jobSeeker.fullName,
                    email: app.jobSeeker.user.email,
                    phone: app.jobSeeker.phone,
                    category: app.jobSeeker.category,
                    qualification: app.jobSeeker.qualification,
                    yearsExperience: app.jobSeeker.yearsExperience,
                    district: app.jobSeeker.district,
                    state: app.jobSeeker.state,
                    photoUrl: app.jobSeeker.photoUrl,
                    resumeUrls: app.jobSeeker.resumeUrls,
                },
            })),
        });
    } catch (error) {
        console.error('Applicants error:', error);
        return NextResponse.json({ error: 'Failed to fetch applicants' }, { status: 500 });
    }
}

// PUT /api/employer/jobs/[jobId]/applicants - Update application status
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ jobId: string }> }
) {
    try {
        const { jobId } = await params;
        const { applicationId, status } = await request.json();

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

        // Verify job belongs to employer
        const job = await prisma.job.findFirst({
            where: { id: jobId, employerId: profile.id },
        });

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        const validStatuses = ['PENDING', 'SHORTLISTED', 'SELECTED_FOR_INTERVIEW', 'OFFERED', 'REJECTED', 'POSITION_FILLED'];
        if (!validStatuses.includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        const application = await prisma.application.update({
            where: { id: applicationId },
            data: { status },
        });

        return NextResponse.json({ success: true, application });
    } catch (error) {
        console.error('Update status error:', error);
        return NextResponse.json({ error: 'Failed to update status' }, { status: 500 });
    }
}
