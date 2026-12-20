'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export function NavigationBehavior() {
  const pathname=usePathname();
  useEffect(()=>{
    // Close nested groups before their parent so mobile WebKit does not retain
    // the submenu's layout when the outer menu is opened again.
    const close=()=>Array.from(document.querySelectorAll<HTMLDetailsElement>('.site-header details[open]')).reverse().forEach(node=>{node.open=false;});
    close();
    const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'){const active=document.activeElement;const parent=active?.closest('.mobile-nav') ?? active?.closest('details');close();parent?.querySelector('summary')?.focus();}};
    const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!document.querySelector('.site-header')?.contains(event.target))close();};
    document.addEventListener('keydown',escape);document.addEventListener('pointerdown',outside);
    return ()=>{document.removeEventListener('keydown',escape);document.removeEventListener('pointerdown',outside);};
  },[pathname]);
  return null;
}
