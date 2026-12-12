/**
 * Structural subset of a hast tree. The plugin only reads tag names, text and
 * properties, so it needs no dependency on the full hast types.
 */
export interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

/**
 * GFM scorecards with more than two columns crush into unreadable columns at
 * phone widths. Copy each column's header onto its cells as `data-label`, then
 * the stylesheet can render every row as a labelled card on small screens.
 * Two-column tables are left alone; this only adds attributes and roles. The
 * desktop table keeps its native semantics; at phone widths the card CSS
 * changes `display`, so explicit roles keep those semantics intact.
 */
export function rehypeStackedTableLabels() {
  const toText = (node: HastNode): string =>
    node.type === 'text' ? String(node.value ?? '') : (node.children ?? []).map(toText).join('');

  const label = (node: HastNode) => toText(node).replace(/\s+/g, ' ').trim();

  const walk = (node: HastNode) => {
    if (node.tagName === 'table') {
      const head = (node.children ?? []).find((child) => child.tagName === 'thead');
      const headerRows = (head?.children ?? []).filter((child) => child.tagName === 'tr');

      // Expand each header row over a column grid, honouring colspan and
      // carrying rowspan labels into later rows. Combine the rows so a column
      // labelled twice gets both labels on its cells.
      const span = (cell: HastNode, key: 'colSpan' | 'rowSpan') => {
        const value = cell.properties?.[key] ?? cell.properties?.[key.toLowerCase()];
        const count = Number(value);
        return Number.isFinite(count) && count > 1 ? count : 1;
      };
      const headerCellsByRow = headerRows.map((row) =>
        (row.children ?? []).filter((child) => child.tagName === 'th')
      );
      const columnCount = headerCellsByRow.reduce(
        (max, cells) =>
          Math.max(
            max,
            cells.reduce((sum, cell) => sum + span(cell, 'colSpan'), 0)
          ),
        0
      );
      const grid: string[][] = headerRows.map(() => Array(columnCount).fill(''));
      const carried: Array<{ label: string; rowsLeft: number } | undefined> =
        Array(columnCount).fill(undefined);
      headerCellsByRow.forEach((cells, rowIndex) => {
        let column = 0;
        for (const cell of cells) {
          while (column < columnCount && carried[column]) {
            grid[rowIndex][column] = carried[column]!.label;
            carried[column]!.rowsLeft -= 1;
            if (carried[column]!.rowsLeft === 0) carried[column] = undefined;
            column += 1;
          }
          if (column >= columnCount) break;
          const text = label(cell);
          const colSpan = span(cell, 'colSpan');
          const rowSpan = span(cell, 'rowSpan');
          for (let offset = 0; offset < colSpan && column + offset < columnCount; offset += 1) {
            grid[rowIndex][column + offset] = text;
            if (rowSpan > 1) {
              carried[column + offset] = { label: text, rowsLeft: rowSpan - 1 };
            }
          }
          column += colSpan;
        }
      });
      const headers = Array.from({ length: columnCount }, (_, index) =>
        Array.from(new Set(grid.map((row) => row[index]).filter(Boolean))).join(' / ')
      );
      const headerCells = headerCellsByRow.flat();

      if (headers.length > 2) {
        const existing = node.properties?.className;
        const classes = Array.isArray(existing) ? existing : [];
        node.properties = {
          ...node.properties,
          role: 'table',
          className: classes.includes('stacked-table') ? classes : [...classes, 'stacked-table'],
        };
        // The mobile card CSS changes `display`, which drops implicit table
        // roles. Pin them explicitly so the structure survives for AT.
        if (head) head.properties = { ...head.properties, role: 'rowgroup' };
        for (const row of headerRows) {
          row.properties = { ...row.properties, role: 'row' };
        }
        for (const th of headerCells) {
          th.properties = { ...th.properties, role: 'columnheader' };
        }
        for (const section of node.children ?? []) {
          if (section.tagName !== 'tbody') continue;
          section.properties = { ...section.properties, role: 'rowgroup' };
          for (const row of section.children ?? []) {
            if (row.tagName !== 'tr') continue;
            row.properties = { ...row.properties, role: 'row' };
            // Whitespace text nodes can sit between cells; index only the
            // actual <td> elements or the labels shift by a column.
            (row.children ?? [])
              .filter((cell) => cell.tagName === 'td')
              .forEach((cell, index) => {
                cell.properties = {
                  ...cell.properties,
                  role: 'cell',
                  ...(headers[index] ? { dataLabel: headers[index] } : {}),
                };
              });
          }
        }
      }
    }
    for (const child of node.children ?? []) walk(child);
  };

  return (tree: HastNode) => walk(tree);
}
