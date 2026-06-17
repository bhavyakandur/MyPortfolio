import React from 'react';

// Props Interface
interface SkillBarProps {
  label: string;
  percentage: number;
}

export default function SkillBar({ label, percentage }: SkillBarProps) {
  return (
    <div>
      <div className="flex justify-between font-bold text-sm mb-1">
        <span className="flex items-center gap-1">{label}</span>
        <span className="text-[#CD7060]">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
        <div 
          className="bg-[#CD7060] h-full rounded-full transition-all duration-500" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
