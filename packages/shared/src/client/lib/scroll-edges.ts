// Which sides of a sideways list have more to show. A pixel is left out, because sizes are rounded.
export const scrollEdges = (offset: number, visible: number, total: number) => ({
  left: offset > 1,
  right: offset + visible < total - 1,
});
