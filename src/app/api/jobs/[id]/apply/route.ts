import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// POST /api/jobs/[id]/apply - Apply for a job
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const token = await getAuthCookie();

        if (!token) {
            return NextResponse.json({ error: 'Please login to apply' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'JOB_SEEKER') {
            return NextResponse.json({ error: 'Only job seekers can apply for jobs' }, { status: 403 });
        }

        // Get job seeker profile
        const profile = await prisma.jobSeekerProfile.findUnique({
            where: { userId: payload.userId },
        });

        if (!profile) {
            return NextResponse.json({ error: 'Please complete your profile first' }, { status: 400 });
        }

        // Check if job exists and is active
        const job = await prisma.job.findUnique({
            where: { id },
        });

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        if (job.status !== 'ACTIVE') {
            return NextResponse.json({ error: 'This job is no longer accepting applications' }, { status: 400 });
        }

        // Check if already applied
        const existingApplication = await prisma.application.findUnique({
            where: {
                jobId_jobSeekerId: {
                    jobId: id,
                    jobSeekerId: profile.id,
                },
            },
        });

        if (existingApplication) {
            return NextResponse.json({ error: 'You have already applied for this job' }, { status: 400 });
        }

        // Get cover letter from request body
        const body = await request.json().catch(() => ({}));
        const { coverLetter } = body;

        // Create application
        const application = await prisma.application.create({
            data: {
                jobId: id,
                jobSeekerId: profile.id,
                coverLetter: coverLetter || null,
                status: 'PENDING',
            },
        });

        return NextResponse.json({
            success: true,
            message: 'Application submitted successfully',
            applicationId: application.id,
        });
    } catch (error) {
        console.error('Error applying for job:', error);
        return NextResponse.json({ error: 'Failed to apply for job' }, { status: 500 });
    }
}

// DELETE /api/jobs/[id]/apply - Withdraw application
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
        if (!payload || payload.role !== 'JOB_SEEKER') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const profile = await prisma.jobSeekerProfile.findUnique({
            where: { userId: payload.userId },
        });

        if (!profile) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        // Find and delete application
        const application = await prisma.application.findUnique({
            where: {
                jobId_jobSeekerId: {
                    jobId: id,
                    jobSeekerId: profile.id,
                },
            },
        });

        if (!application) {
            return NextResponse.json({ error: 'Application not found' }, { status: 404 });
        }

        // Only allow withdrawal if status is PENDING
        if (application.status !== 'PENDING') {
            return NextResponse.json({ error: 'Cannot withdraw application after it has been processed' }, { status: 400 });
        }

        await prisma.application.delete({
            where: { id: application.id },
        });

        return NextResponse.json({
            success: true,
            message: 'Application withdrawn successfully',
        });
    } catch (error) {
        console.error('Error withdrawing application:', error);
        return NextResponse.json({ error: 'Failed to withdraw application' }, { status: 500 });
    }
}
