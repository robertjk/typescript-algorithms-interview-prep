// 11 ★ Count groups of horizontally/vertically connected 1s. Don't mutate the grid.
//
// Solution complexity: O(n * m)
export function countIslands(grid: readonly (readonly (0 | 1)[])[]): number {
  let count = 0;
  const width = grid.length;
  const height = width > 0 ? grid[0].length : 0;
  const visited: boolean[][] = Array.from({ length: width }, () =>
    Array(height).fill(false),
  );
  const toVisit: [number, number][] = [];

  function isLand(x: number, y: number): boolean {
    return grid[x][y] === 1;
  }

  function isVisited(x: number, y: number): boolean {
    return visited[x][y];
  }

  for (let mainX = 0; mainX < width; mainX += 1) {
    for (let mainY = 0; mainY < height; mainY += 1) {
      if (!isVisited(mainX, mainY) && isLand(mainX, mainY)) {
        visited[mainX][mainY] = true;
        toVisit.push([mainX, mainY]);
        count += 1;

        while (toVisit.length > 0) {
          // Non-null assertion because of checking toVisit non-emptiness a line before
          const [currentX, currentY] = toVisit.shift()!;
          const NEIGHBORS_OFFSETS = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
          ];
          for (let [neighborOffsetX, neighborOffsetY] of NEIGHBORS_OFFSETS) {
            const neighborX = currentX + neighborOffsetX;
            const neighborY = currentY + neighborOffsetY;
            if (
              0 <= neighborX &&
              neighborX < width &&
              0 <= neighborY &&
              neighborY < height &&
              !isVisited(neighborX, neighborY) &&
              isLand(neighborX, neighborY)
            ) {
              visited[neighborX][neighborY] = true;
              toVisit.push([neighborX, neighborY]);
            }
          }
        }
      }
    }
  }

  return count;
}
