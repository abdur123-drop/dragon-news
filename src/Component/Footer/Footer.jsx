import React from 'react';

const Footer = () => {
    
    return (
        <footer className="bg-[#0b0f19] text-gray-400 px-8 md:px-16 py-12">
      
      {/* Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 border-b border-gray-700 pb-10">
        
        {/* Logo + About */}
        <div>
          <h2 className="text-white text-2xl font-serif">
            Dragon<span className="text-orange-500">News</span>
          </h2>
          <p className="text-xs tracking-widest mt-2 text-gray-500">
            TRUTH HAS TEETH
          </p>

          <p className="mt-4 text-sm leading-6">
            Independent journalism, fearlessly reported. Dragon News covers
            the world's most consequential stories with depth, rigor, and
            unflinching honesty.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-5">
            <div className="border border-gray-600 p-2 hover:bg-gray-800 cursor-pointer">X</div>
            <div className="border border-gray-600 p-2 hover:bg-gray-800 cursor-pointer">in</div>
            <div className="border border-gray-600 p-2 hover:bg-gray-800 cursor-pointer">▶</div>
            <div className="border border-gray-600 p-2 hover:bg-gray-800 cursor-pointer">📷</div>
          </div>
        </div>

        {/* Sections */}
        <div>
          <h3 className="text-xs text-gray-500 tracking-widest mb-4">SECTIONS</h3>
          <ul className="space-y-2">
            <li>World</li>
            <li>Politics</li>
            <li>Technology</li>
            <li>Business</li>
            <li>Science</li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-xs text-gray-500 tracking-widest mb-4">FEATURES</h3>
          <ul className="space-y-2">
            <li>Investigations</li>
            <li>Long Reads</li>
            <li>Podcasts</li>
            <li>Video</li>
            <li>Newsletters</li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-xs text-gray-500 tracking-widest mb-4">SUBSCRIBE</h3>
          <ul className="space-y-2">
            <li>Dragon News Pro</li>
            <li>Group Subscriptions</li>
            <li>Student Discount</li>
            <li>Gift a Subscription</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xs text-gray-500 tracking-widest mb-4">COMPANY</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Editorial Standards</li>
            <li>Corrections</li>
            <li>Advertise</li>
            <li>Careers</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-xs text-gray-500">
        <p>© 2026 Dragon News. All rights reserved.</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookie Settings</span>
          <span>Accessibility</span>
        </div>
      </div>
    </footer>
    )
  
};


export default Footer;