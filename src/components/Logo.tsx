// 6つのbitが集まったロゴ
export default function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <g fill="currentColor">
        <rect x="6" y="6" width="6" height="6" rx="1" />
        <rect x="13" y="6" width="6" height="6" rx="1" />
        <rect x="6" y="13" width="6" height="6" rx="1" />
        <rect x="20" y="13" width="6" height="6" rx="1" />
        <rect x="13" y="20" width="6" height="6" rx="1" />
        <rect x="20" y="20" width="6" height="6" rx="1" />
      </g>
    </svg>
  )
}
