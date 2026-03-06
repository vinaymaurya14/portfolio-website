export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "LLM & AI",
    skills: [
      "GPT-4 / Claude",
      "LLaMA / Mistral",
      "LangChain",
      "LlamaIndex",
      "LangGraph",
      "CrewAI",
      "Prompt Engineering",
      "Fine-Tuning (QLoRA/PEFT)",
      "RAG Systems",
      "Vector Databases",
    ],
  },
  {
    title: "ML & NLP",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "HuggingFace Transformers",
      "spaCy",
      "NLTK",
      "OpenCV",
      "Pandas / NumPy",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "Next.js",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "REST APIs",
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      "Docker",
      "AWS (EC2/S3/Lambda)",
      "GCP",
      "Git / GitHub",
      "CI/CD",
      "Linux",
      "Vercel",
      "Streamlit",
    ],
  },
];
