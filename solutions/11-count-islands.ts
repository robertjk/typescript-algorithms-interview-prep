// 11 ★ Count groups of horizontally/vertically connected 1s. Don't mutate the grid.
export function countIslands(grid: readonly (readonly (0 | 1)[])[]): number {
  // O(rows·cols) time and space.
  // Iterative DFS: recursion could overflow the stack on a large all-1s grid.
  // Trap: mark visited when pushing, not when popping, or cells get queued several times.
  const visited = grid.map((row) => row.map(() => false));
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ] as const;
  let islands = 0;

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === 0 || visited[r][c]) {
        continue;
      }

      islands++;
      visited[r][c] = true;
      const stack: [number, number][] = [[r, c]];

      while (stack.length > 0) {
        const [row, col] = stack.pop()!;

        for (const [dr, dc] of directions) {
          const nr = row + dr;
          const nc = col + dc;

          if (grid[nr]?.[nc] === 1 && !visited[nr][nc]) {
            visited[nr][nc] = true;
            stack.push([nr, nc]);
          }
        }
      }
    }
  }

  return islands;
}
