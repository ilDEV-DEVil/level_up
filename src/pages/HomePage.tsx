import PageLayout from '../layout/PageLayout';
import Hero from '../sections/Hero/Hero';
import WhatIsLevelUp from '../sections/WhatIsLevelUp/WhatIsLevelUp';
import HowItWorks from '../sections/HowItWorks/HowItWorks';
import ExperiencePreview from '../sections/ExperiencePreview/ExperiencePreview';
import Packages from '../sections/Packages/Packages';
import Occasions from '../sections/Occasions/Occasions';
import CallValue from '../sections/CallValue/CallValue';
import Faq from '../sections/Faq/Faq';
import FinalCta from '../sections/FinalCta/FinalCta';

export default function HomePage() {
  return (
    <PageLayout>
      <Hero />
      <WhatIsLevelUp />
      <HowItWorks />
      <ExperiencePreview />
      <Packages />
      <Occasions />
      <CallValue />
      <Faq />
      <FinalCta />
    </PageLayout>
  );
}
