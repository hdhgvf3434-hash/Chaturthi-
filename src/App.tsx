/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InfoSection } from './components/InfoSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { WhatsAppWidgets } from './components/WhatsAppWidgets';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4EBD8] text-[#292820] pb-14 md:pb-0">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <WhyChooseUsSection />
        <InfoSection />
        <LocationSection />
      </main>

      <Footer />
      <WhatsAppWidgets />
    </div>
  );
}
