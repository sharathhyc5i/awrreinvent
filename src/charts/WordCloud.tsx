
import {
  useEffect,
  useRef
} from 'react';

import cloud from 'd3-cloud';
import { select } from 'd3';

import {
  makeCloud
} from '../utils/analytics';

import type { Announcement } from '../types';

export default function WordCloud({
  items
}: {
  items: Announcement[];
}) {

  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {

    if (!ref.current) return;

    const words = makeCloud(items).map(d => ({
      text: d.text,
      size: 12 + Math.min(d.value * 3, 25)
    }));

    const width = 640;
    const height = 260;

    cloud()
      .size([width, height])
      .words(words as any)
      .padding(3)
      .rotate(() => 0)
      .font('Inter')
      .fontSize((d: any) => d.size)
      .on('end', (layout: any) => {

        const svg = select(ref.current);

        svg.selectAll('*').remove();

        svg
          .attr(
            'viewBox',
            `0 0 ${width} ${height}`
          )
          .append('g')
          .attr(
            'transform',
            `translate(${width / 2},${height / 2})`
          )
          .selectAll('text')
          .data(layout)
          .enter()
          .append('text')
          .style(
            'font-size',
            (d: any) => `${d.size}px`
          )
          .style('font-weight', 600)
          .style(
            'fill',
            (_: any, i: number) =>
              [
                '#0078D4',
                '#004578',
                '#2B88D8',
                '#24577e',
                '#3b82c4'
              ][i % 5]
          )
          .attr('text-anchor', 'middle')
          .attr(
            'transform',
            (d: any) =>
              `translate(${d.x},${d.y}) rotate(${d.rotate})`
          )
          .text((d: any) => d.text);

      })
      .start();

  }, [items]);

  return (
    <div className="w-full overflow-hidden">

      <svg
        ref={ref}
        className="h-[260px] w-full"
      />

    </div>
  );
}
