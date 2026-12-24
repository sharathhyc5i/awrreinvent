
import type { Announcement } from '../types';

export const countBy = (
  items: Announcement[],
  key: 'category' | 'status'
) => {

  return Object.entries(

    items.reduce<Record<string, number>>(
      (a, x) => {

        a[x[key]] = (a[x[key]] || 0) + 1;

        return a;

      },
      {}
    )

  )
    .map(([name, value]) => ({
      name,
      value
    }))
    .sort((a, b) => b.value - a.value);

};

export const topThemes = (
  items: Announcement[]
) => countBy(items, 'category');

export const makeCloud = (
  items: Announcement[]
) => {

  const stop = new Set([

    'amazon',
    'aws',
    'new',
    'support',
    'announced',
    'announces',
    'day',
    'and',
    'for',
    'the',
    'with',
    'from',
    'into',
    'now',
    'all',
    'other',
    'capabilities',
    'launches',
    'service'

  ]);

  const counts: Record<string, number> = {};

  items.forEach(a => {

    const words = (
      a.title +
      ' ' +
      a.category +
      ' ' +
      a.description
    )
      .toLowerCase()
      .match(/[a-z][a-z0-9-]{2,}/g);

    words?.forEach(w => {

      if (!stop.has(w)) {

        counts[w] = (counts[w] || 0) + 1;

      }

    });

  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 55)
    .map(([text, value]) => ({
      text,
      value
    }));

};
