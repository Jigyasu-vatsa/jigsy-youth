import { Sector, InternshipTrack, Job, EmployeeRecord, Review } from '../types';

export const COMPANY_DETAILS = {
  name: 'JIGYASU INTEGRATED GLOBAL SERVICES PRIVATE LIMITED',
  shortName: 'JIGSY INDIA',
  cin: 'U62099BR2025PTC078592',
  dpiit: 'DIPP228528',
  gstin: '10AAHCJ0404B1ZN',
  msme: 'UDYAM-BR-34-0051280',
  conceptionDate: 'October 3, 2010',
  incorporationYear: '2025',
  registeredOffice: 'South Dighi, Darbhanga, Bihar, India - 846004',
  officialEmail: 'jigsy25@gmail.com',
  officialPhone: '+91 94314 00022',
  upiId: 'jigsy25@okaxis',
  website: 'jigsy.in',
  linkedinUrl: 'https://linkedin.com/company/jigsy',
  facebookUrl: 'https://facebook.com/jigsy25',
  taglineSanskrit: 'जिज्ञासु ईक्षण ग्रंथि समृद्धि युक्ति',
  mottoEnglish: 'JIGYASU INTEGRATED GLOBAL SERVICES with YOU',
  logoUrl: '/assets/aistudio/company_logo_9f4f4bb5.png',
  makeInIndiaUrl: '/assets/aistudio/MadeInIndia2_9a914348.png',
};

