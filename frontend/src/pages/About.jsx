import {
  FaQuran, FaLanguage, FaLaptopCode, FaUsers, FaGlobe,
  FaGraduationCap, FaBookOpen, FaClock, FaAward, FaHeart,
  FaHandsHelping, FaStar, FaQuoteRight, FaCheckCircle,
  FaChartLine, FaMobile, FaInfinity, FaCertificate, FaMosque,
} from "react-icons/fa";
import { MdSchool, MdVerified, MdPeople, MdOutlineVideoLibrary } from "react-icons/md";
import { GiHolySymbol } from "react-icons/gi";
import { Link } from "react-router-dom";

// ── Static data ───────────────────────────────────────────
const STATS = [
  { icon: FaUsers,    value: "50,000+", label: "Happy Students",        color: "from-emerald-600 to-green-600" },
  { icon: FaBookOpen, value: "200+",    label: "Expert Courses",        color: "from-emerald-500 to-green-500" },
  { icon: MdSchool,   value: "100+",    label: "Qualified Instructors", color: "from-emerald-600 to-teal-600" },
  { icon: FaGlobe,    value: "50+",     label: "Countries Worldwide",   color: "from-green-600 to-emerald-600" },
];

const CORE_VALUES = [
  { icon: FaMosque,       title: "Islamic Foundation",    description: "All our courses are built on authentic Islamic principles and teachings from the Quran and Sunnah.", color: "from-emerald-600 to-green-600" },
  { icon: FaGraduationCap,title: "Quality Education",     description: "We provide high-quality education with structured curriculum and expert instructors.", color: "from-green-600 to-emerald-600" },
  { icon: FaHandsHelping, title: "Community Support",     description: "Join a supportive community of learners and scholars from around the world.", color: "from-emerald-500 to-green-500" },
  { icon: FaAward,        title: "Recognized Certification", description: "Get verified certificates upon completion to enhance your career prospects.", color: "from-green-500 to-emerald-500" },
  { icon: FaMobile,       title: "Learn Anywhere",        description: "Access courses anytime, anywhere with our mobile-friendly platform.", color: "from-emerald-600 to-teal-600" },
  { icon: FaInfinity,     title: "Lifetime Access",       description: "Enjoy lifetime access to all course materials and future updates.", color: "from-teal-600 to-emerald-600" },
];

