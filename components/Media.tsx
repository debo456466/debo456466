
import React from 'react';

const Media: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-brand-dark">A Glimpse Into Our World</h2>
        <div className="aspect-w-16 aspect-h-9 max-w-4xl mx-auto rounded-lg shadow-2xl overflow-hidden">
          <video 
            className="w-full h-full"
            controls 
            poster="https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_7.jpg"
          >
            <source src="https://storage.googleapis.com/smartseeds_image/web_video/WhatsApp%20Video%202026-02-12%20at%201.35.25%20PM.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="mt-4 text-gray-600 italic">Explore the joyful learning environment at Smart Seeds Edu Farm.</p>
      </div>
    </section>
  );
};

export default Media;
