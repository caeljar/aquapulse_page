import { Fragment } from 'react';
import WaveDivider from '@/components/ui/WaveDivider';
import { useContent } from '@/context/ContentContext';
import { HOME_SECTION_REGISTRY } from '@/lib/sections';

export default function Home() {
  const content = useContent();
  const visibleSections = HOME_SECTION_REGISTRY.filter(
    (entry) => !entry.isVisible || entry.isVisible(content),
  );

  return (
    <>
      {visibleSections.map((entry, idx) => {
        const prev = idx > 0 ? visibleSections[idx - 1] : undefined;
        const needsWave = Boolean(prev && !prev.hasOwnBottomWave && prev.bg !== entry.bg);
        const SectionComponent = entry.Component;

        return (
          <Fragment key={entry.key}>
            {needsWave && prev && <WaveDivider from={prev.bg} to={entry.bg} />}
            <SectionComponent />
          </Fragment>
        );
      })}
    </>
  );
}
