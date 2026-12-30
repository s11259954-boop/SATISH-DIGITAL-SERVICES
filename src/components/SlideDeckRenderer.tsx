import React from 'react';
import { ContactInfo } from '../data/portfolioData';
import {
  Slide01Cover,
  Slide02About,
  Slide03Services,
  Slide04BrandIdentity,
} from './slides/IntroSlides';
import { Slide05AnalyticsSkills, Slide06DesignSkills } from './slides/CapabilitySlides';
import {
  Slide07RetailSales,
  Slide08CustomerAnalytics,
  Slide09BusinessPerformance,
} from './slides/AnalyticsProjectSlides';
import {
  Slide10RestaurantDesign,
  Slide11FashionDesign,
  Slide12GymDesign,
  Slide13SocialMedia,
} from './slides/DesignShowcaseSlides';
import {
  Slide14DataInfographics,
  Slide15CaseStudies,
  Slide16WorkProcess,
  Slide17Contact,
  Slide18ThankYou,
} from './slides/ClosingSlides';

interface RenderSlideProps {
  pageNumber: number;
  contact: ContactInfo;
  onEditContact?: () => void;
}

export const RenderSlide: React.FC<RenderSlideProps> = ({
  pageNumber,
  contact,
  onEditContact,
}) => {
  switch (pageNumber) {
    case 1:
      return <Slide01Cover />;
    case 2:
      return <Slide02About />;
    case 3:
      return <Slide03Services />;
    case 4:
      return <Slide04BrandIdentity />;
    case 5:
      return <Slide05AnalyticsSkills />;
    case 6:
      return <Slide06DesignSkills />;
    case 7:
      return <Slide07RetailSales />;
    case 8:
      return <Slide08CustomerAnalytics />;
    case 9:
      return <Slide09BusinessPerformance />;
    case 10:
      return <Slide10RestaurantDesign />;
    case 11:
      return <Slide11FashionDesign />;
    case 12:
      return <Slide12GymDesign />;
    case 13:
      return <Slide13SocialMedia />;
    case 14:
      return <Slide14DataInfographics />;
    case 15:
      return <Slide15CaseStudies />;
    case 16:
      return <Slide16WorkProcess />;
    case 17:
      return <Slide17Contact contact={contact} onEditClick={onEditContact} />;
    case 18:
      return <Slide18ThankYou contact={contact} />;
    default:
      return <Slide01Cover />;
  }
};
