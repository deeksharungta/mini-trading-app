import Image, { type StaticImageData } from 'next/image';
import { Changes } from '../changes';
import { DIFFICULT_CHANGES } from './changes';
import { APPS } from './pictures';

export function DifficultData() {
  return (
    <>
      {APPS.map(({ name, pairs }) => (
        <div key={name}>
          <h3 className="pb-4 text-lg font-semibold">{name}</h3>
          <div className="grid items-start gap-x-6 gap-y-8 xl:grid-cols-2">
            {pairs.map(({ title, text, before, after }) => (
              <div key={title}>
                <p className="font-semibold">{title}</p>
                <p className="pb-3 text-muted">{text}</p>
                <div className="grid gap-3 rounded-card border border-line bg-tint p-3 sm:grid-cols-2">
                  <Picture picture={before} label="Before" title={title} />
                  <Picture picture={after} label="Now" title={title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <Changes items={DIFFICULT_CHANGES} />
    </>
  );
}

interface PictureProps {
  picture: StaticImageData;
  label: string;
  title: string;
}

function Picture({ picture, label, title }: PictureProps) {
  return (
    <figure>
      <Image
        src={picture}
        alt={`${title}, ${label.toLowerCase()}`}
        sizes="(min-width: 640px) 360px, 100vw"
        className="rounded-lg"
      />
      <figcaption className="pt-2 text-center text-sm text-muted">{label}</figcaption>
    </figure>
  );
}
