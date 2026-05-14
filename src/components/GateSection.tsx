import { motion } from 'motion/react';
import { Gate } from '../types';
import { CheckCircle2 } from 'lucide-react';

interface GateItemProps {
  gate: Gate;
  key?: any;
}

const GateItem = ({ gate }: GateItemProps) => {
  return (
    <div 
      className="flex gap-4 p-4 rounded-lg bg-gray-50 border border-gray-100"
      id={`gate-item-${gate.id}`}
    >
      <div className="bg-white rounded-full p-2 h-fit shadow-sm">
        <CheckCircle2 className="w-5 h-5 text-green-500" />
      </div>
      <div>
        <h4 className="font-bold text-gray-900 mb-1" id={`gate-title-${gate.id}`}>
          Gate {gate.id}: {gate.title}
        </h4>
        <p className="text-sm text-gray-600" id={`gate-desc-${gate.id}`}>
          {gate.description}
        </p>
      </div>
    </div>
  );
};

interface GateSectionProps {
  gates: Gate[];
}

export const GateSection = ({ gates }: GateSectionProps) => {
  return (
    <div className="space-y-6" id="gate-section">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gates.map((gate) => (
          <GateItem key={gate.id} gate={gate} />
        ))}
      </div>
    </div>
  );
};
