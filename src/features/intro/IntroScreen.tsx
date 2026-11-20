import { useState, type FormEvent } from 'react';
import { Screen } from '../../components/Screen';
import { copy } from '../../content/copy';
import type { QuizMode } from '../../types';

interface Props {
  mode: QuizMode;
  onStart: (name: string) => void;
}

/**
 * Not in the paper prototype, but needed: without context testers didn't know
 * what the app was for, how to start, or that they answer *for someone else*.
 */
export function IntroScreen({ mode, onStart }: Props) {
  const [name, setName] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onStart(name);
  };

  return (
    <Screen className="screen--intro">
      <div className="intro">
        <span className="intro__icon" aria-hidden>🎁</span>
        <h1>{copy.intro.title}</h1>
        <p className="intro__lead">{copy.intro.lead}</p>

        <ol className="intro__steps">
          {copy.intro.steps.map((step, i) => (
            <li key={i}>
              <span className="rank-circle">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <p className="intro__mode-hint">{copy.intro.modeHint[mode]}</p>

        <form onSubmit={submit} className="intro__form">
          <label htmlFor="recipient-name">{copy.intro.nameLabel}</label>
          <input
            id="recipient-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.intro.namePlaceholder}
            autoComplete="off"
            maxLength={40}
          />
          <button type="submit" className="btn btn--primary">{copy.intro.start}</button>
        </form>
      </div>
    </Screen>
  );
}
