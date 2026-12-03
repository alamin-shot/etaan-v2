export type ErrorBoundaryProps = {
  error: unknown;
  retry: () => void;
};
