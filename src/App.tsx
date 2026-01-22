import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css'
import TeamScoreCard from './TeamCard';

interface Team {
  id: number;
  name: string;
  score: number;
}

const GameBoard = () => {
  const navigate = useNavigate();
  const [selectedScore, setSelectedScore] = useState<number | null>(() => {
    const savedScore = localStorage.getItem('selectedScore');
    return savedScore ? parseInt(savedScore) : null;
  });
  const [teams, setTeams] = useState(() => {
    const savedTeams = localStorage.getItem('teams');
    const numTeams = parseInt(localStorage.getItem('numTeams') || '1');
    const defaultTeams = Array.from({ length: numTeams }, (_, i) => ({ id: i + 1, name: `TEAM ${i + 1}`, score: 0 }));
    if (!savedTeams) {
      localStorage.setItem('teams', JSON.stringify(defaultTeams));
      return defaultTeams;
    }
    return JSON.parse(savedTeams);
  });


  const handleSetSelectedScore = (score: number) => {
    setSelectedScore(score);
    localStorage.setItem('selectedScore', score.toString());
  };



  const updateTeams = (newTeams: Team[]) => {
    setTeams(newTeams);
    localStorage.setItem('teams', JSON.stringify(newTeams));
  };

  const columns = [
    "MATHEMATICS",
    "SCIENCE",
    "SOCIAL STUDIES",
    "INDONESIA LANGUAGE",
    "ENGLISH LANGUAGE"
  ];

  const rows = [10, 20, 30, 40, 50];

  return (
    // Container utama dengan warna biru background
    <div className="bg-[#5993C5] w-full min-h-screen p-4 md:p-8">
      <div className="w-full mx-auto">
        
        {/* Header: Nama Mata Pelajaran */}
        <div className="grid grid-cols-5 gap-4 mb-4">
          {columns.map((col) => (
            <div key={col} className="flex items-center justify-center text-center h-20">
              <span className="text-[#edf3f7] font-black text-sm lg:text-2xl tracking-wider leading-tight">
                {col}
              </span>
            </div>
          ))}
        </div>

        {/* Body: Grid Angka */}
        <div className="grid grid-cols-5 gap-x-4 gap-y-3">
          {rows.map((score) => (
            <React.Fragment key={score}>
              {columns.map((_, index) => (
                <div
                  key={`${score}-${index}`}
                  className="bg-[#DDE9F5] hover:bg-white transition-all duration-200 ease-in-out
                             flex items-center justify-center py-8 cursor-pointer shadow-sm  hover:scale-102 rounded-md"
                  onClick={() => {
                    handleSetSelectedScore(score);
                    navigate(`/question/${columns[index]}/${score}`);
                  }}
                >
                  <span className="text-[#1B3547] text-4xl md:text-4xl font-black">
                    {score}
                  </span>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
        
        <div className="my-6 flex flex-wrap gap-4 justify-center">
          {teams.map((team: Team) => (
            <TeamScoreCard
              key={team.id}
              teamName={team.name}
              score={team.score}
              selectedScore={selectedScore}
              onAddScore={() => {
                if (selectedScore !== null) {
                  const newTeams = teams.map((t: Team) => t.id === team.id ? { ...t, score: t.score + selectedScore } : t);
                  updateTeams(newTeams);
                  setSelectedScore(null);
                }
              }}
              onSubtractScore={() => {
                if (selectedScore !== null) {
                  const newTeams = teams.map((t: Team) => t.id === team.id ? { ...t, score: t.score - selectedScore } : t);
                  updateTeams(newTeams);
                  setSelectedScore(null);
                }
              }}
              onRemove={() => {
                const newTeams = teams.filter((t: Team) => t.id !== team.id);
                updateTeams(newTeams);
              }}
              onNameChange={(newName: string) => {
                const newTeams = teams.map((t: Team) => t.id === team.id ? { ...t, name: newName } : t);
                updateTeams(newTeams);
              }}
            />
          ))}
          <button
            className="bg-[#3F6A8F] hover:bg-[#2E5A7F] text-white font-black text-xl px-4 py-2 max-w-50 max-h-20 rounded justify-center 
            transition-all duration-200 ease-in-out hover:scale-105 place-self-center"
            onClick={() => updateTeams([...teams, { id: Date.now(), name: `TEAM ${teams.length + 1}`, score: 0 }])}
          >
            Add <br/>
            Team
          </button>
        </div>
        <div className="relative mt-6">
          <button className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#F5A6A6] hover:bg-[#edf3f7] transition-all duration-200 ease-in-out hover:scale-110 text-[#8C0B0B] text-sm lg:text-2xl font-black px-8 py-4 rounded-full" onClick={() => {
            localStorage.removeItem('teams');
            localStorage.removeItem('numTeams');
            localStorage.removeItem('selectedScore');
            navigate('/');
          }}>
            Reset
          </button>
          <button className="mx-auto bg-[#edf3f7] hover:bg-[#e4edf3] text-[#4986b2] transition-all duration-200 ease-in-out hover:scale-110 text-sm lg:text-3xl font-black px-8 py-4 rounded-full" onClick={() => navigate('/leaderboard')}>
            Finish
          </button>
        </div>

      </div>
    </div>
  );
};

export default GameBoard;