import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import AboutUsContent from '../widgets/AboutUs/MainContent'
import HeaderInfo from '../widgets/HeaderInfo/HeaderInfo'
import BenefitsContent from '../widgets/Benefits/MainContent'
import BenefitsMobileContent from '../widgets/BenefitsMobile/MainContent'
import HeaderContent from '../widgets/Header/HeaderContent';
import InfiniteLine from "../widgets/InfiniteLine/InfiniteLine";
import WeCooperate from "../widgets/WeCooperate/WeCooperate";
import Feedback from '../widgets/Feedback/Feedback';
import FeedbackAdaptive from '../widgets/FeedbackAdaptive/Feedback';
import Footer from "../widgets/Footer/Footer";
import Faq from "../widgets/Faq/Faq";
import Education from "../widgets/Education/Education";
import Roadmap from "../widgets/Roadmap/Roadmap";
import ScrollToTop from "../processes/ScrollToTop/ScrollToTop";
import Authorization from "../features/Authorization/Authorization";


function MainLayout() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  const handleResize = () => {
    setWindowWidth(window.innerWidth)
  }

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <>
      <HeaderContent/>
      <HeaderInfo/>
      <AboutUsContent/>
      <InfiniteLine/>
      <Education/>
      <Roadmap/>
      {
        windowWidth > 768 ? 
        <BenefitsContent/> : <BenefitsMobileContent/>
      }
      
      <WeCooperate/>
      {
        windowWidth > 1000 ? 
        <Feedback/> : <FeedbackAdaptive/>
      }
      
      <Faq/>
      <Footer/>
      <ScrollToTop/>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />} />
      <Route path="/auth" element={<Authorization />} />
    </Routes>
  );
}

export default App;