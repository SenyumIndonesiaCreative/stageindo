export const PlayIcon = () => (
  <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 2v16l14-8z" />
  </svg>
);
export const ArrowIcon = ({ back = false }: { back?: boolean }) => (
  <svg className="icon" viewBox="0 0 20 20" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);
export const CloseIcon = () => (
  <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);
