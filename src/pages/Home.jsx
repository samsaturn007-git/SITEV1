import Hero from '../components/Hero';
import LogoCloud from '../components/LogoCloud';
import ProblemSection from '../components/ProblemSection';
import Features from '../components/Features';
import TwoSidedValueProps from '../components/TwoSidedValueProps';
import ROICalculator from '../components/ROICalculator';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';

export default function Home() {
    return (
        <>
            <Hero />
            <LogoCloud />
            <ProblemSection />
            <Features />
            <TwoSidedValueProps />
            <ROICalculator />
            <Pricing />
            <FAQ />
            <FinalCTA />
        </>
    );
}
