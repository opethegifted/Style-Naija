import React from 'react';

const StyleNaija = () => {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-10 backdrop-blur-lg border-b border-white border-opacity-10 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">🦁</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold text-yellow-400">Style</span>
              <span className="text-xl font-bold text-yellow-400">Naija</span>
            </div>
          </div>

          {/* Navigation Links */}
          <ul className="flex items-center gap-8 text-white">
            <li><a href="#" className="hover:text-yellow-400 transition-colors font-medium border-b-2 border-yellow-400 pb-1">Home</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors text-gray-200">Style Naija AI</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors text-gray-200">chatbot</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors text-gray-200">Find Tailor</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors text-gray-200">About</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors text-gray-200">Blog</a></li>
          </ul>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-yellow-400 transition-colors font-medium">Login</button>
            <button className="bg-white bg-opacity-15 text-white px-5 py-2 rounded-lg hover:bg-opacity-25 transition-all font-medium border border-white border-opacity-30">Sign-Up</button>
            <div className="flex items-center gap-1 text-white cursor-pointer">
              <span>English</span>
              <span className="text-sm">▼</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen relative overflow-hidden" 
               style={{background: 'linear-gradient(135deg, #8B8B8B 0%, #6D6D6D 50%, #5A5A5A 100%)'}}>
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Stars */}
          <div className="absolute top-1/4 left-1/6 text-2xl animate-pulse" style={{color: '#4285f4'}}>⭐</div>
          <div className="absolute top-1/6 right-1/6 text-2xl animate-pulse" style={{color: '#FFB800', animationDelay: '0.5s'}}>⭐</div>
          <div className="absolute bottom-1/6 right-1/5 text-2xl animate-pulse" style={{color: '#4CAF50', animationDelay: '1s'}}>⭐</div>
          
          {/* Arrows */}
          <div className="absolute top-1/3 left-1/5 w-24 h-16">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M20 80 Q40 20 80 40" stroke="#00BCD4" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <polygon points="75,35 85,40 75,45" fill="#00BCD4"/>
            </svg>
          </div>
          <div className="absolute bottom-1/5 right-1/4 w-20 h-20">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M20 20 Q60 40 80 80" stroke="#00BCD4" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <polygon points="75,75 85,80 80,90" fill="#00BCD4"/>
            </svg>
          </div>
        </div>

        {/* Floating Profile Images */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/5 w-20 h-20 rounded-full overflow-hidden shadow-lg animate-bounce" style={{animationDuration: '3s', animationDelay: '0s'}}>
            <img src="https://images.unsplash.com/photo-1594736797933-d0800ba29e29?w=80&h=80&fit=crop&crop=face" alt="Style 1" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-1/5 right-1/4 w-16 h-16 rounded-full overflow-hidden shadow-lg animate-bounce" style={{animationDuration: '3s', animationDelay: '1s'}}>
            <img src="https://images.unsplash.com/photo-1596462502176-0e8cd7d6ba46?w=80&h=80&fit=crop&crop=face" alt="Style 2" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-2/5 left-1/4 w-20 h-20 rounded-full overflow-hidden shadow-lg animate-bounce" style={{animationDuration: '3s', animationDelay: '2s'}}>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" alt="Style 3" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-1/2 left-1/3 w-16 h-16 rounded-full overflow-hidden shadow-lg animate-bounce" style={{animationDuration: '3s', animationDelay: '3s'}}>
            <img src="https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=80&h=80&fit=crop&crop=face" alt="Style 4" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-1/3 right-1/3 w-20 h-20 rounded-full overflow-hidden shadow-lg animate-bounce" style={{animationDuration: '3s', animationDelay: '4s'}}>
            <img src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&h=80&fit=crop&crop=face" alt="Style 5" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex items-center min-h-screen">
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-between w-full">
            
            {/* Text Content */}
            <div className="flex-1 max-w-3xl pr-12">
              {/* Subtitle with lines */}
              <div className="flex items-center justify-center mb-6">
                <div className="flex-1 h-px bg-white opacity-40"></div>
                <span className="px-8 text-white text-lg font-light">Unique Styles</span>
                <div className="flex-1 h-px bg-white opacity-40"></div>
              </div>
              
              {/* Main Title */}
              <h1 className="text-7xl font-bold text-white text-center mb-8 relative">
                Redefining Fashion
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-72 h-1.5 rounded-full"
                     style={{background: 'linear-gradient(90deg, #FF6B47, #FF8E53)'}}></div>
              </h1>
              
              {/* Description */}
              <p className="text-white text-lg leading-relaxed text-center mb-10">
                Having issues thinking of a new style? Having issues explaining the 
                style in your head to the tailor? Having issues visualizing how an 
                outfit would look on your body? Having issues finding a reliable and 
                skilled tailor? Having issues picking the right accessories and 
                combining the right colours? <span className="text-yellow-400 font-semibold">Style Naija is here for you</span>
              </p>
              
              {/* CTA Button */}
              <div className="text-center">
                <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-9 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                  Get your style
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex-shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1594736797933-d0800ba29e29?w=500&h=650&fit=crop"
                alt="Fashion Model" 
                className="w-96 h-128 rounded-full object-cover shadow-2xl"
                style={{width: '400px', height: '500px'}}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StyleNaija;