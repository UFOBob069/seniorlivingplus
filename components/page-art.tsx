import Image from 'next/image';

/** Decorative brand illustrations; intentionally separate from product UI and claims. */
export function PageArt({kind = 'workspace'}: {kind?: 'workspace' | 'people'}) {
  const people = kind === 'people';
  return <div className={`page-art page-art--${kind}`} aria-hidden="true">
    <Image src={people ? '/images/community-companions.webp' : '/images/clay-workspace.webp'}
      alt="" width={people ? 720 : 800} height={people ? 658 : 533}
      sizes="(max-width: 600px) 180px, (max-width: 800px) 240px, 380px" />
  </div>;
}