export const DIRECTORS = [
  {
    name: 'Subhash Chandra Jha',
    role: {
      en: 'Director & Strategic Governance Lead',
      hi: 'निदेशक एवं रणनीतिक सुशासन प्रमुख',
      mai: 'निदेशक आ रणनीतिक सुशासन प्रमुख',
    },
    bio: {
      en: 'A seasoned visionary leader with deep professionalism in strategic corporate management, administrative governance, and advancement in national digital media outreach.',
      hi: 'रणनीतिक कॉर्पोरेट प्रबंधन, प्रशासनिक सुशासन और राष्ट्रीय डिजिटल मीडिया आउटरीच में गहरी विशेषज्ञता वाले एक अनुभवी दूरदर्शी नेता।',
      mai: 'रणनीतिक कॉर्पोरेट प्रबंधन, प्रशासनिक सुशासन आ डिजिटल मीडिया प्रसार में पारंगत एक अनुभवी मार्गदर्शक।',
    },
    imageUrl: '/assets/aistudio/director1_46675417.jpg',
  },
  {
    name: 'Jigyasu Vatsa',
    role: {
      en: 'Founder, Director & Chief Technology Architect',
      hi: 'संस्थापक, निदेशक एवं मुख्य प्रौद्योगिकी वास्तुकार',
      mai: 'संस्थापक, निदेशक आ मुख्य प्रौद्योगिकी विशेषज्ञ',
    },
    bio: {
      en: 'Passionate computer scientist, software architect, and author of "Mastering DSA Without Fear" (Amazon ISBN). Dedicated to bridging academic learning with high-impact industrial engineering.',
      hi: 'कंप्यूटर वैज्ञानिक, सॉफ्टवेयर वास्तुकार और "मास्टरिंग डीएसए विदाउट फियर" के लेखक। अकादमिक ज्ञान को उच्च-स्तरीय औद्योगिक इंजीनियरिंग से जोड़ने हेतु समर्पित।',
      mai: 'कंप्यूटर वैज्ञानिक, सॉफ्टवेयर वास्तुकार आ "मास्टरिंग डीएसए विदाउट फियर"क लेखक। युवा प्रतिभाकेँ उद्योग स्तरक ज्ञान सँ जोड़ब इनका मुख्य ध्येय अछि।',
    },
    imageUrl: '/assets/aistudio/image_bf221e9d.png',
  },
];

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    id: 'track-1-cert-30d',
    trackCode: 'JIGSY-TRK-01',
    name: {
      en: 'Internship Certification',
      hi: 'इंटर्नशिप प्रमाणन',
      mai: 'इंटर्नशिप प्रमाणन',
    },
    duration: {
      en: '4 Weeks (30 Days) / 6 Weeks',
      hi: '4 सप्ताह (30 दिवस) / 6 सप्ताह',
      mai: '४ सप्ताह (३० दिन) / ६ सप्ताह',
    },
    originalPrice: 2999,
    discountedPrice: 500,
    courseFee: 0,
    miscFee: 500,
    description: {
      en: 'Foundation program focusing on core industrial practices, practical domain assignments, structured documentation workflows, and official completion credentials for multi-stream scholars.',
      hi: 'व्यावहारिक कार्य, प्रलेखन प्रक्रिया और आधिकारिक पूर्णता प्रमाणन पर केंद्रित सभी संकायों हेतु मूलभूत कार्यक्रम।',
      mai: 'व्यावहारिक काज, दस्तावेज़ीकरण प्रणाली आ आधिकारिक पूर्णता प्रमाणन पर आधारित सभ संकाय लेल कार्यक्रम।',
    },
    highlights: {
      en: [
        'Hands-on practical module & applied domain assignment',
        'Structured project workflow, documentation & quality review standards',
        'Direct task evaluation by JIGSY sector mentors',
        'Official Verified Internship Completion Certificate',
      ],
      hi: [
        'व्यावहारिक मॉड्यूल व क्षेत्र-आधारित प्रोजेक्ट कार्य',
        'सुव्यवस्थित कार्यप्रणाली, प्रलेखन एवं गुणवत्ता समीक्षा मानक',
        'जिग्सी मार्गदर्शकों द्वारा प्रत्यक्ष कार्य मूल्यांकन',
        'आधिकारिक सत्यापित इंटर्नशिप पूर्णता प्रमाण पत्र',
      ],
      mai: [
        'व्यावहारिक मॉड्यूल आ विषय आधारित प्रोजेक्ट काज',
        'सुव्यवस्थित कार्यप्रणाली, प्रलेखन आ गुणवत्ता समीक्षा',
        'जिग्सी मार्गदर्शक द्वारा प्रत्यक्ष कार्य मूल्यांकन',
        'आधिकारिक सत्यापित इंटर्नशिप पूर्णता प्रमाण पत्र',
      ],
    },
    deliverables: {
      en: 'Verified Certificate + Project Deliverable + Letter of Completion',
      hi: 'सत्यापित प्रमाण पत्र + प्रोजेक्ट कार्य + पूर्णता पत्र',
      mai: 'प्रमाण पत्र + प्रोजेक्ट विवरण + पूर्णता पत्रक',
    },
  },
  {
    id: 'track-2-training-cert',
    trackCode: 'JIGSY-TRK-02',
    name: {
      en: 'Internship Training Certification',
      hi: 'इंटर्नशिप प्रशिक्षण एवं प्रमाणन',
      mai: 'इंटर्नशिप प्रशिक्षण आ प्रमाणन',
    },
    duration: {
      en: '4–6 Weeks Guided Industrial Program',
      hi: '4–6 सप्ताह निर्देशित औद्योगिक कार्यक्रम',
      mai: '४–६ सप्ताह मार्गदर्शित औद्योगिक कार्यक्रम',
    },
    originalPrice: 4999,
    discountedPrice: 1000,
    courseFee: 0,
    miscFee: 1000,
    description: {
      en: 'Structured apprenticeship combining guided training, applied industry workflows, analytical problem-solving, and career readiness across technical, management, commerce, and humanities streams.',
      hi: 'निर्देशित प्रशिक्षण, व्यावहारिक औद्योगिक कार्यप्रणाली, विश्लेषणात्मक अभ्यास और साक्षात्कार तैयारी का समन्वित बहु-संकाय कार्यक्रम।',
      mai: 'मार्गदर्शित प्रशिक्षण, औद्योगिक कार्यप्रणाली आ साक्षात्कार तैयारीक समन्वित बहु-संकाय कार्यक्रम।',
    },
    highlights: {
      en: [
        'Practical domain curriculum covering execution, workflows & delivery',
        'Regular guided progress review sessions with JIGSY leads',
        'Resume structure & professional portfolio refinement',
        'Performance-based recommendation letter (subject to evaluation)',
      ],
      hi: [
        'निष्पादन, कार्यप्रणाली एवं डिलीवरी पर आधारित व्यावहारिक पाठ्यक्रम',
        'जिग्सी प्रमुखों के साथ नियमित प्रगति समीक्षा सत्र',
        'रिज्यूमे संरचना एवं व्यावसायिक पोर्टफोलियो सुधार',
        'मूल्यांकन के आधार पर अनुशंसा पत्र (LOR)',
      ],
      mai: [
        'व्यावहारिक निष्पादन आ कार्यप्रणाली पर केंद्रित सत्र',
        'जिग्सी मार्गदर्शक संग नियमित प्रगति समीक्षा',
        'रिज्यूमे आ प्रोफाइल निर्माण में सहयोग',
        'मूल्यांकनक आधार पर अनुशंसा पत्र (LOR)',
      ],
    },
    deliverables: {
      en: 'Industrial Training Certificate + Applied Project Portfolio + Official Verification Record',
      hi: 'औद्योगिक प्रशिक्षण प्रमाण पत्र + प्रोजेक्ट पोर्टफोलियो + आधिकारिक सत्यापन रिकॉर्ड',
      mai: 'औद्योगिक प्रशिक्षण प्रमाण पत्र + प्रोजेक्ट पोर्टफोलियो + सत्यापन रिकॉर्ड',
    },
  },
  {
    id: 'track-3-research-oriented',
    trackCode: 'JIGSY-TRK-03',
    name: {
      en: 'Internship Training Certification - Research Oriented',
      hi: 'इंटर्नशिप प्रशिक्षण प्रमाणन - अनुसंधान अभिमुख',
      mai: 'इंटर्नशिप प्रशिक्षण प्रमाणन - अनुसंधान आधारित',
    },
    duration: {
      en: '4–6 Weeks Guided Research Fellowship',
      hi: '4–6 सप्ताह निर्देशित शोध फेलोशिप',
      mai: '४–६ सप्ताह मार्गदर्शित अनुसंधान फेलोशिप',
    },
    originalPrice: 7999,
    discountedPrice: 2000,
    courseFee: 0,
    miscFee: 2000,
    description: {
      en: 'Introductory research-oriented fellowship alongside JIGSY R&D Cell covering structured inquiry, methodology design, analytical study, and foundational manuscript preparation across disciplines.',
      hi: 'जिग्सी आरएंडडी सेल के मार्गदर्शन में संरचित शोध पद्धति, विश्लेषणात्मक अध्ययन और प्रारंभिक शोध लेखन पर आधारित बहु-विषयक फेलोशिप।',
      mai: 'जिग्सी आरएंडडी सेलक मार्गदर्शन में शोध पद्धति, विश्लेषण आ प्रारंभिक शोध पत्र लेखन पर आधारित फेलोशिप।',
    },
    highlights: {
      en: [
        'Guided foundational research methodology & problem formulation',
        'Introductory manuscript structuring & standard citation practices',
        'Papers recommended by JIGSY R&D Cell may receive Company-sponsored publication funding (strictly subject to Management decision)',
        'Research Orientation Certificate & verified project documentation',
      ],
      hi: [
        'मौलिक शोध कार्यप्रणाली एवं समस्या निर्धारण का मार्गदर्शन',
        'प्रारंभिक शोध पत्र संरचना एवं मानक उद्धरण अभ्यास',
        'जिग्सी R&D सेल द्वारा अनुशंसित शोध पत्रों को कंपनी-प्रायोजित प्रकाशन सहायता मिल सकती है (पूर्णतः प्रबंधन के निर्णय के अधीन)',
        'अनुसंधान अभिमुख प्रमाण पत्र एवं सत्यापित प्रोजेक्ट प्रलेखन',
      ],
      mai: [
        'मौलिक शोध पद्धति आ विषय निर्धारण में मार्गदर्शन',
        'प्रारंभिक शोध पत्र रचना आ संदर्भ लेखन अभ्यास',
        'जिग्सी R&D सेल द्वारा अनुशंसित शोध पत्रकेँ कंपनी प्रायोजित प्रकाशन सहायता भेटि सकैत अछि (पूर्णतः प्रबंधनक निर्णय पर निर्भर)',
        'अनुसंधान अभिमुख प्रमाण पत्र आ प्रोजेक्ट विवरण',
      ],
    },
    deliverables: {
      en: 'Research Orientation Credential + Guided Manuscript Draft + Project Verification Record',
      hi: 'रिसर्च ओरिएंटेशन प्रमाण पत्र + निर्देशित शोध मसौदा + प्रोजेक्ट सत्यापन रिकॉर्ड',
      mai: 'रिसर्च ओरिएंटेशन प्रमाण पत्र + निर्देशित शोध मसौदा + प्रोजेक्ट सत्यापन',
    },
  },
  {
    id: 'track-4-research-overview',
    trackCode: 'JIGSY-TRK-04',
    name: {
      en: 'Research Overview - R',
      hi: 'रिसर्च ओवरव्यू - आर (R)',
      mai: 'रिसर्च ओवरव्यू - आर (R)',
    },
    duration: {
      en: '2 Weeks (15 Days) Foundational Overview',
      hi: '2 सप्ताह (15 दिवस) परिचयात्मक कार्यक्रम',
      mai: '२ सप्ताह (१५ दिन) परिचयात्मक कार्यक्रम',
    },
    originalPrice: 1499,
    discountedPrice: 250,
    courseFee: 0,
    miscFee: 250,
    description: {
      en: 'Fast-track introductory course for scholars from any academic background covering research fundamentals, literature review basics, citation ethics, and foundational data analysis.',
      hi: 'किसी भी संकाय के विद्यार्थियों हेतु शोध मूलभूत सिद्धांत, साहित्य समीक्षा, उद्धरण नैतिकता और प्रारंभिक डेटा विश्लेषण पर आधारित त्वरित परिचयात्मक कोर्स।',
      mai: 'कोनो भी संकाय केर विद्यार्थी लेल शोध सिद्धांत, साहित्य समीक्षा, उद्धरण नैतिकता आ प्रारंभिक डेटा विश्लेषणक त्वरित कोर्स।',
    },
    highlights: {
      en: [
        'Structured literature review basics & academic reading frameworks',
        'Introductory data organization & exploratory analysis concepts',
        'Academic integrity, plagiarism awareness & standard citation basics (APA/IEEE)',
        'Official Participation & Research Literacy Credential',
      ],
      hi: [
        'संरचित साहित्य समीक्षा की मूल बातें एवं शैक्षणिक पठन ढांचा',
        'प्रारंभिक डेटा संगठन एवं विश्लेषणात्मक अवधारणाएं',
        'शैक्षणिक ईमानदारी, साहित्यिक चोरी से बचाव व मानक उद्धरण परिचय',
        'आधिकारिक सहभागिता एवं शोध साक्षरता प्रमाण पत्र',
      ],
      mai: [
        'लिटरेचर रिव्यूक मूल बात आ शैक्षणिक पठन विधि',
        'प्रारंभिक डेटा व्यवस्थापन आ विश्लेषणक परिचय',
        'शैक्षणिक शुचिता, साहित्यिक चोरी सँ बचाव आ संदर्भ नियम',
        'आधिकारिक सहभागिता आ शोध साक्षरता प्रमाण पत्र',
      ],
    },
    deliverables: {
      en: 'Research Literacy Certificate + Reference Guide + Introductory Study Notes',
      hi: 'शोध साक्षरता प्रमाण पत्र + संदर्भ मार्गदर्शिका + प्रारंभिक अध्ययन नोट्स',
      mai: 'शोध साक्षरता प्रमाण पत्र + संदर्भ पुस्तिका + अध्ययन नोट्स',
    },
  },
];

