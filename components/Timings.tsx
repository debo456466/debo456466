
import React from 'react';
import { PreschoolIcon, DaycareIcon } from './Icons';

const Timings: React.FC = () => {
  return (
    <section className="py-16 bg-brand-light">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-brand-dark">Our Programs & Timings</h2>
        <p className="text-center text-brand-green font-semibold text-lg mb-12">Admissions Open from 1st April 2026</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Preschool Timings */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-6">
              <PreschoolIcon className="h-10 w-10 text-brand-primary mr-4" />
              <h3 className="text-2xl font-bold text-brand-primary">Preschool Timing</h3>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 font-semibold text-gray-700 border-b pb-2">
                <span>Class</span>
                <span className="col-span-2">Timing</span>
              </div>
              <div className="grid grid-cols-3 gap-4 items-center">
                <span className="font-medium text-brand-dark">Playgroup</span>
                <div className="col-span-2 text-gray-600">
                    <p>9:00 AM – 11:00 AM</p>
                    <p>1:00 PM – 3:00 PM</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 items-center">
                <span className="font-medium text-brand-dark">Nursery</span>
                <div className="col-span-2 text-gray-600">
                    <p>9:00 AM – 11:30 AM</p>
                    <p>1:00 PM – 3:30 PM</p>
                </div>
              </div>
               <div className="grid grid-cols-3 gap-4 items-center">
                <span className="font-medium text-brand-dark">KG</span>
                 <div className="col-span-2 text-gray-600">
                    <p>9:00 AM – 12:00 PM</p>
                    <p>1:00 PM – 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Daycare Timings */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-6">
              <DaycareIcon className="h-10 w-10 text-brand-secondary mr-4" />
              <h3 className="text-2xl font-bold text-brand-secondary">Daycare Timing</h3>
            </div>
            <div className="space-y-4">
               <div className="grid grid-cols-3 gap-4 font-semibold text-gray-700 border-b pb-2">
                <span>Program</span>
                <span className="col-span-2">Hours</span>
              </div>
              <div className="grid grid-cols-3 gap-4 items-center">
                <span className="font-medium text-brand-dark">Half Day</span>
                <div className="col-span-2 text-gray-600">
                    <p>12:00 PM – 4:00 PM</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 items-center">
                <span className="font-medium text-brand-dark">Full Day</span>
                <div className="col-span-2 text-gray-600">
                    <p>12:00 PM – 7:00 PM</p>
                </div>
              </div>
              <div className="mt-6 border-t pt-4 text-sm text-gray-600">
                <p><strong className="font-semibold">Monday - Friday:</strong> 12:00 PM – 7:00 PM</p>
                <p><strong className="font-semibold">Saturday:</strong> 8:00 AM – 7:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timings;
