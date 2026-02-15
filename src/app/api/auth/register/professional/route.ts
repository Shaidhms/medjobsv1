import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { hashPassword, generateOTP, isValidEmail, isValidPhone, isValidPassword } from '@/lib/auth';
import { sendOTPEmail } from '@/lib/email';
import { Category, Qualification, Gender } from '@prisma/client';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const {
            email,
            password,
            confirmPassword,
            fullName,
            phone,
            gender,
            age,
            state,
            district,
            residenceAddress,
            category,
            qualification,
            yearsExperience,
            degree,
            collegeName,
            yearOfPassing,
            skills,
            languagesKnown,
            preferredDistricts,
            openToFreelance,
            jobAlertEnabled,
            linkedinUrl,
            licenseNumber,
            agreeToTerms,
            resumeUrls,
            pastWorkDetails,
        } = body;

        // Validation
        if (!email || !password || !fullName || !phone || !state || !district || !category || !qualification) {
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

        if (!isValidPhone(phone)) {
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
                role: 'JOB_SEEKER',
                otpCode,
                otpExpiresAt,
                jobSeekerProfile: {
                    create: {
                        fullName,
                        phone,
                        gender: gender as Gender || null,
                        age: age ? parseInt(age) : null,
                        state,
                        district,
                        residenceAddress: residenceAddress || null,
                        currentLocation: `${district}, ${state}`,
                        category: category as Category,
                        qualification: qualification as Qualification,
                        yearsExperience: yearsExperience ? parseInt(yearsExperience) : 0,
                        degree: degree || null,
                        collegeName: collegeName || null,
                        yearOfPassing: yearOfPassing ? parseInt(yearOfPassing) : null,
                        skills: skills ? (Array.isArray(skills) ? skills : skills.split(',').map((s: string) => s.trim())) : [],
                        languagesKnown: languagesKnown ? (Array.isArray(languagesKnown) ? languagesKnown : languagesKnown.split(',').map((l: string) => l.trim())) : [],
                        preferredDistricts: preferredDistricts ? (Array.isArray(preferredDistricts) ? preferredDistricts : [preferredDistricts]) : [],
                        openToFreelance: openToFreelance === true || openToFreelance === 'true',
                        jobAlertEnabled: jobAlertEnabled !== false && jobAlertEnabled !== 'false',
                        linkedinUrl: linkedinUrl || null,
                        licenseNumber: licenseNumber || null,
                        resumeUrls: resumeUrls && Array.isArray(resumeUrls) ? resumeUrls : [],
                        pastWorkDetails: pastWorkDetails && Array.isArray(pastWorkDetails) ? pastWorkDetails : undefined,
                    },
                },
            },
            include: {
                jobSeekerProfile: true,
            },
        });

        // Send OTP email
        const emailResult = await sendOTPEmail(email, otpCode, fullName);
        if (!emailResult.success) {
            console.log(`OTP for ${email}: ${otpCode}`); // Fallback to console if email fails
        }

        return NextResponse.json({
            success: true,
            message: 'Registration successful. Please verify your email.',
            userId: user.id,
            requiresVerification: true,
        });

    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Registration failed. Please try again.' },
            { status: 500 }
        );
    }
}
