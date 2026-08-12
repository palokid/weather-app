export default function getDayShort(time: string) {
  return new Date(time).toLocaleDateString("en-US", {
    weekday: "short",
  });
}
