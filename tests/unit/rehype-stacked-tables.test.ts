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

  it('repeats a colspan header label across the columns it spans', () => {
    const table = element('table', [
      element('thead', [
        element('tr', [
          element('th', [text('Project')]),
          element('th', [text('Counts')], { colSpan: 2 }),
        ]),
      ]),
      element('tbody', [
        element('tr', [
          element('td', [text('Handy')]),
          element('td', [text('42')]),
          element('td', [text('7')]),
        ]),
      ]),
    ]);
    rehypeStackedTableLabels()(table);

    expect(cellsOf(table).map((cell) => cell.properties?.dataLabel)).toEqual([
      'Project',
      'Counts',
      'Counts',
    ]);
  });

  it('combines labels from multiple header rows', () => {
    const table = element('table', [
      element('thead', [
        element('tr', [
          element('th', [text('Project')]),
          element('th', [text('Counts')], { colSpan: 2 }),
        ]),
        element('tr', [
          element('th', [text('')]),
          element('th', [text('Stars')]),
          element('th', [text('Forks')]),
        ]),
      ]),
      element('tbody', [
        element('tr', [
          element('td', [text('Handy')]),
          element('td', [text('42')]),
          element('td', [text('7')]),
        ]),
      ]),
    ]);
    rehypeStackedTableLabels()(table);

    expect(cellsOf(table).map((cell) => cell.properties?.dataLabel)).toEqual([
      'Project',
      'Counts / Stars',
      'Counts / Forks',
    ]);
    const headerRows = table.children?.[0].children ?? [];
    expect(headerRows.every((row) => row.properties?.role === 'row')).toBe(true);
    expect(
      headerRows.every((row) =>
        (row.children ?? []).every((th) => th.properties?.role === 'columnheader')
      )
    ).toBe(true);
  });

  it('carries rowspan header labels into later header rows', () => {
    const table = element('table', [
      element('thead', [
        element('tr', [
          element('th', [text('Project')], { rowSpan: 2 }),
          element('th', [text('Counts')], { colSpan: 2 }),
        ]),
        element('tr', [element('th', [text('Stars')]), element('th', [text('Licence')])]),
      ]),
      element('tbody', [
        element('tr', [
          element('td', [text('Handy')]),
          element('td', [text('41,975')]),
          element('td', [text('MIT')]),
        ]),
      ]),
    ]);
    rehypeStackedTableLabels()(table);

    expect(cellsOf(table).map((cell) => cell.properties?.dataLabel)).toEqual([
      'Project',
      'Counts / Stars',
      'Counts / Licence',
    ]);
  });

  it('consumes header columns for a body colspan', () => {
    const table = makeTable(['Project', 'Stars', 'Licence'], [['Handy', 'MIT']]);
    const bodyRow = table.children?.[1].children?.[0];
    if (!bodyRow?.children?.[0]) throw new Error('expected a body cell');
    bodyRow.children[0].properties = { colSpan: 2 };
    rehypeStackedTableLabels()(table);

    expect(cellsOf(table).map((cell) => cell.properties?.dataLabel)).toEqual([
      'Project / Stars',
      'Licence',
    ]);
  });

  it('keeps an empty header label in its column', () => {
    const table = makeTable(['', 'Stars', 'Licence'], [['Handy', '41,975', 'MIT']]);
    rehypeStackedTableLabels()(table);

    const [project, stars, licence] = cellsOf(table);
    expect(project.properties?.dataLabel).toBeUndefined();
    expect(stars.properties?.dataLabel).toBe('Stars');
    expect(licence.properties?.dataLabel).toBe('Licence');
  });

  it('does not leak a rowspan carry across short header rows', () => {
    const table = element('table', [
      element('thead', [
        element('tr', [
          element('th', [text('Project')], { rowSpan: 3 }),
          element('th', [text('Counts')]),
          element('th', [text('Site')]),
        ]),
        element('tr', [element('th', [text('Stars')])]),
        element('tr', [element('th', [text('Licence')])]),
      ]),
      element('tbody', [
        element('tr', [
          element('td', [text('Handy')]),
          element('td', [text('41,975')]),
          element('td', [text('handy.computer')]),
        ]),
      ]),
    ]);
    rehypeStackedTableLabels()(table);

    expect(cellsOf(table).map((cell) => cell.properties?.dataLabel)).toEqual([
      'Project',
      'Counts / Stars / Licence',
      'Site',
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
