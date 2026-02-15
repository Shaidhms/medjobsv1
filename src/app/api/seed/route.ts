import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import bcrypt from 'bcryptjs';
import { Category, EmploymentType, JobStatus } from '@prisma/client';

export async function GET() {
    try {
        // 1. Create Dummy Employer User
        const email = 'dummy@hospital.com';
        let user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            const passwordHash = await bcrypt.hash('password123', 10);
            user = await prisma.user.create({
                data: {
                    email,
                    passwordHash,
                    role: 'EMPLOYER',
                    emailVerified: new Date(),
                }
            });
        }

        // 2. Create Employer Profile
        let employer = await prisma.employerProfile.findUnique({ where: { userId: user.id } });
        if (!employer) {
            employer = await prisma.employerProfile.create({
                data: {
                    userId: user.id,
                    organizationName: 'City General Hospital',
                    category: 'HOSPITAL',
                    address: '123 Medical Way',
                    district: 'Chennai',
                    state: 'Tamil Nadu',
                    contactPerson: 'Dr. Admin',
                    contactPhone: '9876543210',
                    verified: true,
                }
            });
        }

        // 3. Create Jobs
        // We use 'as any' casting for Enums to avoid strict type checking in this file 
        // if the generated types haven't updated yet in the dev environment, 
        // but cleaner is to rely on string compatibility if generation passed.
        // However, explicit casting to unknown then Enum helps if needed. 
        // I'll just use strings that match strings. Prisme treats enums as strings in input often.

        const jobsData = [
            {
                title: 'Senior Cardiologist',
                category: 'DOCTOR' as Category,
                qualification: 'DM Cardiology',
                description: 'Looking for experienced cardiologist. \n- Diagnose and treat cardiovascular diseases.\n- Perform tests and procedures.',
                location: 'Chennai, Tamil Nadu',
                district: 'Chennai',
                state: 'Tamil Nadu',
                employmentType: 'FULL_TIME' as EmploymentType,
                isLocum: false,
                minExperience: 5,
                salaryMin: 1500000,
                salaryMax: 2500000,
                employerId: employer.id,
                status: 'ACTIVE' as JobStatus,
                createdAt: new Date()
            },
            {
                title: 'Locum Duty Doctor',
                category: 'DOCTOR' as Category,
                qualification: 'MBBS',
                description: 'Night shift duty doctor required for emergency ward.',
                location: 'Chennai, Tamil Nadu',
                district: 'Chennai',
                state: 'Tamil Nadu',
                employmentType: 'PART_TIME' as EmploymentType,
                isLocum: true,
                inTime: '08:00 PM',
                outTime: '08:00 AM',
                minExperience: 1,
                salaryMin: 3000, // stored as decimal
                salaryMax: 5000,
                employerId: employer.id,
                status: 'ACTIVE' as JobStatus,
                createdAt: new Date()
            },
            {
                title: 'Staff Nurse - ICU',
                category: 'NURSE' as Category,
                qualification: 'B.Sc Nursing',
                description: 'Registered nurse for ICU. Shift basis.',
                location: 'Coimbatore, Tamil Nadu',
                district: 'Coimbatore',
                state: 'Tamil Nadu',
                employmentType: 'FULL_TIME' as EmploymentType,
                isLocum: false,
                minExperience: 2,
                salaryMin: 300000,
                salaryMax: 500000,
                employerId: employer.id,
                status: 'ACTIVE' as JobStatus,
                createdAt: new Date()
            },
            {
                title: 'Physiotherapist',
                category: 'PARAMEDIC' as Category,
                qualification: 'BPT',
                description: 'Physiotherapist required for rehab center.',
                location: 'Chennai, Tamil Nadu',
                district: 'Chennai',
                state: 'Tamil Nadu',
                employmentType: 'FULL_TIME' as EmploymentType,
                isLocum: false,
                minExperience: 0,
                salaryMin: 200000,
                salaryMax: 300000,
                employerId: employer.id,
                status: 'ACTIVE' as JobStatus,
                createdAt: new Date()
            },
            {
                title: 'Front Desk Receptionist',
                category: 'ADMIN' as Category,
                qualification: 'Any Degree',
                description: 'Handle patient queries and appointments.',
                location: 'Chennai, Tamil Nadu',
                district: 'Chennai',
                state: 'Tamil Nadu',
                employmentType: 'FULL_TIME' as EmploymentType,
                isLocum: false,
                minExperience: 0,
                salaryMin: 150000,
                salaryMax: 200000,
                employerId: employer.id,
                status: 'ACTIVE' as JobStatus,
                createdAt: new Date()
            }
        ];

        let count = 0;
        for (const job of jobsData) {
            await prisma.job.create({ data: job });
            count++;
        }

        // 4. Create Dummy Job Seeker User
        const seekerEmail = 'testdoctor@medjobs.com';
        let seekerUser = await prisma.user.findUnique({ where: { email: seekerEmail } });

        if (seekerUser) {
            await prisma.user.delete({ where: { email: seekerEmail } });
        }

        const seekerPasswordHash = await bcrypt.hash('Test@1234', 10);
        seekerUser = await prisma.user.create({
            data: {
                email: seekerEmail,
                passwordHash: seekerPasswordHash,
                role: 'JOB_SEEKER',
                emailVerified: new Date(),
                jobSeekerProfile: {
                    create: {
                        fullName: 'Dr. Ravi Kumar',
                        gender: 'MALE',
                        age: 35,
                        phone: '9876543210',
                        state: 'Tamil Nadu',
                        district: 'Chennai',
                        residenceAddress: '42, Gandhi Nagar, Adyar, Chennai - 600020',
                        currentLocation: 'Chennai, Tamil Nadu',
                        preferredDistricts: ['Chennai', 'Coimbatore'],
                        category: 'DOCTOR' as Category,
                        qualification: 'MBBS',
                        licenseNumber: 'TN-MC-2015-12345',
                        yearsExperience: 8,
                        degree: 'MBBS',
                        collegeName: 'Madras Medical College',
                        yearOfPassing: 2015,
                        skills: ['Patient Care', 'Diagnosis'],
                        languagesKnown: ['English', 'Tamil', 'Hindi'],
                        openToFreelance: true,
                        jobAlertEnabled: true,
                        linkedinUrl: 'https://linkedin.com/in/dr-ravi-kumar',
                        resumeUrls: [],
                        pastWorkDetails: [
                            { organization: 'Apollo Hospital, Chennai', periodFrom: '2018-06', periodTo: '2022-03', role: 'Resident Doctor' },
                            { organization: 'AIIMS, Delhi', periodFrom: '2015-07', periodTo: '2018-05', role: 'Junior Resident' },
                        ],
                    },
                },
            },
        });

        return NextResponse.json({
            success: true,
            message: `Seeded ${count} jobs + 1 test job seeker`,
            testLogin: {
                jobSeeker: { email: 'testdoctor@medjobs.com', password: 'Test@1234' },
                employer: { email: 'dummy@hospital.com', password: 'password123' },
            },
        });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
