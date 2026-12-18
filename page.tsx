"use client";

import React, { useState } from "react";
import { Volume2, RotateCcw, Plus, Printer } from "lucide-react";

const ANIMALS = [
  { key: "elephant", label: "Elephant", emoji: "🐘" },
  { key: "turtle", label: "Turtle", emoji: "🐢" },
  { key: "owl", label: "Owl", emoji: "🦉" },
  { key: "dog", label: "Dog", emoji: "🐶" },
  { key: "cat", label: "Cat", emoji: "🐱" },
  { key: "bear", label: "Bear", emoji: "🐻" },
];

export default function TaskcardzPreviewPage() {
  const [screen, setScreen] = useState<"login" | "builder" | "play" | "report">("login");
  const [picked, setPicked] = useState<string[]>([]);
  const [title, setTitle] = useState("Sorting & 4-Choice Practice");
  const [largeButtons, setLargeButtons] = useState(true);
  const [highContrast, setHighContrast] = useState(false);

  const speak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold">taskcardz Preview</h1>
          <p className="text-xs text-slate-500">
            Manual Task Builder preview (no AI required)
          </p>
        </div>

        <nav className="flex flex-wrap gap-2">
          {(
            [
              { id: "login", label: "3-Animal Login" },
              { id: "builder", label: "Task Builder" },
              { id: "play", label: "Student Game" },
              { id: "report", label: "IEP Report" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScreen(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                screen === tab.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {screen === "login" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-2xl font-bold">Hi, Maya R.! Tap your 3 animals</h2>
          <div className="my-5 flex justify-center gap-3">
            {[0, 1, 2].map((slot) => {
              const found = ANIMALS.find((a) => a.key === picked[slot]);
              return (
                <div
                  key={slot}
                  className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 text-3xl"
                >
                  {found ? found.emoji : slot + 1}
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {ANIMALS.map((a) => (
              <button
                key={a.key}
                type="button"
                onClick={() => {
                  speak(a.label);
                  if (picked.length < 3) setPicked([...picked, a.key]);
                }}
                className="flex min-h-[96px] flex-col items-center justify-center rounded-2xl border-2 border-slate-200 bg-slate-50 p-3 hover:border-blue-500"
              >
                <span className="text-4xl">{a.emoji}</span>
                <span className="mt-1 text-sm font-bold">{a.label}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPicked([])}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold"
          >
            <RotateCcw className="h-4 w-4" /> Clear / Try Again
          </button>
        </div>
      )}

      {screen === "builder" && (
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Task Builder</h2>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500">
              Activity Name
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-bold"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setLargeButtons(!largeButtons)}
              className="rounded-xl border-2 border-slate-300 px-4 py-2 text-sm font-bold"
            >
              Large Buttons: {largeButtons ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setHighContrast(!highContrast)}
              className="rounded-xl border-2 border-slate-300 px-4 py-2 text-sm font-bold"
            >
              High Contrast: {highContrast ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setScreen("play")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white"
            >
              <Plus className="h-4 w-4" /> Preview Student Game
            </button>
          </div>
        </div>
      )}

      {screen === "play" && (
        <div
          className={`rounded-3xl border-2 p-8 text-center shadow-sm ${
            highContrast
              ? "border-yellow-400 bg-[#111827] text-white"
              : "border-slate-200 bg-white text-slate-900"
          }`}
        >
          <p className="text-xs font-bold uppercase opacity-70">{title}</p>
          <button
            type="button"
            onClick={() => speak("Tap the apple to eat")}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-600/15 px-4 py-2 text-sm font-bold"
          >
            <Volume2 className="h-4 w-4" /> Listen
          </button>
          <h2 className="mt-4 text-3xl font-extrabold">Tap the apple to eat</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: "Apple", icon: "🍎" },
              { label: "Shoe", icon: "👟" },
              { label: "Car", icon: "🚗" },
              { label: "Book", icon: "📘" },
            ].map((choice) => (
              <button
                key={choice.label}
                type="button"
                onClick={() => speak(choice.label)}
                className={`flex flex-col items-center justify-center rounded-2xl border-4 p-5 ${
                  largeButtons ? "min-h-[170px]" : "min-h-[110px]"
                } ${
                  highContrast
                    ? "border-yellow-400 bg-slate-800 text-white"
                    : "border-slate-300 bg-slate-50 text-slate-900"
                }`}
              >
                <span className="text-5xl">{choice.icon}</span>
                <span className="mt-2 text-2xl font-bold">{choice.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {screen === "report" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">IEP Summary — Maya R.</h2>
              <p className="text-xs text-slate-500">
                Most Recent Stats • 10 Trials • 80% Accuracy
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
            >
              <Printer className="h-4 w-4" /> Print
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
