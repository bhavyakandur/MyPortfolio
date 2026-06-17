import React from 'react';

// Props Interface
interface ProjectCardProps {
  key?: string;
  title: string;
  description: string;
  tags: string[];
  difficulty: string;
  outcome: string;
  isSelected: boolean;
  onToggleSelect: () => void;
}

export default function ProjectCard({
  title,
  description,
  tags,
  difficulty,
  outcome,
  isSelected,
  onToggleSelect,
}: ProjectCardProps) {
  return (
    <div 
      className={`project-item cursor-pointer transition-all ${
        isSelected ? 'border-solid border-[#ea3654] bg-[#fdf2f4]' : ''
      }`}
      onClick={onToggleSelect}
    >
      <div className="flex justify-between items-start">
        <h3 className="hover:text-[#9F4232] flex items-center gap-2">
          📁 {title}
        </h3>
        <span className="text-xs bg-gray-200 text-gray-700 px-2.5 py-1 rounded font-mono">
          {difficulty}
        </span>
      </div>
      
      <p className="mt-2 text-gray-600 font-sans" style={{ fontSize: '16px', color: '#555555' }}>
        {description}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tg, i) => (
          <span key={i} className="badge">
            #{tg}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#CD7060]/20 pt-3">
        <span className="text-gray-400 text-xs font-mono">
          Self-contained component
        </span>
        <span className="text-[#CD7060] text-sm font-bold underline hover:text-[#9F4232]">
          {isSelected ? 'Hide Learning Stats ▲' : 'View Learning Stats ▼'}
        </span>
      </div>

      {/* Accordion view */}
      {isSelected && (
        <div className="mt-3 p-3 bg-white border border-gray-200 rounded text-sm text-gray-700 space-y-2">
          <p style={{ fontSize: '14px', color: '#111111', margin: 0 }}>
            🎓 <strong>Key Engineering Learning Outcome:</strong> {outcome}
          </p>
        </div>
      )}
    </div>
  );
}
