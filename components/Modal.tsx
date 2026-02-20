
import React, { useEffect } from 'react';

interface ModalProps {
  image: {
    src: string;
    description: string;
  };
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ image, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <div 
        className="relative bg-white p-4 rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <button 
          onClick={onClose}
          className="absolute -top-3 -right-3 bg-white text-brand-dark rounded-full h-8 w-8 flex items-center justify-center text-2xl font-bold z-10 hover:bg-brand-secondary hover:text-white transition-colors"
          aria-label="Close"
        >
          &times;
        </button>
        <img 
          src={image.src}
          alt={image.description} 
          className="w-full h-auto object-contain rounded-md"
          style={{ maxHeight: 'calc(90vh - 80px)' }} // Adjust max height based on padding and caption space
        />
        <p className="mt-4 text-center text-brand-dark font-medium">{image.description}</p>
      </div>
    </div>
  );
};

export default Modal;
