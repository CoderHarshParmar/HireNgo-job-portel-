const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Job = require("./models/Job");
const Internship = require("./models/Internship");
const Fellowship = require("./models/Fellowship");
const NGO = require("./models/NGO");
const FAQ = require("./models/FAQ");

dotenv.config();

// ============================================================
// JOBS — 5 per Cause Category (Education, Environment, Healthcare) = 15 Total
// ============================================================
const jobs = [
  // --- Education (5) ---
  {
    title: "Frontend Web Developer (EdTech)",
    organization: "Pratham Education Foundation",
    city: "Ahmedabad",
    cause: "Education",
    jobType: "Full Time",
    salary: "₹28,000 - ₹40,000",
    description:
      "Build accessible, mobile-first learning interfaces supporting Pratham's digital education programs for children across Gujarat.",
    responsibilities: [
      "Develop responsive React interfaces for learning portals",
      "Optimize low-bandwidth web experiences for rural learners",
      "Collaborate with curriculum designers and field educators",
    ],
    requirements: [
      "Proficiency in HTML, CSS, JavaScript, and React.js",
      "Understanding of responsive and accessible UI design",
      "Passion for public education initiatives",
    ],
    about:
      "Pratham Education Foundation is one of India's largest non-profits focused on improving the quality of education for underprivileged children.",
    website: "https://www.pratham.org",
    applyLink: "https://www.pratham.org/get-involved/",
  },
  {
    title: "Science Communication Coordinator",
    organization: "Vikram A. Sarabhai Community Science Centre (VASCSC)",
    city: "Ahmedabad",
    cause: "Education",
    jobType: "Full Time",
    salary: "₹22,000 - ₹32,000",
    description:
      "Plan and facilitate hands-on STEM workshops, science exhibitions, and school outreach modules across Gujarat.",
    responsibilities: [
      "Design interactive science and mathematics learning activities",
      "Coordinate teacher training sessions and student labs",
      "Document program impact reports for partner schools",
    ],
    requirements: [
      "Degree in Science, Education, or Communication",
      "Strong facilitation skills in English, Hindi, or Gujarati",
      "Interest in experiential STEM learning",
    ],
    about:
      "Established in 1966 in Ahmedabad, VASCSC promotes science education and inquiry-based learning among students and teachers.",
    website: "https://vascsc.org",
    applyLink: "https://vascsc.org",
  },
  {
    title: "Accessible Content Designer",
    organization: "Blind People's Association (BPA)",
    city: "Rajkot",
    cause: "Education",
    jobType: "Part Time",
    salary: "₹14,000 - ₹20,000",
    description:
      "Create inclusive educational graphics, audio-ready resources, and digital awareness materials supporting learners with disabilities.",
    responsibilities: [
      "Prepare high-contrast visual and accessible digital materials",
      "Assist educators with assistive-tech friendly formats",
      "Maintain brand consistency across outreach campaigns",
    ],
    requirements: [
      "Experience with Canva, Figma, or Adobe design tools",
      "Awareness of web accessibility standards (WCAG basics)",
      "Empathy and collaborative mindset",
    ],
    about:
      "Blind People's Association (BPA), headquartered in Ahmedabad, works across Gujarat in inclusive education, rehabilitation, and vocational training.",
    website: "https://www.bpaindia.org",
    applyLink: "https://www.bpaindia.org",
  },
  {
    title: "Program Associate — Learning Outcomes",
    organization: "Teach For India",
    city: "Surat",
    cause: "Education",
    jobType: "Full Time",
    salary: "₹25,000 - ₹35,000",
    description:
      "Support fellows and partner schools with student assessment tracking, coaching logistics, and community engagement.",
    responsibilities: [
      "Analyze classroom literacy and numeracy progress data",
      "Coordinate parent-community workshops in low-income schools",
      "Assist regional program managers with reporting",
    ],
    requirements: [
      "Bachelor's degree in any discipline",
      "Comfort with spreadsheets, data tracking, and presentations",
      "Strong organizational and interpersonal skills",
    ],
    about:
      "Teach For India is a non-profit organization working to eliminate educational inequity across India through leadership development.",
    website: "https://www.teachforindia.org",
    applyLink: "https://www.teachforindia.org/careers",
  },
  {
    title: "Youth Learning Facilitator",
    organization: "Manav Sadhna",
    city: "Vadodara",
    cause: "Education",
    jobType: "Internship",
    salary: "₹8,000 - ₹12,000",
    description:
      "Mentor children and youth at community learning centers through after-school tutoring, life skills, and creative arts.",
    responsibilities: [
      "Conduct engaging after-school learning circles",
      "Support life-skills and digital literacy sessions",
      "Track daily attendance and student growth stories",
    ],
    requirements: [
      "Graduate or final-year student with mentoring interest",
      "Warm communication skills with children and families",
      "Willingness to work closely with communities",
    ],
    about:
      "Manav Sadhna, based near Gandhi Ashram in Ahmedabad, serves underprivileged communities through holistic education, nutrition, and youth empowerment.",
    website: "https://manavsadhna.org",
    applyLink: "https://manavsadhna.org",
  },

  // --- Environment (5) ---
  {
    title: "Environmental Education Officer",
    organization: "Centre for Environment Education (CEE)",
    city: "Ahmedabad",
    cause: "Environment",
    jobType: "Full Time",
    salary: "₹26,000 - ₹38,000",
    description:
      "Develop school and community sustainability programs focusing on waste reduction, biodiversity, and climate literacy.",
    responsibilities: [
      "Design eco-club activities and sustainability toolkits",
      "Facilitate educator workshops on climate education",
      "Coordinate regional green campus assessments",
    ],
    requirements: [
      "Degree in Environmental Science, Sustainability, or Education",
      "Strong presentation and writing skills",
      "Experience conducting community or school workshops",
    ],
    about:
      "CEE is a national institution headquartered in Ahmedabad dedicated to creating environmental awareness and sustainable development education.",
    website: "https://www.ceeindia.org",
    applyLink: "https://www.ceeindia.org",
  },
  {
    title: "GIS & Commons Field Analyst",
    organization: "Foundation for Ecological Security (FES)",
    city: "Vadodara",
    cause: "Environment",
    jobType: "Full Time",
    salary: "₹30,000 - ₹42,000",
    description:
      "Map village commons, watershed zones, and ecological restoration progress across dryland regions of Gujarat.",
    responsibilities: [
      "Create watershed and land-use maps using QGIS",
      "Support field teams with mobile data collection",
      "Prepare visual ecological briefs for village panchayats",
    ],
    requirements: [
      "Degree in Geography, Environmental Studies, or RS/GIS",
      "Working knowledge of QGIS or ArcGIS",
      "Interest in rural ecological restoration",
    ],
    about:
      "FES, headquartered in Anand, Gujarat, works with rural communities to restore ecological balance and conserve shared land and water resources.",
    website: "https://fes.org.in",
    applyLink: "https://fes.org.in",
  },
  {
    title: "Sustainability Outreach Executive",
    organization: "VIKSAT",
    city: "Rajkot",
    cause: "Environment",
    jobType: "Part Time",
    salary: "₹12,000 - ₹18,000",
    description:
      "Coordinate community awareness drives on sustainable farming, tree cover, and water harvesting across Saurashtra.",
    responsibilities: [
      "Organize village meetings and awareness campaigns",
      "Coordinate with local volunteers and youth groups",
      "Collect qualitative feedback and event photographs",
    ],
    requirements: [
      "Fluency in Gujarati and basic English/Hindi",
      "Good community mobilization and communication skills",
      "Interest in sustainable development",
    ],
    about:
      "VIKSAT (Vikram Sarabhai Centre for Development Interaction) works in Gujarat on participatory natural resource management and rural livelihoods.",
    website: "https://viksat.org",
    applyLink: "https://viksat.org",
  },
  {
    title: "Climate Research Writer",
    organization: "Centre for Science and Environment (CSE)",
    city: "Surat",
    cause: "Environment",
    jobType: "Full Time",
    salary: "₹28,000 - ₹42,000",
    description:
      "Research and draft clear reports, explainers, and case studies on urban air quality, water reuse, and clean energy.",
    responsibilities: [
      "Conduct secondary research on Indian climate policy",
      "Write clear editorial pieces and briefing notes",
      "Fact-check environmental datasets with analysts",
    ],
    requirements: [
      "Degree in Journalism, Environmental Policy, or Economics",
      "Strong English writing and analytical skills",
      "Attention to data accuracy and storytelling",
    ],
    about:
      "CSE is a prominent public-interest research and advocacy organization working on sustainable development and climate policy across India.",
    website: "https://www.cseindia.org",
    applyLink: "https://www.cseindia.org",
  },
  {
    title: "Clean Energy Communications Intern",
    organization: "Shakti Sustainable Energy Foundation",
    city: "Ahmedabad",
    cause: "Environment",
    jobType: "Internship",
    salary: "₹10,000 - ₹15,000",
    description:
      "Assist with digital newsletters, social media explainers, and event summaries covering renewable energy adoption in India.",
    responsibilities: [
      "Draft concise social media content on solar and EV trends",
      "Track media coverage of clean energy initiatives",
      "Support webinar coordination and slide decks",
    ],
    requirements: [
      "Student or recent graduate in Media, Science, or Policy",
      "Good writing and visual presentation skills",
      "Curiosity about clean energy transition",
    ],
    about:
      "Shakti Sustainable Energy Foundation works to strengthen India's energy security through clean energy policies and climate solutions.",
    website: "https://shaktifoundation.in",
    applyLink: "https://shaktifoundation.in",
  },

  // --- Healthcare (5) ---
  {
    title: "Community Health Coordinator",
    organization: "Deepak Foundation",
    city: "Vadodara",
    cause: "Healthcare",
    jobType: "Full Time",
    salary: "₹24,000 - ₹34,000",
    description:
      "Coordinate maternal and child healthcare outreach, nutrition counseling, and immunization awareness in Vadodara district.",
    responsibilities: [
      "Supervise field health awareness sessions with ASHA teams",
      "Track maternal nutrition and clinic referral indicators",
      "Submit monthly monitoring summaries to program leads",
    ],
    requirements: [
      "Degree in Public Health, Nursing, Social Work, or Life Sciences",
      "Strong field coordination and reporting skills",
      "Fluency in Gujarati and Hindi",
    ],
    about:
      "Deepak Foundation, based in Vadodara, runs flagship programs in maternal health, child nutrition, livelihoods, and community welfare across Gujarat.",
    website: "https://www.deepakfoundation.org",
    applyLink: "https://www.deepakfoundation.org",
  },
  {
    title: "Hospital Outreach Executive",
    organization: "Shrimad Rajchandra Mission Dharampur (SRMD)",
    city: "Surat",
    cause: "Healthcare",
    jobType: "Full Time",
    salary: "₹22,000 - ₹30,000",
    description:
      "Support Shrimad Rajchandra Love and Care medical camps, mobile clinic scheduling, and rural patient coordination in South Gujarat.",
    responsibilities: [
      "Coordinate multi-specialty rural health camps",
      "Manage patient registration and follow-up records",
      "Liaise with volunteer doctors and local panchayats",
    ],
    requirements: [
      "Graduate in Healthcare Management, MSW, or related field",
      "Compassionate and structured approach to patient care",
      "Proficiency in MS Excel and Gujarati communication",
    ],
    about:
      "Shrimad Rajchandra Mission Dharampur operates large-scale healthcare, educational, and community outreach initiatives through Love and Care.",
    website: "https://www.srmd.org",
    applyLink: "https://www.loveandcare.srmd.org",
  },
  {
    title: "Public Health & Nutrition Associate",
    organization: "Aatapi Seva Foundation",
    city: "Vadodara",
    cause: "Healthcare",
    jobType: "Part Time",
    salary: "₹14,000 - ₹20,000",
    description:
      "Facilitate preventive health workshops, anemia screening camps, and household nutrition awareness for rural women and children.",
    responsibilities: [
      "Deliver nutrition and hygiene awareness workshops",
      "Coordinate with self-help groups for health drives",
      "Document camp participation and outcomes",
    ],
    requirements: [
      "Background in Nutrition, Home Science, or Social Work",
      "Good community communication skills",
      "Comfort traveling to nearby rural blocks",
    ],
    about:
      "Aatapi Seva Foundation works across rural Gujarat on women empowerment, sustainable agriculture, public health, and climate resilience.",
    website: "https://www.aatapi.org",
    applyLink: "https://www.aatapi.org",
  },
  {
    title: "Elder Care Support Coordinator",
    organization: "Sadbhavna Vrudhashram",
    city: "Rajkot",
    cause: "Healthcare",
    jobType: "Full Time",
    salary: "₹18,000 - ₹26,000",
    description:
      "Help manage wellness routines, doctor visits, volunteer coordination, and daily care records for senior citizens in Rajkot.",
    responsibilities: [
      "Coordinate routine health check-ups and medication logs",
      "Organize engaging recreational and wellness activities",
      "Support donor and volunteer communication",
    ],
    requirements: [
      "Degree in Social Work, Psychology, or Healthcare",
      "Patience, empathy, and strong responsibility",
      "Good verbal communication in Gujarati and Hindi",
    ],
    about:
      "Sadbhavna Vrudhashram in Rajkot provides shelter, care, healthcare, and community dignity for senior citizens and runs large tree-plantation drives.",
    website: "https://sadbhavnadham.org",
    applyLink: "https://sadbhavnadham.org",
  },
  {
    title: "Urban Health Data Intern",
    organization: "Saath Charitable Trust",
    city: "Ahmedabad",
    cause: "Healthcare",
    jobType: "Internship",
    salary: "₹7,000 - ₹10,000",
    description:
      "Assist Saath's urban health team with survey digitization, sanitation mapping, and health-camp reporting in Ahmedabad.",
    responsibilities: [
      "Enter and clean community health survey datasets",
      "Build simple monthly summary charts and slides",
      "Shadow field coordinators during awareness drives",
    ],
    requirements: [
      "Student in Public Health, Statistics, Sociology, or IT",
      "Good command of Excel or Google Sheets",
      "Interest in urban poverty and health equity",
    ],
    about:
      "Founded in 1989 in Ahmedabad, Saath Charitable Trust works on healthcare, livelihoods, education, and affordable housing for urban and rural communities.",
    website: "https://saath.org",
    applyLink: "https://saath.org",
  },
];

