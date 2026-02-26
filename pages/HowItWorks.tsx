import React from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';

export const HowItWorks: React.FC = () => {
  const steps = [
    { num: '01', title: 'Deploy', text: 'Our certified pilot network or your own team flies the site using automated flight plans.' },
    { num: '02', title: 'Process', text: 'Images are uploaded to DEX. Photogrammetry engines turn 2D photos into 3D point clouds and orthomosaics.' },
    { num: '03', title: 'Analyze', text: 'AI algorithms detect changes, measure volumes, and compare against BIM/CAD files.' },
    { num: '04', title: 'Collaborate', text: 'Share insights via link with stakeholders. Mark up issues, assign tasks, and export reports.' }
  ];

  return (
    <>
      <Section className="bg-brand-yellow">
        <h1 className="text-6xl font-black text-black mb-4">HOW IT WORKS</h1>
        <p className="text-2xl font-bold text-black opacity-70">Four steps to absolute clarity.</p>
      </Section>

      <Section>
        <div className="space-y-24">
          {steps.map((step, idx) => (
            <div key={idx} className="group flex flex-col md:flex-row gap-10 items-start border-b border-gray-200 pb-16 last:border-none">
               <div className="text-9xl font-black text-gray-100 group-hover:text-brand-yellow transition-colors duration-500 leading-none -mt-4">
                 {step.num}
               </div>
               <div className="pt-4">
                 <h2 className="text-4xl font-black mb-4 uppercase">{step.title}</h2>
                 <p className="text-xl text-gray-600 max-w-2xl">{step.text}</p>
               </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button variant="black" className="px-12 py-4 text-lg">Start Your First Flight</Button>
        </div>
      </Section>
    </>
  );
};