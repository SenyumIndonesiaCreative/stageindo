export const PlayIcon = () => (
  <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 2v16l14-8z" />
  </svg>
);
export const PauseIcon = () => (
  <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 2h4.500v16H4zM11.500 2H16v16h-4.500z" />
  </svg>
);
export const ArrowIcon = ({ back = false }: { back?: boolean }) => (
  <svg className="icon" viewBox="0 0 20 20" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M10 2l8 8-8 8-2.6-2.6L10.900 12H2V8h8.900L7.400 4.600z" />
  </svg>
);
export const CloseIcon = () => (
  <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4.600 2L10 7.400 15.400 2 18 4.600 12.600 10l5.400 5.400-2.600 2.600L10 12.600 4.600 18 2 15.400 7.400 10 2 4.600z" />
  </svg>
);
