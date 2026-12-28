export type ErrorBoundaryProps = {
  error: unknown;
  retry: () => void;
};

export type ErrorText = { title: string; text: string };
