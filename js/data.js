/* ===== Central content. Edit here; every page updates. ===== */
const SITE = {
  name: "Rasehlo Holdings",
  tagline: "TETA-accredited driver training. Practical skills. Safer roads.",
  formspreeId: "https://formspree.io/f/mvkzvakp", // replace with your Formspree form ID (formspree.io/f/<ID>)
  tel: "011 264 0215",          // landline
  phone: "082 927 9919",        // cellphone
  email: "Rasehlo@telkomsa.net",
  whatsapp: "",                // future: e.g. "27000000000"
  area: "South Africa",
  social: [
    { label: "Facebook", url: "#" },
    { label: "Instagram", url: "#" },
    { label: "LinkedIn", url: "#" }
  ]
};

const NAV = [
  { label: "Home", href: "index.html" },
  { label: "Courses", href: "courses.html" },
  { label: "About", href: "about.html" },
  { label: "Gallery", href: "gallery.html" },
  { label: "How It Works", href: "how-it-works.html" },
  { label: "FAQ", href: "faq.html" },
  { label: "Book a Lesson", href: "book.html", cta: true }
];

/* Add, rename or remove a course here. Cards and the booking dropdown follow. */
const COURSES = [
  { id: "beginner", name: "Beginner Driver/rider Development",
    description: "Build confidence, vehicle control and safe driving habits from the very first lesson.",
    audience: "New drivers/riders who are starting from scratch.",
    develops: ["Vehicle control", "Confidence on the road", "Safe daily driving/riding habits"],
    duration: "About 1 hour per lesson", price: "" },
  { id: "professional", name: "Professional Driver Preparation",
    description: "Practical training that builds professional driving habits and real-world awareness.",
    audience: "Drivers who want to work as professional drivers.",
    develops: ["Professional habits", "Route and time planning", "Real-world awareness"],
    duration: "About 1.5 hours per lesson", price: "" },
  { id: "refresher", name: "Refresher & Confidence Training",
    description: "Strengthen your confidence and practical skills behind the wheel.",
    audience: "Licensed drivers who feel out of practice or nervous.",
    develops: ["Confidence", "Smoother control", "Comfort in busy traffic"],
    duration: "About 1 hour per lesson", price: "" },
  { id: "commercial", name: "Commercial Vehicle Introduction",
    description: "An introduction to working around larger and commercial vehicles.",
    audience: "Drivers preparing to work with or near commercial vehicles.",
    develops: ["Size and space awareness", "Safe positioning", "Basic commercial driving habits"],
    duration: "About 2 hours per session", price: "" },
  { id: "defensive", name: "Road Safety & Defensive Driving",
    description: "Learn to spot hazards early, plan ahead and drive responsibly.",
    audience: "Any driver who wants to stay safer on the road.",
    develops: ["Hazard awareness", "Anticipation", "Responsible road behaviour"],
    duration: "About 1.5 hours per lesson", price: "" },
  { id: "rider-defensive", name: "Rider Defensive Techniques",
    description: "Learn to spot hazards early, position yourself safely and stay in control on a motorcycle.",
    audience: "Motorcyclists who want to ride more safely and confidently.",
    develops: ["Hazard scanning", "Safe lane positioning", "Emergency braking and swerving"],
    duration: "Confirmed with your booking", price: "" },
  { id: "msi", name: "Motorcycle Safety Institute Courses",
    description: "Enquire about Motorcycle Safety Institute (MSI) rider courses, from urban commuting skills to advanced riding.",
    audience: "Riders at any level, and people interested in becoming riding instructors.",
    develops: ["Urban and advanced riding skills", "Group riding and road safety", "Instructor pathway"],
    duration: "Varies by course", price: "Enquire for course details" },
  { id: "learnership", name: "Professional Driver Learnership",
    description: "Enquire about professional driver learnership opportunities and the training pathway offered by Rasehlo Holdings.",
    audience: "People interested in developing the skills required for professional driving.",
    develops: ["Professional driving knowledge", "Road safety and responsible driving", "Practical skills relevant to the programme"],
    duration: "Confirmed by Rasehlo Holdings", price: "Enquire for programme details" },
  { id: "custom", name: "Custom Training",
    description: "Flexible training built around your own needs and goals.",
    audience: "Anyone whose needs don't fit the other courses.",
    develops: ["Skills chosen by you", "A plan that fits your goals"],
    duration: "Agreed with you", price: "" }
];

