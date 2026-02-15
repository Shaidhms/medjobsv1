import { ALL_QUALIFICATIONS, QualificationItem } from './qualifications_data';

// Static data for forms

export const CATEGORIES = [
    { value: 'DOCTOR', label: 'Doctors' },
    { value: 'NURSE', label: 'Nursing Staff' },
    { value: 'PARAMEDIC', label: 'Paramedics' },
    { value: 'SUPPORT', label: 'Support Medical Staffs' },
    { value: 'ADMIN', label: 'Admin, Office & IT' },
];

// Deduplicate qualifications matching by value (e.g. 'Any Degree')
const qualMap = new Map<string, QualificationItem>();
for (const q of ALL_QUALIFICATIONS) {
    if (qualMap.has(q.value)) {
        const existing = qualMap.get(q.value)!;
        existing.category = Array.from(new Set([...existing.category, ...q.category]));
    } else {
        qualMap.set(q.value, { ...q });
    }
}

export const QUALIFICATIONS = Array.from(qualMap.values());


export const EMPLOYER_CATEGORIES = [
    { value: 'HOSPITAL', label: 'Hospital' },
    { value: 'CLINIC', label: 'Clinic' },
    { value: 'PHARMA', label: 'Pharmaceutical Company' },
    { value: 'DIAGNOSTIC_LAB', label: 'Diagnostic Laboratory' },
    { value: 'HOME_CARE', label: 'Home Care Services' },
    { value: 'RECRUITER_AGENCY', label: 'Healthcare Recruiter Agency' },
    { value: 'HEALTHTECH', label: 'HealthTech Company' },
];

export const INSTITUTION_TYPES = [
    { value: 'PRIMARY_CARE', label: 'Primary Care' },
    { value: 'SECONDARY_CARE', label: 'Secondary Care' },
    { value: 'TERTIARY_CARE', label: 'Tertiary Care' },
];

export const GENDERS = [
    { value: 'MALE', label: 'Male' },
    { value: 'FEMALE', label: 'Female' },
    { value: 'OTHER', label: 'Other' },
];

export const EMPLOYMENT_TYPES = [
    { value: 'FULL_TIME', label: 'Full Time' },
    { value: 'PART_TIME', label: 'Part Time' },
    { value: 'CONTRACT', label: 'Contract' },
    { value: 'LOCUM', label: 'Locum / Relieving' },
];

export const EXPERIENCE_RANGES = [
    { value: '0', label: 'Fresher' },
    { value: '1', label: '1 year' },
    { value: '2', label: '2 years' },
    { value: '3', label: '3 years' },
    { value: '5', label: '5+ years' },
    { value: '10', label: '10+ years' },
    { value: '15', label: '15+ years' },
];

export const LANGUAGES = [
    'English',
    'Hindi',
    'Tamil',
    'Telugu',
    'Kannada',
    'Malayalam',
    'Marathi',
    'Bengali',
    'Gujarati',
    'Punjabi',
    'Odia',
    'Urdu',
];

export const SKILLS_BY_CATEGORY: Record<string, string[]> = {
    DOCTOR: ['Patient Care', 'Diagnosis', 'Treatment Planning', 'Surgery', 'Emergency Care', 'ICU Management', 'OPD', 'Clinical Research'],
    NURSE: ['Patient Care', 'Medication Administration', 'Wound Care', 'ICU Nursing', 'OT Assistance', 'Emergency Care', 'Pediatric Care', 'Geriatric Care'],
    PARAMEDIC: ['Dispensing', 'Inventory Management', 'Drug Interaction', 'Patient Counseling', 'Compounding', 'Quality Control', 'Sample Analysis', 'X-Ray'],
    SUPPORT: ['Patient Transfer', 'Cleaning', 'Assistance', 'Food Service'],
    ADMIN: ['Patient Registration', 'Billing', 'Insurance Processing', 'Medical Records', 'Appointment Scheduling', 'Front Desk', 'IT Support'],
};

