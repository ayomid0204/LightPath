
import { Service, ServiceCategory } from './types';

export const SERVICES: Service[] = [
  {
    id: 'jamb-svc',
    name: 'JAMB Services',
    category: ServiceCategory.EDUCATION,
    price: 6700,
    description: 'Full profile management, CAPS monitoring, and document processing for all JAMB candidates.',
    processingTime: '24-48 Hours',
    icon: '🎓',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200',
    features: [
      'O\'Level Result Upload & Verification',
      'Admission Letter Printing (Original)',
      'Change of Course/Institution (Instant)',
      'CAPS Monitoring & Admission Alerts',
      'Direct SMS Notifications'
    ]
  },
  {
    id: 'waec-neco',
    name: 'WAEC & NECO Registration',
    category: ServiceCategory.EDUCATION,
    price: 35000,
    description: 'Official registration for internal and external candidates with biometrics and result tracking.',
    processingTime: '3-5 Days',
    icon: '📜',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200',
    features: [
      'Biometric Data Enrollment',
      'GCE/SSEC Internal & External',
      'Result Verification & Tracking',
      'E-certificate Digital Copy',
      'Exam Center Placement Guidance'
    ]
  },
  {
    id: 'post-utme',
    name: 'Post-UTME Screening',
    category: ServiceCategory.EDUCATION,
    price: 5000,
    description: 'Expert registration and consultancy for all Nigerian Higher Institutions screening exercises.',
    processingTime: '12 Hours',
    icon: '🏛️',
    image: 'https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=1200',
    features: [
      'Real-time Institution Deadline Alerts',
      'Subject Combination Audit',
      'Document Scanning & Optimization',
      'Screening Center Directions',
      '24/7 Status Support'
    ]
  },
  {
    id: 'doc-orig',
    name: 'Affidavit & Documents',
    category: ServiceCategory.DOCUMENTS,
    price: 15000,
    description: 'Expedited legal document processing including Age Declaration and State of Origin.',
    processingTime: '12-24 Hours',
    icon: '📄',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200',
    features: [
      'Court-Certified Affidavits',
      'State of Origin Identification',
      'Express Court Filing Service',
      'Digital Verification Code',
      'Physical Delivery Options Available'
    ]
  },
  {
    id: 'checker-cards',
    name: 'Instant PIN Purchase',
    category: ServiceCategory.EDUCATION,
    price: 2500,
    description: 'Instant delivery of result checker PINs for WAEC, NECO, and NABTEB via email or WhatsApp.',
    processingTime: 'Instant',
    icon: '✅',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200',
    features: [
      'Direct Email & WhatsApp Delivery',
      'Valid for 5 Usages',
      '24/7 Automated Vending',
      'PIN Recovery Support',
      'Secure Payment Integration'
    ]
  },
  {
    id: 'nursing-reg',
    name: 'Nursing School Admissions',
    category: ServiceCategory.EDUCATION,
    price: 10000,
    description: 'Comprehensive support for Nursing and Midwifery Council entrance exams and applications.',
    processingTime: '24 Hours',
    icon: '🩺',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200',
    features: [
      'Nursing Past Questions Bundle',
      'Center Selection Strategy',
      'VIVA/Interview Preparation Guide',
      'Credential Pre-screening',
      'Application Error Mitigation'
    ]
  },
  {
    id: 'cac-reg',
    name: 'Business Registration (CAC)',
    category: ServiceCategory.BUSINESS,
    price: 18000,
    description: 'Register your business name or company professionally with the Corporate Affairs Commission.',
    processingTime: '7-14 Days',
    icon: '💼',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200',
    features: [
      'Name Availability Search (Free)',
      'Tax Identification Number (TIN)',
      'Certified Digital Certificate',
      'Post-Registration Advice',
      'Annual Returns Consultancy'
    ]
  },
  {
    id: 'nin-svc',
    name: 'NIN & Identity Services',
    category: ServiceCategory.DOCUMENTS,
    price: 3500,
    description: 'Official NIN retrieval, data correction, and national identity card processing.',
    processingTime: '48 Hours',
    icon: '🆔',
    image: 'https://images.unsplash.com/photo-1621243804936-775306a8f2e3?q=80&w=1200',
    features: [
      'Data Correction (Name/DOB)',
      'NIN-SIM Linkage Assistance',
      'Premium NIN Slip Printing',
      'Biometric Update Scheduling',
      'Safe & Confidential Handling'
    ]
  },
  {
    id: 'nysc-svc',
    name: 'NYSC Mobilization',
    category: ServiceCategory.NYSC,
    price: 7500,
    description: 'Seamless mobilization and registration for prospective corps members (PCMs) nationwide.',
    processingTime: '3 Days',
    icon: '🎖️',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1200',
    features: [
      'Medical Fitness Certificate Upload',
      'Strategic State Selection',
      'Call-up Letter Printing',
      'Direct Camp Location Alerts',
      'PCM Profile Verification'
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Success O.",
    text: "I was almost giving up on school because my JAMB profile was giving me issues. LightPath sorted it out and today I'm in my first choice university. Thank God for their help!",
    color: "brand-cyan"
  },
  {
    id: 2,
    name: "Musa B.",
    text: "Registered my business with them last month. It was way faster than I expected. No stress at all, I just got my certificate on my WhatsApp. Recommended!",
    color: "brand-purple"
  },
  {
    id: 3,
    name: "Emeka A.",
    text: "NYSC mobilization was looking like a headache but these guys cleared the way for me. I didn't even have to queue anywhere. I've told all my friends.",
    color: "brand-orange"
  }
];
