import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ChevronLeft from './assets/chevronleft.svg?react';
import { getRoundData, getQuestion, getAnswer, getQuestionEN, getAnswerEN, getUrl } from './firebaseService';
import type { RoundData } from './firebaseService';

const getQuestionKeyID = (columnIndex: number, rowIndex: number): string => {
  const baseQuestions = [1, 6, 11, 16, 21]; // Starting question numbers for each column
  const questionNumber = baseQuestions[columnIndex] + rowIndex;
  return `q${questionNumber.toString().padStart(2, '0')}`;
};

const QuestionPage = () => {
  const { subject, score } = useParams();
  const navigate = useNavigate();
  // State untuk mengontrol apakah jawaban sudah muncul atau belum
  const [showAnswer, setShowAnswer] = useState(false);

  const [roundData, setRoundData] = useState<RoundData | null>(null);

  const columns = [
    "MATHEMATICS",
    "SCIENCE",
    "SOCIAL STUDIES",
    "INDONESIA LANGUAGE",
    "ENGLISH LANGUAGE"
  ];
  const columnIndex = columns.indexOf(subject!.toUpperCase());
  const rowIndex = [10, 20, 30, 40, 50].indexOf(parseInt(score!));
  const questionKey = columnIndex !== -1 && rowIndex !== -1 ? getQuestionKeyID(columnIndex, rowIndex) : '';
 
  const renderText = (text: string | undefined) => {
    if (!text) return null;
    const lines = text.replace(/\r/g, '').split('\n');
  let lastWasItem = false;

  return lines.map((line, i) => {
    // BARIS KOSONG
    if (line.trim() === '') {
      lastWasItem = false;
      return <div key={i} className="h-3" />;
    }

    // detect item (1. / a. / A.)
    const match = line.match(/^(\d+\.|[a-d]\.|[A-D]\.)\s*(.*)/);

    // ITEM BARU
    if (match) {
      lastWasItem = true;
      return (
        <div
          key={i}
          className="grid grid-cols-[2.5rem_1fr] gap-2 mb-1"
        >
          <span className="font-bold text-right">
            {match[1]}
          </span>
          <span className="text-justify">
            {match[2]}
          </span>
        </div>
      );
    }

    // LANJUTAN DARI ITEM → INDENT
    if (lastWasItem) {
      return (
        <div
          key={i}
          className="grid grid-cols-[2.5rem_1fr] gap-2 mb-1"
        >
          <span />
          <span className="text-justify">
            {line}
          </span>
        </div>
      );
    }

    // TEKS BIASA → FULL WIDTH (TIDAK NGAMBANG)
    lastWasItem = false;
    return (
      <p key={i} className="mb-2 text-justify">
        {line}
      </p>
    );
  });
};

  useEffect(() => {
    const loadData = async () => {
      const selectedRound = localStorage.getItem('selectedRound') || 'round1';
      const data = await getRoundData(selectedRound);
      setRoundData(data);
    };
    loadData();
  }, []);

  const question = useMemo(() => {
    if (roundData && subject && score) {
      const columns = [
        "MATHEMATICS",
        "SCIENCE",
        "SOCIAL STUDIES",
        "INDONESIA LANGUAGE",
        "ENGLISH LANGUAGE"
      ];
      const columnIndex = columns.indexOf(subject.toUpperCase());
      const rowIndex = [10, 20, 30, 40, 50].indexOf(parseInt(score));

      if (columnIndex !== -1 && rowIndex !== -1) {
        return getQuestion(roundData, columnIndex, rowIndex);
      }
    }
    return 'Loading...';
  }, [roundData, subject, score]);

  const answer = useMemo(() => {
    if (roundData && subject && score) {
      const columns = [
        "MATHEMATICS",
        "SCIENCE",
        "SOCIAL STUDIES",
        "INDONESIA LANGUAGE",
        "ENGLISH LANGUAGE"
      ];
      const columnIndex = columns.indexOf(subject.toUpperCase());
      const rowIndex = [10, 20, 30, 40, 50].indexOf(parseInt(score));

      if (columnIndex !== -1 && rowIndex !== -1) {
        return getAnswer(roundData, columnIndex, rowIndex);
      }
    }
    return 'Loading...';
  }, [roundData, subject, score]);

  const questionEN = useMemo(() => {
    if (roundData && subject && score) {
      const columns = [
        "MATHEMATICS",
        "SCIENCE",
        "SOCIAL STUDIES",
        "INDONESIA LANGUAGE",
        "ENGLISH LANGUAGE"
      ];
      const columnIndex = columns.indexOf(subject.toUpperCase());
      const rowIndex = [10, 20, 30, 40, 50].indexOf(parseInt(score));

      if (columnIndex !== -1 && rowIndex !== -1) {
        return getQuestionEN(roundData, columnIndex, rowIndex);
      }
    }
    return 'Loading...';
  }, [roundData, subject, score]);

  const answerEN = useMemo(() => {
    if (roundData && subject && score) {
      const columns = [
        "MATHEMATICS",
        "SCIENCE",
        "SOCIAL STUDIES",
        "INDONESIA LANGUAGE",
        "ENGLISH LANGUAGE"
      ];
      const columnIndex = columns.indexOf(subject.toUpperCase());
      const rowIndex = [10, 20, 30, 40, 50].indexOf(parseInt(score));

      if (columnIndex !== -1 && rowIndex !== -1) {
        return getAnswerEN(roundData, columnIndex, rowIndex);
      }
    }
    return 'Loading...';
  }, [roundData, subject, score]);

  const url = useMemo(() => {
    if (roundData && subject && score) {
      const columns = [
        "MATHEMATICS",
        "SCIENCE",
        "SOCIAL STUDIES",
        "INDONESIA LANGUAGE",
        "ENGLISH LANGUAGE"
      ];
      const columnIndex = columns.indexOf(subject.toUpperCase());
      const rowIndex = [10, 20, 30, 40, 50].indexOf(parseInt(score));

      if (columnIndex !== -1 && rowIndex !== -1) {
        return getUrl(roundData, columnIndex, rowIndex);
      }
    }
    return '';
  }, [roundData, subject, score]);

  return (
    <div className="flex flex-col h-screen w-full bg-[#376586] overflow-hidden font-sans">
      
      {/* 1. Header Navigation */}
      <div className="bg-[#1a2f3e] h-15 relative flex justify-center px-4">
        <button
          onClick={() => navigate('/game')}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors transition-transform hover:scale-110"
        >
          <ChevronLeft width="50" height="50"/>
        </button>
        
        {/* Tombol Show Answer sekarang bisa diklik */}
        <button
          onClick={() => setShowAnswer(!showAnswer)}
          className="text-[#edf3f7] hover:text-[#c7d9e7] transition-colors font-bold tracking-widest text-xl uppercase transition-opacity">
          {showAnswer ? 'HIDE ANSWER' : 'SHOW ANSWER'}
        </button>
      </div>

      {/* 2. Content Area (Question & Answer) */}
      <div className="flex-1 flex flex-col items-center justify-center px-10">
        
        {/* Container untuk teks agar tetap rapi */}
        <div className="max-w-8xl w-full flex flex-col items-center">
          
          {/* Pertanyaan */}
          <div className="text-[#edf3f7] text-3xl md:text-5xl font-black text-center uppercase tracking-wide mb-8">
          </div>

          {/* Question Text - Only show if answer is not shown */}
          {!showAnswer && (
            <div className="w-full flex flex-col items-center">
              {questionKey >= 'q16' && questionKey <= 'q25' ? (
                <div className="w-full max-w-4xl text-center">
                  {url && (
                    <div className="flex justify-center w-full mb-4">
                      <img src={url} alt="Question Image" className="w-auto h-56 object-contain rounded" />
                    </div>
                  )}
                  <div className="text-[#edf3f7] text-xl md:text-3xl font-bold text-justify place-self-center tracking-wide mb-5 whitespace-pre-line">
                    {renderText(question)}
                  </div>
                </div>
              ) : (
                <div className="flex gap-8 w-full">
                  {/* Left side for Indonesian question */}
                  <div className="flex-1 flex flex-col items-center">
                    {url && (
                      <div className="flex justify-center w-full mb-4">
                        <img src={url} alt="Question Image" className="w-auto h-56 object-contain rounded" />
                      </div>
                    )}
                    <div className="text-[#edf3f7] text-xl md:text-3xl font-bold text-justify place-self-center tracking-wide mb-5 whitespace-pre-line">
                      {renderText(question)}
                    </div>
                  </div>
                  {/* Right side for English question */}
                  <div className="flex-1 flex flex-col items-center">
                    {url && (
                      <div className="flex justify-center w-full mb-4">
                        <img src={url} alt="Question Image" className="w-auto h-56 object-contain rounded" />
                      </div>
                    )}
                    <div className="text-[#edf3f7] text-xl md:text-3xl font-bold text-justify place-self-center tracking-wide mb-5 whitespace-pre-line">
                      {renderText(questionEN)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Garis Pemisah & Jawaban (Hanya muncul jika showAnswer = true) */}
          {showAnswer && (
            <div className="w-full flex flex-col items-center mt-8 animate-in fade-in duration-500">
              {questionKey >= 'q16' && questionKey <= 'q25' ? (
                <div className="w-full max-w-4xl text-center">
                  <div className="text-[#edf3f7] text-xl md:text-3xl font-black text-justify place-self-center tracking-wide whitespace-pre-line">
                    {renderText(answer)}
                  </div>
                </div>
              ) : (
                <div className="flex gap-8 w-full">
                  {/* Left side for Indonesian answer */}
                  <div className="flex-1 text-[#edf3f7] text-xl md:text-3xl font-black text-justify place-self-center tracking-wide whitespace-pre-line">
                    {renderText(answer)}
                  </div>
                  {/* Right side for English answer */}
                  <div className="flex-1 text-[#edf3f7] text-xl md:text-3xl font-black text-justify place-self-center tracking-wide whitespace-pre-line">
                    {renderText(answerEN)}
                  </div>
                </div>
              )}
            </div>
          )}
          
        </div>
      </div>

    </div>
  );
};

export default QuestionPage;