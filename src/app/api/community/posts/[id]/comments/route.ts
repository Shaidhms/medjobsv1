import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/community/posts/[id]/comments - List comments
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: postId } = await params;

        const comments = await prisma.postComment.findMany({
            where: { postId },
            include: {
                user: {
                    select: {
                        id: true,
                        role: true,
                        jobSeekerProfile: { select: { fullName: true, photoUrl: true } },
                        employerProfile: { select: { organizationName: true, logoUrl: true } },
                    },
                },
            },
            orderBy: { createdAt: 'asc' },
        });

        return NextResponse.json({ comments });
    } catch (error) {
        console.error('Fetch comments error:', error);
        return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 });
    }
}

// POST /api/community/posts/[id]/comments - Add comment
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id: postId } = await params;
        const body = await request.json();
        const { content } = body;

        if (!content || !content.trim()) {
            return NextResponse.json({ error: 'Comment content is required' }, { status: 400 });
        }

        const post = await prisma.communityPost.findUnique({
            where: { id: postId },
            select: { id: true },
        });

        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }

        const comment = await prisma.postComment.create({
            data: {
                postId,
                userId: payload.userId,
                content: content.trim(),
            },
            include: {
                user: {
                    select: {
                        id: true,
                        role: true,
                        jobSeekerProfile: { select: { fullName: true, photoUrl: true } },
                        employerProfile: { select: { organizationName: true, logoUrl: true } },
                    },
                },
            },
        });

        return NextResponse.json({ comment }, { status: 201 });
    } catch (error) {
        console.error('Create comment error:', error);
        return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 });
    }
}
