import { Trophy, RefreshCw } from 'lucide-react';

interface ResultProps {
  candidates: string[];
  votes: Record<string, number>;
  totalVoters: number;
  onReset: () => void;
}

export default function Result({ candidates, votes, totalVoters, onReset }: ResultProps) {
  const maxVotes = Math.max(...candidates.map(c => votes[c] || 0));
  const winners = candidates.filter(c => (votes[c] || 0) === maxVotes);

  return (
    <div className="flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto min-h-screen text-center">
      <div className="w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-8">
        
        <div className="space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-yellow-100 mb-2">
            <Trophy className="w-10 h-10 text-yellow-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-500">투표 결과 발표!</h2>
        </div>

        <div className="py-2 space-y-3">
          {winners.length === 1 ? (
            <div>
              <p className="text-sm text-gray-500 mb-2">최종 결정된 메뉴는</p>
              <h1 className="text-4xl font-black text-orange-500 drop-shadow-sm">{winners[0]}</h1>
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-500 mb-2">앗! 동점입니다.</p>
              <h1 className="text-3xl font-black text-orange-500 drop-shadow-sm leading-tight">
                {winners.join(', ')}
              </h1>
            </div>
          )}
          <div className="mt-4">
            <span className="inline-block px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm font-semibold shadow-inner">
              총 투표 인원 {totalVoters}명 중 {maxVotes}표
            </span>
          </div>
        </div>

        <div className="w-full h-px bg-gray-100" />

        <div className="space-y-3">
          <p className="text-sm text-gray-400 font-medium text-left">전체 상세 내역</p>
          <div className="space-y-2">
            {candidates
              .slice()
              .sort((a, b) => (votes[b] || 0) - (votes[a] || 0))
              .map(menu => (
                <div key={menu} className="flex items-center justify-between text-sm py-2 px-4 border border-gray-50 bg-gray-50 rounded-xl rounded-tr-sm rounded-br-sm shadow-[inset_2px_0_0_#f97316]">
                  <span className="font-semibold text-gray-700">{menu}</span>
                  <span className="text-gray-500 font-bold">{votes[menu] || 0}표</span>
                </div>
            ))}
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full flex items-center justify-center bg-gray-800 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-gray-700 active:scale-95 transition-all mt-4"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          처음부터 다시 하기
        </button>

      </div>
    </div>
  );
}