const TEAM = [
  { name: "Dr. Abdullah Al-Rahman", role: "Founder & CEO",                qualification: "PhD in Islamic Studies",  experience: "20+ years", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80" },
  { name: "Dr. Fatima Hassan",      role: "Head of Arabic Department",    qualification: "PhD in Arabic Linguistics", experience: "15+ years", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80" },
  { name: "Sheikh Mohammed Ali",    role: "Director of Islamic Studies",  qualification: "Masters in Fiqh",          experience: "18+ years", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80" },
  { name: "Dr. Aisha Khan",         role: "Head of Curriculum Development", qualification: "PhD in Education",       experience: "12+ years", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80" },
];

const MILESTONES = [
  { year: "2015", event: "AlHuda Academy Founded",   description: "Started with just 5 courses and 50 students" },
  { year: "2017", event: "First 1000 Students",      description: "Reached milestone of 1000 enrolled students" },
  { year: "2019", event: "International Expansion",  description: "Opened courses in 20+ countries worldwide" },
  { year: "2021", event: "Launched Mobile App",      description: "Made learning accessible on mobile devices" },
  { year: "2023", event: "50,000+ Students",         description: "Proud community of 50,000+ learners globally" },
  { year: "2024", event: "200+ Expert Courses",      description: "Expanded to 200+ courses across all categories" },
];

const TESTIMONIALS = [
  { name: "Ahmed Raza",   role: "Quran Course Graduate",    rating: 5, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80", content: "AlHuda Academy transformed my relationship with the Quran. The tajweed course was exceptional." },
  { name: "Sarah Ahmed",  role: "Arabic Language Student",  rating: 5, image: "https://images.unsplash.com/photo-1494790108777-466fd103c8ab?auto=format&fit=crop&w=500&q=80", content: "The Arabic course structure is brilliant. I can now read and understand Arabic texts." },
  { name: "Omar Farooq",  role: "Web Development Student",  rating: 5, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80", content: "The web development bootcamp helped me start a new career. Practical approach made all the difference." },
];

// ── Component ─────────────────────────────────────────────
const About = () => (
  <div className="min-h-screen bg-white overflow-x-hidden">

    {/* ── Hero ── */}
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center bg-white shadow-lg px-6 py-2 rounded-full mb-8">
            <GiHolySymbol className="text-emerald-600 mr-2 text-xl" />
            <span className="text-gray-700 font-semibold">Islamic Learning Excellence Since 2015</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">AlHuda Academy</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
            We are on a mission to provide authentic Islamic education combined with modern skills,
            making quality learning accessible to everyone, everywhere.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <div key={i} className={`bg-gradient-to-br ${s.color} p-4 rounded-2xl text-white shadow-lg hover:scale-105 transition-transform`}>
                <s.icon className="text-3xl mx-auto mb-2" />
                <div className="text-xl md:text-2xl font-bold">{s.value}</div>
                <div className="text-xs md:text-sm opacity-90">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ── Our Story ── */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80"
              alt="Our Story"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              AlHuda Academy: Knowledge with <span className="text-emerald-600">Modern Skills</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Founded in 2015, AlHuda Academy started with a simple vision: to make quality Islamic education
              accessible to everyone. What began as a small initiative with just 5 courses has grown into a
              global learning platform serving over 50,000 students worldwide.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {["Authentic Knowledge", "Expert Instructors", "Flexible Learning", "Community Support"].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <FaCheckCircle className="text-emerald-600 text-xl flex-shrink-0 mt-1" />
                  <span className="font-semibold text-gray-900 text-sm">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/courses"
              className="inline-flex items-center bg-gradient-to-r from-emerald-600 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-green-700 transition-all shadow-lg">
              Explore Our Courses
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* ── Mission & Vision ── */}
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: FaHeart,  title: "Our Mission", color: "emerald", items: ["Preserve and teach authentic Islamic knowledge", "Make learning accessible to all", "Combine traditional wisdom with modern skills", "Build a supportive global learning community"] },
            { icon: FaGlobe,  title: "Our Vision",  color: "green",   items: ["Reach 1 million students by 2030", "Offer 500+ comprehensive courses", "Establish partnerships with Islamic institutions", "Develop innovative learning technologies"] },
          ].map(({ icon: Icon, title, color, items }) => (
            <div key={title} className="bg-white rounded-3xl shadow-xl p-8 md:p-10 hover:scale-105 transition-transform duration-500">
              <div className={`w-16 h-16 bg-${color}-100 rounded-2xl flex items-center justify-center mb-6`}>
                <Icon className={`text-3xl text-${color}-600`} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <FaCheckCircle className="text-emerald-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Core Values ── */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">Values</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_VALUES.map((v, i) => (
            <div key={i} className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden p-8">
              <div className={`w-14 h-14 bg-gradient-to-br ${v.color} rounded-xl flex items-center justify-center text-white text-2xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                <v.icon />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">{v.title}</h3>
              <p className="text-gray-600 leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Milestones ── */}
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">Milestones</span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-emerald-200 via-emerald-500 to-emerald-200" />
          <div className="space-y-12">
            {MILESTONES.map((m, i) => (
              <div key={i} className={`relative flex items-center ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                <div className="absolute left-1/2 -translate-x-1/2 w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10 text-sm">
                  {m.year}
                </div>
                <div className={`w-1/2 ${i % 2 === 0 ? "pr-12 text-right" : "pl-12"}`}>
                  <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{m.event}</h3>
                    <p className="text-gray-600">{m.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ── Team ── */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">Expert Instructors</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((m, i) => (
            <div key={i} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-gray-900 text-lg mb-1">{m.name}</h3>
                <p className="text-sm text-emerald-600 font-medium mb-1">{m.role}</p>
                <p className="text-xs text-gray-500 mb-2">{m.qualification}</p>
                <span className="text-xs text-gray-500 flex items-center justify-center gap-1">
                  <FaClock className="text-emerald-500" /> {m.experience}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Testimonials ── */}
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">Students Say</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 relative group">
              <div className="absolute top-4 right-4 text-4xl text-emerald-100 group-hover:text-emerald-200 transition-colors">
                <FaQuoteRight />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <FaStar key={j} className={j < t.rating ? "text-yellow-400" : "text-gray-300"} />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">"{t.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to Start Your Learning Journey?</h2>
        <p className="text-emerald-100 mb-6">Join 50,000+ students and start learning today</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/auth"
            className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-all shadow-lg">
            Get Started Now
          </Link>
          <Link to="/courses"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">
            Browse Courses
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default About;
