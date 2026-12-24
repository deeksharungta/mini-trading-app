'use client';

import { useState } from 'react';
import { buttonStyle } from '@/components/shared/button';
import { Message } from '@/components/shared/message';
import { Picker } from '../picker';
import { EMPTY_SCREENS, OFFLINE_SCREEN, type EmptyScreen } from './screens';

export function EmptyDemos() {
  return (
    <div className="grid gap-14">
      {EMPTY_SCREENS.map((screen) => (
        <EmptyDemo key={screen.name} screen={screen} />
      ))}
    </div>
  );
}

export function OfflineDemo() {
  return <EmptyDemo screen={OFFLINE_SCREEN} />;
}

function EmptyDemo({ screen }: { screen: EmptyScreen }) {
  const { name, title, text, button, options } = screen;
  const [chosen, setChosen] = useState({ id: 'current', plays: 0 });
  const pictureOf = (id: string) => options.find((option) => option.id === id)?.picture;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <Picker
          title={name}
          options={options}
          chosen={chosen.id}
          onChoose={(id) => setChosen({ id, plays: chosen.plays + 1 })}
          renderPreview={(id) => (
            <span className="flex h-24 items-center justify-center">
              <span className="block shrink-0 translate-y-3 scale-50">{pictureOf(id)}</span>
            </span>
          )}
        />
      </div>
      <div
        inert
        className="h-96 overflow-hidden rounded-card border border-line bg-card lg:col-span-2"
      >
        {/* A new key plays the picture again. */}
        <Message key={chosen.plays} title={title} picture={pictureOf(chosen.id)}>
          <p>{text}</p>
          <span className={buttonStyle}>{button}</span>
        </Message>
      </div>
    </div>
  );
}
