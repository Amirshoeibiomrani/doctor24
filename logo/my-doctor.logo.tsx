export default function DoctorIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* سر */}
      <circle cx="12" cy="7" r="4" />

      {/* بدن */}
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />

      {/* علامت پزشکی */}
      <path d="M12 10v4" />
      <path d="M10 12h4" />
    </svg>
  );
}