import { Seo } from '../lib/seo';
import { pillarById } from '../data/services';
import { TowerHero } from '../components/home/TowerHero';
import { WorkGallery } from '../components/home/WorkGallery';
import {
  FeaturedByFloor,
  FoundationsFloor,
  InvitationFloor,
  PillarFloor,
  ProcessFloor,
  ResultsFloor,
  ScreeningFloor,
  StoryFloor,
} from '../components/home/Floors';

/** The homepage is the tower: arrive from the skyline, enter through the roof, descend floor by floor. */
export default function HomePage() {
  return (
    <>
      <Seo />
      <TowerHero />
      <FeaturedByFloor />
      <StoryFloor />
      <ScreeningFloor />
      <PillarFloor pillar={pillarById('growth')} floor="07" />
      <PillarFloor pillar={pillarById('performance')} floor="06" />
      <PillarFloor pillar={pillarById('marketing')} floor="05" />
      <WorkGallery />
      <ProcessFloor />
      <ResultsFloor />
      <InvitationFloor />
      <FoundationsFloor />
    </>
  );
}
