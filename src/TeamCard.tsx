import { useState, useEffect } from 'react'
import Pencil from './assets/pencil.svg?react'

interface TeamScoreCardProps {
  teamName?: string;
  score?: number;
  selectedScore: number | null;
  onAddScore: () => void;
  onSubtractScore: () => void;
  onRemove: () => void;
  onNameChange: (newName: string) => void;
}


const TeamScoreCard: React.FC<TeamScoreCardProps> = ({ teamName = "TEAM 1", score = 0, selectedScore, onAddScore, onSubtractScore, onRemove, onNameChange }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editableName, setEditableName] = useState(teamName)

  useEffect(() => {
    setEditableName(teamName);
  }, [teamName]);
  return (
    <div className="w-64 overflow-hidden shadow-lg">
      {/* Header: Team Title */}
      <div className="bg-[#3F6A8F] py-2 flex items-center justify-center relative">
        <button
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white hover:text-red-300 transition-colors"
          onClick={onRemove}
        >
          ×
        </button>
        {isEditing ? (
          <input
            type="text"
            value={editableName}
            onChange={(e) => setEditableName(e.target.value)}
            onBlur={() => {
              setIsEditing(false);
              onNameChange(editableName);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setIsEditing(false);
                onNameChange(editableName);
              }
            }}
            className="text-[#edf3f7] font-black text-xl tracking-wider uppercase bg-transparent border-none outline-none text-center w-full"
            autoFocus
          />
        ) : (
          <h2 className="text-[#edf3f7] font-black text-xl tracking-wider uppercase">
            {editableName}
          </h2>
        )}
      </div>

      {/* Body: Score Display */}
      <div className="bg-[#DDE9F5] py-8 flex items-center justify-center">
        <span className="text-[#1B3547] text-6xl font-black">
          {score}
        </span>
      </div>

      {/* Footer: Controls */}
      <div className="grid grid-cols-3 h-14 border-t-2">
        {/* Tombol Plus (+) */}
        <button className="bg-[#009C00] hover:bg-green-700 flex items-center justify-center transition-colors"
          onClick={onAddScore}
          disabled={selectedScore === null}>
          <span className="text-white text-4xl font-light leading-none">+</span>
        </button>

        {/* Tombol Edit (Pensil) */}
        <button
          className="bg-[#DDE9F5] hover:bg-gray-100 flex items-center justify-center transition-colors"
          onClick={() => setIsEditing(true)}
        >
          <Pencil width={28} height={28} className="text-[#3F6A8F]" strokeWidth={2.5} />
        </button>

        {/* Tombol Minus (-) */}
        <button className="bg-[#B30003] hover:bg-[#9C0003] flex items-center justify-center transition-colors"
        onClick={onSubtractScore}
        disabled={selectedScore === null}>
          <span className="text-white text-5xl font-light leading-[0]">-</span>
        </button>
      </div>
    </div>
  );
};

export default TeamScoreCard;