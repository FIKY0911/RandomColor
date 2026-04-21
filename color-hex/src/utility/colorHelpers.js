export const generateRandom = () => {
  const hexValue = "0123456789ABCDEF";
//   Generate random hex color dengan melalui panjang array
  return `#${Array.from(
    { length: 6 },
    () => hexValue[Math.floor(Math.random() * 16)],
  ).join("")}`;
};
