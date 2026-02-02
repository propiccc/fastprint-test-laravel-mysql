import React from "react";

const Footer = () => {
  return (
    <footer className="bg-neutral-white border-t py-8 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <div className="mb-4">
              <span className="text-2xl font-bold text-reka-primary">ReKa</span>
              <span className="text-2xl font-bold text-reka-primary-yellow">.</span>
              <span className="text-2xl font-bold text-reka-primary">id</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Platform pembelajaran dan mentoring yang memberdayakan perjalanan karir Anda menuju kesuksesan.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="/about" className="block text-sm text-gray-600 hover:text-reka-primary transition-colors">
                About Us
              </a>
              <a href="/contact" className="block text-sm text-gray-600 hover:text-reka-primary transition-colors">
                Contact Us
              </a>
              <a href="/faq" className="block text-sm text-gray-600 hover:text-reka-primary transition-colors">
                FAQ
              </a>
              <a href="/career-prep" className="block text-sm text-gray-600 hover:text-reka-primary transition-colors">
                Career Prep
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-gray-800 mb-4">Contact Info</h3>
            <div className="space-y-2">
              <a
                href="mailto:rekaid.official@gmail.com"
                className="block text-sm text-gray-600 hover:text-reka-primary transition-colors"
              >
                📧 rekaid.official@gmail.com
              </a>
              <a
                href="https://wa.me/6287755158873"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-gray-600 hover:text-reka-primary transition-colors"
              >
                📱 +62 877-5515-8873
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-6">
          <div className="text-center text-gray-600 text-sm">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="text-reka-primary font-semibold">ReKa</span>
              <span className="text-reka-primary-yellow font-semibold">.</span>
              <span className="text-reka-primary font-semibold">id</span>
              . All rights reserved.
            </p>
            <p className="mt-1 text-xs">
              Empowering Your Career Journey — Made with ❤️ in Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
