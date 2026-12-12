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
      // `null` marks an unfilled column. An empty header label is still a
      // real cell and must occupy its column when later rows are placed.
      const grid: Array<Array<string | null>> = headerRows.map(() => Array(columnCount).fill(null));
      const carried: Array<{ label: string; rowsLeft: number } | undefined> =
        Array(columnCount).fill(undefined);
      headerCellsByRow.forEach((cells, rowIndex) => {
        // Fill every carried column, then consume one row of each carry even
        // when this header row has fewer cells than the grid (short rows in
        // hand-written HTML must not leak a label into a later row).
        for (let column = 0; column < columnCount; column += 1) {
          const carriedCell = carried[column];
          if (carriedCell) grid[rowIndex][column] = carriedCell.label;
        }
        for (let column = 0; column < columnCount; column += 1) {
          const carriedCell = carried[column];
          if (!carriedCell) continue;
          carriedCell.rowsLeft -= 1;
          if (carriedCell.rowsLeft === 0) carried[column] = undefined;
        }
        let column = 0;
        for (const cell of cells) {
          while (column < columnCount && grid[rowIndex][column] !== null) column += 1;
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
        Array.from(
          new Set(grid.map((row) => row[index]).filter((value): value is string => Boolean(value)))
        ).join(' / ')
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
            // actual <td> elements or the labels shift by a column. A body
            // colspan (hand-written HTML; GFM never emits one) consumes the
            // matching header columns and joins their labels.
            let column = 0;
            for (const cell of (row.children ?? []).filter((child) => child.tagName === 'td')) {
              const colSpan = span(cell, 'colSpan');
              const labels = Array.from(
                new Set(headers.slice(column, column + colSpan).filter(Boolean))
              ).join(' / ');
              cell.properties = {
                ...cell.properties,
                role: 'cell',
                ...(labels ? { dataLabel: labels } : {}),
              };
              column += colSpan;
            }
          }
        }
      }
    }
    for (const child of node.children ?? []) walk(child);
  };

  return (tree: HastNode) => walk(tree);
}
