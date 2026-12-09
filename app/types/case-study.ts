export type CaseStudy = {
  slug: string;
  name: string;
  tag: string | null;
  blurb: string | null;
  summary: string | null;
  started: string | null;
  discovered: string | null;
  did: string | null;
  went: string | null;
  nextStep: string | null;
  technical: string | null;
  imageUrl: string | null;
  projectUrl: string | null;
};

// The parts of a case study written in each language.
export type CaseStudyText = Omit<CaseStudy, 'slug' | 'imageUrl' | 'projectUrl'>;
