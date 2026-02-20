
import React from 'react';
import { FacebookIcon, TwitterIcon, WhatsAppIcon, InstagramIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="container mx-auto py-6 px-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p className="text-sm mb-4 md:mb-0">&copy; {new Date().getFullYear()} Smart Seeds Edu Farm. All Rights Reserved.</p>
        <div className="flex items-center space-x-4">
            <a href="#" aria-label="Facebook" className="hover:text-brand-secondary transition-colors"><FacebookIcon className="h-5 w-5" /></a>
            <a href="#" aria-label="Twitter" className="hover:text-brand-secondary transition-colors"><TwitterIcon className="h-5 w-5" /></a>
            <a href="#" aria-label="WhatsApp" className="hover:text-brand-secondary transition-colors"><WhatsAppIcon className="h-5 w-5" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-brand-secondary transition-colors"><InstagramIcon className="h-5 w-5" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