// ============================================================
// INTERNSHIPS — 5 per Work Type (Remote, On-site, Hybrid) = 15 Total
// ============================================================
const internships = [
  // --- Remote (5) ---
  {
    title: "Social Media & Climate Storytelling Intern",
    organization: "Centre for Environment Education (CEE)",
    location: "Ahmedabad",
    stipend: 8000,
    duration: 3,
    credits: 3,
    type: "Remote",
    sdgs: [13, 15],
    description:
      "Create reels, carousels, and engaging awareness posts translating climate science into everyday sustainable actions.",
  },
  {
    title: "Digital Content Writing Intern",
    organization: "Goonj",
    location: "New Delhi",
    stipend: 0,
    duration: 2,
    credits: 2,
    type: "Remote",
    sdgs: [1, 10, 12],
    description:
      "Draft inspiring grassroots impact stories, blogs, and campaign briefs highlighting community-led rural initiatives.",
  },
  {
    title: "UI/UX & Web Accessibility Intern",
    organization: "Blind People's Association (BPA)",
    location: "Ahmedabad",
    stipend: 6000,
    duration: 4,
    credits: 4,
    type: "Remote",
    sdgs: [4, 10],
    description:
      "Audit digital learning materials for accessibility and design screen-reader friendly web components.",
  },
  {
    title: "Policy Brief Research Intern",
    organization: "Centre for Social Research (CSR India)",
    location: "New Delhi",
    stipend: 4500,
    duration: 3,
    credits: 0,
    type: "Remote",
    sdgs: [5, 16],
    description:
      "Compile secondary research summaries on digital safety, gender equity, and grassroots leadership policies.",
  },
  {
    title: "Donor Analytics & Reporting Intern",
    organization: "The Akshaya Patra Foundation",
    location: "Ahmedabad",
    stipend: 10000,
    duration: 6,
    credits: 6,
    type: "Remote",
    sdgs: [2, 3, 4],
    description:
      "Organize school-meal outreach dashboards and automate monthly impact summaries for Gujarat kitchens.",
  },

  // --- On-site (5) ---
  {
    title: "Community Learning Center Intern",
    organization: "Manav Sadhna",
    location: "Ahmedabad",
    stipend: 5000,
    duration: 3,
    credits: 3,
    type: "On-site",
    sdgs: [1, 4, 10],
    description:
      "Facilitate joyful reading, art, and foundational numeracy sessions for children in community centers.",
  },
  {
    title: "Maternal Health Outreach Intern",
    organization: "Deepak Foundation",
    location: "Vadodara",
    stipend: 7000,
    duration: 6,
    credits: 6,
    type: "On-site",
    sdgs: [3, 5],
    description:
      "Support community health camps, nutrition counseling sessions, and beneficiary follow-ups in Vadodara.",
  },
  {
    title: "Senior Care & Event Intern",
    organization: "Sadbhavna Vrudhashram",
    location: "Rajkot",
    stipend: 3000,
    duration: 2,
    credits: 0,
    type: "On-site",
    sdgs: [3, 11, 15],
    description:
      "Assist with elder wellness programs, volunteer scheduling, and Rajkot urban tree-plantation drives.",
  },
  {
    title: "Rural Education Field Intern",
    organization: "Shrimad Rajchandra Mission Dharampur (SRMD)",
    location: "Surat",
    stipend: 0,
    duration: 4,
    credits: 4,
    type: "On-site",
    sdgs: [3, 4, 10],
    description:
      "Engage with rural schools and health camp logistics across South Gujarat under senior coordinators.",
  },
  {
    title: "Water Conservation Field Intern",
    organization: "Aga Khan Rural Support Programme (AKRSP India)",
    location: "Ahmedabad",
    stipend: 9000,
    duration: 8,
    credits: 6,
    type: "On-site",
    sdgs: [6, 13, 15],
    description:
      "Assist field engineers with check-dam monitoring, watershed surveys, and farmer awareness meetings.",
  },

  // --- Hybrid (5) ---
  {
    title: "Urban Livelihoods Research Intern",
    organization: "Saath Charitable Trust",
    location: "Ahmedabad",
    stipend: 8500,
    duration: 4,
    credits: 4,
    type: "Hybrid",
    sdgs: [1, 8, 11],
    description:
      "Conduct field interviews with informal sector workers and compile livelihood trend dashboards.",
  },
  {
    title: "Women Entrepreneurship Program Intern",
    organization: "SEWA (Self Employed Women's Association)",
    location: "Ahmedabad",
    stipend: 10000,
    duration: 6,
    credits: 6,
    type: "Hybrid",
    sdgs: [5, 8, 10],
    description:
      "Support cooperative training workshops, digital bookkeeping onboarding, and women artisan stories.",
  },
  {
    title: "Ecological Restoration Research Intern",
    organization: "Foundation for Ecological Security (FES)",
    location: "Vadodara",
    stipend: 12000,
    duration: 6,
    credits: 6,
    type: "Hybrid",
    sdgs: [6, 13, 15],
    description:
      "Combine QGIS mapping with occasional field verification trips to document revived village commons.",
  },
  {
    title: "STEM Workshop & Lab Intern",
    organization: "Vikram A. Sarabhai Community Science Centre (VASCSC)",
    location: "Ahmedabad",
    stipend: 4000,
    duration: 3,
    credits: 3,
    type: "Hybrid",
    sdgs: [4, 9],
    description:
      "Help develop low-cost science experiment kits and run weekend workshops for middle-school students.",
  },
  {
    title: "Nomadic Community Advocacy Intern",
    organization: "Vicharta Samuday Samarthan Manch (VSSM)",
    location: "Ahmedabad",
    stipend: 6500,
    duration: 7,
    credits: 4,
    type: "Hybrid",
    sdgs: [1, 4, 10],
    description:
      "Document identity-card, housing, and school enrollment progress for nomadic communities in Gujarat.",
  },
];

