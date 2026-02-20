
import React from 'react';
import { VisionIcon, MissionIcon, ObjectiveIcon, ServiceIcon, ValueIcon, GrowthIcon } from './Icons';

const InfoCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-2 transition-transform duration-300">
        <div className="flex items-center mb-4">
            <div className="bg-brand-secondary text-white p-3 rounded-full mr-4">{icon}</div>
            <h3 className="text-xl font-bold text-brand-primary">{title}</h3>
        </div>
        <div className="text-gray-600 space-y-2">{children}</div>
    </div>
);


const Mission: React.FC = () => {
    return (
        <section className="py-16 bg-brand-light">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-dark">Our Foundation & Future</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <InfoCard title="Our Vision" icon={<VisionIcon />}>
                        <p>To nurture early childhood learning through safe, engaging, and institutionally recognized preschool programs.</p>
                    </InfoCard>
                    <InfoCard title="Our Mission" icon={<MissionIcon />}>
                         <p>Provide structured preschool training environments that balance play-based learning, liability safeguards, and pathways to larger educational opportunities.</p>
                    </InfoCard>
                    <InfoCard title="Core Objectives" icon={<ObjectiveIcon />}>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong>Early childhood development:</strong> Deliver holistic preschool education focusing on cognitive, social and emotional growth.</li>
                            <li><strong>Liability management:</strong> Establish clear policies for safety, insurance and compliance to reassure parents and stakeholders.</li>
                            <li><strong>Scalable Opportunities:</strong> Create a pipeline for children to transition smoothly into higher educational institutions.</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="Services Offered" icon={<ServiceIcon />}>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong>Playschool Programs:</strong> Age-appropriate learning through play, arts and storytelling.</li>
                            <li><strong>Teacher Training:</strong> Hostility-free, nurturing environment for preschool educators to upskill.</li>
                            <li><strong>Safety & Liability Frameworks:</strong> Insurance coverage, child protection policies, and compliance with education standards.</li>
                            <li><strong>Collaborative Programs:</strong> Joint workshops, exchange programs and certifications with renowned institutions.</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="Value Proposition" icon={<ValueIcon />}>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong>For Parents:</strong> Safe, reliable and academically recognized preschool environment.</li>
                            <li><strong>For Institutions:</strong> Opportunity to extend their brand into early childhood education.</li>
                            <li><strong>For Communities:</strong> Accessible, culturally sensitive preschool programs that prepare children for lifelong learning.</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="Growth Strategy" icon={<GrowthIcon />}>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong>Phase 1:</strong> Establish flagship playschool centres in urban hubs.</li>
                            <li><strong>Phase 2:</strong> Expand through franchise or partnership with reputed schools.</li>
                            <li><strong>Phase 3:</strong> Build recognition as a trusted preschool brand with institutional endorsements.</li>
                        </ul>
                    </InfoCard>
                </div>
            </div>
        </section>
    );
};

export default Mission;
