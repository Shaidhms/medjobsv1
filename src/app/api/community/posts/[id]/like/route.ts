import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// POST /api/community/posts/[id]/like - Toggle like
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

        const post = await prisma.communityPost.findUnique({
            where: { id: postId },
            select: { id: true },
        });

        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }

        const existingLike = await prisma.postLike.findUnique({
            where: { postId_userId: { postId, userId: payload.userId } },
        });

        if (existingLike) {
            // Unlike
            await prisma.$transaction([
                prisma.postLike.delete({ where: { id: existingLike.id } }),
                prisma.communityPost.update({
                    where: { id: postId },
                    data: { likesCount: { decrement: 1 } },
                }),
            ]);

            return NextResponse.json({ liked: false });
        } else {
            // Like
            await prisma.$transaction([
                prisma.postLike.create({
                    data: { postId, userId: payload.userId },
                }),
                prisma.communityPost.update({
                    where: { id: postId },
                    data: { likesCount: { increment: 1 } },
                }),
            ]);

            return NextResponse.json({ liked: true });
        }
    } catch (error) {
        console.error('Toggle like error:', error);
        return NextResponse.json({ error: 'Failed to toggle like' }, { status: 500 });
    }
}