const STEPS = [
  { title: "Choose Your Course", text: "Choose the programme that matches your current experience and goals." },
  { title: "Book Your Lesson", text: "Submit your preferred date and time." },
  { title: "Train Practically", text: "Receive guided, hands-on training and real-world exposure." },
  { title: "Build Your Future", text: "Develop confidence, experience and professional driving habits." }
];

const VALUES = ["Safety", "Professionalism", "Responsibility", "Practical learning", "Continuous development", "Reliability"];

const FAQS = [
  ["Who is the training for?", "Anyone who wants to drive with more skill and confidence: young adults learning to drive, licensed drivers who want a refresher, and people aiming for a professional driving career."],
  ["Do I need previous driving experience?", "No. Choose Beginner Driver Development if you are starting from scratch. Other courses suit drivers with more experience."],
  ["How do I book a lesson?", "Choose a course, then fill in the booking form with your preferred date and time. It takes about two minutes."],
  ["Is my booking automatically confirmed?", "No. The form sends us a booking request. We will contact you to confirm once we have checked availability."],
  ["How long are lessons?", "Lessons are usually 1 to 2 hours, depending on the course. The exact length is shown on each course and confirmed with your booking."],
  ["Can I book multiple lessons?", "Yes. Tell us in the booking form message, and we will help you plan a series of lessons."],
  ["Can I change my booking?", "Yes. Contact us as early as you can and we will do our best to move your lesson."],
  ["Can new courses be added?", "Yes. We are growing our programmes, including training for companies and fleets. Use Custom Training to tell us what you need."],
  ["What should I bring to my lesson?", "Your ID, your learner's or driver's licence if you have one, comfortable shoes, and water. Wear clothes you can drive in easily."]
];

/* ===== Gallery =====
   The Gallery page shows one titled section per group below.
   TO MOVE A PHOTO: cut its line and paste it into the list you want
   (DDT, MSI, NOVICE, TRAINING, or UNSORTED). That is all.
   TO ADD A PHOTO: copy it into images/gallery/ and add a line like
        "my-photo.jpg",
   or, with a title shown under it:
        { file: "my-photo.jpg", caption: "Cohort of March 2026" },
   Optional extras on the { } form: alt (screen-reader text), date.
   UNSORTED only appears on the website while it has photos in it. */
const DDT = [
  "certificate-01.jpg",
  "certificate-02.jpg",
  "certificate-12.jpg",
];
const MSI = [
  "training-07.jpg",
  "training-08.jpg",
  "training-09.jpg",
  "training-10.jpg",
  "training-11.jpg",
];
const NOVICE = [
];
const TRAINING = [
  "training-07.jpg",
  "training-08.jpg",
  "training-09.jpg",
  "training-10.jpg",
  "training-11.jpg",
];
const UNSORTED = [
  "certificate-01.jpg",
  "certificate-02.jpg",
  "certificate-03.jpg",
  "certificate-04.jpg",
  "certificate-05.jpg",
  "certificate-06.jpg",
  "certificate-12.jpg",
];

/* Section titles and order on the page */
const GALLERY_SECTIONS = [
  { title: "Defensive Driving Training (DDT)", note: "Certificates", photos: DDT },
  { title: "Motorcycle Safety Institute Course (MSI)", note: "Certificates", photos: MSI },
  { title: "Novice Training", note: "Certificates", photos: NOVICE },
  { title: "Practical Training", note: "", photos: TRAINING },
  { title: "More Certificate Photos", note: "", photos: UNSORTED, hideIfEmpty: true },
];

/* Future-ready slots: fill these when the features arrive. */
const FUTURE = { instructors: [], testimonials: [], payments: false, studentAccounts: false };
