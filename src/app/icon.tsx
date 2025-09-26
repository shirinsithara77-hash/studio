import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 32,
  height: 32,
}

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#FFDA63',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="black"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 10h.01" />
          <path d="m12 18-4-4v-3h8v3Z" />
          <path d="M18 10h.01" />
          <path d="M2 10a8 8 0 0 1 13.3-6.5 8 8 0 0 1 6.7 0A8 8 0 0 1 22 10v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8Z" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}
