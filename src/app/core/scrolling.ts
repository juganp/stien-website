import { ViewportScroller } from '@angular/common';
import { inject } from '@angular/core';
import { Router, Scroll } from '@angular/router';
import { filter } from 'rxjs';

export type ScrollTarget =
  | { to: 'top' | 'keep' }
  | { to: 'anchor'; anchor: string }
  | { to: 'position'; position: [number, number] };

const path = (url: string) => url.split(/[?#]/)[0];

export function scrollFor(
  previousUrl: string,
  url: string,
  position: [number, number] | null,
  anchor: string | null,
): ScrollTarget {
  if (position) return { to: 'position', position };
  if (anchor) return { to: 'anchor', anchor };
  // Same page with different filters or search: the visitor is working where they are.
  return path(previousUrl) === path(url) && previousUrl !== url ? { to: 'keep' } : { to: 'top' };
}

const INPUTS = ['wheel', 'touchstart', 'keydown', 'mousedown'];

/**
 * Runs `act` once `ready` is true: pages fill in after the catalogue answers, and until then
 * there is nowhere to scroll to. Gives up silently if the visitor starts moving; after three
 * seconds it acts regardless. Returns a way to cancel.
 */
export function whenReady(ready: () => boolean, act: () => void): () => void {
  let timer: ReturnType<typeof setTimeout>;
  let waited = 0;

  const cancel = () => {
    clearTimeout(timer);
    INPUTS.forEach(type => window.removeEventListener(type, cancel));
  };
  const check = () => {
    if (ready() || waited >= 3000) {
      cancel();
      act();
    } else {
      waited += 50;
      timer = setTimeout(check, 50);
    }
  };

  INPUTS.forEach(type => window.addEventListener(type, cancel, { passive: true }));
  timer = setTimeout(check);
  return cancel;
}

/** Run once at start-up. */
export function restoreScrolling(): void {
  const scroller = inject(ViewportScroller);
  let previous = '';
  let cancel = () => {};

  // Keeps section links clear of the sticky header.
  scroller.setOffset([0, 104]);

  inject(Router)
    .events.pipe(filter((event): event is Scroll => event instanceof Scroll))
    .subscribe(event => {
      const url = 'urlAfterRedirects' in event.routerEvent ? event.routerEvent.urlAfterRedirects : event.routerEvent.url;
      const target = scrollFor(previous, url, event.position, event.anchor);
      previous = url;
      cancel();

      if (target.to === 'anchor') {
        cancel = whenReady(
          () => !!document.getElementById(target.anchor),
          () => scroller.scrollToAnchor(target.anchor),
        );
      } else if (target.to === 'position') {
        cancel = whenReady(
          () => document.documentElement.scrollHeight - window.innerHeight >= target.position[1],
          () => scroller.scrollToPosition(target.position),
        );
      } else if (target.to === 'top') {
        cancel = whenReady(() => true, () => scroller.scrollToPosition([0, 0]));
      }
    });
}
