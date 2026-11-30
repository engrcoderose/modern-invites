export default function Bow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 130" fill="none" aria-hidden="true">
      <path d="M98 57C62 7 7 10 17 47c8 28 57 27 81 10Zm4 0c36-50 91-47 81-10-8 28-57 27-81 10Z" fill="currentColor" />
      <path d="M92 61c-6 18-17 34-38 49l23-2 6 15c16-23 21-40 19-61m6-1c6 18 17 34 38 49l-23-2-6 15c-16-23-21-40-19-61" fill="currentColor" />
      <path d="m31 37 56 18m82-18-56 18" stroke="#fff0f5" strokeWidth="3" strokeLinecap="round" />
      <rect x="87" y="43" width="26" height="28" rx="10" fill="currentColor" stroke="#fff0f5" strokeWidth="2" />
    </svg>
  );
}
