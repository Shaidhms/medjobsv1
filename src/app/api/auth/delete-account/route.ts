import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken, verifyPassword, removeAuthCookie } from '@/lib/auth';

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

        const { password } = await request.json();

        if (!password) {
            return NextResponse.json(
                { error: 'Password is required to delete your account' },
                { status: 400 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { id: payload.userId },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const isValid = await verifyPassword(password, user.passwordHash);
        if (!isValid) {
            return NextResponse.json(
                { error: 'Incorrect password' },
                { status: 400 }
            );
        }

        // Delete user (cascades to profile, jobs, applications via onDelete: Cascade)
        await prisma.user.delete({
            where: { id: user.id },
        });

        await removeAuthCookie();

        return NextResponse.json({
            success: true,
            message: 'Account deleted successfully.',
        });
    } catch (error) {
        console.error('Delete account error:', error);
        return NextResponse.json(
            { error: 'Failed to delete account. Please try again.' },
            { status: 500 }
        );
    }
}
