export type SlideData = {
  label: string;
  tag: string;
  title: string;
  body: string;
  cta?: string;
  bg: string;
  fg: string;
  ac: string;
  big?: number;
  images?: ImageData[];
};

export type ImageData = {
  id: string;
  url: string;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius?: number;
  objectFit?: 'cover' | 'contain' | 'fill';
  alt?: string;
  replaceable?: boolean;
};

