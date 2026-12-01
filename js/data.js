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
  { id: "beginner", name: "Beginner Driver Development",
    description: "Build confidence, vehicle control and safe driving habits from the very first lesson.",
    audience: "New drivers who are starting from scratch.",
    develops: ["Vehicle control", "Confidence on the road", "Safe daily driving habits"],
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
   1. Put your photos in the folder images/gallery/
   2. Add one line per photo below (copy an example and change it).
   - src:      path to the photo
   - caption:  the title shown under the photo (leave "" for now and fill in later)
   - alt:      optional description for screen readers
   - category: any name you like; a filter button is created for each one
               (e.g. "Certificates", "Training", "Achievements")
   - date:     optional, e.g. "March 2026"
   Landscape photos are shown wider automatically. Newest first works best. */
const GALLERY = [
  { src: "images/gallery/certificate-01.jpg", caption: "", alt: "Learners holding their certificates of attendance outdoors with a trainer", category: "Certificates", date: "" },
  { src: "images/gallery/certificate-02.jpg", caption: "", alt: "Learners holding certificates of attendance outside a lodge entrance", category: "Certificates", date: "" },
  { src: "images/gallery/certificate-03.jpg", caption: "", alt: "A trainer presenting a certificate of attendance with a handshake", category: "Certificates", date: "" },
  { src: "images/gallery/certificate-04.jpg", caption: "", alt: "Two learners holding certificates of attendance with a trainer", category: "Certificates", date: "" },
  { src: "images/gallery/certificate-05.jpg", caption: "", alt: "Two learners holding certificates of attendance with a trainer indoors", category: "Certificates", date: "" },
  { src: "images/gallery/certificate-06.jpg", caption: "", alt: "Three learners holding certificates of attendance in a training room", category: "Certificates", date: "" },
  { src: "images/gallery/training-07.jpg", caption: "", alt: "Riders practising on a cone course during practical training", category: "Training", date: "" },
  { src: "images/gallery/training-08.jpg", caption: "", alt: "A rider on a practical training course with cones and marked lines", category: "Training", date: "" },
  { src: "images/gallery/training-09.jpg", caption: "", alt: "Delivery riders practising slow-speed control around cones", category: "Training", date: "" },
  { src: "images/gallery/training-10.jpg", caption: "", alt: "Delivery riders on motorcycles at the practical training area", category: "Training", date: "" },
  { src: "images/gallery/training-11.jpg", caption: "", alt: "A rider approaching the cone course during practical assessment", category: "Training", date: "" },
  { src: "images/gallery/certificate-12.jpg", caption: "", alt: "Learners and a trainer holding certificates of attendance in a courtyard", category: "Certificates", date: "" },
];

/* Future-ready slots: fill these when the features arrive. */
const FUTURE = { instructors: [], testimonials: [], payments: false, studentAccounts: false };
