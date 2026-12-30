// True when the visitor switched on the browser's data saver. Safari and Firefox do not tell: false.
export function savesData() {
  const connection: unknown =
    "connection" in navigator ? navigator.connection : null;
  return (
    typeof connection === "object" &&
    connection !== null &&
    "saveData" in connection &&
    connection.saveData === true
  );
}
