export interface SlideProps {
  step: number;
}

export interface SlideManifestEntry {
  id: string;
  label: string;
  maxStep: number;
  component: React.FC<SlideProps>;
}
