import { memo } from "react";

/**
 * `createComponentGroup` wraps an object of React Components with `memo` for performance optimization
 * @param components Object containing React components to memoize
 * @returns Object with memoized versions of the input components
 * @example
 * const Sub = createComponentGroup({
 *   Header: () => <div>Header</div>,
 *   Footer: () => <div>Footer</div>
 * });
 */
export function createComponentGroup<
  G extends Record<string, React.ComponentType<any>>
>(
  components: G
): {
  [K in keyof G]: React.NamedExoticComponent<React.ComponentProps<G[K]>>;
} {
  return Object.fromEntries(
    Object.entries(components).map(([key, Component]) => [key, memo(Component)])
  ) as any;
}

export function createComponentGroupWithMain<
  M extends React.ComponentType<any>,
  G extends Record<string, React.FC<any>>
>(main: M, components: G) {
  return [memo(main), createComponentGroup(components)] as const;
}
