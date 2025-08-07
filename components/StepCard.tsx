import React from 'react';
import { Step } from '../types';
import Spinner from './Spinner';

interface StepCardProps {
  step: Step;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  isDisabled: boolean;
  isLoading: boolean;
  onAction: () => void;
  children: React.ReactNode;
}

const StepCard: React.FC<StepCardProps> = ({
  step,
  icon: Icon,
  index,
  isActive,
  isCompleted,
  isDisabled,
  isLoading,
  onAction,
  children
}) => {
  const statusColor = isCompleted ? 'bg-green-500' : 'bg-brand-secondary';
  const ringColor = isCompleted ? 'ring-green-500/50' : isDisabled ? 'ring-gray-600/50' : 'ring-brand-secondary/50';

  return (
    <div
      className={`relative pl-12 pb-8 border-l-2 transition-colors duration-500 ${isActive ? 'border-brand-accent' : 'border-gray-700'}`}
    >
      <div
        className={`absolute -left-[1.38rem] top-0 w-10 h-10 rounded-full flex items-center justify-center ring-4 ${ringColor} ${isDisabled ? 'bg-gray-600' : statusColor}`}
      >
        <span className="text-white font-bold">{index + 1}</span>
      </div>
      <div className="p-6 rounded-xl bg-gray-800 shadow-lg cursor-pointer hover:bg-gray-700/50 transition-all duration-300" onClick={!isDisabled ? onAction : undefined}>
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-md ${isDisabled ? 'bg-gray-600 text-gray-400' : 'bg-brand-primary text-brand-accent'}`}>
                    <Icon className="w-6 h-6" />
                </div>
                <div>
                    <h3 className={`text-xl font-bold ${isDisabled ? 'text-gray-500' : 'text-white'}`}>{step.title}</h3>
                    <p className={`text-sm ${isDisabled ? 'text-gray-600' : 'text-gray-400'}`}>{step.description}</p>
                </div>
            </div>
             {isLoading && <Spinner/>}
        </div>
      </div>
       {isActive && children}
    </div>
  );
};

export default StepCard;