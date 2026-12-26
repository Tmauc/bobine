export function timecode(seconds: number) {
  const tenths = Math.round(seconds * 10);
  return (
    String(Math.floor(tenths / 600)) +
    ":" +
    String(Math.floor(tenths / 10) % 60).padStart(2, "0") +
    (tenths % 10 ? "," + String(tenths % 10) : "")
  );
}
