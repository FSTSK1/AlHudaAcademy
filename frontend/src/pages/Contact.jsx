import { useState } from "react";
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter,
  FaInstagram, FaYoutube, FaLinkedin, FaClock, FaUser, FaComment,
  FaPaperPlane, FaCheckCircle, FaHeadset, FaQuestionCircle,
  FaComments, FaGlobe,
} from "react-icons/fa";
import { MdEmail, MdMessage } from "react-icons/md";

// ── Static data ───────────────────────────────────────────
const CONTACT_INFO = [
  { icon: FaPhone,        title: "Phone Number",    details: ["+1 (234) 567-890", "+1 (234) 567-891"],                  action: "Call us",       color: "from-emerald-500 to-teal-500",  bgColor: "bg-emerald-50",  link: "tel:+1234567890" },
  { icon: FaEnvelope,     title: "Email Address",   details: ["info@alhudaacademy.com", "support@alhudaacademy.com"],   action: "Email us",      color: "from-blue-500 to-cyan-500",     bgColor: "bg-blue-50",     link: "mailto:info@alhudaacademy.com" },
  { icon: FaMapMarkerAlt, title: "Office Location", details: ["123 Education Street", "Knowledge City, KC 12345"],     action: "Get directions",color: "from-purple-500 to-pink-500",   bgColor: "bg-purple-50",   link: "https://maps.google.com" },
  { icon: FaClock,        title: "Working Hours",   details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM"],   action: "24/7 Support",  color: "from-orange-500 to-red-500",    bgColor: "bg-orange-50",   link: "#" },
];

const SUPPORT_CHANNELS = [
  { icon: FaComments,      title: "Live Chat",      description: "Chat with our support team instantly",  availability: "24/7 Available",      color: "from-emerald-600 to-teal-600",  action: "Start Chat" },
  { icon: FaHeadset,       title: "Phone Support",  description: "Speak directly with our team",          availability: "Mon-Fri, 9AM-6PM",    color: "from-blue-600 to-cyan-600",     action: "Call Now" },
  { icon: MdEmail,         title: "Email Support",  description: "Get help via email",                    availability: "24hr response time",  color: "from-purple-600 to-pink-600",   action: "Send Email" },
  { icon: FaQuestionCircle,title: "FAQ Section",    description: "Find answers to common questions",      availability: "Instant access",      color: "from-amber-600 to-orange-600",  action: "View FAQ" },
];

const FAQS = [
  { question: "How can I enroll in a course?",         answer: "Create an account, browse our catalog, and click 'Enroll Now'. Payment can be made via Razorpay." },
  { question: "What is your refund policy?",           answer: "We offer a 30-day money-back guarantee on all courses, no questions asked." },
  { question: "Do you offer certificates?",            answer: "Yes, all courses include a verified certificate of completion you can share on LinkedIn." },
  { question: "How long do I have access?",            answer: "You get lifetime access once enrolled. Learn at your own pace and revisit anytime." },
  { question: "Are courses taught in English?",        answer: "Most courses are in English. We also offer courses in Arabic and Urdu — check each course page." },
  { question: "Can I access courses on mobile?",       answer: "Yes, our platform is fully responsive and works on all devices." },
];

const SOCIAL_LINKS = [
  { icon: FaFacebook,  color: "bg-blue-600",  hover: "hover:bg-blue-700" },
  { icon: FaTwitter,   color: "bg-sky-500",   hover: "hover:bg-sky-600" },
  { icon: FaInstagram, color: "bg-pink-600",  hover: "hover:bg-pink-700" },
  { icon: FaYoutube,   color: "bg-red-600",   hover: "hover:bg-red-700" },
  { icon: FaLinkedin,  color: "bg-blue-700",  hover: "hover:bg-blue-800" },
];

// ── Component ─────────────────────────────────────────────
const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status,   setStatus]   = useState({ submitted: false, success: false, message: "" });
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ submitted: true, success: false, message: "Please fill in all required fields" });
      return;
    }
    setStatus({ submitted: true, success: true, message: "Thank you! We'll get back to you soon." });
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus({ submitted: false, success: false, message: "" }), 5000);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center bg-white shadow-lg px-6 py-2 rounded-full mb-8">
              <FaHeadset className="text-emerald-600 mr-2 text-xl" />
              <span className="text-gray-700 font-semibold">We're Here to Help 24/7</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Touch</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              Have questions about our courses, need technical support, or want to discuss partnership opportunities?
              We're here to help!
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact Info Cards ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONTACT_INFO.map((info, i) => (
              <a key={i} href={info.link}
                target={info.link.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative p-6">
                  <div className={`w-14 h-14 ${info.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500`}>
                    <info.icon className="text-2xl text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-white transition-colors">{info.title}</h3>
                  {info.details.map((d, j) => (
                    <p key={j} className="text-gray-600 text-sm mb-1 group-hover:text-white/90 transition-colors">{d}</p>
                  ))}
                  <div className="mt-4 flex items-center text-emerald-600 font-medium group-hover:text-white transition-colors">
                    {info.action}
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Form + Map ── */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Send Us a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Message</span>
              </h2>
              <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

              {status.submitted && (
                <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${status.success ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                  <FaCheckCircle className={status.success ? "text-emerald-500" : "text-red-500"} />
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { label: "Full Name",      name: "name",    type: "text",  icon: FaUser,    placeholder: "John Doe",                         required: true },
                  { label: "Email Address",  name: "email",   type: "email", icon: MdEmail,   placeholder: "john@example.com",                 required: true },
                  { label: "Subject",        name: "subject", type: "text",  icon: FaComment, placeholder: "Course Inquiry, Technical Support", required: false },
                ].map(({ label, name, type, icon: Icon, placeholder, required }) => (
                  <div key={name} className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {label} {required && <span className="text-red-500">*</span>}
                    </label>
                    <div className="relative">
                      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
                      <input type={type} name={name} value={formData[name]} onChange={handleChange}
                        placeholder={placeholder}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" />
                    </div>
                  </div>
                ))}

                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MdMessage className="absolute left-4 top-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
                    <textarea name="message" value={formData.message} onChange={handleChange} rows={5}
                      placeholder="Tell us how we can help you..."
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none" />
                  </div>
                </div>

                <button type="submit"
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-4 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg flex items-center justify-center gap-2 group">
                  <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Send Message
                </button>
              </form>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                <FaCheckCircle className="text-emerald-500" />
                <span>We'll respond within 24 hours</span>
              </div>
            </div>

            {/* Map + Quick Stats */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden h-80">
                <iframe
                  title="Academy Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bc5ad3b%3A0x2d2c03e5b4b9c0b0!2sFreedom%20Tower!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  className="filter grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: FaClock,    color: "emerald", value: "< 24hr", label: "Avg. Response Time" },
                  { icon: FaHeadset,  color: "blue",    value: "24/7",   label: "Support Available" },
                  { icon: FaGlobe,    color: "purple",  value: "50+",    label: "Countries Served" },
                  { icon: FaComments, color: "amber",   value: "10K+",   label: "Queries Solved" },
                ].map(({ icon: Icon, color, value, label }) => (
                  <div key={label} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all">
                    <div className={`w-12 h-12 bg-${color}-100 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <Icon className={`text-2xl text-${color}-600`} />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{value}</div>
                    <div className="text-sm text-gray-500">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Support Channels ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Multiple <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Support Channels</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUPPORT_CHANNELS.map((ch, i) => (
              <button key={i} className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden p-6 text-left">
                <div className={`absolute inset-0 bg-gradient-to-br ${ch.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative">
                  <div className={`w-14 h-14 bg-gradient-to-br ${ch.color} rounded-xl flex items-center justify-center text-white text-2xl mb-4 group-hover:scale-110 transition-transform duration-500`}>
                    <ch.icon />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-white transition-colors">{ch.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 group-hover:text-white/90 transition-colors">{ch.description}</p>
                  <p className="text-xs text-emerald-600 font-semibold mb-4 group-hover:text-white transition-colors">{ch.availability}</p>
                  <span className="inline-flex items-center text-sm font-medium text-emerald-600 group-hover:text-white transition-colors">
                    {ch.action}
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Questions</span>
            </h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between group">
                  <span className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">{faq.question}</span>
                  <svg className={`w-5 h-5 text-gray-500 transform transition-transform duration-300 ${activeFaq === i ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className={`px-6 transition-all duration-300 ${activeFaq === i ? "pb-4 max-h-40" : "max-h-0 overflow-hidden"}`}>
                  <p className="text-gray-600 text-sm">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Prefer to Talk to Someone Directly?</h2>
          <p className="text-emerald-100 mb-6">Our support team is available 24/7 to assist you</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+1234567890"
              className="inline-flex items-center justify-center gap-2 bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-all shadow-lg">
              <FaPhone /> Call Us Now
            </a>
            <a href="mailto:support@alhudaacademy.com"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">
              <FaEnvelope /> Email Support
            </a>
          </div>
        </div>
      </section>

      {/* ── Social Links ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow us on social media</h3>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map(({ icon: Icon, color, hover }, i) => (
              <a key={i} href="#"
                className={`w-12 h-12 ${color} ${hover} text-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg`}>
                <Icon className="text-xl" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
