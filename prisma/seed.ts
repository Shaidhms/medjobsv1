import { PrismaClient, Category, Qualification, EmployerCategory, InstitutionType, EmploymentType } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { hash } from 'bcryptjs';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Starting database seed...');

    // Create a sample employer
    const employerPassword = await hash('Employer@123', 12);

    const employer = await prisma.user.upsert({
        where: { email: 'employer@medjobs.com' },
        update: {},
        create: {
            email: 'employer@medjobs.com',
            passwordHash: employerPassword,
            role: 'EMPLOYER',
            emailVerified: new Date(),
            employerProfile: {
                create: {
                    organizationName: 'Apollo Hospitals',
                    registrationNumber: 'REG-APOLLO-001',
                    category: 'HOSPITAL' as EmployerCategory,
                    institutionType: 'TERTIARY_CARE' as InstitutionType,
                    numberOfBeds: 500,
                    address: '21, Greams Lane, Off Greams Road',
                    district: 'Chennai',
                    state: 'Tamil Nadu',
                    contactPerson: 'Dr. Rajesh Kumar',
                    contactPhone: '9876543210',
                    website: 'https://apollohospitals.com',
                    aboutInstitution: 'Apollo Hospitals is one of the largest healthcare groups in Asia with state-of-the-art facilities and world-class medical expertise.',
                    verified: true,
                },
            },
        },
    });

    // Get employer profile
    const employerProfile = await prisma.employerProfile.findUnique({
        where: { userId: employer.id },
    });

    if (!employerProfile) {
        throw new Error('Employer profile not found');
    }

    // Sample jobs data
    const jobs = [
        {
            title: 'Senior Cardiologist',
            category: 'DOCTOR' as Category,
            qualification: 'DM' as Qualification,
            description: `We are looking for an experienced Senior Cardiologist to join our Cardiac Sciences department.

Key Responsibilities:
• Perform diagnostic procedures including ECG, Echo, stress tests
• Treat patients with heart conditions through medication and interventions
• Perform angioplasty and other cardiac interventions`,
            requirements: `• DM Cardiology from a recognized institution
• Minimum 5 years of post-DM experience
• Medical Council registration required`,
            district: 'Chennai',
            state: 'Tamil Nadu',
            location: 'Chennai, Tamil Nadu',
            employmentType: 'FULL_TIME' as EmploymentType,
            numberOfVacancies: 2,
            minExperience: 5,
            maxExperience: 15,
            salaryMin: 2500000,
            salaryMax: 4000000,
            inTime: '08:00',
            outTime: '17:00',
            foodProvided: true,
            accommodationProvided: false,
            transportProvided: false,
        },
        {
            title: 'ICU Staff Nurse',
            category: 'NURSE' as Category,
            qualification: 'BSC_NURSING' as Qualification,
            description: `Join our critical care team as an ICU Staff Nurse at Apollo Hospitals.

Responsibilities:
• Provide direct patient care in the ICU setting
• Monitor vital signs and administer medications`,
            requirements: `• B.Sc Nursing from recognized institution
• 2+ years ICU experience
• Valid nursing council registration`,
            district: 'Chennai',
            state: 'Tamil Nadu',
            location: 'Chennai, Tamil Nadu',
            employmentType: 'FULL_TIME' as EmploymentType,
            numberOfVacancies: 5,
            minExperience: 2,
            maxExperience: 8,
            salaryMin: 400000,
            salaryMax: 600000,
            inTime: '07:00',
            outTime: '19:00',
            foodProvided: true,
            accommodationProvided: true,
            transportProvided: true,
        },
        {
            title: 'General Physician',
            category: 'DOCTOR' as Category,
            qualification: 'MBBS' as Qualification,
            description: `We need a General Physician for our OPD services.

Key Responsibilities:
• Examine patients and diagnose conditions
• Prescribe treatments and medications`,
            requirements: `• MBBS from recognized medical college
• 2+ years of clinical experience
• MCI registration mandatory`,
            district: 'Coimbatore',
            state: 'Tamil Nadu',
            location: 'Coimbatore, Tamil Nadu',
            employmentType: 'FULL_TIME' as EmploymentType,
            numberOfVacancies: 3,
            minExperience: 2,
            maxExperience: 10,
            salaryMin: 800000,
            salaryMax: 1200000,
            inTime: '09:00',
            outTime: '18:00',
            foodProvided: true,
            accommodationProvided: false,
            transportProvided: false,
        },
        {
            title: 'Lab Technician',
            category: 'LAB_TECHNICIAN' as Category,
            qualification: 'DMLT' as Qualification,
            description: `Looking for skilled Lab Technicians for our diagnostic center.

Responsibilities:
• Collect blood and tissue samples
• Perform laboratory tests`,
            requirements: `• DMLT/BMLT from recognized institution
• 1+ years experience in clinical laboratory`,
            district: 'Bengaluru Urban',
            state: 'Karnataka',
            location: 'Bengaluru, Karnataka',
            employmentType: 'FULL_TIME' as EmploymentType,
            numberOfVacancies: 4,
            minExperience: 1,
            maxExperience: 5,
            salaryMin: 250000,
            salaryMax: 400000,
            foodProvided: true,
            accommodationProvided: false,
            transportProvided: false,
        },
        {
            title: 'Locum Doctor - Emergency',
            category: 'DOCTOR' as Category,
            qualification: 'MBBS' as Qualification,
            description: `Urgent requirement for Locum Doctors in Emergency Department.

Responsibilities:
• Handle emergency cases
• Stabilize critical patients`,
            requirements: `• MBBS with valid registration
• Emergency medicine experience preferred`,
            district: 'Hyderabad',
            state: 'Telangana',
            location: 'Hyderabad, Telangana',
            employmentType: 'LOCUM' as EmploymentType,
            isLocum: true,
            numberOfVacancies: 2,
            minExperience: 1,
            maxExperience: 5,
            salaryMin: 100000,
            salaryMax: 150000,
            foodProvided: true,
            accommodationProvided: true,
            transportProvided: false,
        },
        {
            title: 'Pharmacist',
            category: 'PHARMACIST' as Category,
            qualification: 'BPHARM' as Qualification,
            description: `Join our pharmacy team to ensure safe medication dispensing.

Responsibilities:
• Dispense medications as per prescriptions
• Counsel patients on medication usage`,
            requirements: `• B.Pharm from recognized institution
• Pharmacy Council registration`,
            district: 'Mumbai',
            state: 'Maharashtra',
            location: 'Mumbai, Maharashtra',
            employmentType: 'FULL_TIME' as EmploymentType,
            numberOfVacancies: 2,
            minExperience: 1,
            maxExperience: 5,
            salaryMin: 350000,
            salaryMax: 500000,
            foodProvided: false,
            accommodationProvided: false,
            transportProvided: false,
        },
    ];

    console.log('Creating sample jobs...');

    for (const jobData of jobs) {
        await prisma.job.create({
            data: {
                ...jobData,
                employerId: employerProfile.id,
                status: 'ACTIVE',
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
        });
        console.log(`✓ Created: ${jobData.title}`);
    }

    console.log('\n✅ Seed completed successfully!');
    console.log('\nSample credentials:');
    console.log('Employer: employer@medjobs.com / Employer@123');
}

main()
    .catch((e) => {
        console.error('Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
        await pool.end();
    });
