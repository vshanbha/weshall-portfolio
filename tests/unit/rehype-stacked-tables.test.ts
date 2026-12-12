import { describe, expect, it } from 'vitest';
import { rehypeStackedTableLabels, type HastNode } from '../../src/lib/rehype-stacked-tables';

const text = (value: string): HastNode => ({ type: 'text', value });

const element = (
  tagName: string,
  children: HastNode[] = [],
  properties: Record<string, unknown> = {}
): HastNode => ({ type: 'element', tagName, properties, children });

function makeTable(headers: string[], rows: string[][], whitespace = false): HastNode {
  const head = element('thead', [
    element(
      'tr',
      headers.map((h) => element('th', [text(h)]))
    ),
  ]);
  const bodyRows = rows.map((cells) => {
    const children: HastNode[] = [];
    for (const cell of cells) {
      if (whitespace && children.length) children.push(text(' '));
      children.push(element('td', [text(cell)]));
    }
    return element('tr', children);
  });
  return element('table', [head, element('tbody', bodyRows)]);
}

const cellsOf = (table: HastNode) =>
  (table.children?.[1].children?.[0].children ?? []).filter((cell) => cell.tagName === 'td');

describe('rehypeStackedTableLabels', () => {
  it('labels and marks tables with more than two columns', () => {
    const table = makeTable(['Project', 'Stars', 'Licence'], [['Handy', '41,975', 'MIT']]);
    rehypeStackedTableLabels()(table);

    expect(table.properties).toMatchObject({ role: 'table', className: ['stacked-table'] });
    expect(table.children?.[0].properties).toEqual({ role: 'rowgroup' });
    expect(table.children?.[1].properties).toEqual({ role: 'rowgroup' });
    expect(table.children?.[0].children?.[0].properties).toEqual({ role: 'row' });
    expect(table.children?.[0].children?.[0].children?.[0].properties).toEqual({
      role: 'columnheader',
    });
    expect(cellsOf(table).map((cell) => cell.properties?.dataLabel)).toEqual([
      'Project',
      'Stars',
      'Licence',
    ]);
    expect(cellsOf(table).every((cell) => cell.properties?.role === 'cell')).toBe(true);
  });

  it('leaves two-column tables untouched', () => {
    const table = makeTable(['Model', 'Latency'], [['glm-5.3-flash', '1.9s']]);
    rehypeStackedTableLabels()(table);

    expect(table.properties).toEqual({});
    expect(cellsOf(table).every((cell) => cell.properties?.dataLabel === undefined)).toBe(true);
  });

  it('skips cells whose column header is empty', () => {
    const table = makeTable(['', 'Hex', 'Wispr Flow'], [['Audio', 'on-device', 'cloud']]);
    rehypeStackedTableLabels()(table);

    const [rowLabel, ...rest] = cellsOf(table);
    expect(rowLabel.properties).toEqual({ role: 'cell' });
    expect(rest.map((cell) => cell.properties?.dataLabel)).toEqual(['Hex', 'Wispr Flow']);
  });

  it('does not shift labels when whitespace nodes sit between cells', () => {
    const table = makeTable(
      ['Project', 'Stars', 'Contributors', 'Open issues'],
      [['Handy', '41,975', '196', '167']],
      true
    );
    rehypeStackedTableLabels()(table);

    expect(cellsOf(table).map((cell) => cell.properties?.dataLabel)).toEqual([
      'Project',
      'Stars',
      'Contributors',
      'Open issues',
    ]);
  });

  it('is idempotent and preserves existing classes', () => {
    const table = makeTable(['A', 'B', 'C'], [['1', '2', '3']]);
    table.properties = { className: ['custom'] };
    const run = rehypeStackedTableLabels();
    run(table);
    run(table);

    expect(table.properties?.className).toEqual(['custom', 'stacked-table']);
  });
});
