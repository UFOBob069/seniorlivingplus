'use client';
import { useRef } from 'react';
import { Menu } from 'lucide-react';
export function MobileMenu({links}:{links:string[][]}) {
  const menu=useRef<HTMLDetailsElement>(null);
  return <details className="mobile-menu" ref={menu} onKeyDown={event=>{if(event.key==='Escape' && menu.current){menu.current.open=false;menu.current.querySelector('summary')?.focus();}}}><summary><Menu size={22} aria-hidden="true"/>Menu</summary><nav aria-label="Mobile navigation">{links.map(([url,label])=><a key={url} href={url} onClick={()=>{if(menu.current)menu.current.open=false;}}>{label}</a>)}</nav></details>;
}
