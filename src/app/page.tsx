import { HeroSection } from '@/components/HeroSection';
import { SkillsSection } from '@/components/SkillsSection';
import { LatestWork } from '@/components/LatestWork';
import { AchievementBanner } from '@/components/AchievementBanner';
import { Navigation } from '@/components/Navigation';
import { PerformanceMonitor } from '@/components/PerformanceMonitor';

export default function HomePage() {
  return (
    <>
      <PerformanceMonitor />
      <Navigation />
      <main className="relative">
        {/* Hero Section with Character & Stats */}
        <HeroSection />
        
        {/* Skills Showcase with Horizontal Scroll */}
        <SkillsSection />
        
        {/* Latest Work Display */}
        <LatestWork />
        
        {/* Achievement Banner */}
        <AchievementBanner />
      </main>
    </>
  );
}
