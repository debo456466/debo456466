
import React from 'react';
import { FacebookIcon, TwitterIcon, WhatsAppIcon, InstagramIcon, MailIcon, PhoneIcon } from './Icons';

const TopBar: React.FC = () => {
  return (
    <div className="bg-brand-primary text-white text-xs p-2">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <a href="mailto:smartseeds2026@gmail.com" className="flex items-center space-x-1 hover:text-brand-secondary transition-colors">
            <MailIcon className="h-4 w-4" />
            <span>smartseeds2026@gmail.com</span>
          </a>
          <div className="hidden md:flex items-center space-x-1">
            <PhoneIcon className="h-4 w-4" />
            <span>+91 8240407055</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2">
             <a href="#" aria-label="Facebook" className="hover:text-brand-secondary transition-colors"><FacebookIcon className="h-4 w-4" /></a>
             <a href="#" aria-label="Twitter" className="hover:text-brand-secondary transition-colors"><TwitterIcon className="h-4 w-4" /></a>
             <a href="#" aria-label="WhatsApp" className="hover:text-brand-secondary transition-colors"><WhatsAppIcon className="h-4 w-4" /></a>
             <a href="#" aria-label="Instagram" className="hover:text-brand-secondary transition-colors"><InstagramIcon className="h-4 w-4" /></a>
          </div>
          <div className="flex items-center space-x-2">
            <button disabled className="cursor-not-allowed opacity-50">SIGN UP</button>
            <span>|</span>
            <button disabled className="cursor-not-allowed opacity-50">SIGN IN</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
