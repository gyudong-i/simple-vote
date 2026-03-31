import { useState } from 'react';
import Setup from './components/Setup';
import Voting from './components/Voting';
import Result from './components/Result';
import type { Step, VoteState, Category } from './types';
import { fetchMenuRecommendations } from './lib/gemini';
import { Loader2 } from 'lucide-react';

const INITIAL_STATE: VoteState = {
  apiKey: '',
  category: null,
  participantsCount: 2,
  candidates: [],
  votes: {},
  currentVoter: 1,
};

function App() {
  const [step, setStep] = useState<Step>('setup');
  const [state, setState] = useState<VoteState>(INITIAL_STATE);
  const [loadingError, setLoadingError] = useState('');

  const handleStart = async (apiKey: string, category: Category, participants: number) => {
    setState(prev => ({ ...prev, apiKey, category, participantsCount: participants, candidates: [], votes: {}, currentVoter: 1 }));
    setStep('loading');
    setLoadingError('');

    try {
      const menus = await fetchMenuRecommendations(apiKey, category);
      setState(prev => ({ ...prev, candidates: menus }));
      setStep('voting');
    } catch (err: any) {
      setLoadingError(err.message || 'API 로딩 중 오류가 발생했습니다.');
      setStep('setup');
      
      // 알림 메시지 3초 후 자동 제거
      setTimeout(() => setLoadingError(''), 4000);
    }
  };

  const handleVote = (menu: string) => {
    setState(prev => {
      const newVotes = { ...prev.votes, [menu]: (prev.votes[menu] || 0) + 1 };
      const nextVoter = prev.currentVoter + 1;
      
      if (nextVoter > prev.participantsCount) {
        // next tick에서 상태 업데이트를 위해 지연하지 않음, App 렌더링에서 Result로 넘어감
        setStep('result');
        return { ...prev, votes: newVotes };
      }
      return { ...prev, votes: newVotes, currentVoter: nextVoter };
    });
  };

  const handleGoBack = () => {
    // 뒤로 가기 시 투표 내역은 리셋됨
    setStep('setup');
    setState(prev => ({ ...prev, currentVoter: 1, votes: {}, candidates: [] }));
  };

  const handleReset = () => {
    setState(prev => ({ ...prev, candidates: [], votes: {}, currentVoter: 1 }));
    setStep('setup');
  };

  return (
    <div className="min-h-[100dvh] bg-gray-50 flex items-center justify-center font-sans tracking-tight">
      {step === 'setup' && (
        <Setup 
          initialApiKey={state.apiKey} 
          onStart={handleStart} 
        />
      )}
      
      {step === 'loading' && (
        <div className="flex flex-col items-center justify-center p-8 min-h-screen text-center w-full max-w-md mx-auto fade-in">
          <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center mb-6">
            <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">메뉴 라인업 구성 중...</h2>
          <p className="text-gray-500 font-medium">AI가 최고의 {state.category} 메뉴를<br/>가져오고 있습니다</p>
        </div>
      )}

      {step === 'voting' && (
        <Voting 
          candidates={state.candidates}
          currentVoter={state.currentVoter}
          totalVoters={state.participantsCount}
          onVote={handleVote}
          onGoBack={handleGoBack}
        />
      )}

      {step === 'result' && (
        <Result 
          candidates={state.candidates}
          votes={state.votes}
          totalVoters={state.participantsCount}
          onReset={handleReset}
        />
      )}
      
      {/* 에러 팝업 (Toast) */}
      {step === 'setup' && loadingError && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-11/12 max-w-md bg-red-600 text-white px-5 py-4 rounded-2xl shadow-xl flex items-center text-sm font-semibold z-50 overflow-hidden leading-relaxed">
          {loadingError}
        </div>
      )}
    </div>
  );
}

export default App;
