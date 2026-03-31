import { useState } from 'react';
import type { Category } from '../types';
import { ChefHat, Users, Key } from 'lucide-react';

interface SetupProps {
  initialApiKey: string;
  onStart: (apiKey: string, category: Category, participants: number) => void;
}

const CATEGORIES: Category[] = ['한식', '중식', '양식', '분식'];

export default function Setup({ initialApiKey, onStart }: SetupProps) {
  const [apiKey, setApiKey] = useState(initialApiKey);
  const [category, setCategory] = useState<Category | null>(null);
  const [participants, setParticipants] = useState(2);
  const [error, setError] = useState('');

  const handleStart = () => {
    if (!apiKey.trim()) {
      setError('Gemini API 키를 입력해주세요.');
      return;
    }
    if (!category) {
      setError('메뉴 카테고리를 선택해주세요.');
      return;
    }
    setError('');
    onStart(apiKey.trim(), category, participants);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto min-h-screen">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full space-y-6 border border-gray-100">
        <div className="text-center space-y-2">
          <ChefHat className="w-12 h-12 text-orange-500 mx-auto" />
          <h1 className="text-2xl font-bold text-gray-800">메뉴 추천 & 투표</h1>
          <p className="text-gray-500 text-sm">Gemini AI가 메뉴를 추천해드립니다!</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center border border-red-100">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-700">
              <Key className="w-4 h-4 mr-2" /> Gemini API 키
            </label>
            <input
              type="password"
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
              placeholder="AI API 키를 입력하세요"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-700">
              <ChefHat className="w-4 h-4 mr-2" /> 카테고리 선택
            </label>
            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                    category === c
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md transform scale-105'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-700">
              <Users className="w-4 h-4 mr-2" /> 투표 인원수
            </label>
            <div className="flex items-center justify-between border border-gray-200 rounded-xl p-2 bg-gray-50">
              <button
                onClick={() => setParticipants(p => Math.max(2, p - 1))}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:bg-gray-50 active:scale-95 transition-all"
              >
                -
              </button>
              <span className="font-bold text-lg text-gray-800">{participants}명</span>
              <button
                onClick={() => setParticipants(p => p + 1)}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:bg-gray-50 active:scale-95 transition-all"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleStart}
          className="w-full bg-gray-800 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-gray-700 active:scale-95 transition-all mt-4"
        >
          메뉴 후보 받아오기
        </button>
      </div>
    </div>
  );
}
