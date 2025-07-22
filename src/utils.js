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

// Função para formatar datas no formato "DD/MM/YYYY"
export function formatDate(dateString) {
  if (!dateString) return "";
  const [year, month, day] = dateString.split("-");
  if (!day || !month || !year) return "";
  return `${day}/${month}/${year}`;
}

// Função para formatar data e hora no formato "DD/MM/YYYY às HH:MM"
export function formatDateTime(dateTimeString) {
  if (!dateTimeString) return "";
  const [datePart, timePart] = dateTimeString.split("T");
  if (!datePart || !timePart) return dateTimeString;
  const [year, month, day] = datePart.split("-");
  return `${day}/${month}/${year} às ${timePart}`;
}
