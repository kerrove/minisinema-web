interface FilmStripProps {
  children?: React.ReactNode;
  className?: string;
  label?: string;
}

export function FilmStrip({ children, className = "", label }: FilmStripProps) {
  return (
    <div className={`film-strip ${className}`.trim()} aria-label={label}>
      <span className="film-strip__perforation" aria-hidden="true" />
      {children && <div className="film-strip__content">{children}</div>}
      <span className="film-strip__perforation" aria-hidden="true" />
    </div>
  );
}
