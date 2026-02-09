"use client";

// page.tsx
// Next.js + Tailwind CSS の基本構成
// 経営シミュレーションの進行画面のシンプル実装
// ・上部: Canvaスライド表示領域（現在は枠のみ）
// ・下部: A / B の選択肢ボタン
// ・お金 / 信用のステータスを上部に表示

import { useState, FC } from "react";
import { useBeforeUnload } from "react-use"; // 誤リロード防止用

// Canvaスライドコンポーネント
const CanvaSlide: FC<{ url: string }> = ({ url }) => (
    <div className="w-full max-w-6xl aspect-video bg-white rounded-xl shadow-lg mb-6 overflow-hidden">
        <iframe src={url} className="w-full h-full" allowFullScreen loading="lazy" />
    </div>
);

// ボタンAコンポーネント
const ChoiceButtonA: FC<{disabled: boolean, onChoiceA: () => void;}> = ({ disabled, onChoiceA,}) => (
    <>
      <button
        onClick={onChoiceA}
        disabled={disabled}
        className="
          bg-blue-500 hover:bg-blue-600
          text-white font-bold rounded-xl py-4 shadow
          active:scale-95 transition
          disabled:opacity-50 disabled:cursor-not-allowed
        "
      >
        選択肢 A
      </button>
    </>
  );
const ChoiceButtonB: FC<{disabled: boolean, onChoiceB: () => void;}> = ({ disabled, onChoiceB,}) => (
    <>
      <button
        onClick={onChoiceB}
        disabled={disabled}
        className="
          bg-red-500 hover:bg-red-600
          text-white font-bold rounded-xl py-4 shadow
          active:scale-95 transition
          disabled:opacity-50 disabled:cursor-not-allowed
        "
      >
        選択肢 B
      </button>
    </>
  );



const isProgress = true

export default function Page() {
    // お金と信用のステータス
    const [money, setMoney] = useState<number>(1000);
    const [trust, setTrust] = useState<number>(1);

    // 進行状況
    type Step = "1" | "2-A" | "2-B" | "3-A" | "3-B" | "4-A" | "4-B" | "5"
    const [step, setStep] = useState<Step>("1");

    // 誤操作防止
    const [isLocked, setIsLocked] = useState(false); // クリック
    useBeforeUnload(isProgress); // リロード


    // 選択肢 A / B のハンドラ（選択肢 A の結果に応じて値（お金/信用/ステップ）を変更する）
    const handleChoice = (moneyValue: number, trustValue: number, nextStep: Step) => {
        if (isLocked) return;
        setIsLocked(true);
        // 値反映
        setMoney((prev) => prev + moneyValue);
        setTrust((prev) => prev + trustValue);
        setStep(nextStep);
        // 1秒待機(連打防止)
        setTimeout(() => {
          setIsLocked(false);
    }, 1000);
    };

    return (
        <main className="flex flex-col items-center justify-between min-h-screen bg-zinc-50/50 p-4">
            {/* ステータス表示 ------------------------------------------------------ */}
            <div className="w-full max-w-6xl flex justify-between mb-4 text-lg font-bold">
                <div className="bg-white rounded-xl shadow px-4 py-2">
                    お金: <span className="text-green-600">{money}</span>
                </div>
                <div className="bg-white rounded-xl shadow px-4 py-2">
                    信用: <span className="text-blue-600">{trust}</span>
                </div>
            </div>

            {/* Canva スライド表示領域（仮） -------------------------------------- */}

            {step === "1" && <CanvaSlide url="https://www.canva.com/design/DAG7cqBxG9g/R55aTLCPpiKG-zo_LPPEdQ/view?embed" />}
            {step === "2-A" && <CanvaSlide url="https://www.canva.com/design/DAG7jRoZoYo/STrItCEZyaUsR1Z_vOcbpQ/view?embed" />}
            {step === "2-B" && <CanvaSlide url="https://www.canva.com/design/DAG7jtVMQLU/8rftrHKOGb08V_94g1mu4A/view?embed" />}

            {/* 選択肢 A / B ------------------------------------------------------- */}
            <div className="w-full max-w-3xl grid grid-cols-2 gap-4">
                {step === "1" && (
                    <>
                      <ChoiceButtonA disabled={isLocked} onChoiceA={() => handleChoice(100, 1, "2-A")} />
                      <ChoiceButtonB disabled={isLocked} onChoiceB={() => handleChoice(50, 0, "2-B")} />
                    </>
                )}
                {(step === "2-A" || step === "2-B") && (
                    <>
                      <ChoiceButtonA disabled={isLocked} onChoiceA={() => handleChoice(100, 1, "2-A")} />
                      <ChoiceButtonB disabled={isLocked} onChoiceB={() => handleChoice(50, 0, "2-B")} />
                    </>
                )}
            </div>
        </main>
    );
}
