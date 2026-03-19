"use client";

import { useState } from "react";
import Image from "next/image";

// --- シナリオデータの定義 ---

const SCENARIO = [
    {
        id: "q1",
        problemSlide: "/slides/problem/q1-problem.png",
        choices: {
            A: { label: "A: たっぷりイチゴ味", moneyDiff: 300, trustDiff: 1, resultSlide1: "/slides/result/q1-A-result-1.png", resultSlide2: "/slides/result/q1-A-result-2.png" },
            B: { label: "B: お砂糖ゼロ健康お菓子", moneyDiff: 100, trustDiff: 3, resultSlide1: "/slides/result/q1-B-result-1.png", resultSlide2: "/slides/result/q1-B-result-2.png" },
        },
    },
    {
        id: "q2",
        problemSlide: "/slides/problem/q2-problem.png",
        choices: {
            A: { label: "A: 値上げしてしっかり儲ける", moneyDiff: 200, trustDiff: -1, resultSlide1: "/slides/result/q2-A-result-1.png", resultSlide2: "/slides/result/q2-A-result-2.png" },
            B: { label: "B: 値段はそのまま、工夫する", moneyDiff: 0, trustDiff: 2, resultSlide1: "/slides/result/q2-B-result-1.png", resultSlide2: "/slides/result/q2-B-result-2.png" },
        },
    },
    {
        id: "q3",
        problemSlide: "/slides/problem/q3-problem.png",
        choices: {
            A: { label: "A: 地球にやさしいエコ素材", moneyDiff: -100, trustDiff: 4, resultSlide1: "/slides/result/q3-A-result-1.png", resultSlide2: "/slides/result/q3-A-result-2.png" },
            B: { label: "B: 安い普通の素材", moneyDiff: 200, trustDiff: -1, resultSlide1: "/slides/result/q3-B-result-1.png", resultSlide2: "/slides/result/q3-B-result-2.png" },
        },
    },
    {
        id: "q4",
        problemSlide: "/slides/problem/q4-problem.png",
        choices: {
            A: { label: "A: テレビCMをたくさん流す", moneyDiff: 200, trustDiff: 1, resultSlide1: "/slides/result/q4-A-result-1.png", resultSlide2: "/slides/result/q4-A-result-2.png" },
            B: { label: "B: 新しい機械を買う", moneyDiff: -100, trustDiff: 3, resultSlide1: "/slides/result/q4-B-result-1.png", resultSlide2: "/slides/result/q4-B-result-2.png" },
        },
    },
    {
        id: "q5",
        problemSlide: "/slides/problem/q5-problem.png",
        choices: {
            A: { label: "A: ひたすらお菓子を作る", moneyDiff: 300, trustDiff: -2, resultSlide1: "/slides/result/q5-A-result-1.png", resultSlide2: "/slides/result/q5-A-result-2.png" },
            B: { label: "B: 楽しいパーティーを開く", moneyDiff: -100, trustDiff: 3, resultSlide1: "/slides/result/q5-B-result-1.png", resultSlide2: "/slides/result/q5-B-result-2.png" },
        },
    },
];

// 進行フェーズの型定義
type Phase = "title" | "intro1" | "intro2" | "problem" | "result1" | "result2" | "ending";

// エンディングの種類
type EndingType = "love" | "big" | "balance";

