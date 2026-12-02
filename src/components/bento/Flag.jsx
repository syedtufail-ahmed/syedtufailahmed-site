const names = { SA: "Saudi Arabia", IN: "India", US: "United States" };

export default function Flag({ code }) {
  if (!names[code]) return null;
  return (
    <img
      className="bn-flag"
      src={`/img/flags/${code.toLowerCase()}.svg`}
      width="18"
      height="13.5"
      alt={names[code]}
      loading="lazy"
    />
  );
}

export const cityCodes = {
  Riyadh: "SA",
  Jeddah: "SA",
  Bengaluru: "IN",
  "New York": "US",
};
