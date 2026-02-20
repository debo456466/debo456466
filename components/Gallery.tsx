
import React, { useState, useEffect } from 'react';
import { CameraIcon } from './Icons';
import Modal from './Modal';

const galleryImages = [
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_1.jpg', category: 'facility', description: 'Our bright and colorful classroom.' },
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_2.jpeg', category: 'activities', description: 'Engaging in hands-on learning.' },
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_3.jpeg', category: 'events', description: 'Free Child Development Camp.' },
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_4.jpeg', category: 'facility', description: 'Indoor play and gym area.' },
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_5.jpeg', category: 'activities', description: 'Fun with ride-on toys.' },
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_6.jpg', category: 'events', description: 'Enjoying the process of learning.' },
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_7.jpg', category: 'activities', description: 'Movement and dance session.' },
  { src: 'https://storage.googleapis.com/smartseeds_image/slide_show/slideshow_8.jpeg', category: 'facility', description: 'A safe and fun play environment.' },
];

const categories = ['All', 'Facility', 'Activities', 'Events'];

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [filteredImages, setFilteredImages] = useState(galleryImages);
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  useEffect(() => {
    if (filter === 'All') {
      setFilteredImages(galleryImages);
    } else {
      setFilteredImages(galleryImages.filter(img => img.category === filter.toLowerCase()));
    }
  }, [filter]);
  
  const openModal = (image: typeof galleryImages[0]) => setSelectedImage(image);
  const closeModal = () => setSelectedImage(null);

  return (
    <>
      <section id="gallery" className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-brand-dark flex items-center justify-center">
            <CameraIcon className="w-10 h-10 mr-4 text-brand-primary" />
            Our Vibrant Community
          </h2>

          <div className="flex justify-center space-x-2 md:space-x-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-300 ${
                  filter === category 
                    ? 'bg-brand-primary text-white shadow-md' 
                    : 'bg-gray-200 text-gray-700 hover:bg-brand-secondary hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div 
                key={index} 
                className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group"
                onClick={() => openModal(image)}
                role="button"
                aria-label={`View image: ${image.description}`}
              >
                <img 
                  src={image.src} 
                  alt={image.description} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300 aspect-square"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <p className="text-white text-center p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {selectedImage && <Modal image={selectedImage} onClose={closeModal} />}
    </>
  );
};

export default Gallery;