export const SECTORS: Sector[] = [
  {
    id: 'sec-tech',
    code: 'JIGSY-SEC-01',
    name: 'JIGSY Tech',
    slug: 'tech',
    motto: {
      en: 'Bespoke Software Engineering, High-Availability Portals & Cloud Infrastructure',
      hi: 'विशिष्ट सॉफ्टवेयर इंजीनियरिंग, उच्च उपलब्धता पोर्टल एवं क्लाउड अवसंरचना',
      mai: 'सॉफ्टवेयर इंजीनियरिंग, उच्च क्षमता पोर्टल आ क्लाउड अवसंरचना',
    },
    shortDescription: {
      en: 'Delivering production-grade bespoke enterprise web applications, real-time collaboration engines, and cloud database optimization for institutions and enterprises.',
      hi: 'संस्थानों एवं उद्यमों हेतु उत्पादन-ग्रेड कस्टम वेब एप्लिकेशन, रीयल-टाइम संचार इंजन और क्लाउड डेटाबेस अनुकूलन समाधान।',
      mai: 'संस्थान आ व्यवसाय लेल आधुनिक वेब एप्लिकेशन, रीयल-टाइम प्लेटफॉर्म आ क्लाउड डेटाबेस सेवा।',
    },
    fullDescription: {
      en: 'JIGSY Tech serves as the core engineering wing of JIGYASU INTEGRATED GLOBAL SERVICES PRIVATE LIMITED. We architect high-concurrency systems, applicant tracking architectures, real-time WebSocket communication engines, and resilient database schemas tailored for modern compliance.',
      hi: 'जिग्सी टेक हमारी मूल इंजीनियरिंग शाखा है। हम उच्च समवर्ती प्रणालियों, आवेदक ट्रैकिंग आर्किटेक्चर, रीयल-टाइम वेबसॉकेट इंजन और मजबूत डेटाबेस स्कीमा का निर्माण करते हैं।',
      mai: 'जिग्सी टेक हमर मुख्य तकनीकी प्रभाग अछि। हम उच्च क्षमताक सॉफ्टवेयर, आवेदक ट्रैकिंग सिस्टम आ सुरक्षित डेटाबेसक निर्माण करैत छी।',
    },
    iconName: 'Code',
    colorScheme: {
      badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      accent: '#059669',
    },
    deliverables: {
      en: 'Cloud SaaS Workstations, Web Applications & High-Load APIs',
      hi: 'क्लाउड सास वर्कस्टेशन, वेब अनुप्रयोग एवं उच्च-भार एपीआई',
      mai: 'क्लाउड सास प्लेटफॉर्म, वेब अनुप्रयोग आ एपीआई',
    },
    coreOperations: {
      en: [
        'Proprietary Enterprise Applicant Tracking Systems (ATS)',
        'Real-Time WebSocket Personalized Messenger & Collaborative Channels',
        'High-Performance MySQL/PostgreSQL Schema Normalization & Query Tuning',
        'Cloud Infrastructure Deployment, REST/FastAPI Microservices & Security Audits',
      ],
      hi: [
        'स्वामित्व युक्त एंटरप्राइज आवेदक ट्रैकिंग सिस्टम (ATS)',
        'रीयल-टाइम वेबसॉकेट संदेशवाहक व सहयोगी चैनल',
        'उच्च-प्रदर्शन मायएसक्यूएल/पोस्टग्रेएसक्यूएल डेटाबेस ट्यूनिंग',
        'क्लाउड इन्फ्रास्ट्रक्चर डिप्लॉयमेंट व रेस्ट एपीआई सुरक्षा ऑडिट',
      ],
      mai: [
        'स्वामित्व आवेदक ट्रैकिंग सिस्टम (ATS)',
        'रीयल-टाइम चैट आ सहयोगी प्लेटफॉर्म',
        'डेटाबेस नॉर्मलाइजेशन आ क्वेरी सुधार',
        'क्लाउड डिप्लॉयमेंट आ एपीआई सुरक्षा ऑडिट',
      ],
    },
    services: [
      {
        title: { en: 'SaaS & Web Project Development', hi: 'सास एवं वेब प्रोजेक्ट विकास', mai: 'सास आ वेब प्रोजेक्ट विकास' },
        description: {
          en: 'Building custom web applications, full-stack software, and scalable SaaS platforms for businesses worldwide.',
          hi: 'विश्व भर के व्यवसायों हेतु कस्टम वेब ऐप्लिकेशन, फुल-स्टैक सॉफ्टवेयर और स्केलेबल सास प्लेटफॉर्म।',
          mai: 'व्यवसाय लेल कस्टम वेब ऐप्लिकेशन, सॉफ्टवेयर आ स्केलेबल सास प्लेटफॉर्म।',
        },
        icon: 'Cloud',
      },
      {
        title: { en: 'Database Design & Management', hi: 'डेटाबेस डिजाइन एवं प्रबंधन', mai: 'डेटाबेस डिजाइन आ प्रबंधन' },
        description: {
          en: 'Designing secure, normalized databases with automated backups, replication, and query isolation.',
          hi: 'सुरक्षित, सामान्यीकृत डेटाबेस का निर्माण, स्वचालित बैकअप व क्वेरी पृथक्करण।',
          mai: 'सुरक्षित डेटाबेसक निर्माण, बैकअप आ त्वरित डेटा प्रबंधन।',
        },
        icon: 'Database',
      },
      {
        title: { en: 'IT Infrastructure & Support', hi: 'आईटी अवसंरचना एवं सहायता', mai: 'आईटी अवसंरचना आ सहायता' },
        description: {
          en: 'Cloud setup, network configuration, containerization with Docker, and 24/7 mission-critical operations.',
          hi: 'क्लाउड सेटअप, नेटवर्क कॉन्फ़िगरेशन, डॉकर कंटेनराइजेशन और 24/7 परिचालन सहायता।',
          mai: 'क्लाउड सेटअप, नेटवर्क प्रबंधन आ चौबीसो घंटा तकनीकी सहायता।',
        },
        icon: 'Server',
      },
    ],
    featuredProjects: [
      {
        title: { en: 'JIGSY Real-Time Collaboration Engine', hi: 'जिग्सी रीयल-टाइम सहभागिता इंजन', mai: 'जिग्सी रीयल-टाइम सहभागिता इंजन' },
        shortDescription: {
          en: 'Low-latency multi-channel communication engine with end-to-end token validation.',
          hi: 'सुरक्षित टोकन प्रमाणीकरण युक्त कम-विलंबता बहु-चैनल संचार मंच।',
          mai: 'सुरक्षित बहु-चैनल संचार आ रीयल-टाइम मैसेजिंग प्लेटफॉर्म।',
        },
        details: {
          en: ['Sub-50ms message propagation', 'Role-based access matrix', 'Encrypted attachments'],
          hi: ['50ms से कम विलंबता', 'भूमिका-आधारित पहुंच नियंत्रण', 'एन्क्रिप्टेड फाइल अटैचमेंट'],
          mai: ['अति त्वरित संदेश सम्प्रेषण', 'भूमिका आधारित सुरक्षा', 'सुरक्षित फाइल आदान-प्रदान'],
        },
        status: 'Active Deployment',
      },
      {
        title: { en: 'Enterprise Candidate Pipeline ATS', hi: 'एंटरप्राइज उम्मीदवार पाइपलाइन एटीएस', mai: 'एंटरप्राइज उम्मीदवार पाइपलाइन एटीएस' },
        shortDescription: {
          en: 'Automated candidate screening, UTR verification, and offer letter generation portal.',
          hi: 'स्वचालित उम्मीदवार स्क्रीनिंग, यूटीआर सत्यापन और ऑफर लेटर निर्माण पोर्टल।',
          mai: 'स्वचालित उम्मीदवार जांच, यूटीआर सत्यापन आ स्वीकृति पत्र निर्माण पोर्टल।',
        },
        details: {
          en: ['Automated PDF generation', 'Dual-entry audit trail', 'Candidate status portal'],
          hi: ['स्वचालित पीडीएफ निर्माण', 'द्वि-प्रविष्टि ऑडिट ट्रेल', 'उम्मीदवार स्थिति ट्रैकर'],
          mai: ['स्वचालित रसीद आ पत्र निर्माण', 'ऑडिट ट्रेल', 'उम्मीदवार स्थिति जांच'],
        },
        status: 'In Production',
      },
    ],
  },
  {
    id: 'sec-youth',
    code: 'JIGSY-SEC-02',
    name: 'JIGSY Youth',
    slug: 'youth',
    motto: {
      en: 'Industrial Apprenticeships, Mentorship & Student Developer Launchpad',
      hi: 'औद्योगिक शिक्षुता, मेंटरशिप एवं छात्र डेवलपर लॉन्चपैड',
      mai: 'औद्योगिक शिक्षुता, युवा मार्गदर्शन आ डेवलपर लॉन्चपैड',
    },
    shortDescription: {
      en: 'Youth-centric engineering development hub offering practical industrial apprenticeships, student developer internships, and capstone co-guidance.',
      hi: 'व्यावहारिक औद्योगिक शिक्षुता, छात्र डेवलपर इंटर्नशिप और कैपस्टोन सह-मार्गदर्शन प्रदान करने वाला युवा-केंद्रित केंद्र।',
      mai: 'व्यावहारिक औद्योगिक शिक्षुता, छात्र इंटर्नशिप आ कैपस्टोन प्रोजेक्ट सह-मार्गदर्शनक मुख्य केंद्र।',
    },
    fullDescription: {
      en: 'JIGSY Youth is committed to democratizing high-quality technical apprenticeships. We eradicate the barrier between textbook computer science and production software engineering through affordable, subsidized tracks with rigorous 24–72 hour verification.',
      hi: 'जिग्सी यूथ उच्च गुणवत्ता वाले तकनीकी इंटर्नशिप को सुलभ बनाने के लिए प्रतिबद्ध है। हम 24-72 घंटे के त्वरित सत्यापन के साथ रियायती शुल्क पर वास्तविक उद्योग अनुभव प्रदान करते हैं।',
      mai: 'जिग्सी यूथ उच्च गुणवत्ताक तकनीकी प्रशिक्षणकेँ जन-जन धरि पहुँचाबय लेल प्रतिबद्ध अछि। २४-७२ घंटाक त्वरित सत्यापन आ अनुदानित शुल्क पर वास्तविक अनुभव।',
    },
    iconName: 'Users',
    colorScheme: {
      badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
      accent: '#2563eb',
    },
    deliverables: {
      en: 'Verified Internship Certifications, Live Project Code & Career Portfolios',
      hi: 'सत्यापित इंटर्नशिप प्रमाण पत्र, लाइव प्रोजेक्ट कोड एवं करियर पोर्टफोलियो',
      mai: 'सत्यापित इंटर्नशिप प्रमाण पत्र, प्रोजेक्ट कोड आ करियर पोर्टफोलियो',
    },
    coreOperations: {
      en: [
        'Hands-On Developer Internships in Full-Stack Web & Python Systems',
        'Co-Guide Mentorship for Final-Year B.Tech Major Capstone Projects',
        'Industrial Simulation Sprints: Git Workflows, Code Auditing & CI/CD',
        'Resume Architecture, Technical Interview Coaching & Career Advisory',
      ],
      hi: [
        'फुल-स्टैक वेब व पायथन सिस्टम में व्यावहारिक डेवलपर इंटर्नशिप',
        'अंतिम वर्ष के बी.टेक कैपस्टोन प्रोजेक्ट हेतु सह-मार्गदर्शन',
        'औद्योगिक सिमुलेशन स्प्रिंट: गिट वर्कफ़्लो, कोड ऑडिटिंग व सीआई/सीडी',
        'रिज्यूमे निर्माण, तकनीकी साक्षात्कार कोचिंग व करियर परामर्श',
      ],
      mai: [
        'फुल-स्टैक वेब आ पायथन सिस्टम में व्यावहारिक इंटर्नशिप',
        'अंतिम वर्षक बी.टेक प्रोजेक्ट लेल मेंटरशिप आ सह-मार्गदर्शन',
        'उद्योग सिमुलेशन: गिट वर्कफ़्लो, कोड समीक्षा आ सीआई/सीडी',
        'रिज्यूमे सुधार, साक्षात्कार तैयारी आ करियर मार्गदर्शन',
      ],
    },
    services: [
      {
        title: { en: 'Skill & Industrial Exposure', hi: 'कौशल एवं औद्योगिक अनुभव', mai: 'कौशल आ औद्योगिक अनुभव' },
        description: {
          en: 'Hands-on skill development programs and industrial mentorship bridging the gap between collegiate theory and work.',
          hi: 'कॉलेज के सिद्धांत और कार्यक्षेत्र के अंतर को पाटने वाले कौशल विकास कार्यक्रम।',
          mai: 'कॉलेजक सिद्धांत आ उद्योगक वास्तविक काजक अंतरकेँ मिटावय वला कार्यक्रम।',
        },
        icon: 'Briefcase',
      },
      {
        title: { en: 'Structured 30 to 90-Day Tracks', hi: 'संरचित 30 से 90 दिवसीय ट्रैक', mai: 'संरचित ३० सँ ९० दिनक ट्रैक' },
        description: {
          en: 'From foundational certification to research-oriented tracks with full course fee waiver.',
          hi: 'मूल प्रमाणन से लेकर अनुसंधान-उन्मुख ट्रैक तक, पूर्ण पाठ्यक्रम शुल्क छूट के साथ।',
          mai: 'मूल प्रमाणन सँ लय कऽ उच्च अनुसंधान ट्रैक धरि, पूर्ण कोर्स शुल्क माफीक संग।',
        },
        icon: 'Award',
      },
    ],
    featuredProjects: [
      {
        title: { en: 'JIGSY Youth Apprenticeship Batch 2025–26', hi: 'जिग्सी यूथ शिक्षुता बैच 2025–26', mai: 'जिग्सी यूथ शिक्षुता बैच २०२५–२६' },
        shortDescription: {
          en: 'Co-guided over 500+ undergraduate engineering scholars across India.',
          hi: 'भारत भर के 500+ स्नातक इंजीनियरिंग विद्यार्थियों का मार्गदर्शन।',
          mai: 'भारत भरक ५००+ इंजीनियरिंग छात्रक सफल मार्गदर्शन।',
        },
        details: {
          en: ['100% course fee subsidy', 'Zero dummy filling policy', '24-72h confirmation'],
          hi: ['100% कोर्स शुल्क सब्सिडी', 'शून्य डमी फॉर्म नीति', '24-72 घंटे में पुष्टि'],
          mai: ['१००% कोर्स शुल्क सब्सिडी', 'पारदर्शी प्रक्रिया', '२४-७२ घंटा में पुष्टि'],
        },
        status: 'Open for Enrollment',
      },
    ],
  },
  {
    id: 'sec-rd',
    code: 'JIGSY-SEC-03',
    name: 'JIGSY R&D',
    slug: 'rd',
    motto: {
      en: 'Foundational Research, Algorithmic Systems & Peer-Reviewed Discovery',
      hi: 'मौलिक अनुसंधान, एल्गोरिदम प्रणाली एवं समकक्ष-समीक्षित खोज',
      mai: 'मौलिक अनुसंधान, एल्गोरिदम प्रणाली आ शोध खोज',
    },
    shortDescription: {
      en: "Jigsy's dedicated R&D cell focused on core scientific discovery, algorithm design, distributed architectures, and circular economy resource allocation.",
      hi: 'वैज्ञानिक खोज, एल्गोरिदम डिजाइन, वितरित आर्किटेक्चर और चक्रीय संसाधन आवंटन पर केंद्रित अनुसंधान सेल।',
      mai: 'वैज्ञानिक अनुसंधान, एल्गोरिदम डिजाइन आ संसाधन आवंटन पर केंद्रित अनुसंधान प्रभाग।',
    },
    fullDescription: {
      en: "JIGSY R&D Cell conducts foundational investigation into high-throughput computing, combinatorial scheduling, and circular economy resource redistribution. Our publications have appeared in Springer Nature and international conference proceedings.",
      hi: 'जिग्सी आरएंडडी सेल उच्च-थ्रूपुट कंप्यूटिंग, कॉम्बिनेटोरियल शेड्यूलिंग और चक्रीय अर्थव्यवस्था संसाधन पुनर्वितरण में मौलिक शोध करता है।',
      mai: 'जिग्सी आरएंडडी सेल उच्च कंप्यूटिंग आ संसाधन पुनर्वितरण में मौलिक शोध करैत अछि। हमर शोध स्प्रिंगर नेचर में प्रकाशित भऽ चुकल अछि।',
    },
    iconName: 'Cpu',
    colorScheme: {
      badge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
      accent: '#0891b2',
    },
    deliverables: {
      en: 'Research Papers, Algorithmic Blueprints & Academic Patents',
      hi: 'शोध पत्र, एल्गोरिदम ब्लूप्रिंट एवं शैक्षणिक पेटेंट',
      mai: 'शोध पत्र, एल्गोरिदम ब्लूप्रिंट आ शैक्षणिक पेटेंट',
    },
    coreOperations: {
      en: [
        'Priority-Based Decay Allocation Heuristics (Springer Nature published)',
        'Sustainable Circular Economy Resource Redistribution Architectures',
        'Cryptographic Supply Verification & Anti-Tampering Protocols',
        'High-Concurrency Database Isolation & Tatkal Engine Simulations',
      ],
      hi: [
        'प्राथमिकता-आधारित डीके आवंटन एल्गोरिदम (स्प्रिंगर नेचर प्रकाशित)',
        'सतत चक्रीय अर्थव्यवस्था संसाधन पुनर्वितरण आर्किटेक्चर',
        'क्रिप्टोग्राफिक आपूर्ति सत्यापन एवं छेड़छाड़-रोधी प्रोटोकॉल',
        'उच्च-समवर्ती डेटाबेस पृथक्करण व तत्काल इंजन सिमुलेशन',
      ],
      mai: [
        'प्राथमिकता आधारित आवंटन एल्गोरिदम (स्प्रिंगर नेचर में प्रकाशित)',
        'सतत चक्रीय अर्थव्यवस्था संसाधन पुनर्वितरण प्रणाली',
        'क्रिप्टोग्राफिक सत्यापन आ सुरक्षा प्रोटोकॉल',
        'उच्च क्षमता डेटाबेस सिमुलेशन',
      ],
    },
    services: [
      {
        title: { en: 'Academic & Industry Research Guidance', hi: 'शैक्षणिक एवं औद्योगिक शोध मार्गदर्शन', mai: 'शैक्षणिक आ औद्योगिक शोध मार्गदर्शन' },
        description: {
          en: 'Assisting scholars and corporate laboratories with formal algorithmic proofs and experimental benchmarks.',
          hi: 'विद्वानों व कॉर्पोरेट प्रयोगशालाओं को एल्गोरिदम प्रमाण और प्रायोगिक बेंचमार्क में सहायता।',
          mai: 'विद्वान आ प्रयोगशालाकेँ एल्गोरिदम आ प्रायोगिक विश्लेषण में मार्गदर्शन।',
        },
        icon: 'BookOpen',
      },
    ],
    featuredProjects: [
      {
        title: { en: 'Priority-Based Decay Allocation Heuristics', hi: 'प्राथमिकता-आधारित डीके आवंटन एल्गोरिदम', mai: 'प्राथमिकता-आधारित डीके आवंटन एल्गोरिदम' },
        shortDescription: {
          en: 'Published in Springer Nature, modeling decay schedules in high-demand supply chains.',
          hi: 'स्प्रिंगर नेचर में प्रकाशित, उच्च मांग वाली आपूर्ति श्रृंखलाओं में शेड्यूलिंग मॉडल।',
          mai: 'स्प्रिंगर नेचर में प्रकाशित, उच्च मांग आपूर्ति श्रृंखला में शेड्यूलिंग मॉडल।',
        },
        details: {
          en: ['Springer Nature indexed', 'Polynomial runtime bounds', 'Verified simulation data'],
          hi: ['स्प्रिंगर नेचर अनुक्रमित', 'बहुपद रनटाइम सीमाएं', 'सत्यापित सिमुलेशन डेटा'],
          mai: ['स्प्रिंगर नेचर में अनुक्रमित', 'गणितीय प्रमाण', 'प्रमाणित सिमुलेशन'],
        },
        status: 'Peer Reviewed & Published',
      },
    ],
  },
  {
    id: 'sec-digitech',
    code: 'JIGSY-SEC-04',
    name: 'JIGSY DigiTech',
    slug: 'digitech',
    motto: {
      en: 'Books, Global ISBN Publishing, Papers, Posters & Multimedia Creation',
      hi: 'पुस्तकें, वैश्विक आईएसबीएन प्रकाशन, शोध पत्र, पोस्टर एवं मल्टीमीडिया निर्माण',
      mai: 'पुस्तक, वैश्विक आईएसबीएन प्रकाशन, शोध पत्र आ मल्टीमीडिया निर्माण',
    },
    shortDescription: {
      en: 'The specialized publishing and multimedia production arm responsible for authoring and distributing textbooks, research papers, and institutional branding.',
      hi: 'पाठ्यपुस्तकों, शोध पत्रों, सम्मेलनों और संस्थागत ब्रांडिंग के लेखन और वितरण हेतु उत्तरदायी प्रकाशन शाखा।',
      mai: 'पाठ्यपुस्तक, शोध पत्र आ संस्थागत ब्रांडिंग लेल समर्पित प्रकाशन शाखा।',
    },
    fullDescription: {
      en: 'JIGSY DigiTech bridges technical knowledge with global circulation. Notable releases include "Mastering DSA Without Fear" by Jigyasu Vatsa (Amazon ISBN). We provide complete layout typesetting, academic proceedings preparation, and high-impact digital outreach.',
      hi: 'जिग्सी डिजीटेक तकनीकी ज्ञान को वैश्विक प्रसार से जोड़ता है। प्रमुख प्रकाशनों में जिज्ञासु वत्स द्वारा रचित "मास्टरिंग डीएसए विदाउट फियर" (अमेज़न आईएसबीएन) शामिल है।',
      mai: 'जिग्सी डिजीटेक तकनीकी ज्ञानकेँ वैश्विक स्तर पर प्रसारित करैत अछि। जिज्ञासु वत्सक "मास्टरिंग डीएसए विदाउट फियर" (अमेज़न आईएसबीएन) प्रमुख उदाहरण अछि।',
    },
    iconName: 'Tv',
    colorScheme: {
      badge: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
      accent: '#9333ea',
    },
    deliverables: {
      en: 'Textbooks, Research Publications, Digital Reels & Brand Assets',
      hi: 'पाठ्यपुस्तकें, शोध प्रकाशन, डिजिटल रील्स एवं ब्रांड सामग्री',
      mai: 'पाठ्यपुस्तक, शोध प्रकाशन, डिजिटल रील्स आ ब्रांड सामग्री',
    },
    coreOperations: {
      en: [
        'Textbook Authoring & Global ISBN Publishing ("Mastering DSA Without Fear" on Amazon)',
        'Conference Abstract & ISBN Proceeding Typesetting and Distribution',
        'Technical Reels, Short-Form Engineering Explainers & Video Media',
        'Corporate & Academic Advertisements, Infographics & Digital Posters',
      ],
      hi: [
        'पाठ्यपुस्तक लेखन व वैश्विक आईएसबीएन प्रकाशन (अमेज़न पर उपलब्ध)',
        'सम्मेलन सार व आईएसबीएन कार्यवाही टाइपसेटिंग और वितरण',
        'तकनीकी रील्स, लघु इंजीनियरिंग व्याख्याकार व वीडियो मीडिया',
        'कॉर्पोरेट और शैक्षणिक विज्ञापन, इन्फोग्राफिक्स व डिजिटल पोस्टर',
      ],
      mai: [
        'पाठ्यपुस्तक लेखन आ वैश्विक आईएसबीएन प्रकाशन (अमेज़न पर उपलब्ध)',
        'सम्मेलन सार आ आईएसबीएन प्रकाशन',
        'तकनीकी रील्स आ लघु व्याख्यात्मक वीडियो',
        'विज्ञापन, इन्फोग्राफिक्स आ डिजिटल पोस्टर',
      ],
    },
    services: [
      {
        title: { en: 'Digital Media & Content Publishing', hi: 'डिजिटल मीडिया एवं सामग्री प्रकाशन', mai: 'डिजिटल मीडिया आ सामग्री प्रकाशन' },
        description: {
          en: 'Professional authoring, editing, graphic design, and Amazon/Kindle publishing workflows.',
          hi: 'पेशेवर लेखन, संपादन, ग्राफिक डिजाइन और अमेज़न/किंडल प्रकाशन वर्कफ़्लो।',
          mai: 'पेशेवर लेखन, संपादन, डिजाइन आ अमेज़न/किंडल प्रकाशन।',
        },
        icon: 'Film',
      },
    ],
    featuredProjects: [
      {
        title: { en: 'Mastering DSA Without Fear (Global ISBN)', hi: 'मास्टरिंग डीएसए विदाउट फियर (ग्लोबल आईएसबीएन)', mai: 'मास्टरिंग डीएसए विदाउट फियर (ग्लोबल आईएसबीएन)' },
        shortDescription: {
          en: 'Bestselling algorithmic handbook authored by Jigyasu Vatsa, published on Amazon.',
          hi: 'जिज्ञासु वत्स द्वारा रचित लोकप्रिय एल्गोरिदम हैंडबुक, अमेज़न पर प्रकाशित।',
          mai: 'जिज्ञासु वत्स द्वारा रचित प्रसिद्ध एल्गोरिदम हैंडबुक, अमेज़न पर प्रकाशित।',
        },
        details: {
          en: ['Global ISBN registered', '500+ solved algorithmic proofs', 'Worldwide distribution'],
          hi: ['ग्लोबल आईएसबीएन पंजीकृत', '500+ हल किए गए एल्गोरिदम', 'विश्वव्यापी वितरण'],
          mai: ['ग्लोबल आईएसबीएन पंजीकृत', '५००+ एल्गोरिदम समाधान', 'विश्वव्यापी वितरण'],
        },
        status: 'Published Globally',
      },
    ],
  },
  {
    id: 'sec-consult',
    code: 'JIGSY-SEC-05',
    name: 'JIGSY Consult',
    slug: 'consult',
    motto: {
      en: 'Corporate Formations, GST, DSC & Strategic Legal Governance Advisory',
      hi: 'कॉर्पोरेट गठन, जीएसटी, डीएससी एवं रणनीतिक विधिक सुशासन परामर्श',
      mai: 'कॉर्पोरेट गठन, जीएसटी, डीएससी आ रणनीतिक विधिक परामर्श',
    },
    shortDescription: {
      en: 'Comprehensive business incorporation, regulatory taxation, and institutional consulting supporting entrepreneurs and enterprises.',
      hi: 'उद्यमियों और कंपनियों को विधिक अनुपालन, पंजीकरण और रणनीतिक प्रशासन में सहायता देने वाली परामर्श शाखा।',
      mai: 'उद्यमी आ संस्था सभकेँ विधिक अनुपालन, पंजीकरण आ रणनीतिक प्रशासन में पूर्ण सहायता।',
    },
    fullDescription: {
      en: 'JIGSY Consult removes bureaucratic frictions for start-ups, colleges, and commercial firms. We handle Private Limited / LLP formations, GST monthly return structuring, Class 3 Digital Signature Certificate (DSC) token issuance, and institutional academic affiliations.',
      hi: 'जिग्सी कंसल्ट स्टार्ट-अप और कंपनियों के लिए विधिक प्रक्रियाओं को सरल बनाता है। हम प्राइवेट लिमिटेड/एलएलपी गठन, जीएसटी रिटर्न, क्लास 3 डीएससी टोकन जारी करने और शैक्षणिक संबद्धता का प्रबंधन करते हैं।',
      mai: 'जिग्सी कंसल्ट स्टार्ट-अप आ व्यवसायक विधिक प्रक्रियाकेँ सरल बनबैत अछि। प्राइवेट लिमिटेड/एलएलपी गठन, जीएसटी, क्लास ३ डीएससी टोकन आ शैक्षणिक संबद्धता।',
    },
    iconName: 'Scale',
    colorScheme: {
      badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      accent: '#d97706',
    },
    deliverables: {
      en: 'Legal Certifications, GST Filings, DSC Tokens & Advisory Reports',
      hi: 'विधिक प्रमाणन, जीएसटी फाइलिंग, डीएससी टोकन एवं परामर्श रिपोर्ट',
      mai: 'विधिक प्रमाणन, जीएसटी फाइलिंग, डीएससी टोकन आ रिपोर्ट',
    },
    coreOperations: {
      en: [
        'Company Registrations (Private Limited, LLP, OPC & Section 8 Formations)',
        'GST Registration, Monthly Return Filing & Tax Compliance Structuring',
        'Digital Signature Certificates (Class 3 DSC Issuance & Token Setup)',
        'Academic Enrollment Advisory & Institutional Affiliation Consulting',
      ],
      hi: [
        'कंपनी पंजीकरण (प्राइवेट लिमिटेड, एलएलपी, ओपीसी एवं धारा 8 गठन)',
        'जीएसटी पंजीकरण, मासिक रिटर्न फाइलिंग एवं कर अनुपालन',
        'डिजिटल हस्ताक्षर प्रमाण पत्र (क्लास 3 डीएससी टोकन सेटअप)',
        'शैक्षणिक प्रवेश परामर्श एवं संस्थागत संबद्धता मार्गदर्शन',
      ],
      mai: [
        'कंपनी पंजीकरण (प्राइवेट लिमिटेड, एलएलपी, ओपीसी आ सेक्शन ८)',
        'जीएसटी पंजीकरण आ रिटर्न फाइलिंग',
        'डिजिटल हस्ताक्षर प्रमाण पत्र (क्लास ३ डीएससी टोकन)',
        'शैक्षणिक परामर्श आ संस्थागत संबद्धता मार्गदर्शन',
      ],
    },
    services: [
      {
        title: { en: 'Company Registration & Compliance', hi: 'कंपनी पंजीकरण एवं अनुपालन', mai: 'कंपनी पंजीकरण आ अनुपालन' },
        description: {
          en: 'End-to-end MCA filing, SPICe+ documentation, DIN/PAN/TAN allotment, and bylaws drafting.',
          hi: 'एमसीए फाइलिंग, स्पाइस+ दस्तावेजीकरण, डीआईएन/पैन/टैन आवंटन और उपनियम प्रारूपण।',
          mai: 'एमसीए फाइलिंग, कंपनी पंजीकरण, पैन/टैन आवंटन आ विधिक दस्तावेजीकरण।',
        },
        icon: 'FileText',
      },
      {
        title: { en: 'GST & Digital Signature (DSC)', hi: 'जीएसटी एवं डिजिटल हस्ताक्षर (DSC)', mai: 'जीएसटी आ डिजिटल हस्ताक्षर (DSC)' },
        description: {
          en: 'Expedited Class 3 DSC token generation and monthly GST returns for MSME enterprises.',
          hi: 'एमएसएमई उद्यमों के लिए त्वरित क्लास 3 डीएससी टोकन जनरेशन और मासिक जीएसटी रिटर्न।',
          mai: 'एमएसएमई उद्यम लेल क्लास ३ डीएससी टोकन आ मासिक जीएसटी रिटर्न।',
        },
        icon: 'ShieldCheck',
      },
    ],
    featuredProjects: [
      {
        title: { en: 'Bihar & PAN-India MSME Compliance Cell', hi: 'बिहार एवं अखिल भारतीय एमएसएमई अनुपालन सेल', mai: 'बिहार आ अखिल भारतीय एमएसएमई अनुपालन सेल' },
        shortDescription: {
          en: 'Assisted 120+ entities in successful incorporation and statutory tax structuring.',
          hi: '120+ संस्थाओं को सफल निगमन और वैधानिक कर संरचना में सहायता प्रदान की।',
          mai: '१२०+ संस्था सभकेँ सफल निगमन आ कर संरचना में सहायता।',
        },
        details: {
          en: ['100% statutory clearance', 'Average turnaround 4 business days', 'Active advisory'],
          hi: ['100% वैधानिक स्वीकृति', 'औसत समय सीमा 4 कार्य दिवस', 'सक्रिय परामर्श'],
          mai: ['१००% वैधानिक स्वीकृति', '४ दिनक औसत समय', 'सक्रिय विधिक सेवा'],
        },
        status: 'Operational',
      },
    ],
  },
  {
    id: 'sec-edutech',
    code: 'JIGSY-SEC-06',
    name: 'JIGSY EduTech',
    slug: 'edutech',
    motto: {
      en: 'Structured Computing, Algorithm Curriculums & Interactive Sandboxes',
      hi: 'संरचित कंप्यूटिंग, एल्गोरिदम पाठ्यक्रम एवं इंटरैक्टिव सैंडबॉक्स',
      mai: 'संरचित कंप्यूटिंग, एल्गोरिदम पाठ्यक्रम आ इंटरैक्टिव सैंडबॉक्स',
    },
    shortDescription: {
      en: 'The emerging academic learning platform designed to host structured online coursework in Data Structures, Advanced Algorithms, and AI architectures.',
      hi: 'डेटा संरचना, उन्नत एल्गोरिदम और एआई आर्किटेक्चर में ऑनलाइन पाठ्यक्रम आयोजित करने वाला शिक्षण मंच।',
      mai: 'डेटा स्ट्रक्चर, उन्नत एल्गोरिदम आ एआई में ऑनलाइन पाठ्यक्रमक शैक्षणिक मंच।',
    },
    fullDescription: {
      en: 'JIGSY EduTech combines pedagogical clarity with browser-based code sandboxes. Spearheaded by academic literature and textbook curricula, our platform prepares students for competitive programming, FAANG/tier-1 technical sprints, and scientific certifications.',
      hi: 'जिग्सी एडुटेक ब्राउज़र-आधारित कोड सैंडबॉक्स के साथ शैक्षणिक स्पष्टता प्रदान करता है। हमारा मंच छात्रों को प्रतिस्पर्धी प्रोग्रामिंग और टियर-1 तकनीकी साक्षात्कारों के लिए तैयार करता है।',
      mai: 'जिग्सी एडुटेक आधुनिक तकनीक संग कोडिंग सीखबाक सरल माध्यम अछि। ई मंच छात्रकेँ प्रतियोगी प्रोग्रामिंग आ साक्षात्कार लेल तैयार करैत अछि।',
    },
    iconName: 'GraduationCap',
    colorScheme: {
      badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
      accent: '#e11d48',
    },
    deliverables: {
      en: 'Interactive Browser Sandboxes, Course Credentials & Masterclasses',
      hi: 'इंटरैक्टिव ब्राउज़र सैंडबॉक्स, कोर्स प्रमाण पत्र एवं मास्टरक्लास',
      mai: 'इंटरैक्टिव कोड सैंडबॉक्स, कोर्स प्रमाण पत्र आ मास्टरक्लास',
    },
    coreOperations: {
      en: [
        'Interactive Browser-Based Code Sandboxes',
        'Modular DAA (Design & Analysis of Algorithms) Course Tracks',
        'Pre-recorded & Live Hybrid Masterclasses by Jigyasu Vatsa',
        'Algorithmic Complexity Visualizers & Dynamic Programming Drills',
      ],
      hi: [
        'इंटरैक्टिव ब्राउज़र-आधारित कोड सैंडबॉक्स',
        'मॉड्यूलर डीएए (एल्गोरिदम डिजाइन व विश्लेषण) कोर्स ट्रैक',
        'जिज्ञासु वत्स द्वारा लाइव हाइब्रिड मास्टरक्लास',
        'एल्गोरिदम विजुअलाइज़र और डायनामिक प्रोग्रामिंग अभ्यास',
      ],
      mai: [
        'ब्राउज़र आधारित कोड सैंडबॉक्स',
        'एल्गोरिदम डिजाइन आ विश्लेषणक मॉड्यूलर ट्रैक',
        'जिज्ञासु वत्स द्वारा लाइव मास्टरक्लास',
        'डायनामिक प्रोग्रामिंग अभ्यास आ विजुअलाइज़र',
      ],
    },
    services: [
      {
        title: { en: 'Design & Analysis of Algorithms (DAA)', hi: 'एल्गोरिदम डिजाइन एवं विश्लेषण (DAA)', mai: 'एल्गोरिदम डिजाइन आ विश्लेषण (DAA)' },
        description: {
          en: 'Deep dives into recurrence relations, amortized analysis, greedy algorithms, and dynamic programming.',
          hi: 'रिकरेंस रिलेशन, अमॉर्टाइज्ड विश्लेषण, ग्रीडी और डायनामिक प्रोग्रामिंग का गहन अध्ययन।',
          mai: 'रिकरेंस रिलेशन, ग्रीडी आ डायनामिक प्रोग्रामिंगक गहन अध्ययन।',
        },
        icon: 'BookOpen',
      },
    ],
    featuredProjects: [
      {
        title: { en: 'Next-Gen Interactive Code Sandbox Engine', hi: 'नेक्स्ट-जेन इंटरैक्टिव कोड सैंडबॉक्स इंजन', mai: 'नेक्स्ट-जेन इंटरैक्टिव कोड सैंडबॉक्स इंजन' },
        shortDescription: {
          en: 'In-browser compilation and memory-tracking suite for learning algorithms.',
          hi: 'एल्गोरिदम सीखने हेतु ब्राउज़र-आधारित संकलन और मेमोरी-ट्रैकिंग टूल।',
          mai: 'एल्गोरिदम सीखबाक लेल ब्राउज़र आधारित कंपाइलर आ टूल।',
        },
        details: {
          en: ['Multi-language support (C++, Python, JS)', 'Memory complexity meter', 'Instant test suite'],
          hi: ['बहुभाषी समर्थन (C++, पायथन, जेएस)', 'मेमोरी जटिलता मीटर', 'त्वरित परीक्षण सूट'],
          mai: ['बहुभाषी समर्थन (C++, पायथन, जेएस)', 'जटिलता मापक', 'त्वरित परीक्षण'],
        },
        status: 'Under Active Rollout',
      },
    ],
  },
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-01',
    title: 'Full Stack Web & Cloud Engineer',
    sectorSlug: 'tech',
    sectorName: 'JIGSY Tech',
    company: 'Jigyasu Integrated Global Services Pvt Ltd',
    location: 'Darbhanga / Remote',
    type: 'Full-time',
    experience: '1–3 Years',
    salaryStipend: '₹4.5L – ₹7.2L P.A.',
    description: 'We are seeking an enthusiastic engineer skilled in React, Node.js/Express, TypeScript, and relational databases (PostgreSQL/MySQL) to architect high-concurrency client portals and ATS engines.',
    requirements: [
      'Strong proficiency in TypeScript, React, and Tailwind CSS',
      'Solid experience with Node.js/Express REST APIs and database schema normalization',
      'Familiarity with Git branching, Docker containerization, and cloud hosting',
      'Ability to write clean, self-documenting code with unit test coverage',
    ],
    postedAt: '2026-11-01',
    isActive: true,
  },
  {
    id: 'job-02',
    title: 'Junior Research Fellow - Algorithmic Systems',
    sectorSlug: 'rd',
    sectorName: 'JIGSY R&D',
    company: 'Jigyasu Integrated Global Services Pvt Ltd',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '0–2 Years / M.Tech / B.Tech',
    salaryStipend: '₹35,000 – ₹50,000 / month',
    description: 'Collaborate directly with our Chief Architect on combinatorial scheduling heuristics, decay allocation algorithms, and academic manuscripts intended for Springer/IEEE indexed conferences.',
    requirements: [
      'Strong foundation in Discrete Mathematics, Probability, and Analysis of Algorithms',
      'Proficiency in Python or C++ for algorithmic simulation and statistical benchmarking',
      'Familiarity with LaTeX manuscript typesetting and academic citation workflows',
      'Prior participation in competitive programming or academic research projects is a plus',
    ],
    postedAt: '2026-11-04',
    isActive: true,
  },
  {
    id: 'job-03',
    title: 'Student Developer Intern - Full Stack Sprints',
    sectorSlug: 'youth',
    sectorName: 'JIGSY Youth',
    company: 'Jigyasu Integrated Global Services Pvt Ltd',
    location: 'Remote (All India)',
    type: 'Internship',
    experience: 'Fresher / Current Student',
    salaryStipend: 'Performance-based Stipend + Verifiable Credentials',
    description: 'Join our cohort of young developer apprentices. Build practical microservices, collaborate in live Git repositories, and earn accredited industrial completion certificates.',
    requirements: [
      'Currently enrolled in B.Tech / MCA / BCA / B.Sc (Computer Science / IT / ECE)',
      'Basic knowledge of JavaScript/TypeScript, HTML, CSS, and Git',
      'Eagerness to learn production standards and complete assigned weekly sprints',
    ],
    postedAt: '2026-11-05',
    isActive: true,
  },
  {
    id: 'job-04',
    title: 'Corporate Compliance & Legal Advisory Associate',
    sectorSlug: 'consult',
    sectorName: 'JIGSY Consult',
    company: 'Jigyasu Integrated Global Services Pvt Ltd',
    location: 'Darbhanga / Hybrid',
    type: 'Full-time',
    experience: '1–3 Years',
    salaryStipend: '₹3.6L – ₹5.5L P.A.',
    description: 'Support entrepreneurs and institutional clients with MCA company incorporations (Pvt Ltd, LLP), GST monthly returns, Class 3 DSC token setups, and regulatory audits.',
    requirements: [
      'Degree in Commerce, Law (LLB), or Corporate Secretaryship (CS Executive / Inter)',
      'Hands-on familiarity with MCA V3 portal, SPICe+ filings, and GST portal filings',
      'Exceptional written communication and client coordination abilities',
    ],
    postedAt: '2026-11-02',
    isActive: true,
  },
  {
    id: 'job-05',
    title: 'Technical Content & Publishing Coordinator',
    sectorSlug: 'digitech',
    sectorName: 'JIGSY DigiTech',
    company: 'Jigyasu Integrated Global Services Pvt Ltd',
    location: 'Remote',
    type: 'Part-time',
    experience: '0–2 Years',
    salaryStipend: '₹18,000 – ₹28,000 / month',
    description: 'Assist our publishing arm in editing engineering manuscripts, authoring short-form technical reels, preparing ISBN proceeding drafts, and managing Amazon KDP digital distributions.',
    requirements: [
      'Demonstrated experience with technical writing, typography, or academic typesetting',
      'Familiarity with Canva, Adobe Premiere / DaVinci Resolve, or Figma',
      'Strong eye for detail, grammar, and technical accuracy',
    ],
    postedAt: '2026-11-03',
    isActive: true,
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Komal Jha',
    role: 'HR Intern at JIGSY INDIA, Student of BBA',
    rating: 5,
    comment: 'Submitted report on "Design and Development of an HR Management Framework". The hybrid structure with daily meetings and practical workplace mentoring made this an invaluable learning experience.',
    date: 'May 2026',
  },
  {
    id: 'rev-2',
    name: 'Amanul Haque',
    role: 'Manager (in charge), Domain HRD Admin & Finance at JIGSY INDIA',
    rating: 5,
    comment: 'Our industrial-oriented learning model is designed so students from BA, B.Sc, B.Com, BBA, and B.Tech can seamlessly collaborate. 100% course fee waiver allows everyone to grow together with India.',
    date: 'April 2026',
  },
  {
    id: 'rev-3',
    name: 'Dr. Gyanvati Jha',
    role: 'Chief of R & D Cell, JIGSY INDIA',
    rating: 5,
    comment: 'Fostering academic rigor, paper writing, referencing, and scientific curiosity. JIGSY provides youth with foundational research literacy and structured publication guidance.',
    date: 'March 2026',
  },
];

