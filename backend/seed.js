const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Job = require("./models/Job");

dotenv.config();

const jobs = [
  {
    title: "Frontend Developer",
    organization: "Helping Hands NGO",
    city: "Ahmedabad",
    cause: "Education",
    jobType: "Full Time",
    salary: "₹20,000 - ₹30,000",
    description: "Build user-friendly websites for social impact.",
    responsibilities: [
      "Develop responsive web pages",
      "Work with React",
      "Improve website performance",
    ],
    requirements: [
      "Knowledge of HTML, CSS and JavaScript",
      "Basic React knowledge",
    ],
    about: "Helping Hands works to improve education access.",
    website: "https://example.com",
    applyLink: "https://example.com",
  },
  {
    title: "Social Media Manager",
    organization: "Green Earth Foundation",
    city: "Rajkot",
    cause: "Environment",
    jobType: "Part Time",
    salary: "₹10,000 - ₹15,000",
    description: "Manage social media campaigns for environmental awareness.",
    responsibilities: [
      "Create social media posts",
      "Manage social media accounts",
      "Track campaign performance",
    ],
    requirements: [
      "Good communication skills",
      "Basic graphic design knowledge",
    ],
    about: "Green Earth Foundation works for environmental protection.",
    website: "https://example.com",
    applyLink: "https://example.com",
  },
  {
    title: "Content Writer",
    organization: "Care For All",
    city: "Surat",
    cause: "Healthcare",
    jobType: "Full Time",
    salary: "₹15,000 - ₹25,000",
    description: "Write engaging content for healthcare awareness.",
    responsibilities: [
      "Write blog articles",
      "Research healthcare topics",
      "Edit website content",
    ],
    requirements: [
      "Good English writing skills",
      "Research skills",
    ],
    about: "Care For All supports healthcare awareness programs.",
    website: "https://example.com",
    applyLink: "https://example.com",
  },
  {
    title: "Graphic Designer",
    organization: "Education For Everyone",
    city: "Vadodara",
    cause: "Education",
    jobType: "Internship",
    salary: "₹5,000 - ₹8,000",
    description: "Design creative graphics for educational campaigns.",
    responsibilities: [
      "Design posters and banners",
      "Create social media graphics",
      "Work with the marketing team",
    ],
    requirements: [
      "Basic Photoshop or Canva knowledge",
      "Creative thinking",
    ],
    about: "Education For Everyone promotes learning opportunities.",
    website: "https://example.com",
    applyLink: "https://example.com",
  },
];

const seedJobs = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Job.deleteMany({});
    await Job.insertMany(jobs);

    console.log("Jobs inserted successfully!");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedJobs();