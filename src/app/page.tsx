import ZoneContent from '@/components/dom/ZoneContent';
import SceneLoader from '@/components/canvas/SceneLoader';

export default function Home() {
  return (
    <main>
      {/* SceneLoader will be activated in Phase 2 */}
      <SceneLoader />
      <ZoneContent />
    </main>
  );
}
