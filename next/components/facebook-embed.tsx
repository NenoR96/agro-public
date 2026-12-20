'use client';

import { useEffect, useRef, useState } from 'react';

export function FacebookEmbed() {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>();
  const [height, setHeight] = useState(400);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const mapSection = element.closest('.home-map')?.querySelector('section');
    const desktop = window.matchMedia('(min-width: 761px)');
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const available = Math.floor(element.getBoundingClientRect().width);
      if (available > 0) setWidth(Math.max(180, Math.min(500, available)));
      setHeight(desktop.matches && mapSection
        ? Math.max(70, Math.ceil(mapSection.getBoundingClientRect().height))
        : 400);
    };
    update();
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(update, 150);
    });
    observer.observe(element);
    if (mapSection) observer.observe(mapSection);
    desktop.addEventListener('change', update);
    return () => { observer.disconnect(); clearTimeout(timer); desktop.removeEventListener('change', update); };
  }, []);

  const src = `https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FAgrosymSymposium&tabs=timeline&width=${width}&height=${height}&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
  return <div ref={container} className="facebook-embed">
    {width !== undefined && <iframe key={`${width}-${height}`} title="Facebook – Agrosym Symposium" src={src} width={width} height={height} style={{height}} loading="lazy" className="facebook-frame"/>}
  </div>;
}