// ============================================================
// FELLOWSHIPS — 5 per Category (6 Categories) = 30 Total
// ============================================================
const fellowships = [
  // --- Leadership (5) ---
  {
    title: "Young India Fellowship",
    organization: "Ashoka University",
    location: "Sonipat, Haryana",
    duration: "1 Year",
    stipend: "Scholarships Available",
    eligibility: "Graduates from any discipline",
    category: "Leadership",
    sdgs: [4, 8, 17],
    description:
      "Multidisciplinary postgraduate diploma blending liberal studies, experiential learning, and social leadership.",
  },
  {
    title: "India Fellow Social Leadership Programme",
    organization: "India Fellow",
    location: "Multiple Cities, India",
    duration: "1 Year",
    stipend: "₹20,000 / Month",
    eligibility: "Young professionals aged 20–30",
    category: "Leadership",
    sdgs: [1, 8, 10],
    description:
      "Hands-on leadership journey placing fellows with grassroots social enterprises and NGOs across India.",
  },
  {
    title: "Acumen Academy Regional Fellows Program",
    organization: "Acumen Academy India",
    location: "Mumbai / Hybrid",
    duration: "1 Year",
    stipend: "Fully Funded Program",
    eligibility: "Mid-career social innovators & leaders",
    category: "Leadership",
    sdgs: [1, 8, 17],
    description:
      "Intensive moral leadership cohort supporting founders and changemakers tackling poverty and inequality.",
  },
  {
    title: "ILSS Leadership Program",
    organization: "India Leaders for Social Sector (ILSS)",
    location: "New Delhi / Hybrid",
    duration: "3 Months",
    stipend: "Need-based Scholarships",
    eligibility: "Corporate leaders transitioning to social impact",
    category: "Leadership",
    sdgs: [8, 16, 17],
    description:
      "Executive leadership immersion building strategic, fundraising, and governance skills for the development sector.",
  },
  {
    title: "Chief Minister's Good Governance Associates",
    organization: "Ashoka University & State Govt.",
    location: "Haryana, India",
    duration: "1 Year",
    stipend: "₹50,000 / Month",
    eligibility: "Graduates with strong analytical & field skills",
    category: "Leadership",
    sdgs: [11, 16, 17],
    description:
      "Place young leaders directly in district administrations to drive measurable public service delivery reforms.",
  },

  // --- Education (5) ---
  {
    title: "Teach For India Fellowship",
    organization: "Teach For India",
    location: "Ahmedabad, Mumbai, Pune & more",
    duration: "2 Years",
    stipend: "₹25,000 / Month",
    eligibility: "Graduates with passion for educational equity",
    category: "Education",
    sdgs: [4, 10],
    description:
      "Full-time fellowship placing graduates as educators in under-resourced schools while building lifelong leadership.",
  },
  {
    title: "Gandhi Fellowship",
    organization: "Kaivalya Education Foundation (KEF)",
    location: "Multiple States, India",
    duration: "2 Years",
    stipend: "₹14,000 / Month",
    eligibility: "Graduates aged 18–26",
    category: "Education",
    sdgs: [4, 16, 17],
    description:
      "Residential youth leadership fellowship transforming public school systems and block-level governance.",
  },
  {
    title: "Azim Premji Foundation Fellowship",
    organization: "Azim Premji Foundation",
    location: "Rural Districts, India",
    duration: "2 Years",
    stipend: "₹37,000 / Month",
    eligibility: "Professionals with 3–10 years work experience",
    category: "Education",
    sdgs: [4, 10],
    description:
      "Deep immersion in public education systems working closely with teachers, school leaders, and rural communities.",
  },
  {
    title: "Pratham ASER Centre Fellowship",
    organization: "Pratham Education Foundation",
    location: "New Delhi & States",
    duration: "1 Year",
    stipend: "₹25,000 / Month",
    eligibility: "Graduates interested in education measurement",
    category: "Education",
    sdgs: [4, 17],
    description:
      "Support large-scale learning outcome assessments, survey research, and evidence-backed education policy.",
  },
  {
    title: "VASCSC Science Education Fellowship",
    organization: "Vikram A. Sarabhai Community Science Centre",
    location: "Ahmedabad, Gujarat",
    duration: "1 Year",
    stipend: "₹18,000 / Month",
    eligibility: "Science graduates & educators",
    category: "Education",
    sdgs: [4, 9],
    description:
      "Design experiential STEM labs, astronomy clubs, and teacher training workshops across Gujarat schools.",
  },

  // --- Environment (5) ---
  {
    title: "Swachhta Saarthi Fellowship",
    organization: "Office of the Principal Scientific Adviser (Govt. of India)",
    location: "Pan-India",
    duration: "1 Year",
    stipend: "₹500 – ₹10,000 / Month",
    eligibility: "Students, researchers & community leaders",
    category: "Environment",
    sdgs: [11, 12, 13],
    description:
      "Supports grassroots waste-to-wealth, circular economy, and scientific sanitation initiatives across India.",
  },
  {
    title: "Fulbright-Kalam Climate Fellowship",
    organization: "USIEF & Dept. of Science & Technology",
    location: "India & USA",
    duration: "6–9 Months",
    stipend: "Full Research Grant",
    eligibility: "Indian Ph.D. scholars in climate sciences",
    category: "Environment",
    sdgs: [7, 13, 17],
    description:
      "Joint bilateral fellowship enabling research in earth sciences, climate resilience, and sustainable energy.",
  },
  {
    title: "52 Parindey Fellowship",
    organization: "Ek Duniya / The Visual Collective",
    location: "Pan-India (Travel-based)",
    duration: "18 Weeks",
    stipend: "Program Support Grant",
    eligibility: "Youth aged 18–30 passionate about ecology",
    category: "Environment",
    sdgs: [12, 13, 15],
    description:
      "Action-oriented fellowship inviting fellows to travel, learn, and document sustainable ecological practices.",
  },
  {
    title: "WEST Ecology Training Fellowship",
    organization: "EcoRF & British Ecological Society",
    location: "Hybrid, India",
    duration: "6 Months",
    stipend: "Training & Field Support",
    eligibility: "Women students/graduates in ecology & sustainability",
    category: "Environment",
    sdgs: [5, 13, 15],
    description:
      "Strengthens ecological research, field conservation skills, and leadership among women in environmental science.",
  },
  {
    title: "CEE Environmental Leadership Fellowship",
    organization: "Centre for Environment Education (CEE)",
    location: "Ahmedabad, Gujarat",
    duration: "1 Year",
    stipend: "₹20,000 / Month",
    eligibility: "Graduates in Environmental Studies or allied fields",
    category: "Environment",
    sdgs: [4, 12, 13],
    description:
      "Hands-on experience delivering sustainability education, biodiversity documentation, and green campus programs.",
  },

  // --- Rural Development (5) ---
  {
    title: "SBI Youth for India Fellowship",
    organization: "SBI Foundation",
    location: "Rural India (20+ States)",
    duration: "13 Months",
    stipend: "₹16,000 / Month + Allowance",
    eligibility: "Indian citizens aged 21–32",
    category: "Rural Development",
    sdgs: [1, 2, 6],
    description:
      "Flagship rural fellowship working alongside leading NGOs on livelihoods, health, education, and water access.",
  },
  {
    title: "AKRSP(I) Rural Livelihoods Fellowship",
    organization: "Aga Khan Rural Support Programme (India)",
    location: "Gujarat, MP & Bihar",
    duration: "1 Year",
    stipend: "₹18,000 / Month",
    eligibility: "Graduates in Agriculture, Rural Mgmt. or Social Work",
    category: "Rural Development",
    sdgs: [1, 6, 8],
    description:
      "Work directly with rural communities on watershed engineering, sustainable farming, and enterprise collectives.",
  },
  {
    title: "FES Ecological Commons Fellowship",
    organization: "Foundation for Ecological Security (FES)",
    location: "Anand & Rural Gujarat",
    duration: "1 Year",
    stipend: "₹22,000 / Month",
    eligibility: "Graduates interested in commons & village governance",
    category: "Rural Development",
    sdgs: [6, 13, 15],
    description:
      "Support village institutions in conserving pastures, forests, and water bodies across ecologically fragile zones.",
  },
  {
    title: "Kutch Grassroots Development Fellowship",
    organization: "Kutch Nav Nirman Abhiyan",
    location: "Bhuj, Kutch, Gujarat",
    duration: "1 Year",
    stipend: "₹15,000 / Month",
    eligibility: "Graduates willing to live in rural Kutch",
    category: "Rural Development",
    sdgs: [6, 11, 13],
    description:
      "Collaborate with collective NGOs in Kutch on artisan livelihoods, drought resilience, and local governance.",
  },
  {
    title: "VSSM Community Empowerment Fellowship",
    organization: "Vicharta Samuday Samarthan Manch (VSSM)",
    location: "Ahmedabad & North Gujarat",
    duration: "10 Months",
    stipend: "₹14,000 / Month",
    eligibility: "Graduates passionate about social justice",
    category: "Rural Development",
    sdgs: [1, 4, 10],
    description:
      "Grassroots fellowship advancing dignity, schooling, water access, and livelihood support for nomadic communities.",
  },

  // --- Women Empowerment (5) ---
  {
    title: "WomenLeaders India Fellowship",
    organization: "Reliance Foundation & Vital Voices",
    location: "Pan-India",
    duration: "10 Months",
    stipend: "Fully Funded + Mentoring",
    eligibility: "Women social sector leaders & entrepreneurs",
    category: "Women Empowerment",
    sdgs: [5, 8, 13],
    description:
      "Equips emerging women leaders across economic agency, rural livelihoods, and climate-resilient communities.",
  },
  {
    title: "Economic & Environmental Justice Fellowship",
    organization: "South Asia Women Foundation India (SAWF IN)",
    location: "Multiple Regions, India",
    duration: "1 Year",
    stipend: "Fellowship Grant Support",
    eligibility: "Women- & trans*-led grassroots collectives",
    category: "Women Empowerment",
    sdgs: [5, 10, 13],
    description:
      "Resources women-led initiatives building ecologically sustainable livelihoods in climate-vulnerable regions.",
  },
  {
    title: "Women Rising for Climate Leadership",
    organization: "Wedu Global",
    location: "Online / South Asia",
    duration: "6 Months",
    stipend: "Mentorship & Leadership Grant",
    eligibility: "Women changemakers aged 18–35",
    category: "Women Empowerment",
    sdgs: [5, 13, 17],
    description:
      "Develops leadership, advocacy, and project design skills for women turning climate concerns into community action.",
  },
  {
    title: "SEWA Women's Livelihoods Fellowship",
    organization: "Self Employed Women's Association (SEWA)",
    location: "Ahmedabad, Gujarat",
    duration: "1 Year",
    stipend: "₹16,000 / Month",
    eligibility: "Graduates passionate about women's cooperatives",
    category: "Women Empowerment",
    sdgs: [5, 8, 10],
    description:
      "Work alongside women artisans, farmers, and micro-entrepreneurs strengthening collective economic independence.",
  },
  {
    title: "DST KIRAN Women Scientists Fellowship",
    organization: "Department of Science & Technology (Govt. of India)",
    location: "Pan-India",
    duration: "Up to 3 Years",
    stipend: "Govt. Research Stipend",
    eligibility: "Women scientists after a career break",
    category: "Women Empowerment",
    sdgs: [5, 9, 13],
    description:
      "Supports women scientists returning to research in life sciences, environment, and sustainable technology.",
  },

  // --- Public Policy (5) ---
  {
    title: "LAMP Fellowship",
    organization: "PRS Legislative Research",
    location: "New Delhi",
    duration: "11 Months",
    stipend: "₹25,000 / Month",
    eligibility: "Indian graduates aged 25 or below",
    category: "Public Policy",
    sdgs: [16, 17],
    description:
      "Assist Members of Parliament with legislative research, policy briefs, parliamentary debates, and bills.",
  },
  {
    title: "Atal Good Governance Fellowship",
    organization: "Kshetra Consulting",
    location: "Multiple States, India",
    duration: "1 Year",
    stipend: "₹35,000 / Month",
    eligibility: "Graduates interested in governance & policy",
    category: "Public Policy",
    sdgs: [9, 16, 17],
    description:
      "Contribute to district- and state-level policy design, digital public infrastructure, and institutional reform.",
  },
  {
    title: "Shakti Climate Policy Fellowship",
    organization: "Shakti Sustainable Energy Foundation",
    location: "New Delhi",
    duration: "1 Year",
    stipend: "₹30,000 / Month",
    eligibility: "Postgraduates in Policy, Energy or Economics",
    category: "Public Policy",
    sdgs: [7, 13, 17],
    description:
      "Research clean-energy finance, grid decarbonization, and state-level climate adaptation policies.",
  },
  {
    title: "CSE Urban Policy & Air Quality Fellowship",
    organization: "Centre for Science and Environment (CSE)",
    location: "New Delhi / Hybrid",
    duration: "6 Months",
    stipend: "₹20,000 / Month",
    eligibility: "Graduates in Urban Planning, Media or Policy",
    category: "Public Policy",
    sdgs: [11, 13, 16],
    description:
      "Investigate urban mobility, waste governance, and air-quality policies shaping Indian cities.",
  },
  {
    title: "Water Governance Policy Fellowship",
    organization: "Arghyam Foundation",
    location: "Bengaluru, Karnataka",
    duration: "1 Year",
    stipend: "₹28,000 / Month",
    eligibility: "Graduates in Public Policy, Hydrology or Law",
    category: "Public Policy",
    sdgs: [6, 16, 17],
    description:
      "Analyze decentralized water governance models, digital public goods, and participatory groundwater policies.",
  },
];

