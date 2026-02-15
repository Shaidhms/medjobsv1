import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { getAuthCookie, verifyToken } from '@/lib/auth';

// GET /api/profile - Get current user's profile
export async function GET(request: NextRequest) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { id: payload.userId },
            include: {
                jobSeekerProfile: true,
                employerProfile: true,
            },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                emailVerified: !!user.emailVerified,
            },
            profile: user.role === 'JOB_SEEKER' ? user.jobSeekerProfile : user.employerProfile,
        });
    } catch (error) {
        console.error('Profile fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
    }
}

// PUT /api/profile - Update current user's profile
export async function PUT(request: NextRequest) {
    try {
        const token = await getAuthCookie();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = verifyToken(token);
        if (!payload) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
        }

        const body = await request.json();

        if (payload.role === 'JOB_SEEKER') {
            const profile = await prisma.jobSeekerProfile.update({
                where: { userId: payload.userId },
                data: {
                    fullName: body.fullName,
                    phone: body.phone,
                    gender: body.gender,
                    age: body.age ? parseInt(body.age) : null,
                    state: body.state,
                    district: body.district,
                    residenceAddress: body.residenceAddress,
                    category: body.category,
                    qualification: body.qualification,
                    yearsExperience: body.yearsExperience ? parseInt(body.yearsExperience) : 0,
                    degree: body.degree,
                    collegeName: body.collegeName,
                    yearOfPassing: body.yearOfPassing ? parseInt(body.yearOfPassing) : null,
                    skills: body.skills || [],
                    languagesKnown: body.languagesKnown || [],
                    preferredDistricts: body.preferredDistricts || [],
                    openToFreelance: body.openToFreelance === true,
                    openToWork: body.openToWork !== false,
                    jobAlertEnabled: body.jobAlertEnabled !== false,
                    linkedinUrl: body.linkedinUrl,
                    bio: body.bio,
                    licenseNumber: body.licenseNumber,
                    photoUrl: body.photoUrl,
                },
            });

            return NextResponse.json({ success: true, profile });
        } else {
            // Employer: only allow editing specific fields
            const updateData: Record<string, unknown> = {};

            if (body.numberOfBeds !== undefined) {
                updateData.numberOfBeds = body.numberOfBeds ? parseInt(body.numberOfBeds) : null;
            }
            if (body.aboutInstitution !== undefined) {
                updateData.aboutInstitution = body.aboutInstitution;
            }
            if (body.servicesProvided !== undefined) {
                updateData.servicesProvided = body.servicesProvided || [];
            }
            if (body.departments !== undefined) {
                updateData.departments = body.departments || [];
            }
            if (body.logoUrl !== undefined) {
                updateData.logoUrl = body.logoUrl;
            }
            // Verification documents
            if (body.mcaCertificateUrl !== undefined) {
                updateData.mcaCertificateUrl = body.mcaCertificateUrl;
            }
            if (body.utilityBillUrl !== undefined) {
                updateData.utilityBillUrl = body.utilityBillUrl;
            }
            if (body.ceaCertificateUrl !== undefined) {
                updateData.ceaCertificateUrl = body.ceaCertificateUrl;
            }
            // Auto-set verification status to SUBMITTED when any doc is uploaded
            if (body.mcaCertificateUrl || body.utilityBillUrl || body.ceaCertificateUrl) {
                updateData.verificationStatus = 'SUBMITTED';
            }

            const profile = await prisma.employerProfile.update({
                where: { userId: payload.userId },
                data: updateData,
            });

            return NextResponse.json({ success: true, profile });
        }
    } catch (error) {
        console.error('Profile update error:', error);
        return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }
}
