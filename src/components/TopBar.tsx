
import { Phone, Mail, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const TopBar = () => {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <div className="topbar-gradient text-white py-2 px-4 hidden md:block">
      <div className="container mx-auto flex justify-between items-center text-sm">
        {/* Left side - Contact info */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4" />
            <span>info@docomoholidays.com</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4" />
            <span>+91 98765 43210</span>
          </div>
        </div>

        {/* Right side - Social media */}
        <div className="flex items-center space-x-4">
          <span className="text-xs">Follow Us:</span>
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="hover:text-orange-300 transition-colors duration-200 hover:scale-110 transform"
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopBar;
