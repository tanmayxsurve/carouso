export const ICON_PATHS: Record<string, string | string[]> = {
  undo: 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo: 'm15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  down: 'M12 3v12m0 0-4-4m4 4 4-4M5 21h14',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  pen: 'M4 20h4L19 9l-4-4L4 16z',
  type: 'M4 7V4h16v3M9 20h6M12 4v16',
  image: ['M3 5h18v14H3z', 'M3 16l5-5 4 4 3-3 6 6'],
  square: 'M4 4h16v16H4z',
  circle: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  video: ['M3 6h13v12H3z', 'm16 10 5-3v10l-5-3'],
  l: 'm15 6-6 6 6 6',
  r: 'm9 6 6 6-6 6',
  chev: 'm6 9 6 6 6-6',
  up: 'M12 15V4m0 0-4 4m4-4 4 4M4 20h16',
  layers: 'm12 3 9 5-9 5-9-5zM3 13l9 5 9-5',
  lock: ['M6 11h12v9H6z', 'M8 11V8a4 4 0 0 1 8 0v3'],
  palette:
    'M12 3a9 9 0 1 0 0 18c1.7 0 2-1.2 1.3-2.2-.7-1-.2-2.3 1.2-2.3H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z',
  send: 'M5 12h14M13 6l6 6-6 6',
  copy: ['M9 9h11v11H9z', 'M5 15V4h11'],
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
};

type IconProps = {
  name: string;
  className?: string;
};

export function Icon({ name, className = 'h-4 w-4' }: IconProps) {
  const paths = ([] as string[]).concat(ICON_PATHS[name]);

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
