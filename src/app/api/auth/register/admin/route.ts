import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { hashPassword, isValidEmail, isValidPassword } from '@/lib/auth';

const ADMIN_SECRET = process.env.ADMIN_SECRET || '';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password, confirmPassword, fullName, adminSecret } = body;

        if (!email || !password || !fullName || !adminSecret) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        if (!ADMIN_SECRET || adminSecret !== ADMIN_SECRET) {
            return NextResponse.json(
                { error: 'Invalid admin code' },
                { status: 403 }
            );
        }

        if (!isValidEmail(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            );
        }

        const passwordValidation = isValidPassword(password);
        if (!passwordValidation.valid) {
            return NextResponse.json(
                { error: passwordValidation.message },
                { status: 400 }
            );
        }

        if (password !== confirmPassword) {
            return NextResponse.json(
                { error: 'Passwords do not match' },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (existingUser) {
            return NextResponse.json(
                { error: 'An account with this email already exists' },
                { status: 409 }
            );
        }

        const passwordHash = await hashPassword(password);

        await prisma.user.create({
            data: {
                email: email.toLowerCase(),
                passwordHash,
                role: 'ADMIN',
                emailVerified: new Date(),
            },
        });

        return NextResponse.json({
            success: true,
            message: 'Admin account created successfully. You can now login.',
        });
    } catch (error) {
        console.error('Admin registration error:', error);
        return NextResponse.json(
            { error: 'Registration failed. Please try again.' },
            { status: 500 }
        );
    }
}
