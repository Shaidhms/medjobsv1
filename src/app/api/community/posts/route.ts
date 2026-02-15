import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';
import { Prisma } from '@prisma/client';

// GET /api/community/posts - List posts with optional category filter
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const category = searchParams.get('category') || '';

        // Get current user for checking likes
        let currentUserId: string | null = null;
        const token = await getAuthCookie();
        if (token) {
            const payload = verifyToken(token);
            if (payload) currentUserId = payload.userId;
        }

        const where: Prisma.CommunityPostWhereInput = {};
        if (category) where.category = category as Prisma.EnumCategoryFilter;

        const [posts, total] = await Promise.all([
            prisma.communityPost.findMany({
                where,
                include: {
                    author: {
                        select: {
                            id: true,
                            email: true,
                            role: true,
                            jobSeekerProfile: { select: { fullName: true, photoUrl: true, category: true, qualification: true } },
                            employerProfile: { select: { organizationName: true, logoUrl: true } },
                        },
                    },
                    _count: { select: { comments: true, likes: true } },
                    ...(currentUserId ? {
                        likes: {
                            where: { userId: currentUserId },
                            select: { id: true },
                        },
                    } : {}),
                },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.communityPost.count({ where }),
        ]);

        const postsWithLikeStatus = posts.map((post) => ({
            ...post,
            hasLiked: currentUserId ? post.likes?.length > 0 : false,
            likes: undefined,
        }));

        return NextResponse.json({
            posts: postsWithLikeStatus,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Community posts error:', error);
        return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
    }
}

// POST /api/community/posts - Create a new post
export async function POST(request: NextRequest) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { content, imageUrls, category } = body;

        if (!content || !category) {
            return NextResponse.json({ error: 'Content and category are required' }, { status: 400 });
        }

        const post = await prisma.communityPost.create({
            data: {
                authorId: payload.userId,
                content,
                imageUrls: imageUrls || [],
                category,
            },
            include: {
                author: {
                    select: {
                        id: true,
                        email: true,
                        role: true,
                        jobSeekerProfile: { select: { fullName: true, photoUrl: true, category: true, qualification: true } },
                        employerProfile: { select: { organizationName: true, logoUrl: true } },
                    },
                },
                _count: { select: { comments: true, likes: true } },
            },
        });

        return NextResponse.json({ post }, { status: 201 });
    } catch (error) {
        console.error('Create post error:', error);
        return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
    }
}
