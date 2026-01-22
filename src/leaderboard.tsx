import { useNavigate } from 'react-router-dom';
import ChevronLeft from './assets/chevronleft.svg?react';

interface Team {
  id: number;
  name: string;
  score: number;
  rank?: number;
}

const LeaderboardPage = () => {
  const navigate = useNavigate();

  // Read teams from localStorage, sort by score descending, assign ranks
  const teams: Team[] = (() => {
    const savedTeams = localStorage.getItem('teams');
    if (!savedTeams) return [];
    const parsedTeams: Team[] = JSON.parse(savedTeams);
    const sortedTeams = parsedTeams.sort((a: Team, b: Team) => b.score - a.score);
    return sortedTeams.map((team: Team, index: number) => ({ ...team, rank: index + 1 }));
  })();

  return (
    <div className="flex flex-col h-screen w-full bg-[#5993C5] overflow-hidden font-sans ">
      
      {/* 1. Header Navigation */}
      <div className="h-20 relative flex items-center justify-center px-4">
        <button className="absolute left-4 transition-transform hover:scale-150" onClick={() => navigate('/game')}>
          <ChevronLeft width="50" height="50" />
        </button>
        <h1 className="text-white font-black text-3xl tracking-widest uppercase mt-2">
          LEADERBOARD
        </h1>
      </div>

      {/* 2. Table Container */}
      <div className="flex-1 px-4 md:px-20 py-10">
        <div className="max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden rounded-sm">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-white border-b-2 border-[#5993C5]">
            <div className="col-span-2 py-4 border-r-2 border-[#5993C5] flex items-center justify-center">
              <span className="text-[#376586] font-black text-xl uppercase">Rank</span>
            </div>
            <div className="col-span-7 py-4 border-r-2 border-[#5993C5] flex items-center justify-center">
              <span className="text-[#376586] font-black text-xl uppercase">Team Name</span>
            </div>
            <div className="col-span-3 py-4 flex items-center justify-center">
              <span className="text-[#376586] font-black text-xl uppercase">Score</span>
            </div>
          </div>

          {/* Table Body */}
          <div className="flex flex-col">
            {teams.map((team, index) => (
              <div 
                key={team.rank} 
                className={`grid grid-cols-12 border-b-2 border-[#5993C5] last:border-b-0 
                           ${index % 2 === 0 ? 'bg-[#E9F0F8]' : 'bg-white'}`}
              >
                <div className="col-span-2 py-4 border-r-2 border-[#5993C5] flex items-center justify-center">
                  <span className="text-[#376586] font-black text-xl">{team.rank}</span>
                </div>
                <div className="col-span-7 py-4 border-r-2 border-[#5993C5] flex items-center justify-center uppercase">
                  <span className="text-[#376586] font-black text-xl">{team.name}</span>
                </div>
                <div className="col-span-3 py-4 flex items-center justify-center">
                  <span className="text-[#376586] font-black text-xl">{team.score}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
};

export default LeaderboardPage;