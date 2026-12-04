export interface BookItem {
  id: string
  title: string
  author: string
  year: string
  category: "Design" | "Systems" | "Philosophy" | "Culture"
  status: "Currently Reading" | "Finished" | "Favorite"
  rating: number // 1 to 5
  coverGradient: string
  accentColor: string
  quote: string
  summary: string
  link?: string
}

export const booksData: BookItem[] = [
  {
    id: "book-1",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    year: "2017",
    category: "Systems",
    status: "Favorite",
    rating: 5,
    coverGradient: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
    accentColor: "#38bdf8",
    quote: "A good system design is not about finding the perfect solution, but understanding the trade-offs.",
    summary: "The definitive guide to distributed data systems, replication algorithms, and consistency models."
  },
  {
    id: "book-2",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    year: "2013",
    category: "Design",
    status: "Favorite",
    rating: 5,
    coverGradient: "linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)",
    accentColor: "#f87171",
    quote: "Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well.",
    summary: "Essential principles of cognitive ergonomics, affordances, signifiers, and mental models."
  },
  {
    id: "book-3",
    title: "As Little Design as Possible",
    author: "Dieter Rams",
    year: "2009",
    category: "Design",
    status: "Finished",
    rating: 5,
    coverGradient: "linear-gradient(135deg, #475569 0%, #334155 100%)",
    accentColor: "#94a3b8",
    quote: "Good design is innovative. Good design makes a product useful. Good design is aesthetic.",
    summary: "The ten timeless principles of functional industrial minimalism by the master of Braun."
  },
  {
    id: "book-4",
    title: "The Timeless Way of Building",
    author: "Christopher Alexander",
    year: "1979",
    category: "Philosophy",
    status: "Currently Reading",
    rating: 5,
    coverGradient: "linear-gradient(135deg, #14532d 0%, #052e16 100%)",
    accentColor: "#4ade80",
    quote: "There is a central quality which is the root criterion of life and spirit in a place.",
    summary: "Explores the quality without a name and how organic architectural patterns emerge in human habitats."
  },
  {
    id: "book-5",
    title: "The Laws of Simplicity",
    author: "John Maeda",
    year: "2006",
    category: "Philosophy",
    status: "Finished",
    rating: 4,
    coverGradient: "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)",
    accentColor: "#c084fc",
    quote: "Simplicity is about subtracting the obvious and adding the meaningful.",
    summary: "Ten laws balancing simplicity and complexity in business, technology, and everyday life."
  },
  {
    id: "book-6",
    title: "The Visual Display of Quantitative Information",
    author: "Edward Tufte",
    year: "2001",
    category: "Design",
    status: "Favorite",
    rating: 5,
    coverGradient: "linear-gradient(135deg, #0369a1 0%, #075985 100%)",
    accentColor: "#38bdf8",
    quote: "Above all else, show the data.",
    summary: "The masterwork on data graphics, graphical integrity, and high-density visual communication."
  },
  {
    id: "book-7",
    title: "Designing Design",
    author: "Kenya Hara",
    year: "2007",
    category: "Culture",
    status: "Finished",
    rating: 5,
    coverGradient: "linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)",
    accentColor: "#64748b",
    quote: "White is not merely a color; it is an emptiness that invites imagination.",
    summary: "Philosophical exploration of Japanese aesthetics, emptiness, and the art direction of MUJI."
  },
  {
    id: "book-8",
    title: "Working in Public: The Making of Open Source",
    author: "Nadia Eghbal",
    year: "2020",
    category: "Systems",
    status: "Finished",
    rating: 4,
    coverGradient: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
    accentColor: "#fbbf24",
    quote: "Software is the infrastructure of modern society, maintained by voluntary communities.",
    summary: "Anthology on the human dynamics, digital commons, and economics of modern open-source software."
  }
]