export const INITIAL_EMPLOYEES: EmployeeRecord[] = [
  {
    employeeId: 'JIGSY-EMP-001',
    fullName: 'Subhash Chandra Jha',
    designation: 'Director & Governance Lead',
    department: 'Executive Board',
    joiningDate: '2025-01-10',
    status: 'Active',
    officialEmail: 'subhash.jha@jigsyindia.com',
  },
  {
    employeeId: 'JIGSY-EMP-002',
    fullName: 'Jigyasu Vatsa',
    designation: 'Founder & Chief Technology Architect',
    department: 'Engineering & R&D',
    joiningDate: '2025-01-10',
    status: 'Active',
    officialEmail: 'jigyasu.vatsa@gmail.com',
  },
  {
    employeeId: 'JIGSY-EMP-015',
    fullName: 'Amit Kumar Mishra',
    designation: 'Senior Full Stack Lead',
    department: 'JIGSY Tech',
    joiningDate: '2025-03-01',
    status: 'Active',
    officialEmail: 'amit.m@jigsyindia.com',
  },
  {
    employeeId: 'JIGSY-EMP-024',
    fullName: 'Neha Kumari',
    designation: 'Compliance Officer',
    department: 'JIGSY Consult',
    joiningDate: '2025-04-15',
    status: 'Active',
    officialEmail: 'neha.k@jigsyindia.com',
  },
];
