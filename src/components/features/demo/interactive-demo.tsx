'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CardStage } from './card-stage';
import { ReviewStage } from './review-stage';
import { ContextStage } from './context-stage';
import { DraftStage } from './draft-stage';
import { DEMO_STEPS } from '@/constants/demo';
export function InteractiveDemo() {
  const [step, setStep] = useState(0);
  const [back, setBack] = useState(false);
  const reducedMotion = useReducedMotion();
  return (
    <div className="demo">
      <div className="demo-sidebar">
        <span className="small">ONE CARD. A CLEAR NEXT STEP.</span>
        <div
          className="demo-tabs"
          role="tablist"
          aria-label="Product demonstration"
          aria-orientation="vertical"
        >
          {DEMO_STEPS.map((title, index) => (
            <button
              key={title}
              id={`demo-tab-${index}`}
              role="tab"
              aria-selected={step === index}
              aria-controls="demo-panel"
              tabIndex={step === index ? 0 : -1}
              className={step === index ? 'active' : ''}
              onClick={() => setStep(index)}
              onKeyDown={(e) => {
                const next =
                  e.key === 'ArrowDown'
                    ? (index + 1) % 4
                    : e.key === 'ArrowUp'
                      ? (index + 3) % 4
                      : e.key === 'Home'
                        ? 0
                        : e.key === 'End'
                          ? 3
                          : null;
                if (next !== null) {
                  e.preventDefault();
                  setStep(next);
                  document.getElementById(`demo-tab-${next}`)?.focus();
                }
              }}
            >
              <span>0{index + 1}</span>
              {title}
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
        <p>
          Follow a sample connection from
          <br />
          first impression to follow-up.
        </p>
        <span className="demo-disclaimer">
          Illustrative demo. No real contact data.
        </span>
      </div>
      <div
        className="demo-panel"
        role="tabpanel"
        id="demo-panel"
        aria-labelledby={`demo-tab-${step}`}
        tabIndex={0}
      >
        <div className="demo-panel-top">
          <span>
            <span className="status-dot" /> DOVVY IN ACTION
          </span>
          <span>0{step + 1} / 04</span>
        </div>
        <motion.div
          key={step}
          className="demo-content"
          initial={reducedMotion ? false : { opacity: 0.8 }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.2,
          }}
        >
          {step === 0 ? (
            <CardStage back={back} onToggle={() => setBack(!back)} />
          ) : step === 1 ? (
            <ReviewStage />
          ) : step === 2 ? (
            <ContextStage />
          ) : (
            <DraftStage />
          )}
        </motion.div>
      </div>
    </div>
  );
}