// ============================================================
// NGOs — 5 per Category (6 Categories) = 30 Real Organizations
// ============================================================
const ngos = [
  // --- Community Development (5) ---
  {
    name: "Manav Sadhna",
    location: "Ahmedabad, Gujarat",
    email: "info@manavsadhna.org",
    phone: "",
    category: "Community Development",
    sdgs: [1, 2, 3, 4],
    description:
      "Serving underprivileged communities near Gandhi Ashram through holistic education, healthcare, nutrition, and youth empowerment.",
    about:
      "Manav Sadhna works directly inside underserved neighborhoods of Ahmedabad with over 30 programs focused on children, youth, women, and senior citizens.",
    mission:
      "To love all and serve all by fostering holistic community development rooted in dignity and compassion.",
    vision:
      "Thriving, self-reliant communities where every individual discovers their potential.",
    programs: [
      "Community Learning Centers",
      "Annadaan & Nutrition Drives",
      "Youth & Sports Leadership",
      "Preventive Health & Hygiene",
    ],
    website: "https://manavsadhna.org",
  },
  {
    name: "Saath Charitable Trust",
    location: "Ahmedabad, Gujarat",
    email: "mail@saath.org",
    phone: "",
    category: "Community Development",
    sdgs: [1, 8, 11, 13],
    description:
      "Empowering urban and rural marginalized families through livelihoods, education, healthcare, and climate-resilient housing.",
    about:
      "Founded in 1989 in Ahmedabad, Saath works closely with slum and rural communities to build inclusive access to basic infrastructure, digital literacy, and jobs.",
    mission:
      "To make human settlements equitable living environments where vulnerable groups have sustainable livelihoods.",
    vision:
      "Inclusive and empowered communities with equal opportunities for growth.",
    programs: [
      "Youth Employability & Skills",
      "Urban Health & Sanitation",
      "Digital Literacy Centers",
      "Affordable & Resilient Housing",
    ],
    website: "https://saath.org",
  },
  {
    name: "Goonj",
    location: "New Delhi",
    email: "mail@goonj.org",
    phone: "",
    category: "Community Development",
    sdgs: [1, 10, 12],
    description:
      "Turning urban surplus materials into a powerful resource for rural infrastructure, dignity, and disaster relief.",
    about:
      "Goonj runs the acclaimed Cloth for Work initiative, addressing basic needs across rural India while empowering communities to build roads, wells, and bridges.",
    mission:
      "To turn overlooked urban material into a catalyst for dignified rural development.",
    vision:
      "A world where communities solve their own challenges with dignity and mutual respect.",
    programs: [
      "Cloth for Work",
      "School to School",
      "Not Just a Piece of Cloth",
      "Disaster Relief (Rahat)",
    ],
    website: "https://goonj.org",
  },
  {
    name: "Kutch Nav Nirman Abhiyan",
    location: "Bhuj, Gujarat",
    email: "sahjeevan@gmail.com",
    phone: "",
    category: "Community Development",
    sdgs: [6, 11, 13, 17],
    description:
      "A collective network of grassroots development organizations strengthening drought resilience and livelihoods across Kutch.",
    about:
      "Formed to coordinate sustainable development and disaster rehabilitation in Kutch, Abhiyan links NGOs working on water, crafts, governance, and ecology.",
    mission:
      "To empower Kutch communities through collaborative planning, local knowledge, and sustainable resource management.",
    vision:
      "Resilient, prosperous, and ecologically balanced villages across the Kutch region.",
    programs: [
      "Community Information Centers",
      "Drought & Climate Resilience",
      "Local Craft & Livelihoods",
      "Participatory Governance",
    ],
    website: "https://kutchabhiyan.org",
  },
  {
    name: "Sadbhavna Vrudhashram",
    location: "Rajkot, Gujarat",
    email: "info@sadbhavnadham.org",
    phone: "",
    category: "Community Development",
    sdgs: [3, 11, 15],
    description:
      "Providing dignified elder care, shelter, and healthcare in Rajkot alongside massive urban afforestation drives.",
    about:
      "Sadbhavna Vrudhashram serves senior citizens with compassionate living facilities and actively drives green cover restoration across Saurashtra.",
    mission:
      "To ensure senior citizens live with dignity, care, and companionship while nurturing a greener environment.",
    vision:
      "A caring society that respects elders and protects nature for future generations.",
    programs: [
      "Elder Shelter & Medical Care",
      "Saurashtra Tree Plantation Drives",
      "Daily Community Meals",
      "Volunteer & Youth Outreach",
    ],
    website: "https://sadbhavnadham.org",
  },

  // --- Environment (5) ---
  {
    name: "Centre for Environment Education (CEE)",
    location: "Ahmedabad, Gujarat",
    email: "cee@ceeindia.org",
    phone: "",
    category: "Environment",
    sdgs: [4, 12, 13, 15],
    description:
      "National institution headquartered in Ahmedabad dedicated to environmental education, climate awareness, and sustainable living.",
    about:
      "Established in 1984 as a Centre of Excellence, CEE develops educational programs, toolkits, and community projects for sustainability across India.",
    mission:
      "To promote environmental awareness and sustainable development through innovative education and participation.",
    vision:
      "A sustainable future shaped by environmentally literate and active citizens.",
    programs: [
      "Eco-Clubs & Green Schools",
      "Climate Change Education",
      "Biodiversity Conservation",
      "Waste Management Awareness",
    ],
    website: "https://www.ceeindia.org",
  },
  {
    name: "Foundation for Ecological Security (FES)",
    location: "Anand, Gujarat",
    email: "info@fes.org.in",
    phone: "",
    category: "Environment",
    sdgs: [6, 13, 15],
    description:
      "Working with rural communities to conserve common lands, forests, watersheds, and ecological resilience.",
    about:
      "Headquartered in Anand, Gujarat, FES helps village institutions protect and restore shared natural resources vital for rural livelihoods and biodiversity.",
    mission:
      "To restore ecological health by empowering local communities to govern shared land and water commons.",
    vision:
      "Healthy ecosystems supporting resilient and equitable rural communities.",
    programs: [
      "Watershed & Commons Restoration",
      "Community Forest Governance",
      "Open-Source GIS Mapping",
      "Sustainable Pastoral Livelihoods",
    ],
    website: "https://fes.org.in",
  },
  {
    name: "VIKSAT",
    location: "Ahmedabad, Gujarat",
    email: "info@viksat.org",
    phone: "",
    category: "Environment",
    sdgs: [2, 6, 13, 15],
    description:
      "Vikram Sarabhai Centre for Development Interaction advancing participatory natural resource management and rural sustainability.",
    about:
      "VIKSAT partners with village communities across Gujarat to strengthen watershed management, forest conservation, and climate-smart agriculture.",
    mission:
      "To foster people's participation in sustainable natural resource management and equitable development.",
    vision:
      "Empowered rural communities thriving in harmony with their ecosystems.",
    programs: [
      "Joint Forest Management",
      "Water & Soil Conservation",
      "Sustainable Agriculture",
      "Community Institutions",
    ],
    website: "https://viksat.org",
  },
  {
    name: "Centre for Science and Environment (CSE)",
    location: "New Delhi",
    email: "cse@cseindia.org",
    phone: "",
    category: "Environment",
    sdgs: [6, 11, 12, 13],
    description:
      "Public interest research and advocacy organization shaping policies on clean air, climate change, and sustainable cities.",
    about:
      "CSE conducts rigorous independent research, environmental journalism, and policy training to advance sustainable and equitable growth across India.",
    mission:
      "To advocate for science-based, equitable policies that protect both people and the environment.",
    vision:
      "An environmentally sustainable and socially just development model for India.",
    programs: [
      "Clean Air & Mobility Research",
      "Down To Earth Journalism",
      "Rainwater Harvesting Training",
      "Green Schools Programme",
    ],
    website: "https://www.cseindia.org",
  },
  {
    name: "Shakti Sustainable Energy Foundation",
    location: "New Delhi",
    email: "info@shaktifoundation.in",
    phone: "",
    category: "Environment",
    sdgs: [7, 9, 13],
    description:
      "Accelerating India's transition to clean energy, green finance, and low-carbon mobility solutions.",
    about:
      "Shakti collaborates with policymakers, researchers, and civil society to design practical policies supporting solar energy, electric mobility, and energy efficiency.",
    mission:
      "To strengthen India's energy security and reduce emissions through clean energy policy solutions.",
    vision:
      "A prosperous, low-carbon India powered by clean and reliable energy.",
    programs: [
      "Renewable Energy Transition",
      "Electric Mobility Initiatives",
      "Green Finance (GroW)",
      "Climate Policy Research",
    ],
    website: "https://shaktifoundation.in",
  },

  // --- Education (5) ---
  {
    name: "Pratham Education Foundation",
    location: "Mumbai, Maharashtra",
    email: "info@pratham.org",
    phone: "",
    category: "Education",
    sdgs: [4, 8, 10],
    description:
      "Improving foundational literacy, numeracy, and vocational skills for millions of children and youth across India.",
    about:
      "Founded in 1995, Pratham creates scalable, evidence-based education programs and publishes the Annual Status of Education Report (ASER).",
    mission:
      "To ensure every child is in school and learning well.",
    vision:
      "Quality foundational learning and life opportunities accessible to every child in India.",
    programs: [
      "Read India Campaigns",
      "ASER Learning Surveys",
      "Pratham Digital Learning",
      "Vocational Training for Youth",
    ],
    website: "https://www.pratham.org",
  },
  {
    name: "Vikram A. Sarabhai Community Science Centre (VASCSC)",
    location: "Ahmedabad, Gujarat",
    email: "info@vascsc.org",
    phone: "",
    category: "Education",
    sdgs: [4, 9],
    description:
      "Pioneering interactive science and math education through labs, exhibitions, and mobile science vans in Gujarat.",
    about:
      "Established in 1966 by Dr. Vikram Sarabhai, VASCSC inspires curiosity and critical thinking among students, educators, and the public.",
    mission:
      "To stimulate interest, encourage inquiry, and build strong foundations in science and mathematics.",
    vision:
      "A scientifically tempered society powered by joyful, hands-on learning.",
    programs: [
      "Interactive Science Labs",
      "Mobile Science Exhibitions",
      "Teacher Capacity Building",
      "Astronomy & Robotics Clubs",
    ],
    website: "https://vascsc.org",
  },
  {
    name: "Blind People's Association (BPA)",
    location: "Ahmedabad, Gujarat",
    email: "bpa@bpaindia.org",
    phone: "",
    category: "Education",
    sdgs: [3, 4, 8, 10],
    description:
      "Championing inclusive education, rehabilitation, eye care, and vocational training for persons with disabilities.",
    about:
      "One of Gujarat's oldest and most respected disability organizations, BPA supports students and adults with visual and multiple disabilities across India.",
    mission:
      "To empower persons with disabilities through education, healthcare, and economic independence.",
    vision:
      "An inclusive society with equal rights, dignity, and opportunity for all abilities.",
    programs: [
      "Inclusive Schooling & Braille",
      "Vocational & IT Training",
      "Preventive Eye Care Camps",
      "Assistive Device Distribution",
    ],
    website: "https://www.bpaindia.org",
  },
  {
    name: "Teach For India",
    location: "Pune, Maharashtra",
    email: "info@teachforindia.org",
    phone: "",
    category: "Education",
    sdgs: [4, 10, 17],
    description:
      "Building a nationwide movement of educators and leaders working to eliminate educational inequity.",
    about:
      "Part of the global Teach For All network, Teach For India operates across major cities including Ahmedabad, Mumbai, Pune, Delhi, and Bengaluru.",
    mission:
      "To build a leadership movement that guarantees an excellent education for every child.",
    vision:
      "One day, all children will attain an excellent education.",
    programs: [
      "Two-Year Teaching Fellowship",
      "Alumni Leadership Network",
      "Student Leadership Initiatives",
      "School & Community Partnerships",
    ],
    website: "https://www.teachforindia.org",
  },
  {
    name: "Vicharta Samuday Samarthan Manch (VSSM)",
    location: "Ahmedabad, Gujarat",
    email: "vssmgujarat@gmail.com",
    phone: "",
    category: "Education",
    sdgs: [1, 4, 10],
    description:
      "Supporting education, citizenship rights, housing, and livelihoods for nomadic and de-notified communities in Gujarat.",
    about:
      "VSSM works across rural and semi-urban Gujarat to ensure nomadic families receive identity documents, schooling, clean water, and dignified housing.",
    mission:
      "To empower nomadic and de-notified tribes to live with full rights, education, and dignity.",
    vision:
      "An equitable society where historically marginalized communities thrive.",
    programs: [
      "Hostels & Bridge Schools",
      "Identity & Rights Advocacy",
      "Livelihood Micro-Enterprises",
      "Community Housing & Water",
    ],
    website: "https://www.vssmindia.org",
  },

  // --- Women Empowerment (5) ---
  {
    name: "SEWA (Self Employed Women's Association)",
    location: "Ahmedabad, Gujarat",
    email: "mail@sewa.org",
    phone: "",
    category: "Women Empowerment",
    sdgs: [1, 5, 8, 10],
    description:
      "World-renowned trade union and movement empowering informal-sector women workers toward full employment and self-reliance.",
    about:
      "Founded in Ahmedabad in 1972 by Ela Bhatt, SEWA supports millions of women artisans, street vendors, agricultural workers, and cooperatives across India.",
    mission:
      "To organize women workers for full employment, fair income, social security, and collective strength.",
    vision:
      "Self-reliant women leading equitable and sustainable economies.",
    programs: [
      "Women's Cooperatives & SHGs",
      "SEWA Bank & Financial Inclusion",
      "Healthcare & Childcare Access",
      "Skill & Digital Literacy Training",
    ],
    website: "https://www.sewa.org",
  },
  {
    name: "Aatapi Seva Foundation",
    location: "Vadodara, Gujarat",
    email: "info@aatapi.org",
    phone: "",
    category: "Women Empowerment",
    sdgs: [3, 5, 8, 13],
    description:
      "Driving women's self-help groups, non-traditional livelihood training, public health, and climate resilience in Gujarat.",
    about:
      "Operating near Vadodara and rural blocks of Bharuch, Aatapi strengthens community-based organizations led by rural women and youth.",
    mission:
      "To nurture resilient rural institutions that unlock dignity, health, and economic agency for women.",
    vision:
      "Prosperous, gender-equal villages leading sustainable growth.",
    programs: [
      "Women Self-Help Groups",
      "Non-Traditional Skill Training",
      "Sustainable Agriculture",
      "Public Health & Nutrition",
    ],
    website: "https://www.aatapi.org",
  },
  {
    name: "South Asia Women Foundation India (SAWF IN)",
    location: "New Delhi",
    email: "info@sawfindia.org",
    phone: "",
    category: "Women Empowerment",
    sdgs: [5, 10, 13, 16],
    description:
      "India's women's fund resourcing feminist movements, grassroots collectives, and environmental justice initiatives.",
    about:
      "SAWF IN provides grants, capacity building, and solidarity networks to women- and trans*-led organizations working across India.",
    mission:
      "To build a strong, locally led ecosystem advancing gender, economic, and environmental justice.",
    vision:
      "A region where women and gender minorities live free from violence and inequality.",
    programs: [
      "Grassroots Feminist Grantmaking",
      "Economic & Climate Justice",
      "Leadership & Movement Building",
      "Safety & Rights Advocacy",
    ],
    website: "https://www.sawfindia.org",
  },
  {
    name: "Centre for Social Research (CSR India)",
    location: "New Delhi",
    email: "info@csrindia.org",
    phone: "",
    category: "Women Empowerment",
    sdgs: [5, 10, 16],
    description:
      "Advancing gender equality, women's leadership, digital safety, and policy advocacy across India since 1983.",
    about:
      "CSR India runs research, grassroots training, and crisis-support programs empowering women and girls socially, politically, and online.",
    mission:
      "To build a gender-just society through research, advocacy, and grassroots empowerment.",
    vision:
      "Equal participation, safety, and leadership for women in every sphere of life.",
    programs: [
      "Women Political Leadership",
      "Digital Safety Initiatives",
      "Crisis Support & Counseling",
      "Gender & Climate Research",
    ],
    website: "https://www.csrindia.org",
  },
  {
    name: "Azad Foundation",
    location: "New Delhi",
    email: "info@azadfoundation.com",
    phone: "",
    category: "Women Empowerment",
    sdgs: [5, 8, 10, 11],
    description:
      "Enabling resource-poor women to secure livelihoods with dignity, including training professional women chauffeurs.",
    about:
      "Azad Foundation combines skills training, legal literacy, and self-defense to help women enter male-dominated urban transport livelihoods.",
    mission:
      "To support women in achieving economic independence and safe mobility in cities.",
    vision:
      "A world where women enjoy equal access to livelihoods, dignity, and freedom.",
    programs: [
      "Women on Wheels Training",
      "Youth Leadership for Equality",
      "Gender & Safe Cities Advocacy",
      "Placement & Mentorship Support",
    ],
    website: "https://azadfoundation.com",
  },

  // --- Water & Sanitation (5) ---
  {
    name: "WaterAid India",
    location: "New Delhi",
    email: "waindia@wateraid.org",
    phone: "",
    category: "Water & Sanitation",
    sdgs: [3, 6, 11, 13],
    description:
      "Transforming lives by expanding access to clean drinking water, dignified toilets, and hygiene education across India.",
    about:
      "WaterAid India partners with state governments, communities, and local institutions to build sustainable, climate-resilient WASH infrastructure.",
    mission:
      "To make clean water, decent toilets, and good hygiene normal for everyone everywhere.",
    vision:
      "Healthy, resilient communities with universal safe water and sanitation.",
    programs: [
      "Safe Drinking Water Systems",
      "School WASH Facilities",
      "Climate-Resilient Sanitation",
      "Community Hygiene Education",
    ],
    website: "https://www.wateraid.org/in",
  },
  {
    name: "Arghyam Foundation",
    location: "Bengaluru, Karnataka",
    email: "info@arghyam.org",
    phone: "",
    category: "Water & Sanitation",
    sdgs: [6, 11, 13, 17],
    description:
      "Catalyzing safe, sustainable water and sanitation solutions across India using participatory governance and open digital tools.",
    about:
      "Established in 2005, Arghyam supports grassroots partners and governments to strengthen drinking water security and groundwater management.",
    mission:
      "To enable safe, sustainable water and sanitation for all Indians through technology and participation.",
    vision:
      "Water security driven by informed, empowered local communities.",
    programs: [
      "Participatory Groundwater Management",
      "Spring Revival Programs",
      "Digital Water Commons",
      "Sanitation Knowledge Networks",
    ],
    website: "https://arghyam.org",
  },
  {
    name: "Aga Khan Rural Support Programme (AKRSP India)",
    location: "Ahmedabad, Gujarat",
    email: "info@akrspindia.org",
    phone: "",
    category: "Water & Sanitation",
    sdgs: [1, 5, 6, 13],
    description:
      "Building check-dams, watershed structures, and community water governance across rural Gujarat and Central India.",
    about:
      "Active in Gujarat since the 1980s, AKRSP(I) works closely with rural families on water security, regenerative agriculture, and women-led institutions.",
    mission:
      "To enable rural communities to sustainably manage land, water, and livelihoods.",
    vision:
      "Self-reliant rural communities thriving in harmony with natural resources.",
    programs: [
      "Check-Dams & Watershed Projects",
      "Drinking Water Security",
      "Climate-Smart Farming",
      "Women's Savings Collectives",
    ],
    website: "https://www.akrspindia.org",
  },
  {
    name: "Watershed Organisation Trust (WOTR)",
    location: "Pune, Maharashtra",
    email: "info@wotr.org",
    phone: "",
    category: "Water & Sanitation",
    sdgs: [2, 6, 13, 15],
    description:
      "Reviving degraded watersheds and promoting eco-system based climate adaptation across drought-prone rural regions.",
    about:
      "WOTR integrates hydrology, agro-ecology, and community governance to transform rainfed villages into water-secure, prosperous ecosystems.",
    mission:
      "To empower rural communities to achieve water security and climate resilience.",
    vision:
      "Sustainable, thriving ecosystems where every village manages its water wisely.",
    programs: [
      "Integrated Watershed Development",
      "Water Budgeting & Governance",
      "Agro-Met Advisory Services",
      "Ecosystem Restoration",
    ],
    website: "https://wotr.org",
  },
  {
    name: "Tarun Bharat Sangh",
    location: "Alwar, Rajasthan",
    email: "contact@tarunbharatsangh.in",
    phone: "",
    category: "Water & Sanitation",
    sdgs: [6, 13, 15],
    description:
      "Reviving traditional rainwater harvesting structures (johads) and rivers through community-led water conservation.",
    about:
      "Led by water conservationists in Rajasthan, Tarun Bharat Sangh has rejuvenated rivers and thousands of water harvesting bodies across arid regions.",
    mission:
      "To restore rivers, aquifers, and water self-reliance through traditional wisdom and community action.",
    vision:
      "Water-abundant villages sustaining healthy rivers and farming communities.",
    programs: [
      "Johad & Check-Dam Revival",
      "River Rejuvenation Drives",
      "Gram Sabha Water Councils",
      "Rural Ecology Education",
    ],
    website: "https://tarunbharatsangh.in",
  },

  // --- Food & Nutrition (5) ---
  {
    name: "The Akshaya Patra Foundation",
    location: "Ahmedabad, Gujarat",
    email: "info@akshayapatra.org",
    phone: "",
    category: "Food & Nutrition",
    sdgs: [2, 3, 4],
    description:
      "Serving nutritious mid-day meals daily to government school children across Gujarat to eliminate classroom hunger.",
    about:
      "Operating mechanized, hygienic centralized kitchens across Ahmedabad, Gandhinagar, Vadodara, Surat, and Bhavnagar, Akshaya Patra supports education through nutrition.",
    mission:
      "No child in India shall be deprived of education because of hunger.",
    vision:
      "A hunger-free generation empowered to stay in school and thrive.",
    programs: [
      "PM POSHAN Mid-Day Meals",
      "Centralized Nutrition Kitchens",
      "Breakfast & Relief Feeding",
      "School Nutrition Awareness",
    ],
    website: "https://gujarat.akshayapatra.org",
  },
  {
    name: "Deepak Foundation",
    location: "Vadodara, Gujarat",
    email: "deepakfoundation@deepakfoundation.org",
    phone: "",
    category: "Food & Nutrition",
    sdgs: [2, 3, 5, 8],
    description:
      "Improving maternal-child nutrition, food security, healthcare, and rural livelihoods across Gujarat districts.",
    about:
      "Headquartered in Vadodara since 1982, Deepak Foundation partners with government health systems to address anemia, malnutrition, and primary care.",
    mission:
      "To improve community health, nutrition, and economic security through scalable partnerships.",
    vision:
      "Healthy, nourished families driving inclusive regional prosperity.",
    programs: [
      "Maternal & Child Nutrition",
      "Community Health Outreach",
      "Mobile Medical Units",
      "Women's Livelihood Centers",
    ],
    website: "https://www.deepakfoundation.org",
  },
  {
    name: "Shrimad Rajchandra Mission Dharampur (SRMD)",
    location: "Surat, Gujarat",
    email: "info@loveandcare.srmd.org",
    phone: "",
    category: "Food & Nutrition",
    sdgs: [2, 3, 4, 15],
    description:
      "Delivering nutrition programs, rural hospitals, education, and animal care across South Gujarat under Love and Care.",
    about:
      "Shrimad Rajchandra Love and Care serves tribal and rural populations near Dharampur and Surat through 10 comprehensive care programs.",
    mission:
      "To uplift underprivileged communities through selfless service in nutrition, health, and education.",
    vision:
      "Compassionate communities free from hunger, illness, and inequality.",
    programs: [
      "Tribal Nutrition & Meal Drives",
      "Multi-Specialty Rural Hospital",
      "Youth & Value Education",
      "Environmental & Animal Care",
    ],
    website: "https://www.loveandcare.srmd.org",
  },
  {
    name: "Robin Hood Army",
    location: "New Delhi",
    email: "info@robinhoodarmy.com",
    phone: "",
    category: "Food & Nutrition",
    sdgs: [2, 12, 17],
    description:
      "Zero-funds volunteer network redistributing surplus restaurant food to communities in need across Indian cities.",
    about:
      "Active across Ahmedabad, Rajkot, Surat, Vadodara, and hundreds of cities worldwide, volunteer Robins prevent food waste while fighting urban hunger.",
    mission:
      "To bridge the gap between surplus food and hungry citizens through citizen volunteers.",
    vision:
      "Cities where no edible food goes wasted and no one sleeps hungry.",
    programs: [
      "Surplus Food Redistribution",
      "Robin Hood Academy (Education)",
      "Zero-Waste City Drives",
      "Community Health Support",
    ],
    website: "https://robinhoodarmy.com",
  },
  {
    name: "Feeding India",
    location: "Gurugram, Haryana",
    email: "contact@feedingindia.org",
    phone: "",
    category: "Food & Nutrition",
    sdgs: [2, 3, 12],
    description:
      "Fighting malnutrition and hunger across India through Daily Feeding Program meals and community nutrition partnerships.",
    about:
      "Feeding India partners with NGOs, schools, and donors nationwide to deliver reliable, nutritious meals to children and vulnerable populations.",
    mission:
      "To provide better food for more people and end malnutrition across India.",
    vision:
      "A hunger-free India where every child receives balanced daily nutrition.",
    programs: [
      "Daily Feeding Program",
      "School Nutrition Support",
      "Hunger-Free Community Kitchens",
      "Emergency Relief Rations",
    ],
    website: "https://www.feedingindia.org",
  },
];

