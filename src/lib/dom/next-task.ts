// Lets the browser handle input and paint before the next piece of work.
export function nextTask() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
}
