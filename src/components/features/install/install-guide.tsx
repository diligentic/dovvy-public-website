'use client';

import { APP_ROUTES } from '@/constants/routes';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INSTALL_GUIDES } from '@/constants/install';
export function InstallGuide() {
  const [selected, setSelected] = useState(0);
  const guide = INSTALL_GUIDES[selected];
  return (
    <div className="install-guide">
      <h3>How to install Dovvy</h3>
      <p>
        Save the website as an app on your device. Choose your browser or device
        for the steps.
      </p>
      <div
        className="install-platforms"
        role="group"
        aria-label="Installation instructions by device"
      >
        {INSTALL_GUIDES.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={selected === index}
            aria-controls="install-guide-steps"
            onClick={() => setSelected(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id="install-guide-steps">
        <h4>{guide.title}</h4>
        <ol>
          {guide.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="install-guide-note">{guide.note}</p>
      </div>
      <a className="text-link" href={APP_ROUTES.INSTALL}>
        Open Dovvy to get started
        <ArrowRight size={14} />
      </a>
    </div>
  );
}
