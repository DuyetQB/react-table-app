
export function makeRowId<T extends { id?: string | number }>(row: T, index: number) {
  return row.id ?? index;
}
