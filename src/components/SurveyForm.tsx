"use client";

import { useState as useLocalState } from "react";
import type { Variants } from "framer-motion";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { QUESTIONS, type FormData } from "@/lib/questions";
import GroundiLogo from "@/components/GroundiLogo";

const TOTAL_STEPS = QUESTIONS.length;

// -1 = intro page, 0..7 = questions
const INTRO_STEP = -1;

const slideVariants: Variants = {
  enter: {
    y: 60,
    opacity: 0,
  },
  center: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
  exit: {
    y: -60,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.55, 0, 1, 0.45] as [number, number, number, number],
    },
  },
};

// ── Intro / Landing page ──────────────────────────────────────────────────────
function IntroPage({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      key="intro"
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      className="w-full max-w-2xl"
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="inline-flex items-center gap-2 bg-[var(--color-brand-yellow)] text-[var(--color-dark)] px-4 py-1.5 rounded-full text-sm font-semibold mb-8"
      >
        企業意向調查
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="text-4xl md:text-5xl font-bold text-[var(--color-dark)] leading-tight mb-6"
      >
        Groundi 企業任務徵集｜<br />
        <span className="text-[var(--color-brand-yellow)]">共創您的校園品牌影響力</span>
      </motion.h1>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.28, duration: 0.5 }}
        className="h-px bg-[var(--color-light-border)] mb-8"
      />

      {/* Body copy */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="space-y-4 mb-10"
      >
        <p className="text-lg text-[var(--color-dark)] font-semibold">
          【問卷引言】
        </p>
        <p className="text-base text-[var(--color-mid)] leading-relaxed">
          您希望將您的組織議題或品牌理念推廣給新世代嗎？
        </p>
        <p className="text-base text-[var(--color-mid)] leading-relaxed">
          Groundi 致力於打破產學疆界，協助企業將真實議題轉譯為高中生的實踐任務。這不僅是品牌理念的推廣，更是一次與未來人才的深度對話。
        </p>
        <p className="text-base text-[var(--color-mid)] leading-relaxed">
          只需填寫此問卷，Groundi 團隊將為您量身打造一份兼具「品牌核心」與「自主學習精神」的任務提案。我們將與您共同優化內容，並正式發布於您的 Groundi 品牌帳號，讓影響力在校園扎根。
        </p>
      </motion.div>

      {/* Meta info pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap gap-3 mb-10"
      >
        {[
          { icon: "📋", label: "12 個問題" },
          { icon: "⏱️", label: "約 5 分鐘" },
          { icon: "🔒", label: "資料保密" },
        ].map(({ icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 bg-white border border-[var(--color-light-border)] rounded-full px-4 py-2 text-sm text-[var(--color-mid)]"
          >
            <span>{icon}</span>
            <span>{label}</span>
          </div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48 }}
        className="flex items-center gap-4"
      >
        <button
          onClick={onStart}
          className="group flex items-center gap-3 bg-[var(--color-brand-yellow)] text-[var(--color-dark)] px-10 py-4 rounded-xl font-bold text-base hover:bg-[#f5c200] active:scale-95 transition-all shadow-[0_4px_24px_rgba(255,204,51,0.5)]"
        >
          開始填寫
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-xs text-[var(--color-mid)]">
          或按 <kbd className="bg-[var(--color-light-border)] px-1.5 py-0.5 rounded text-[var(--color-dark)] font-mono">Enter</kbd>
        </span>
      </motion.div>
    </motion.div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export default function SurveyForm() {
  const [currentStep, setCurrentStep] = useState<number>(INTRO_STEP);
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useLocalState(false);
  const [sendError, setSendError] = useLocalState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const isIntro = currentStep === INTRO_STEP;
  const questionStep = isIntro ? 0 : currentStep; // used for QUESTIONS array index

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    defaultValues: {
      q1: "",
      q2: "",
      q3: "",
      q4: "",
      q5: "",
      q6: "",
      q6_other: "",
      q7: "",
      q8: "",
      q9: [],
      q10: "",
      q11: [],
      q12: "",
    },
  });

  const currentQuestion = QUESTIONS[questionStep];

  const startSurvey = useCallback(() => {
    setCurrentStep(0);
  }, []);

  const goNext = useCallback(async () => {
    if (isIntro) { startSurvey(); return; }
    const fieldId = currentQuestion.id as keyof FormData;
    const valid = currentQuestion.optional ? true : await trigger(fieldId);
    if (valid) {
      setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
    }
  }, [isIntro, currentQuestion, trigger, startSurvey]);

  const goPrev = useCallback(() => {
    if (currentStep <= 0) {
      setCurrentStep(INTRO_STEP);
    } else {
      setCurrentStep((s) => s - 1);
    }
  }, [currentStep]);

  // Enter key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        if (isIntro) { e.preventDefault(); startSurvey(); return; }
        if (currentQuestion.type !== "textarea") {
          e.preventDefault();
          if (currentStep < TOTAL_STEPS - 1) goNext();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStep, goNext, isIntro, startSurvey, currentQuestion?.type]);

  const onSubmit = async (data: FormData) => {
    setIsSending(true);
    setSendError(null);
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`notify failed: ${res.status}`);
      console.log("✅ Discord 通知成功");
    } catch (err) {
      console.error("❌ 通知失敗:", err);
      // Still show success to user; Discord failure is non-blocking
      setSendError("Discord 通知未能送達，但我們已記錄您的回覆。");
    } finally {
      setIsSending(false);
      setSubmitted(true);
    }
  };

  // Progress only shows during question steps
  const progressPct = isIntro ? 0 : ((currentStep + 1) / TOTAL_STEPS) * 100;

  // ── Submitted ──
  if (submitted) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-[var(--color-white)] rounded-2xl shadow-[0_24px_48px_rgba(0,0,0,0.10)] p-16 max-w-lg w-full text-center"
        >
          <div className="w-20 h-20 bg-[var(--color-brand-yellow)] rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-[var(--color-dark)] mb-4">感謝您的填寫！</h2>
          <p className="text-[var(--color-mid)] leading-relaxed">
            我們已收到您的回覆，Groundi 團隊將盡快與您聯繫，探索合作的可能性。
          </p>
        </motion.div>
      </div>
    );
  }

  // ── Survey shell ──
  return (
    <div className="min-h-screen bg-[var(--color-bg)] relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-[var(--color-brand-yellow)] opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-[var(--color-accent-blue)] opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[var(--color-brand-yellow)] opacity-10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6">
        <GroundiLogo className="h-7 w-auto" />
        <div className="flex items-center gap-4 text-sm text-[var(--color-mid)]">
          {!isIntro && (
            <>
              <span className="font-medium">{currentStep + 1} / {TOTAL_STEPS}</span>
              <button
                type="button"
                onClick={goPrev}
                className="flex items-center gap-1.5 text-[var(--color-mid)] hover:text-[var(--color-dark)] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                上一題
              </button>
            </>
          )}
        </div>
      </header>

      {/* Progress bar */}
      <div className="relative z-10 px-8">
        <div className="h-1 bg-[var(--color-light-border)] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[var(--color-brand-yellow)] rounded-full"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Content area */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] px-6 py-12">
        <AnimatePresence mode="wait">
          {isIntro ? (
            <IntroPage key="intro" onStart={startSurvey} />
          ) : (
            <form
              key="form"
              ref={formRef}
              onSubmit={handleSubmit(onSubmit)}
              className="w-full max-w-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-8"
                >
                  {/* Section label */}
                  {currentQuestion.sectionLabel && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 }}
                      className="inline-flex items-center gap-2 bg-[var(--color-brand-yellow)] text-[var(--color-dark)] px-4 py-1.5 rounded-full text-sm font-semibold"
                    >
                      {currentQuestion.sectionLabel}
                    </motion.div>
                  )}

                  {/* Question */}
                  <div className="space-y-2">
                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-3xl font-bold text-[var(--color-dark)] leading-tight"
                    >
                      {currentQuestion.question}
                      {!currentQuestion.optional && (
                        <span className="text-[var(--color-brand-yellow)] ml-1">*</span>
                      )}
                    </motion.h2>
                    {currentQuestion.optional && (
                      <p className="text-sm text-[var(--color-mid)]">（選填）</p>
                    )}
                  </div>

                  {/* Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {/* Text / Email */}
                    {(currentQuestion.type === "text" || currentQuestion.type === "email") && (
                      <div className="border-b-2 border-[var(--color-light-border)] focus-within:border-[var(--color-brand-yellow)] transition-colors pb-1">
                        <input
                          type={currentQuestion.type}
                          placeholder={currentQuestion.placeholder}
                          autoFocus
                          className={`w-full text-xl text-[var(--color-dark)] bg-transparent outline-none placeholder:text-[var(--color-light-border)] py-2 ${errors[currentQuestion.id as keyof FormData] ? "placeholder:text-red-300" : ""}`}
                          {...register(currentQuestion.id as keyof FormData, {
                            required: !currentQuestion.optional ? "此欄位為必填" : false,
                            pattern:
                              currentQuestion.type === "email"
                                ? { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "請輸入有效的 Email" }
                                : undefined,
                          })}
                        />
                      </div>
                    )}

                    {/* Textarea */}
                    {currentQuestion.type === "textarea" && (
                      <div className="border-2 border-[var(--color-light-border)] focus-within:border-[var(--color-brand-yellow)] transition-colors rounded-xl p-4">
                        <textarea
                          placeholder={currentQuestion.placeholder}
                          rows={5}
                          autoFocus
                          className="w-full text-lg text-[var(--color-dark)] bg-transparent outline-none placeholder:text-[var(--color-light-border)] resize-none"
                          {...register(currentQuestion.id as keyof FormData)}
                        />
                      </div>
                    )}

                    {/* Checkbox */}
                    {currentQuestion.type === "checkbox" && (
                      <div className="space-y-3">
                        {currentQuestion.options?.map((opt) => {
                          const values = (watch(currentQuestion.id as keyof FormData) as string[]) || [];
                          const isChecked = values.includes(opt);
                          return (
                            <label
                              key={opt}
                              className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                isChecked
                                  ? "border-[var(--color-brand-yellow)] bg-[#fffbeb]"
                                  : "border-[var(--color-light-border)] hover:border-[var(--color-brand-yellow)] hover:bg-[#fffef5]"
                              }`}
                            >
                              <div
                                className={`mt-0.5 w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all ${
                                  isChecked
                                    ? "border-[var(--color-brand-yellow)] bg-[var(--color-brand-yellow)]"
                                    : "border-[var(--color-light-border)]"
                                }`}
                              >
                                {isChecked && (
                                  <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                                    <path d="M2 6l3 3 5-5" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                )}
                              </div>
                              <span className="text-[var(--color-dark)] leading-relaxed">{opt}</span>
                              <input
                                type="checkbox"
                                value={opt}
                                className="sr-only"
                                {...register(currentQuestion.id as keyof FormData, {
                                  required: !currentQuestion.optional ? "請至少選擇一項" : false,
                                })}
                              />
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {/* Radio */}
                    {currentQuestion.type === "radio" && (
                      <div className="space-y-3">
                        {currentQuestion.options?.map((opt) => {
                          const value = watch(currentQuestion.id as keyof FormData) as string;
                          const isSelected = value === opt;
                          return (
                            <label
                              key={opt}
                              className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                isSelected
                                  ? "border-[var(--color-brand-yellow)] bg-[#fffbeb]"
                                  : "border-[var(--color-light-border)] hover:border-[var(--color-brand-yellow)] hover:bg-[#fffef5]"
                              }`}
                            >
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                                  isSelected
                                    ? "border-[var(--color-brand-yellow)]"
                                    : "border-[var(--color-light-border)]"
                                }`}
                              >
                                {isSelected && (
                                  <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-brand-yellow)]" />
                                )}
                              </div>
                              <span className="text-[var(--color-dark)] leading-relaxed">{opt}</span>
                              <input
                                type="radio"
                                value={opt}
                                className="sr-only"
                                {...register(currentQuestion.id as keyof FormData, {
                                  required: "請選擇一項",
                                })}
                              />
                            </label>
                          );
                        })}

                        {/* 其他補充欄 */}
                        {currentQuestion.hasOtherInput &&
                          (watch(currentQuestion.id as keyof FormData) as string) === "其他" && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="border-b-2 border-[var(--color-brand-yellow)] focus-within:border-[var(--color-brand-yellow)] transition-colors pb-1 mt-2"
                          >
                            <input
                              type="text"
                              placeholder="請說明您的產業領域…"
                              autoFocus
                              className="w-full text-lg text-[var(--color-dark)] bg-transparent outline-none placeholder:text-[var(--color-light-border)] py-2"
                              {...register("q6_other", {
                                required: "選擇「其他」時請補充說明",
                              })}
                            />
                            {errors.q6_other && (
                              <p className="mt-1 text-sm text-red-500">{errors.q6_other.message}</p>
                            )}
                          </motion.div>
                        )}
                      </div>
                    )}

                    {/* Error message */}
                    {errors[currentQuestion.id as keyof FormData] && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-sm text-red-500"
                      >
                        {errors[currentQuestion.id as keyof FormData]?.message}
                      </motion.p>
                    )}
                  </motion.div>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-4"
                  >
                    {currentStep < TOTAL_STEPS - 1 ? (
                      <button
                        type="button"
                        onClick={goNext}
                        className="group flex items-center gap-3 bg-[var(--color-brand-yellow)] text-[var(--color-dark)] px-8 py-4 rounded-xl font-semibold text-base hover:bg-[#f5c200] active:scale-95 transition-all shadow-[0_4px_16px_rgba(255,204,51,0.4)]"
                      >
                        下一題
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none">
                          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSending}
                        className="group flex items-center gap-3 bg-[var(--color-dark)] text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-[#222] active:scale-95 transition-all shadow-[0_4px_16px_rgba(51,51,51,0.2)] disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSending ? "送出中..." : "送出表單"}
                        {isSending ? (
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="32" strokeDashoffset="12" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </button>
                    )}

                    {currentQuestion.type !== "textarea" && currentStep < TOTAL_STEPS - 1 && (
                      <span className="text-xs text-[var(--color-mid)]">
                        或按 <kbd className="bg-[var(--color-light-border)] px-1.5 py-0.5 rounded text-[var(--color-dark)] font-mono">Enter</kbd>
                      </span>
                    )}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </form>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