export default function SimulationGame() {
    // --- 状態管理 ---
    const [money, setMoney] = useState(1000);
    const [trust, setTrust] = useState(1);

    const [phase, setPhase] = useState<Phase>("title");
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [selectedChoice, setSelectedChoice] = useState<"A" | "B" | null>(null);

    // 手動で他のエンディングを見るためのステート（エンディングを迎えた後に他の結末も見たいという要望）
    const [manualEnding, setManualEnding] = useState<EndingType | null>(null);

    // 現在の問題データ
    const currentQuestion = SCENARIO[currentStepIndex];

    // --- アクションハンドラー ---

    // 1. タイトルから導入1へ
    const handleNextToIntro1 = () => setPhase("intro1");
    // 2. 導入1から導入2へ
    const handleNextToIntro2 = () => setPhase("intro2");
    // 3. 導入2からゲーム開始（第1問へ）
    const handleStartGame = () => setPhase("problem");

    // 4. AかBを選択した時（結果1へ移行）
    const handleChoice = (choice: "A" | "B") => {
        setSelectedChoice(choice);
        setPhase("result1"); // この時点ではまだパラメーターは動かさない
    };

    // 5. 結果発表を見る時（結果2へ移行＆パラメーター更新）
    const handleShowResult = () => {
        if (!selectedChoice) return;
        const diff = currentQuestion.choices[selectedChoice];

        // ここでパラメーターを更新することで、結果2のスライド表示と同時にゲージが動く
        setMoney((prev) => prev + diff.moneyDiff);
        setTrust((prev) => prev + diff.trustDiff);

        setPhase("result2");
    };

    // 6. 次の問題、またはエンディングへ
    const handleNextQuestion = () => {
        if (currentStepIndex < SCENARIO.length - 1) {
            setCurrentStepIndex((prev) => prev + 1);
            setSelectedChoice(null);
            setPhase("problem");
        } else {
            setPhase("ending");
        }
    };

    // エンディングの判定ロジック
    const getEndingSlide = () => {
        // 手動でボタンが押されている場合は、その結末を優先して返す
        if (manualEnding === "love") return "/slides/ending/end-love.png";
        if (manualEnding === "big") return "/slides/ending/end-big.png";
        if (manualEnding === "balance") return "/slides/ending/end-balance.png";

        // 本来の結末（自動判定）
        if (trust >= 12) return "/slides/ending/end-love.png"; // 愛され企業エンド
        if (money >= 1800) return "/slides/ending/end-big.png"; // ビッグ企業エンド
        return "/slides/ending/end-balance.png"; // バランス企業エンド
    };

    // 表示するスライド画像のパスを決定
    const currentSlideSrc = () => {
        switch (phase) {
            case "title":
                return "/slides/title/title.png";
            case "intro1":
                return "/slides/intro/intro-1.png";
            case "intro2":
                return "/slides/intro/intro-2.png";
            case "problem":
                return currentQuestion.problemSlide;
            case "result1":
                return currentQuestion.choices[selectedChoice!].resultSlide1;
            case "result2":
                return currentQuestion.choices[selectedChoice!].resultSlide2;
            case "ending":
                return getEndingSlide();
            default:
                return "";
        }
    };

    return (
        <div className="flex flex-col h-screen w-full bg-gray-900 text-white font-sans">

            {/* --- 上部：スライド表示エリア --- */}
            <div className="grow bg-gray-100 p-6 flex flex-col">
                <div className="relative w-full grow">
                    <Image
                        key={currentSlideSrc()} // 強制再描画
                        src={currentSlideSrc()}
                        alt="slide"
                        fill
                        className="object-contain"
                        priority
                        unoptimized={true} // Next.jsの画像最適化（キャッシュ）を無効化して確実に生の画像を表示させる
                    />
                </div>
            </div>

            {/* --- 下部：コントロール＆ステータスエリア --- */}
            <div className="h-64 bg-white text-gray-800 flex flex-col p-6 shadow-inner">
                {/* ステータスバー（お金・信用） */}
                <div className="flex justify-around items-center mb-6 bg-gray-100 p-4 rounded-xl shadow-sm">
                    <div className="flex items-center gap-4">
                        <span className="text-4xl">💰</span>
                        <div>
                            <p className="text-sm font-bold text-gray-500">かいしゃのお金</p>
                            <p className="text-4xl font-extrabold text-yellow-600 transition-all duration-500">{money}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-4xl">💖</span>
                        <div>
                            <p className="text-sm font-bold text-gray-500">みんなからの信用</p>
                            <p className="text-4xl font-extrabold text-pink-500 transition-all duration-500">{trust}</p>
                        </div>
                    </div>
                </div>

                {/* コントロールボタンエリア */}
                <div className="flex justify-center items-center grow gap-8">
                    {phase === "title" && (
                        <button onClick={handleNextToIntro1} className="bg-gray-600 hover:bg-gray-500 text-white text-3xl font-bold py-4 px-16 rounded-full shadow-lg transition-transform transform hover:scale-105">
                            次へすすむ ➔
                        </button>
                    )}

                    {phase === "intro1" && (
                        <button onClick={handleNextToIntro2} className="bg-gray-600 hover:bg-gray-500 text-white text-3xl font-bold py-4 px-16 rounded-full shadow-lg transition-transform transform hover:scale-105">
                            次へすすむ ➔
                        </button>
                    )}

                    {phase === "intro2" && (
                        <button onClick={handleStartGame} className="bg-blue-600 hover:bg-blue-500 text-white text-3xl font-bold py-4 px-16 rounded-full shadow-lg transition-transform transform hover:scale-105">
                            ゲームをはじめる！
                        </button>
                    )}

                    {phase === "problem" && (
                        <>
                            <button onClick={() => handleChoice("A")} className="flex-1 bg-red-500 hover:bg-red-400 text-white text-2xl font-bold py-6 px-8 rounded-2xl shadow-lg border-b-8 border-red-700 active:border-b-0 active:translate-y-2 transition-all">
                                {currentQuestion.choices.A.label}
                            </button>
                            <button onClick={() => handleChoice("B")} className="flex-1 bg-blue-500 hover:bg-blue-400 text-white text-2xl font-bold py-6 px-8 rounded-2xl shadow-lg border-b-8 border-blue-700 active:border-b-0 active:translate-y-2 transition-all">
                                {currentQuestion.choices.B.label}
                            </button>
                        </>
                    )}

                    {phase === "result1" && (
                        <button onClick={handleShowResult} className="bg-orange-500 hover:bg-orange-400 text-white text-3xl font-bold py-4 px-16 rounded-full shadow-lg transition-transform transform hover:scale-105">
                            結果を見る！ 👀
                        </button>
                    )}

                    {phase === "result2" && (
                        <button onClick={handleNextQuestion} className="bg-green-500 hover:bg-green-400 text-white text-3xl font-bold py-4 px-16 rounded-full shadow-lg transition-transform transform hover:scale-105">
                            {currentStepIndex < SCENARIO.length - 1 ? "次の問題へすすむ ➔" : "運命の結果発表へ！ ➔"}
                        </button>
                    )}

                    {/* エンディング時のUI */}
                    {phase === "ending" && (
                        <div className="flex flex-col items-center gap-2 w-full">
                            <div className="text-2xl md:text-3xl font-bold text-gray-700 bg-yellow-100 py-2 px-8 rounded-full">
                                🎉 卒業おめでとう！社長、お疲れ様でした！ 🎉
                            </div>
                            
                            {/* 他の結末を見るためのボタン群 */}
                            <div className="flex items-center gap-3 mt-2">
                                <span className="text-sm font-bold text-gray-500">他の結末を見る：</span>
                                <button 
                                    onClick={() => setManualEnding("love")} 
                                    className={`py-2 px-4 rounded-full font-bold transition-all ${manualEnding === "love" ? "bg-pink-600 text-white shadow-inner" : "bg-pink-100 text-pink-700 hover:bg-pink-200"}`}
                                >
                                    愛され企業
                                </button>
                                <button 
                                    onClick={() => setManualEnding("big")} 
                                    className={`py-2 px-4 rounded-full font-bold transition-all ${manualEnding === "big" ? "bg-blue-600 text-white shadow-inner" : "bg-blue-100 text-blue-700 hover:bg-blue-200"}`}
                                >
                                    ビッグ企業
                                </button>
                                <button 
                                    onClick={() => setManualEnding("balance")} 
                                    className={`py-2 px-4 rounded-full font-bold transition-all ${manualEnding === "balance" ? "bg-green-600 text-white shadow-inner" : "bg-green-100 text-green-700 hover:bg-green-200"}`}
                                >
                                    バランス企業
                                </button>
                                
                                <div className="w-px h-6 bg-gray-300 mx-2"></div> {/* 区切り線 */}
                                
                                <button 
                                    onClick={() => setManualEnding(null)} 
                                    className={`py-2 px-4 rounded-full font-bold transition-all ${manualEnding === null ? "bg-gray-600 text-white shadow-inner" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
                                >
                                    自分たちの結末に戻す
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}