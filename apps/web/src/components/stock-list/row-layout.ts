// The rows share the list's columns, so a long price moves every row the same.
// A narrow list has no room for the small chart. With large text, the price goes under the name.
export const LIST_LAYOUT =
  'grid grid-cols-stock-row-narrow gap-x-3 @phone:grid-cols-stock-row @max-tight:grid-cols-stock-row-tight';

export const ROW_LAYOUT =
  'col-span-full grid grid-cols-subgrid items-center border-b border-line py-2.5 pr-3 pl-4 lg:pl-5';