// ============================================================
// FAQs — 5 per Category (6 Categories) = 30 Helpful FAQs
// ============================================================
const faqs = [
  // --- General (5) ---
  {
    category: "General",
    question: "What is HireNgo?",
    answer:
      "HireNgo is a social impact career platform connecting students, professionals, and volunteers with verified NGOs, jobs, internships, and fellowships across India.",
    order: 1,
  },
  {
    category: "General",
    question: "Who can use HireNgo?",
    answer:
      "Students, fresh graduates, experienced professionals transitioning to the social sector, researchers, and non-profit organizations can all use HireNgo.",
    order: 2,
  },
  {
    category: "General",
    question: "Which cities and regions are covered on HireNgo?",
    answer:
      "We feature strong coverage across Gujarat—including Ahmedabad, Rajkot, Surat, Vadodara, Anand, and Bhuj—along with national remote and pan-India fellowships.",
    order: 3,
  },
  {
    category: "General",
    question: "Are the organizations listed on HireNgo real NGOs?",
    answer:
      "Yes. Our directory highlights established non-profits, foundations, and civic institutions such as SEWA, CEE, Pratham, Manav Sadhna, Saath, Akshaya Patra, and WaterAid India.",
    order: 4,
  },
  {
    category: "General",
    question: "Does HireNgo support mobile and tablet screens?",
    answer:
      "Yes, HireNgo is fully responsive across desktop, tablet, and mobile browsers with fast filtering and accessible navigation.",
    order: 5,
  },

  // --- Jobs (5) ---
  {
    category: "Jobs",
    question: "How can I find jobs on HireNgo?",
    answer:
      "Visit the Jobs (Home) page, type a job title or organization into the search bar, and narrow results by Cause, City, or Job Type.",
    order: 6,
  },
  {
    category: "Jobs",
    question: "What types of jobs are listed?",
    answer:
      "You can discover Full Time, Part Time, and Internship-track roles across Education, Environment, and Healthcare organizations.",
    order: 7,
  },
  {
    category: "Jobs",
    question: "How do I apply for a job listing?",
    answer:
      "Click 'View Details' on any job card to read full responsibilities, requirements, and organization background, then click 'Apply Now' to go to the organization's official page.",
    order: 8,
  },
  {
    category: "Jobs",
    question: "Can I share a job opening with a friend?",
    answer:
      "Yes! Every Job Details page includes a 'Share Job' button that uses your device share sheet or copies the direct link to your clipboard.",
    order: 9,
  },
  {
    category: "Jobs",
    question: "Are technical and creative roles available in NGOs?",
    answer:
      "Definitely. Modern NGOs hire frontend developers, GIS analysts, data coordinators, designers, writers, and outreach leads alongside field staff.",
    order: 10,
  },

  // --- Internships (5) ---
  {
    category: "Internships",
    question: "Are internships on HireNgo paid or unpaid?",
    answer:
      "Both paid and unpaid opportunities are listed. Use the Stipend filter to view Paid, Unpaid, Below ₹5,000, or ₹5,000 & Above.",
    order: 11,
  },
  {
    category: "Internships",
    question: "What are academic credits for internships?",
    answer:
      "Many universities accept structured NGO internships for academic credits. Our Credit filter lets you pick roles marked With Credits or Without Credits.",
    order: 12,
  },
  {
    category: "Internships",
    question: "Can I filter internships by duration?",
    answer:
      "Yes. You can filter by Up to 3 Months (short-term), 4–6 Months (medium-term), or Above 6 Months (long-term).",
    order: 13,
  },
  {
    category: "Internships",
    question: "Are remote and hybrid internships available?",
    answer:
      "Yes, we list Remote, Hybrid, and On-site internships, each clearly badged on its card for quick scanning.",
    order: 14,
  },
  {
    category: "Internships",
    question: "Can I filter internships by UN SDG goals?",
    answer:
      "Yes! Use the SDG Goal dropdown on the Internships page to find roles aligned with specific goals like Climate Action (SDG 13) or Quality Education (SDG 4).",
    order: 15,
  },

  // --- Fellowships (5) ---
  {
    category: "Fellowships",
    question: "What is a social sector fellowship?",
    answer:
      "A fellowship is a structured, time-bound leadership or research program—usually 3 months to 2 years—combining mentorship, field immersion, and often a stipend or grant.",
    order: 16,
  },
  {
    category: "Fellowships",
    question: "Which fellowship categories are covered?",
    answer:
      "HireNgo lists fellowships across Leadership, Education, Environment, Rural Development, Women Empowerment, and Public Policy.",
    order: 17,
  },
  {
    category: "Fellowships",
    question: "Who is eligible to apply for these fellowships?",
    answer:
      "Eligibility varies by program—some welcome fresh graduates from any discipline (like Teach For India or LAMP), while others focus on mid-career leaders or researchers.",
    order: 18,
  },
  {
    category: "Fellowships",
    question: "Do fellowships provide financial support?",
    answer:
      "Most fellowships provide a monthly stipend, living allowance, or full scholarship. Always check the Financial Support field on each card.",
    order: 19,
  },
  {
    category: "Fellowships",
    question: "Can I filter fellowships by SDGs?",
    answer:
      "Yes! Both category pills and the SDG Goal dropdown work together on the Fellowships page to narrow down programs matching your impact area.",
    order: 20,
  },

  // --- NGOs (5) ---
  {
    category: "NGOs",
    question: "How can I discover NGOs on HireNgo?",
    answer:
      "Open the NGO Directory page to browse organizations, search by name or mission, and filter by Location or UN Sustainable Development Goals (SDGs).",
    order: 21,
  },
  {
    category: "NGOs",
    question: "What are the UN SDGs?",
    answer:
      "The 17 Sustainable Development Goals (SDGs) are global targets adopted by the United Nations to end poverty, protect the planet, and ensure prosperity for all.",
    order: 22,
  },
  {
    category: "NGOs",
    question: "Can the API filter NGOs by multiple SDGs at once?",
    answer:
      "Yes! Pass comma-separated numbers like /api/ngos?sdg=4,5 (matches any) or add &sdgMode=all to match NGOs working on all listed SDGs.",
    order: 23,
  },
  {
    category: "NGOs",
    question: "What details are shown on an NGO Profile page?",
    answer:
      "Each profile shows the organization's overview, mission, vision, aligned SDG goals, key programs, location, official email, and website.",
    order: 24,
  },
  {
    category: "NGOs",
    question: "How can our NGO get listed on HireNgo?",
    answer:
      "Reach out through our Contact Us page or click 'Post a Job' in the top navigation bar and share your organization's mission and official details.",
    order: 25,
  },

  // --- Account (5) ---
  {
    category: "Account",
    question: "Is HireNgo free for job seekers and students?",
    answer:
      "Yes, browsing jobs, internships, fellowships, NGO profiles, and FAQs on HireNgo is completely free for learners and job seekers.",
    order: 26,
  },
  {
    category: "Account",
    question: "Do I need an account to explore opportunities?",
    answer:
      "No account is required. You can immediately search, filter, and explore every opportunity and NGO profile without logging in.",
    order: 27,
  },
  {
    category: "Account",
    question: "How do I contact the HireNgo team?",
    answer:
      "Visit the Contact Us page and submit your name, email, subject, and message. Every valid message is saved securely to our database.",
    order: 28,
  },
  {
    category: "Account",
    question: "Why did the contact form show a validation error?",
    answer:
      "Our frontend and backend both validate required fields—including a valid email address and a message of at least 10 characters—to ensure we can respond properly.",
    order: 29,
  },
  {
    category: "Account",
    question: "Where is my submitted contact message stored?",
    answer:
      "Validated contact form submissions are stored safely in MongoDB under the ContactMessage collection so the HireNgo team can review and reply.",
    order: 30,
  },
];

const seedAll = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    await Promise.all([
      Job.deleteMany({}),
      Internship.deleteMany({}),
      Fellowship.deleteMany({}),
      NGO.deleteMany({}),
      FAQ.deleteMany({}),
    ]);

    const [j, i, f, n, q] = await Promise.all([
      Job.insertMany(jobs),
      Internship.insertMany(internships),
      Fellowship.insertMany(fellowships),
      NGO.insertMany(ngos),
      FAQ.insertMany(faqs),
    ]);

    console.log(
      `Seeded successfully: ${j.length} jobs, ${i.length} internships, ${f.length} fellowships, ${n.length} NGOs, ${q.length} FAQs.`
    );
    await mongoose.connection.close();
  } catch (error) {
    console.error("Seed Error:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedAll();
