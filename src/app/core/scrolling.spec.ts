import { fakeAsync, tick } from '@angular/core/testing';
import { scrollFor, whenReady } from './scrolling';

describe('scrollFor', () => {
  it('goes to the top of a new page', () => {
    expect(scrollFor('/', '/catalogue', null, null)).toEqual({ to: 'top' });
  });

  it('stays put when only the filters or search change', () => {
    expect(scrollFor('/catalogue', '/catalogue?family=a', null, null)).toEqual({ to: 'keep' });
    expect(scrollFor('/catalogue?family=a', '/catalogue', null, null)).toEqual({ to: 'keep' });
  });

  it('goes to the top when the current page is chosen again', () => {
    expect(scrollFor('/', '/', null, null)).toEqual({ to: 'top' });
  });

  it('goes to a linked section', () => {
    expect(scrollFor('/catalogue', '/#about', null, 'about')).toEqual({ to: 'anchor', anchor: 'about' });
  });

  it('returns to where the visitor was on Back', () => {
    expect(scrollFor('/catalogue/f1', '/catalogue', [0, 900], null)).toEqual({ to: 'position', position: [0, 900] });
  });
});

describe('whenReady', () => {
  const setup = () => {
    const state = { ready: false, acted: 0 };
    const cancel = whenReady(() => state.ready, () => state.acted++);
    return { state, cancel };
  };

  it('waits for content that arrives late', fakeAsync(() => {
    const { state } = setup();
    tick(400);
    expect(state.acted).toBe(0);

    state.ready = true;
    tick(100);

    expect(state.acted).toBe(1);
  }));

  it('acts anyway if the content never arrives', fakeAsync(() => {
    const { state } = setup();
    tick(5000);

    expect(state.acted).toBe(1);
  }));

  it('does nothing once the visitor starts moving', fakeAsync(() => {
    const { state } = setup();
    window.dispatchEvent(new Event('wheel'));
    state.ready = true;
    tick(5000);

    expect(state.acted).toBe(0);
  }));

  it('does nothing when cancelled by a newer navigation', fakeAsync(() => {
    const { state, cancel } = setup();
    cancel();
    state.ready = true;
    tick(5000);

    expect(state.acted).toBe(0);
  }));
});
