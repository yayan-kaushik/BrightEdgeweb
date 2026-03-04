import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Clock, 
  ShieldCheck, 
  Smartphone, 
  TrendingUp, 
  Check, 
  ArrowRight, 
  Mail, 
  Phone, 
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  Zap,
  Award,
  DollarSign,
  Globe
} from 'lucide-react';
import { io } from 'socket.io-client';
import { 
  AGENCY_NAME, 
  AGENCY_EMAIL, 
  AGENCY_PHONE, 
  PLANS, 
  PROJECTS, 
  BENEFITS, 
  Plan 
} from './constants';

const socket = io();

const Navbar = ({ onOpenDev, onOpenClientChat }: { onOpenDev: () => void, onOpenClientChat: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Benefits', href: '#benefits' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
    { name: 'Track Order', href: '#', onClick: (e: any) => { e.preventDefault(); onOpenClientChat(); } },
    { name: 'Dev Tab', href: '#', onClick: (e: any) => { e.preventDefault(); onOpenDev(); } },
  ];

  const handleMobileClick = (link: any) => {
    setIsMobileMenuOpen(false);
    if (link.onClick) {
      link.onClick({ preventDefault: () => {} });
    } else {
      window.location.href = link.href;
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Zap className="text-white w-5 h-5" fill="white" />
          </div>
          <span className="text-xl font-bold tracking-tight uppercase">{AGENCY_NAME}</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={link.onClick || (() => window.location.href = link.href)} 
              className="text-sm font-medium text-zinc-600 hover:text-black transition-colors cursor-pointer"
            >
              {link.name}
            </button>
          ))}
          <a href="#pricing" className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors">
            Start My Website
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-zinc-100 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleMobileClick(link)}
                className="text-lg font-medium text-zinc-600 text-left"
              >
                {link.name}
              </button>
            ))}
            <a 
              href="#pricing" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-black text-white px-5 py-3 rounded-xl text-center font-medium"
            >
              Start My Website
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Available for new projects
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 leading-[1.1] mb-8">
            Need a Website for Your Business?
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed mb-10 max-w-2xl">
            In today's digital age, your website is your 24/7 storefront. We build professional, high-converting websites that help small businesses grow and thrive online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#pricing" className="bg-black text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all group">
              Start My Website
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#portfolio" className="bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-zinc-50 transition-all">
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full blur-[100px]"></div>
      </div>
    </section>
  );
};

const BenefitIcon = ({ name }: { name: string }) => {
  const icons: Record<string, any> = {
    Users: <Users className="w-6 h-6" />,
    Clock: <Clock className="w-6 h-6" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6" />,
    Smartphone: <Smartphone className="w-6 h-6" />,
    TrendingUp: <TrendingUp className="w-6 h-6" />,
  };
  return icons[name] || <Zap className="w-6 h-6" />;
};

