import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { hashPassword, generateOTP, isValidEmail, isValidPhone, isValidPassword } from '@/lib/auth';
import { EmployerCategory, InstitutionType } from '@prisma/client';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const {
            email,
            password,
            confirmPassword,
            organizationName,
            category,
            institutionType,
            numberOfBeds,
            address,
            district,
            state,
            mapLocationLink,
            additionalLocations,
            contactPerson,
            contactPhone,
            contactEmail,
            website,
            aboutInstitution,
            servicesProvided,
            departments,
            registrationNumber,
            logoUrl,
            agreeToTerms,
        } = body;

        // Validation
        if (!email || !password || !organizationName || !category || !address || !district || !state || !contactPerson || !contactPhone) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        if (!isValidEmail(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            );
        }

        if (!isValidPhone(contactPhone)) {
            return NextResponse.json(
                { error: 'Invalid phone number. Please enter a valid 10-digit Indian mobile number' },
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

        if (!agreeToTerms) {
            return NextResponse.json(
                { error: 'You must agree to the terms and conditions' },
                { status: 400 }
            );
        }

        // Validate category-specific fields
        if ((category === 'HOSPITAL' || category === 'CLINIC') && !institutionType) {
            return NextResponse.json(
                { error: 'Institution type is required for hospitals and clinics' },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (existingUser) {
            return NextResponse.json(
                { error: 'An account with this email already exists' },
                { status: 409 }
            );
        }

        // Check registration number uniqueness if provided
        if (registrationNumber) {
            const existingOrg = await prisma.employerProfile.findUnique({
                where: { registrationNumber },
            });
            if (existingOrg) {
                return NextResponse.json(
                    { error: 'An organization with this registration number already exists' },
                    { status: 409 }
                );
            }
        }

        // Hash password
        const passwordHash = await hashPassword(password);

        // Generate OTP
        const otpCode = generateOTP();
        const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        // Create user and profile in transaction
        const user = await prisma.user.create({
            data: {
                email: email.toLowerCase(),
                passwordHash,
                role: 'EMPLOYER',
                otpCode,
                otpExpiresAt,
                employerProfile: {
                    create: {
                        organizationName,
                        logoUrl: logoUrl || null,
                        category: category as EmployerCategory,
                        institutionType: institutionType ? (institutionType as InstitutionType) : null,
                        numberOfBeds: numberOfBeds ? parseInt(numberOfBeds) : null,
                        address,
                        district,
                        state,
                        mapLocationLink: mapLocationLink || null,
                        additionalLocations: additionalLocations && Array.isArray(additionalLocations) && additionalLocations.length > 0 ? additionalLocations : undefined,
                        contactPerson,
                        contactPhone,
                        contactEmail: contactEmail || email.toLowerCase(),
                        website: website || null,
                        aboutInstitution: aboutInstitution || null,
                        servicesProvided: servicesProvided ? (Array.isArray(servicesProvided) ? servicesProvided : servicesProvided.split(',').map((s: string) => s.trim())) : [],
                        departments: departments ? (Array.isArray(departments) ? departments : departments.split(',').map((d: string) => d.trim())) : [],
                        registrationNumber: registrationNumber || null,
                        verified: false,
                    },
                },
            },
            include: {
                employerProfile: true,
            },
        });

        // TODO: Send OTP email
        console.log(`OTP for ${email}: ${otpCode}`); // For development

        return NextResponse.json({
            success: true,
            message: 'Registration successful. Please verify your email.',
            userId: user.id,
            requiresVerification: true,
        });

    } catch (error) {
        console.error('Employer registration error:', error);
        return NextResponse.json(
            { error: 'Registration failed. Please try again.' },
            { status: 500 }
        );
    }
}
