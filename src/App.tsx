import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Droplets, Heart, Award, Star, ChevronRight, ChevronLeft } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: '/image.png',
      title: 'Fresh. Pure. Customized.',
      subtitle: 'Experience the authentic taste of malai tender coconut, customized just for you',
    },
    {
      image: '/2.png',
      title: 'Harvested Fresh Daily',
      subtitle: 'Handpicked tender coconuts from premium farms delivered to your doorstep',
    },
    {
      image: '/3.png',
      title: 'Pure Natural Goodness',
      subtitle: 'No additives, no preservatives - just pure coconut refreshment',
    },
    {
      image: '/4.png',
      title: '100% Natural Coconut Water',
      subtitle: 'Packed with nutrients and electrolytes for your healthy lifestyle',
    },
    
   
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      text: 'The malai is so creamy and fresh! Love that I can customize it exactly how I like. Best coconuts in town!',
      rating: 4,
    },
    {
      name: 'Rajesh Kumar',
      text: 'Amazing quality and great service. The coconuts always arrive fresh and the malai quantity is perfect.',
      rating: 5,
    },
    {
      name: 'Anita Desai',
      text: 'I order weekly for my family. The customization option is fantastic. Truly premium quality coconuts!',
      rating: 4.5,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <Droplets className="w-8 h-8 text-emerald-600" />
              <span className={`text-2xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                CocoFits
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Products', 'Testimonials'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-emerald-600 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
                >
                  {item}
                </button>
              ))}
              <a
                href="https://cocofits.store.shoopy.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white px-6 py-2 rounded-full hover:bg-emerald-700 transition-all transform hover:scale-105 flex items-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden ${isScrolled ? 'text-gray-900' : 'text-white'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              {['Home', 'About', 'Products', 'Testimonials'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left text-gray-700 hover:text-emerald-600 py-2"
                >
                  {item}
                </button>
              ))}
              <a
                href="https://cocofits.store.shoopy.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-emerald-600 text-white text-center px-6 py-3 rounded-full hover:bg-emerald-700"
              >
                Shop Now
              </a>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-label={`Slide ${index + 1}`}
          ></div>
        ))}
        <div className="absolute inset-0 bg-black opacity-30"></div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0 absolute inset-0'
              }`}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-2xl mx-auto drop-shadow-lg">
                {slide.subtitle}
              </p>
            </div>
          ))}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a
              href="https://cocofits.store.shoopy.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-emerald-600 px-8 py-4 rounded-full font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-xl"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Order Now</span>
            </a>
            <button
              onClick={() => scrollToSection('about')}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-emerald-600 transition-all flex items-center justify-center space-x-2 shadow-xl"
            >
              <span>Learn More</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 md:p-4 rounded-full transition-all hover:scale-110"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 md:p-4 rounded-full transition-all hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'bg-white w-12 h-3'
                  : 'bg-white/50 hover:bg-white/75 w-3 h-3'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why CocoFits?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We bring you the finest malai tender coconuts, tailored to your taste and wellness needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">100% Natural</h3>
              <p className="text-gray-600">
                Sourced from the freshest coconuts with no additives or preservatives. Pure natural goodness in every sip.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Customized</h3>
              <p className="text-gray-600">
                Personalize your coconut experience with Cocofits Malai coconut.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Quality</h3>
              <p className="text-gray-600">
                Handpicked coconuts ensuring the richest malai and the most refreshing water for ultimate satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Offerings
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our range of premium malai tender coconuts
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Classic Tender',
                desc: 'Perfect balance of sweet water and soft malai',
                price: 'Best Seller',
              },
              {
                name: 'Malai Special',
                desc: 'Extra thick and creamy malai for true coconut lovers',
                price: 'Premium',
              },
              {
                name: 'Light & Fresh',
                desc: 'More water, light malai for refreshing hydration',
                price: 'Popular',
              },
              
            ].map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Droplets className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 text-center">{product.desc}</p>
                <div className="text-center">
                  <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-semibold">
                    {product.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://cocofits.store.shoopy.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>View All Products</span>
            </a>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of happy customers enjoying fresh coconuts daily
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 md:p-12 min-h-80 flex flex-col justify-between">
              <div>
                <div className="flex mb-6">
                  {[...Array(testimonials[testimonialIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-gray-700 mb-8 italic">"{testimonials[testimonialIndex].text}"</p>
              </div>
              <p className="text-xl font-semibold text-gray-900">{testimonials[testimonialIndex].name}</p>
            </div>

            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="bg-emerald-600 text-white p-3 rounded-full hover:bg-emerald-700 transition-colors"
                title="Previous Testimonial"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setTestimonialIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === testimonialIndex ? 'bg-emerald-600 w-8' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    title={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                className="bg-emerald-600 text-white p-3 rounded-full hover:bg-emerald-700 transition-colors"
                title="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience Fresh Coconuts?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Order now and get your customized malai tender coconuts delivered fresh
          </p>
          <a
            href="https://cocofits.store.shoopy.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-white text-emerald-600 px-8 py-4 rounded-full font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Shop Now</span>
          </a>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Droplets className="w-8 h-8 text-emerald-500" />
                <span className="text-2xl font-bold">CocoFits</span>
              </div>
              <p className="text-gray-400">
                Premium customized malai tender coconuts delivered fresh to your doorstep.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                {['Home', 'About', 'Products', 'Testimonials'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block text-gray-400 hover:text-emerald-500 transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
              <a
                href="https://cocofits.store.shoopy.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Visit Store</span>
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 CocoFits. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
