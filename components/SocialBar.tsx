
import React from 'react';
import { FacebookIcon, TwitterIcon, WhatsAppIcon, InstagramIcon, YoutubeIcon } from './Icons';

const SocialBar: React.FC = () => {
  return (
    <section className="bg-white py-8 border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-brand-light rounded-xl shadow-inner border border-gray-100 p-6">
                    <div className="flex justify-center items-start flex-wrap gap-8 md:gap-12">
           
            <a href="#" aria-label="YouTube" className="group flex flex-col items-center" target="_blank">
              <YoutubeIcon className="w-10 h-10 md:w-12 md:h-12 text-red-600 transition-transform duration-300 group-hover:scale-110" target="_blank"/>
              <iframe 
                width="100" 
                height="30" 
                src="https://www.youtube.com/embed/H9t-uZkKDKY?si=3vj63-abrPPYJsMH" 
                style={{ border: 'none', overflow: 'hidden' }} 
                title="YouTube video player" 
                allowFullScreen={true}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              >
              </iframe>
            </a>
           
            <a href="https://www.facebook.com/share/17vaQ3MRJU/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="group flex flex-col items-center">
              <FacebookIcon className="w-10 h-10 md:w-12 md:h-12 text-blue-600 transition-transform duration-300 group-hover:scale-110" />
              <iframe 
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17vaQ3MRJU%2F&tabs=timeline&width=100&height=30&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId" 
                width="100" 
                height="30" 
                style={{ border: 'none', overflow: 'hidden' }} 
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true} 
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
            </a>
            <a href="https://x.com/home" target="_blank" aria-label="Twitter" className="group flex flex-col items-center">
              <TwitterIcon className="w-10 h-10 md:w-12 md:h-12 text-blue-400 transition-transform duration-300 group-hover:scale-110" />
            </a>
            <a href="#" aria-label="Instagram" className="group flex flex-col items-center">
              <InstagramIcon className="w-10 h-10 md:w-12 md:h-12 text-pink-600 transition-transform duration-300 group-hover:scale-110" />
            </a>
            <a href="https://wa.me/8240407055" aria-label="WhatsApp" className="group flex flex-col items-center" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="w-10 h-10 md:w-12 md:h-12 text-green-500 transition-transform duration-300 group-hover:scale-110" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialBar;
