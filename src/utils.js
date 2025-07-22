export function getColorForString(str) {
  const colors = [
    { bg: "#e0f2fe", text: "#0c4a6e" },
    { bg: "#dcfce7", text: "#166534" },
    { bg: "#fee2e2", text: "#991b1b" },
    { bg: "#fef3c7", text: "#92400e" },
    { bg: "#f3e8ff", text: "#6b21a8" },
    { bg: "#ede9fe", text: "#5b21b6" },
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash % colors.length);
  return colors[index];
}
