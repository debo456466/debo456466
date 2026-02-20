
import React, { useState, useEffect } from 'react';

const images = [
  'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_1.jpg',
  'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_8.jpeg',
  'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_9.jpg',
  'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_3.jpeg',
  'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_2.jpeg',
];

const About: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="w-full h-80 overflow-hidden rounded-lg shadow-2xl">
            <div 
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images.map((src, index) => (
                <img key={index} src={src} alt={`Smart Seeds Edu Farm activity slide ${index + 1}`} className="w-full h-full object-cover flex-shrink-0" />
              ))}
            </div>
          </div>
          <div className="w-full h-80 rounded-lg shadow-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.573576949349!2d88.34318977486726!3d22.482653279555866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027100029e6893%3A0x484e427f12027211!2sSmartSeeds%20Edu%20Farm!5e0!3m2!1sen!2sin!4v1771105262322!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Smart Seeds Edu Farm Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
