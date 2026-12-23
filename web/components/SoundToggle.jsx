'use client';

import { useEffect, useState } from 'react';
import { isSoundEnabled, setSoundEnabled, subscribeSound } from '@/lib/audio';

/**
 * Top-bar sound toggle. Off by default (no autoplay); enabling it starts the
 * quiet ambient drone and unlocks thunder on the offline moment. The state is
 * mirrored through lib/audio so every SoundToggle stays in sync.
 */
export default function SoundToggle() {
  const [on, setOn] = useState(() => (typeof window === 'undefined' ? false : isSoundEnabled()));

  useEffect(() => subscribeSound(setOn), []);

  const toggle = () => {
    setSoundEnabled(!on);
  };

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={on}
      aria-label={on ? 'Turn sound off' : 'Turn sound on'}
      onClick={toggle}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z" />
        <path className="sound-wave sound-wave-1" d="M15.5 9a4.2 4.2 0 0 1 0 6" />
        <path className="sound-wave sound-wave-2" d="M18.5 6.5a8 8 0 0 1 0 11" />
        {on ? null : <path d="M16 9l5 6M21 9l-5 6" />}
      </svg>
      <span className="sound-toggle-label">Sound</span>
      <span className="sound-track" aria-hidden="true">
        <span className="sound-knob" />
      </span>
    </button>
  );
}
