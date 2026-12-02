import { Layers } from 'lucide-react';
import { BusinessCard } from './business-card';
export function CardStage({
  back,
  onToggle,
}: {
  back: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <BusinessCard back={back} />
      <button className="text-button" onClick={onToggle}>
        View {back ? 'front' : 'back'} of card <Layers size={14} />
      </button>
      <p>One card, front and back. One scan.</p>
    </>
  );
}
