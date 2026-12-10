import { TestBed } from '@angular/core/testing';
import { EnquiryListService } from './enquiry-list.service';

describe('EnquiryListService', () => {
  const create = () => {
    TestBed.resetTestingModule();
    return TestBed.inject(EnquiryListService);
  };
  const beaker = { code: 'BK-250', name: 'Beaker', size: '250 ml' };

  beforeEach(() => localStorage.removeItem('stien-enquiry-list'));
  afterAll(() => localStorage.removeItem('stien-enquiry-list'));

  it('adds quantity when the same code is added again', () => {
    const list = create();
    list.add(beaker, 2);
    list.add(beaker, 3);

    expect(list.items()).toEqual([{ ...beaker, quantity: 5 }]);
    expect(list.count()).toBe(1);
  });

  it('keeps quantities whole and at least one', () => {
    const list = create();
    list.add(beaker, 0);
    expect(list.items()[0].quantity).toBe(1);

    list.setQuantity('BK-250', 4.7);
    expect(list.items()[0].quantity).toBe(4);

    list.setQuantity('BK-250', Number.NaN);
    expect(list.items()[0].quantity).toBe(1);
  });

  it('removes and clears items', () => {
    const list = create();
    list.add(beaker);
    list.add({ code: 'FL-100', name: 'Flask', size: '100 ml' });

    list.remove('BK-250');
    expect(list.items().map(i => i.code)).toEqual(['FL-100']);

    list.clear();
    expect(list.count()).toBe(0);
  });

  it('keeps notes for an item across a reload', () => {
    const list = create();
    list.add(beaker);
    list.setNotes('BK-250', 'Printed logo');

    expect(create().items()[0].notes).toBe('Printed logo');
  });

  it('survives a reload', () => {
    create().add(beaker, 2);

    expect(create().items()).toEqual([{ ...beaker, quantity: 2 }]);
  });

  for (const stored of ['not json', '{"code":1}', '[{"code":"A"}]', 'null']) {
    it(`ignores unusable stored data: ${stored}`, () => {
      localStorage.setItem('stien-enquiry-list', stored);

      expect(create().items()).toEqual([]);
    });
  }
});