const Benefits = () => {
  return (
    <section id="benefits" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Your Business Needs a Website</h2>
          <p className="text-zinc-600 max-w-2xl mx-auto">We don't just build pages; we build growth engines for your brand.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, idx) => (
            <motion.div 
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl card-hover"
            >
              <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center text-black mb-6">
                <BenefitIcon name={benefit.icon} />
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Choose a Plan", desc: "Select the package that fits your business needs and budget." },
    { title: "Submit Details", desc: "Tell us about your business, goals, and any specific requirements." },
    { title: "We Contact You", desc: "Our team reaches out to finalize details and start the design process." },
    { title: "Website Delivered", desc: "Get your professional website live and ready to attract customers." },
  ];

  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Simple Process</h2>
          <p className="text-zinc-600">From concept to launch in four easy steps.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-zinc-100 -z-10"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="text-center">
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 relative z-10 border-4 border-white">
                {idx + 1}
              </div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OrderModal = ({ plan, onClose }: { plan: Plan | null, onClose: () => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!plan) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      business_name: formData.get('business_name'),
      business_type: formData.get('business_type'),
      pages: formData.get('pages'),
      requirements: formData.get('requirements'),
      email: formData.get('email'),
      plan_name: plan.name
    };

    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold">Start Your Project</h2>
              <p className="text-zinc-500">Plan: <span className="text-black font-semibold">{plan.name}</span></p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

              {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-zinc-700">Business Name</label>
                  <input name="business_name" required type="text" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all" placeholder="e.g. Acme Corp" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-zinc-700">Business Type</label>
                  <input name="business_type" required type="text" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all" placeholder="e.g. Restaurant" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-zinc-700">Email Address</label>
                <input name="email" required type="email" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all" placeholder="your@email.com" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-zinc-700">Required Pages</label>
                <input name="pages" required type="text" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all" placeholder="e.g. Home, About, Services, Contact" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-zinc-700">Special Requirements</label>
                <textarea name="requirements" rows={3} className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all" placeholder="Tell us more about what you need..."></textarea>
              </div>
              <button disabled={loading} type="submit" className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-zinc-800 transition-all disabled:opacity-50">
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          ) : (
            <div className="py-12 text-center space-y-4">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-bold">Thank You!</h3>
              <p className="text-zinc-600">We have received your details. Our team will contact you soon to discuss your {plan.name} website project.</p>
              <button onClick={onClose} className="mt-6 text-zinc-900 font-semibold underline underline-offset-4">
                Back to Website
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <section id="pricing" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Website Plan</h2>
          <p className="text-zinc-600">Transparent pricing for every stage of your business.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative bg-white p-8 rounded-3xl border ${plan.recommended ? 'border-black ring-4 ring-black/5' : 'border-zinc-200'} flex flex-col h-full`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Recommended
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-zinc-500 text-sm">/ project</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-600 text-sm">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setSelectedPlan(plan)}
                className={`w-full py-4 rounded-xl font-bold transition-all ${plan.recommended ? 'bg-black text-white hover:bg-zinc-800' : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'}`}
              >
                Start My Project
              </button>
            </div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selectedPlan && <OrderModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />}
      </AnimatePresence>
    </section>
  );
};

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Recent Work</h2>
            <p className="text-zinc-600">Explore some of the professional websites we've built for our clients across various industries.</p>
          </div>
          <a href="#contact" className="text-black font-bold flex items-center gap-2 group">
            Start Your Project <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <motion.div 
              key={project.id}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-zinc-100">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-2">
                    View Demo <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
              <p className="text-zinc-500 font-medium">{project.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Trust = () => {
  const points = [
    { icon: <Zap className="w-5 h-5" />, title: "Fast Delivery", desc: "Get your website up and running in record time." },
    { icon: <DollarSign className="w-5 h-5" />, title: "Affordable Pricing", desc: "Premium quality at prices small businesses can afford." },
    { icon: <Award className="w-5 h-5" />, title: "Modern Design", desc: "Clean, professional aesthetics that build trust." },
    { icon: <Globe className="w-5 h-5" />, title: "Direct Communication", desc: "Work directly with our experts throughout the project." },
  ];

  return (
    <section className="py-24 bg-black text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Why Choose {AGENCY_NAME}?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {points.map((point, i) => (
                <div key={i} className="space-y-3">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-emerald-400">
                    {point.icon}
                  </div>
                  <h3 className="text-lg font-bold">{point.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{point.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl relative z-10">
              <h3 className="text-2xl font-bold mb-6">About Our Studio</h3>
              <div className="text-zinc-400 leading-relaxed space-y-4 text-sm">
                <p>
                  We are a modern web development studio dedicated to helping small businesses build a strong digital presence. In today’s competitive world, having a professional website is no longer optional — it’s essential.
                </p>
                <p>
                  Our mission is simple: Create clean, fast, and conversion-focused websites that help businesses attract more customers and build trust online.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white font-medium">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Modern, responsive design</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Smooth user experience</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Mobile-first development</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Clear brand presentation</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Performance and speed optimization</div>
                </div>
                <p>
                  Every project is built with attention to detail, strong typography, proper spacing, and a user-focused layout. We don’t just design websites — we build digital foundations for business growth.
                </p>
                <p>
                  Whether you're a local shop, startup, gym, restaurant, or service provider, we aim to deliver websites that look premium, feel trustworthy, and convert visitors into real customers.
                </p>
                <p>
                  We believe great design should be affordable, accessible, and built with passion.
                </p>
              </div>
            </div>
            {/* Decorative background circle */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px]"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      setSubmitted(true);
      e.currentTarget.reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 text-zinc-900">Ready to Start Your Digital Journey?</h2>
            <p className="text-zinc-600 mb-10 text-lg">
              Have a question or ready to kick off your project? Reach out to us and let's build something amazing together.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center text-black">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 font-medium">Email Us</p>
                  <p className="font-bold">{AGENCY_EMAIL}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center text-black">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 font-medium">Call Us</p>
                  <p className="font-bold">{AGENCY_PHONE}</p>
                </div>
              </div>
              <div className="pt-6">
                <a 
                  href={`https://wa.me/${AGENCY_PHONE.replace(/[^0-9]/g, '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-6 h-6" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-zinc-200 p-8 rounded-3xl shadow-sm"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-zinc-600">We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-zinc-700">Full Name</label>
                    <input name="name" required type="text" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-black transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-zinc-700">Email Address</label>
                    <input name="email" required type="email" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-black transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-zinc-700">Subject</label>
                  <input name="subject" required type="text" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-black transition-all" placeholder="Project Inquiry" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-zinc-700">Message</label>
                  <textarea name="message" required rows={4} className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:border-black transition-all" placeholder="How can we help you?"></textarea>
                </div>
                <button disabled={loading} type="submit" className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-zinc-800 transition-all disabled:opacity-50">
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
              <Zap className="text-white w-4 h-4" fill="white" />
            </div>
            <span className="text-lg font-bold tracking-tight uppercase">{AGENCY_NAME}</span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
            <a href="#contact" className="hover:text-black transition-colors">Support</a>
          </div>
          
          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} {AGENCY_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const DevTab = ({ onClose }: { onClose: () => void }) => {
  const [password, setPassword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [newMessage, setNewMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (password === '21-07-2013zyntrix_05') {
      try {
        const res = await fetch('/api/dev/data', {
          headers: { 'Authorization': password }
        });
        if (res.ok) {
          const json = await res.json();
          setData(json);
          setIsAuthorized(true);
        } else {
          alert('Login failed: ' + res.statusText);
        }
      } catch (err) {
        alert('Failed to fetch data. Please check your connection.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Incorrect password');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      const handleReceiveMessage = (msg: any) => {
        if (selectedOrder && msg.order_id === selectedOrder.id) {
          setSelectedOrder((prev: any) => ({
            ...prev,
            chat: [...prev.chat, msg]
          }));
        }
        // Also update the main data list
        setData((prev: any) => ({
          ...prev,
          orders: prev.orders.map((o: any) => 
            o.id === msg.order_id ? { ...o, chat: [...o.chat, msg] } : o
          )
        }));
      };

      socket.on('receive_message', handleReceiveMessage);
      return () => {
        socket.off('receive_message', handleReceiveMessage);
      };
    }
  }, [isAuthorized, selectedOrder]);

  useEffect(() => {
    if (selectedOrder) {
      socket.emit('join_order_chat', selectedOrder.id);
    }
  }, [selectedOrder]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedOrder) {
      socket.emit('send_message', { order_id: selectedOrder.id, sender: 'Admin', text: newMessage });
      setNewMessage('');
    }
  };

  const handleCompleteOrder = async () => {
    console.log('handleCompleteOrder called', selectedOrder);
    if (!selectedOrder) return;
    
    if (!window.confirm('Are you sure this order is completed? It will be permanently removed.')) {
      console.log('Order completion cancelled by user');
      return;
    }

    try {
      console.log('Sending DELETE request for order:', selectedOrder.id);
      const res = await fetch(`/api/orders/${selectedOrder.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': password }
      });
      
      console.log('DELETE response status:', res.status);
      
      if (res.ok) {
        setData((prev: any) => {
          const newOrders = prev.orders.filter((o: any) => o.id !== selectedOrder.id);
          console.log('Updating state, remaining orders:', newOrders.length);
          return {
            ...prev,
            orders: newOrders
          };
        });
        setSelectedOrder(null);
        alert('Order completed and removed successfully.');
      } else {
        const errorData = await res.json().catch(() => ({}));
        console.error('Failed to complete order:', res.status, errorData);
        alert(`Failed to complete order: ${errorData.error || res.statusText}`);
      }
    } catch (err) {
      console.error('Error completing order:', err);
      alert('Error completing order. Please check your connection.');
    }
  };

  if (!isAuthorized) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-md">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Dev Access</h2>
            <button onClick={onClose}><X /></button>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-black outline-none" 
              placeholder="Enter Password" 
            />
            <button disabled={loading} type="submit" className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-zinc-800 transition-all disabled:opacity-50">
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold">Developer Dashboard</h1>
          <button onClick={onClose} className="bg-zinc-200 p-3 rounded-full"><X /></button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Zap className="w-5 h-5" /> Orders</h2>
              <div className="space-y-4">
                {data?.orders.map((order: any) => (
                  <button 
                    key={order.id} 
                    onClick={() => setSelectedOrder(order)}
                    className={`w-full text-left bg-white p-6 rounded-2xl border transition-all ${selectedOrder?.id === order.id ? 'border-black ring-2 ring-black/5' : 'border-zinc-200 shadow-sm hover:border-zinc-300'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold">{order.business_name}</h3>
                      <span className="bg-black text-white px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider">{order.plan_name}</span>
                    </div>
                    <p className="text-xs text-zinc-500">{order.email}</p>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Mail className="w-5 h-5" /> Messages</h2>
              <div className="space-y-4">
                {data?.messages.map((msg: any) => (
                  <div key={msg.id} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
                    <h3 className="font-bold text-sm">{msg.subject}</h3>
                    <p className="text-[10px] text-zinc-500 mb-2">{msg.name} • {msg.email}</p>
                    <p className="text-xs text-zinc-600 line-clamp-2">{msg.message}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-2">
            {selectedOrder ? (
              <section className="bg-white rounded-3xl border border-zinc-200 shadow-sm flex flex-col h-[700px]">
                <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold">{selectedOrder.business_name}</h2>
                    <p className="text-xs text-zinc-500">{selectedOrder.email}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={handleCompleteOrder}
                      className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-200 transition-all flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" /> Order Completed
                    </button>
                    <div className="text-right">
                      <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Order Chat</p>
                    </div>
                  </div>
                </div>
                <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-zinc-50/50">
                  {selectedOrder.chat.map((msg: any, i: number) => (
                    <div key={i} className={`flex flex-col ${msg.sender === 'Admin' ? 'items-end' : 'items-start'}`}>
                      <span className="text-[10px] text-zinc-400 mb-1">{msg.sender}</span>
                      <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.sender === 'Admin' ? 'bg-black text-white' : 'bg-white border border-zinc-200 text-zinc-900 shadow-sm'}`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
                <form onSubmit={sendMessage} className="p-4 border-t border-zinc-100 flex gap-2">
                  <input 
                    type="text" 
                    value={newMessage} 
                    onChange={(e) => setNewMessage(e.target.value)} 
                    className="flex-grow px-4 py-3 rounded-xl bg-zinc-100 outline-none text-sm focus:bg-white focus:ring-2 focus:ring-black/5 transition-all" 
                    placeholder="Type a message to client..." 
                  />
                  <button type="submit" className="bg-black text-white px-4 rounded-xl hover:bg-zinc-800 transition-all"><ArrowRight className="w-5 h-5" /></button>
                </form>
              </section>
            ) : (
              <div className="h-[700px] bg-white rounded-3xl border border-zinc-200 border-dashed flex flex-col items-center justify-center text-zinc-400">
                <MessageCircle className="w-12 h-12 mb-4 opacity-20" />
                <p>Select an order to view details and chat</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ClientChat = ({ onClose }: { onClose: () => void }) => {
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/client/order?email=${email}`);
      if (res.ok) {
        const json = await res.json();
        setOrder(json.order);
        setChatMessages(json.chat || []);
        socket.emit('join_order_chat', json.order.id);
      } else {
        alert('Order not found for this email');
      }
    } catch (err) {
      alert('Error fetching order');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleReceiveMessage = (msg: any) => {
      if (order && msg.order_id === order.id) {
        setChatMessages((prev) => [...prev, msg]);
      }
    };

    socket.on('receive_message', handleReceiveMessage);
    return () => {
      socket.off('receive_message', handleReceiveMessage);
    };
  }, [order]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && order) {
      socket.emit('send_message', { order_id: order.id, sender: 'Client', text: newMessage });
      setNewMessage('');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Track Your Order</h2>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors"><X /></button>
        </div>

        {!order ? (
          <div className="p-8">
            <p className="text-zinc-600 mb-6">Enter the email address you used to place your order to access your project dashboard and chat with our team.</p>
            <form onSubmit={handleTrack} className="space-y-4">
              <input 
                type="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full px-4 py-4 rounded-xl border border-zinc-200 focus:border-black outline-none transition-all" 
                placeholder="Enter your email address" 
              />
              <button disabled={loading} type="submit" className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-zinc-800 transition-all disabled:opacity-50">
                {loading ? 'Searching...' : 'Access My Project'}
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="bg-zinc-50 p-6 border-b border-zinc-100">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold">{order.business_name}</h3>
                  <p className="text-xs text-zinc-500">Plan: {order.plan_name} • Status: <span className="text-emerald-600 font-bold uppercase tracking-widest">In Progress</span></p>
                </div>
                <button onClick={() => setOrder(null)} className="text-xs text-zinc-400 underline">Change Email</button>
              </div>
            </div>
            <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-white">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.sender === 'Client' ? 'items-end' : 'items-start'}`}>
                  <span className="text-[10px] text-zinc-400 mb-1">{msg.sender === 'Client' ? 'You' : 'BrightEdge Support'}</span>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.sender === 'Client' ? 'bg-black text-white' : 'bg-zinc-100 text-zinc-900'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatMessages.length === 0 && (
                <div className="text-center py-12 text-zinc-400">
                  <p>No messages yet. Start a conversation with our team!</p>
                </div>
              )}
            </div>
            <form onSubmit={sendMessage} className="p-4 border-t border-zinc-100 flex gap-2 bg-zinc-50">
              <input 
                type="text" 
                value={newMessage} 
                onChange={(e) => setNewMessage(e.target.value)} 
                className="flex-grow px-4 py-3 rounded-xl bg-white border border-zinc-200 outline-none text-sm focus:border-black transition-all" 
                placeholder="Message our team..." 
              />
              <button type="submit" className="bg-black text-white px-4 rounded-xl hover:bg-zinc-800 transition-all"><ArrowRight className="w-5 h-5" /></button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isDevOpen, setIsDevOpen] = useState(false);
  const [isClientChatOpen, setIsClientChatOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onOpenDev={() => setIsDevOpen(true)} onOpenClientChat={() => setIsClientChatOpen(true)} />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <Pricing />
        <Portfolio />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {isDevOpen && <DevTab onClose={() => setIsDevOpen(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {isClientChatOpen && <ClientChat onClose={() => setIsClientChatOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