// Indian States and Districts
export const STATES_AND_DISTRICTS: Record<string, string[]> = {
    'Tamil Nadu': [
        'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli',
        'Tiruppur', 'Vellore', 'Erode', 'Thoothukkudi', 'Dindigul', 'Thanjavur',
        'Ranipet', 'Sivaganga', 'Karur', 'Udhagamandalam', 'Hosur', 'Nagercoil',
        'Kanchipuram', 'Kumarapalayam', 'Karaikkudi', 'Neyveli', 'Cuddalore',
        'Kumbakonam', 'Tiruvannamalai', 'Pollachi', 'Rajapalayam', 'Gudiyatham',
        'Pudukkottai', 'Vaniyambadi', 'Ambur', 'Nagapattinam'
    ],
    'Karnataka': [
        'Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Mangaluru', 'Hubballi-Dharwad',
        'Belagavi', 'Kalaburagi', 'Ballari', 'Vijayapura', 'Shivamogga', 'Tumakuru',
        'Davanagere', 'Raichur', 'Hassan', 'Udupi', 'Chitradurga', 'Mandya', 'Kolar',
        'Chikkamagaluru', 'Bagalkot', 'Haveri'
    ],
    'Kerala': [
        'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Alappuzha',
        'Palakkad', 'Malappuram', 'Kannur', 'Kottayam', 'Kasaragod', 'Pathanamthitta',
        'Idukki', 'Wayanad'
    ],
    'Andhra Pradesh': [
        'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Kakinada',
        'Rajahmundry', 'Tirupati', 'Kadapa', 'Anantapur', 'Eluru', 'Ongole',
        'Chittoor', 'Srikakulam', 'Vizianagaram'
    ],
    'Telangana': [
        'Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Ramagundam',
        'Mahbubnagar', 'Nalgonda', 'Adilabad', 'Suryapet', 'Miryalaguda', 'Siddipet'
    ],
    'Maharashtra': [
        'Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad', 'Solapur',
        'Kolhapur', 'Amravati', 'Navi Mumbai', 'Sangli', 'Jalgaon', 'Akola',
        'Latur', 'Dhule', 'Ahmednagar', 'Chandrapur', 'Parbhani', 'Satara'
    ],
    'Gujarat': [
        'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar',
        'Junagadh', 'Gandhinagar', 'Anand', 'Nadiad', 'Morbi', 'Mehsana', 'Bharuch'
    ],
    'Rajasthan': [
        'Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner', 'Ajmer', 'Bhilwara',
        'Alwar', 'Sikar', 'Sri Ganganagar', 'Pali', 'Bharatpur'
    ],
    'Madhya Pradesh': [
        'Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas',
        'Satna', 'Ratlam', 'Rewa', 'Murwara', 'Singrauli', 'Burhanpur'
    ],
    'Uttar Pradesh': [
        'Lucknow', 'Kanpur', 'Ghaziabad', 'Agra', 'Varanasi', 'Meerut', 'Prayagraj',
        'Bareilly', 'Aligarh', 'Moradabad', 'Saharanpur', 'Gorakhpur', 'Noida',
        'Firozabad', 'Jhansi', 'Muzaffarnagar', 'Mathura', 'Rampur'
    ],
    'West Bengal': [
        'Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Bardhaman',
        'Malda', 'Baharampur', 'Habra', 'Kharagpur', 'Shantipur', 'Krishnanagar'
    ],
    'Bihar': [
        'Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia',
        'Bihar Sharif', 'Arrah', 'Begusarai', 'Katihar', 'Munger', 'Chhapra'
    ],
    'Odisha': [
        'Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri',
        'Balasore', 'Bhadrak', 'Baripada', 'Jharsuguda'
    ],
    'Punjab': [
        'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali',
        'Pathankot', 'Hoshiarpur', 'Batala', 'Moga'
    ],
    'Haryana': [
        'Faridabad', 'Gurgaon', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak',
        'Hisar', 'Karnal', 'Sonipat', 'Panchkula'
    ],
    'Delhi': [
        'New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi',
        'Central Delhi', 'North East Delhi', 'North West Delhi', 'South West Delhi',
        'South East Delhi', 'Shahdara'
    ],
    'Jharkhand': [
        'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh', 'Deoghar',
        'Giridih', 'Ramgarh'
    ],
    'Chhattisgarh': [
        'Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg', 'Rajnandgaon', 'Jagdalpur'
    ],
    'Assam': [
        'Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia', 'Tezpur'
    ],
    'Uttarakhand': [
        'Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur', 'Kashipur', 'Rishikesh'
    ],
    'Himachal Pradesh': [
        'Shimla', 'Dharamshala', 'Solan', 'Mandi', 'Palampur', 'Baddi', 'Nahan'
    ],
    'Goa': [
        'Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda'
    ],
};

export const STATES = Object.keys(STATES_AND_DISTRICTS);

export function getDistrictsForState(state: string): string[] {
    return STATES_AND_DISTRICTS[state] || [];
}

export function getQualificationsForCategory(category: string): typeof QUALIFICATIONS {
    if (!category) return QUALIFICATIONS;
    return QUALIFICATIONS.filter(q => q.category.includes(category) || q.category.includes('OTHER'));
}

export function getSkillsForCategory(category: string): string[] {
    return SKILLS_BY_CATEGORY[category] || [];
}
