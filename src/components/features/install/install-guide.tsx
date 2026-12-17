'use client';

import { APP_ROUTES } from '@/constants/routes';
import { useState } from 'react';
import {
  ArrowRight,
  Download,
  Info,
  Laptop,
  Monitor,
  Smartphone,
  TabletSmartphone,
} from 'lucide-react';
import { INSTALL_GUIDES } from '@/constants/install';

const platformIcons = [Monitor, TabletSmartphone, Smartphone, Laptop];

export function InstallGuide() {
  const [selected, setSelected] = useState(0);
  const guide = INSTALL_GUIDES[selected];
  return (
    <div className="install-guide">
      <div className="install-guide-heading">
        <span className="install-guide-mark">
          <Download size={20} aria-hidden="true" />
        </span>
        <div>
          <span className="install-guide-kicker">QUICK SETUP</span>
          <h3>How to install Dovvy</h3>
        </div>
      </div>
      <p>
        Save the website as an app on your device. Choose your browser or device
        for the steps.
      </p>
      <div
        className="install-platforms"
        role="group"
        aria-label="Installation instructions by device"
      >
        {INSTALL_GUIDES.map((item, index) => {
          const Icon = platformIcons[index];
          return (
            <button
              key={item.label}
              type="button"
              aria-pressed={selected === index}
              aria-controls="install-guide-steps"
              onClick={() => setSelected(index)}
            >
              <span className="install-platform-icon">
                <Icon size={17} aria-hidden="true" />
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      <div id="install-guide-steps" className="install-instructions">
        <div className="install-instructions-heading">
          <span>YOUR INSTALL STEPS</span>
          <span className="install-step-count">{guide.steps.length} steps</span>
        </div>
        <h4 aria-live="polite">{guide.title}</h4>
        <div key={selected} className="install-instructions-body">
          <ol role="list">
            {guide.steps.map((step, index) => (
              <li key={step}>
                <span className="install-step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="install-guide-note">
            <Info size={16} aria-hidden="true" />
            <span>{guide.note}</span>
          </p>
        </div>
      </div>
      <a className="install-guide-cta" href={APP_ROUTES.INSTALL}>
        <span>Open Dovvy to get started</span>
        <ArrowRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
