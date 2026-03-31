import { useState } from 'react';
import { Utensils, ArrowLeft } from 'lucide-react';

interface VotingProps {
  candidates: string[];
  currentVoter: number;
  totalVoters: number;
  onVote: (menu: string) => void;
  onGoBack: () => void;
}

export default function Voting({ candidates, currentVoter, totalVoters, onVote, onGoBack }: VotingProps) {
  const [clickedMenu, setClickedMenu] = useState<string | null>(null);

  const handleVote = (menu: string) => {
    setClickedMenu(menu);
    // 애니메이션을 위해 아주 잠깐 지연시켰다가 투표 처리
    setTimeout(() => {
      setClickedMenu(null);
      onVote(menu);
    }, 250); 
  };

  return (
    <div className="flex flex-col items-center justify-start p-6 w-full max-w-md mx-auto min-h-screen pt-12">
      <div className="w-full mb-6 flex items-center justify-between">
        <button 
          onClick={onGoBack} 
          className="text-gray-500 hover:text-gray-800 transition-colors flex items-center p-2 rounded-lg bg-white shadow-sm border border-gray-100 active:bg-gray-50"
          aria-label="이전으로 돌아가기"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="bg-orange-50 border border-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
          {currentVoter} / {totalVoters} 번째 사용자
        </span>
        <div className="w-9" /> {/* 정렬용 여백 */}
      </div>

      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          원하시는 메뉴를 선택하세요
        </h2>
        <p className="text-gray-500 text-sm">터치(탭)하는 즉시 투표가 완료됩니다.</p>
      </div>

      <div className="w-full space-y-3">
        {candidates.map((menu) => (
          <button
            key={menu}
            onClick={() => handleVote(menu)}
            className={`w-full flex items-center p-5 bg-white border rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 ${
              clickedMenu === menu ? 'bg-orange-500 border-orange-500 opacity-90' : 'border-gray-100'
            }`}
          >
            <div className={`w-10 h-10 flex items-center justify-center rounded-full mr-4 transition-colors ${
              clickedMenu === menu ? 'bg-orange-600 text-white' : 'bg-orange-100 text-orange-500'
            }`}>
              <Utensils className="w-5 h-5" />
            </div>
            <span className={`text-lg font-bold transition-colors ${
              clickedMenu === menu ? 'text-white' : 'text-gray-700'
            }`}>
              {menu}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
