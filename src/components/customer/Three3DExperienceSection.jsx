import React from 'react';
import { ThreeJewelleryViewer } from '../3d/ThreeJewelleryViewer';

export const Three3DExperienceSection = () => {
  return (
    <section id="three-showcase" className="py-20 lg:py-28 bg-[#09090B] border-t border-luxury-gold-muted/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ThreeJewelleryViewer />
      </div>
    </section>
  );
};

