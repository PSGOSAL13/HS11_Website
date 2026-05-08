import { Menu, X, ChevronRight, Shield, Award, Users, TrendingUp, Volume2, VolumeX } from 'lucide-react';
import { useRef, useState } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (heroVideoRef.current) {
      heroVideoRef.current.muted = nextMuted;
      heroVideoRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed w-full bg-slate-900/95 backdrop-blur-sm z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <img src="/icons/logo.JPG" alt="HS11 logo" className="h-[4.8rem] w-[4.8rem] object-contain" />
              <span className="ml-3 text-2xl font-bold text-white">HS11 Transport Inc.</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-200 hover:text-amber-500 transition-colors font-medium">Services</a>
              <a href="#about" className="text-gray-200 hover:text-amber-500 transition-colors font-medium">About</a>
              <a href="#commitment" className="text-gray-200 hover:text-amber-500 transition-colors font-medium">Our Commitment</a>
              <a href="#contact" className="text-gray-200 hover:text-amber-500 transition-colors font-medium">Contact</a>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 px-4 py-4 space-y-3">
            <a href="#services" className="block text-gray-200 hover:text-amber-500 transition-colors">Services</a>
            <a href="#about" className="block text-gray-200 hover:text-amber-500 transition-colors">About</a>
            <a href="#commitment" className="block text-gray-200 hover:text-amber-500 transition-colors">Our Commitment</a>
            <a href="#contact" className="block text-gray-200 hover:text-amber-500 transition-colors">Contact</a>
          </div>
        )}
      </nav>

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          ref={heroVideoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          crossOrigin="anonymous"
          className="absolute w-full h-full object-cover"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/55 to-slate-900/40"></div>

        <button
          type="button"
          onClick={toggleMute}
          className="absolute right-4 top-24 z-20 inline-flex items-center gap-2 rounded-lg bg-black/45 px-4 py-2 text-sm font-medium text-white hover:bg-black/60 transition-colors"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          {isMuted ? 'Unmute video' : 'Mute video'}
        </button>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Dedication, Reliability and<br />
            <span className="text-amber-500">Commitment to Excellence</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            We're dedicated to providing outstanding customer service with
            the help of our top-notch team and innovative solutions
          </p>
          <button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-10 py-4 rounded-lg text-lg transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl inline-flex items-center">
            Learn More
            <ChevronRight className="ml-2 h-5 w-5" />
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="h-8 w-8 text-white rotate-90" />
        </div>
      </section>

      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
                Delivering Excellence<br />
                <span className="text-amber-500">Since Our Beginning</span>
              </h2>
              <div className="w-20 h-1 bg-amber-500 mb-8"></div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We have been serving our customers with unwavering dedication and commitment.
                With multiple locations, we provide reliable and efficient solutions with a
                focus on excellence.
              </p>
              <button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-3 rounded-lg transition-all inline-flex items-center">
                About Us
                <ChevronRight className="ml-2 h-5 w-5" />
              </button>
            </div>
            <div className="bg-slate-900 p-10 rounded-2xl shadow-2xl">
              <p className="text-gray-200 text-lg leading-relaxed">
                Our company has been at the forefront of providing exceptional service.
                We're dedicated to providing the best value for your bottom line, with
                a focus on dedication, reliability and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <img
                src="/media/service.jpeg"
                alt="Professional service"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Solutions for Your<br />
                <span className="text-amber-500">Unique Needs</span>
              </h2>
              <div className="w-20 h-1 bg-amber-500 mb-8"></div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                We are your partner for safe and reliable service. With years of experience
                and a fleet of fully equipped resources, we handle projects of all sizes.
                From building communities to delivering results, we're here to help.
              </p>
              <button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-3 rounded-lg transition-all inline-flex items-center">
                See Our Services
                <ChevronRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="commitment" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Our <span className="text-amber-500">Commitment</span> to You
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We pride ourselves on delivering exceptional service through dedication and expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow border border-slate-100">
              <div className="bg-amber-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Reliability</h3>
              <p className="text-gray-700 leading-relaxed">
                Count on us for consistent, dependable service that exceeds expectations every single time.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow border border-slate-100">
              <div className="bg-amber-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Excellence</h3>
              <p className="text-gray-700 leading-relaxed">
                We maintain the highest standards in everything we do, ensuring quality results.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow border border-slate-100">
              <div className="bg-amber-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Dedication</h3>
              <p className="text-gray-700 leading-relaxed">
                Our experienced team is dedicated to supporting you with top-tier service and technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="flex justify-center mb-4">
                <TrendingUp className="h-12 w-12 text-amber-500" />
              </div>
              <h3 className="text-5xl font-bold text-white mb-2">95%</h3>
              <p className="text-gray-300 text-lg">Customer Satisfaction</p>
            </div>
            <div>
              <div className="flex justify-center mb-4">
                <Award className="h-12 w-12 text-amber-500" />
              </div>
              <h3 className="text-5xl font-bold text-white mb-2">100%</h3>
              <p className="text-gray-300 text-lg">Commitment</p>
            </div>
            <div>
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-amber-500" />
              </div>
              <h3 className="text-5xl font-bold text-white mb-2">24/7</h3>
              <p className="text-gray-300 text-lg">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Experience <span className="text-amber-500">Excellence</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join countless satisfied customers who trust us for exceptional service and unwavering commitment
          </p>
          <button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-10 py-4 rounded-lg text-lg transition-all transform hover:scale-105 shadow-xl inline-flex items-center">
            Get Started Today
            <ChevronRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      <footer className="bg-slate-950 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <img src="/icons/logo.JPG" alt="HS11 logo" className="h-12 w-12 object-contain" />
                <span className="ml-2 text-xl font-bold text-white">HS11 Transport Inc.</span>
              </div>
              <p className="text-gray-400">Committed to delivering exceptional service and results.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-amber-500 transition-colors">Solutions</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Consulting</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-amber-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <p className="mb-2">Email: info@excellence.com</p>
              <p>Phone: (555) 123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p>&copy; 2024 HS11 Transport Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
