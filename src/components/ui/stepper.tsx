"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StepItem {
  title: string;
  description: string;
}

interface AnimatedStepperProps {
  steps: StepItem[];
  className?: string;
}

export function AnimatedStepper({ steps, className }: AnimatedStepperProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
    }
  };

  const reset = () => {
    setDirection(-1);
    setCurrentStep(0);
    setIsCompleted(false);
  };

  return (
    <div className={cn("w-full max-w-md mx-auto", className)}>
      <div className="relative rounded-3xl border border-border/50 bg-[#0a0a0c] shadow-2xl overflow-hidden p-8">
        {/* Glow effects */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-ion-500/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-violet-500/20 rounded-full blur-[80px] pointer-events-none" />

        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key="stepper"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="relative z-10"
            >
              {/* Stepper Header (Circles & Line) */}
              <div className="relative flex justify-between items-center mb-12">
                {/* Background Line */}
                <div className="absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 bg-white/10 rounded-full" />
                
                {/* Active Progress Line */}
                <motion.div
                  className="absolute top-1/2 left-0 h-[2px] -translate-y-1/2 bg-gradient-to-r from-ion-500 to-violet-500 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                />

                {/* Step Nodes */}
                {steps.map((_, index) => {
                  const isActive = index === currentStep;
                  const isPast = index < currentStep;

                  return (
                    <div key={index} className="relative z-10 flex justify-center items-center">
                      <motion.div
                        initial={false}
                        animate={{
                          backgroundColor: isActive || isPast ? "#0a0a0c" : "#121214",
                          borderColor: isActive ? "#7c6bf1" : isPast ? "#8b5cf6" : "rgba(255,255,255,0.1)",
                          scale: isActive ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className={cn(
                          "w-10 h-10 rounded-full border-2 flex items-center justify-center relative",
                          isActive && "shadow-[0_0_20px_rgba(124,107,241,0.4)]"
                        )}
                      >
                        {/* Inner glowing dot for active state */}
                        {isActive && (
                          <motion.div
                            layoutId="active-step-glow"
                            className="absolute inset-0 rounded-full bg-ion-500/20 blur-sm"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}

                        <AnimatePresence mode="popLayout">
                          {isPast ? (
                            <motion.div
                              key="check"
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0, opacity: 0 }}
                              transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                              <Check className="w-5 h-5 text-violet-400" />
                            </motion.div>
                          ) : (
                            <motion.span
                              key="number"
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0, opacity: 0 }}
                              className={cn(
                                "text-sm font-medium",
                                isActive ? "text-ion-400" : "text-muted-foreground"
                              )}
                            >
                              {index + 1}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* Step Content */}
              <div className="relative h-[100px] flex items-center justify-center overflow-hidden mb-8 text-center">
                <AnimatePresence custom={direction} mode="popLayout">
                  <motion.div
                    key={currentStep}
                    custom={direction}
                    variants={{
                      enter: (d: number) => ({ opacity: 0, x: d === 1 ? 40 : -40, filter: "blur(4px)" }),
                      center: { opacity: 1, x: 0, filter: "blur(0px)" },
                      exit: (d: number) => ({ opacity: 0, x: d === 1 ? -40 : 40, filter: "blur(4px)" })
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute w-full"
                  >
                    <h2 className="text-2xl font-display font-bold text-white mb-2">
                      {steps[currentStep].title}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      {steps[currentStep].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className={cn(
                    "flex-1 flex items-center justify-center h-11 rounded-xl font-medium text-sm transition-all duration-200",
                    currentStep === 0
                      ? "bg-white/5 text-white/20 cursor-not-allowed"
                      : "bg-white/10 text-white hover:bg-white/15 active:scale-95"
                  )}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 flex items-center justify-center h-11 rounded-xl font-medium text-sm transition-all duration-200 bg-gradient-to-r from-ion-500 to-violet-600 text-white hover:from-ion-400 hover:to-violet-500 active:scale-95 shadow-lg shadow-ion-500/25"
                >
                  {currentStep === steps.length - 1 ? "Complete" : "Next"}
                  {currentStep !== steps.length - 1 && <ChevronRight className="w-4 h-4 ml-1" />}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center justify-center text-center py-6"
            >
              <div className="relative mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-[0_0_40px_rgba(52,211,153,0.4)]"
                >
                  <Check className="w-10 h-10 text-white" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0, opacity: 0, rotate: -45 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
                  className="absolute -top-2 -right-2 bg-ion-500 p-1.5 rounded-full"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                </motion.div>
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl font-display font-bold text-white mb-2"
              >
                All Done!
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-muted-foreground text-sm mb-8 max-w-[250px]"
              >
                You have successfully completed all the steps in the process.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                onClick={reset}
                className="px-6 h-11 rounded-xl bg-white/10 text-white font-medium hover:bg-white/15 active:scale-95 transition-all"
              >
                Reset Process
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
