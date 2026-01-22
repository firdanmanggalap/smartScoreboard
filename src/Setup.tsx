import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const SetupPage = () => {
  const [numTeams, setNumTeams] = useState(1);
  const [selectedRound, setSelectedRound] = useState('round1');
  const navigate = useNavigate();

  const handleContinue = () => {
    localStorage.setItem('numTeams', numTeams.toString());
    localStorage.setItem('selectedRound', selectedRound);
    navigate('/game');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-[#5993C5] font-sans p-4">

      {/* Logo */}
      <img src="/Logo.png" alt="Logo" className="mb-4 w-auto h-50" />
            {/* Round Selector */}
      <div className="bg-[#E9F0F8] rounded-2xl w-full max-w-[280px] overflow-hidden mb-6 shadow-lg ">
        <div className="flex flex-col">
          {['Round 1', 'Round 2', 'Round 3', 'Round 4'].map((round, index) => (
            <button
              key={round}
              onClick={() => setSelectedRound(`round${index + 1}`)}
              className={`py-4 text-[#376586] font-black text-xl transition-colors transition-transform
                         ${index !== 3 ? 'border-b border-[#376586]/20' : ''} ${
                selectedRound === `round${index + 1}` ? 'bg-white text-[#376586] hover:scale-110' : 'hover:bg-[#e4edf3] hover:scale-110'
              }`}
            >
              {round}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Teams Input Box */}
      <div className="bg-white rounded-full w-full max-w-[280px] px-6 py-3 flex items-center justify-between mb-6 shadow-md">
        <span className="text-[#376586] font-black text-xl">Teams</span>
        <div className="bg-[#D0E0EF] rounded-full transition-transform hover:scale-110 px-6 py-1">
          <input
            type="number"
            value={numTeams}
              onChange={(e) => {const value = e.target.value
                setNumTeams(value === "" ? 0 : Number(value))}}
            className="text-[#376586] font-black text-xl bg-transparent transition-all duration-200 ease-in-out hover:scale-110 w-6 border-none outline-none text-center  appearance-none
                      [&::-webkit-inner-spin-button]:appearance-none
                      [&::-webkit-outer-spin-button]:appearance-none"
            // min="0"
          />
        </div>
      </div>

      {/* 3. Continue Button */}
      <button
        className="bg-white rounded-full w-full max-w-[280px] py-3 shadow-md transition-transform hover:scale-110
                         hover:[#E9F0F8] transition-all duration-200 ease-in-out transform active:scale-95"
        onClick={handleContinue}
      >
        <span className="text-[#376586] font-black text-xl">Continue</span>
      </button>

    </div>
  );
};
