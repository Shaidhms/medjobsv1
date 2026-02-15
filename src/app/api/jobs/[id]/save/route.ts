import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// POST /api/jobs/[id]/save - Save a job
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const token = await getAuthCookie();

        if (!token) {
            return NextResponse.json({ error: 'Please login to save jobs' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload || payload.role !== 'JOB_SEEKER') {
            return NextResponse.json({ error: 'Only job seekers can save jobs' }, { status: 403 });
        }

        const profile = await prisma.jobSeekerProfile.findUnique({
            where: { userId: payload.userId },
        });

        if (!profile) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        // Check if job exists
        const job = await prisma.job.findUnique({ where: { id } });
        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        // Check if already saved
        const existing = await prisma.savedJob.findUnique({
            where: {
                jobId_jobSeekerId: {
                    jobId: id,
                    jobSeekerId: profile.id,
                },
            },
        });

        if (existing) {
            return NextResponse.json({ error: 'Job already saved' }, { status: 400 });
        }

        await prisma.savedJob.create({
            data: {
                jobId: id,
                jobSeekerId: profile.id,
            },
        });

        return NextResponse.json({
            success: true,
            message: 'Job saved successfully',
        });
    } catch (error) {
        console.error('Error saving job:', error);
        return NextResponse.json({ error: 'Failed to save job' }, { status: 500 });
    }
}

// DELETE /api/jobs/[id]/save - Unsave a job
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

        const savedJob = await prisma.savedJob.findUnique({
            where: {
                jobId_jobSeekerId: {
                    jobId: id,
                    jobSeekerId: profile.id,
                },
            },
        });

        if (!savedJob) {
            return NextResponse.json({ error: 'Saved job not found' }, { status: 404 });
        }

        await prisma.savedJob.delete({
            where: { id: savedJob.id },
        });

        return NextResponse.json({
            success: true,
            message: 'Job removed from saved',
        });
    } catch (error) {
        console.error('Error removing saved job:', error);
        return NextResponse.json({ error: 'Failed to remove saved job' }, { status: 500 });
    }
}
