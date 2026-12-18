export type Question = {
  id: string;
  question: string;
  marks: number;
  negativeMarks: number;
  difficulty: "EASY" | "MEDIUM" | "HARD" | string;
  subjectId?: string;
};

// Matches your backend enum — add/remove values to match Prisma schema exactly
export type TestCategory =
  | "UPSC"
  | "SSC"
  | "IBPS"
  | "RRB"
  | "PSC"
  | "NEET"
  | "TNPSC"
  | "OTHER"
  | string;

export type MockTest = {
  id: string;
  title: string;
  description: string | null;
  durationMinutes: number;
  totalMarks: number;
  thumbnailUrl: string | null;
  isPublished: boolean;
  accessMode: "FREE" | "PAID";
  price: number | null;
  createdAt: string;
  questions: Question[];
  category: TestCategory; // ← plain string, not an object
  hasAccess?: boolean;
};