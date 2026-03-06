export interface Project {
  title: string;
  description: string;
  tags: string[];
  category: string;
  github?: string;
  demo?: string;
}

export const categories = [
  "All",
  "Fine-Tuning",
  "AI Content",
  "RAG",
  "Agents",
] as const;

export type Category = (typeof categories)[number];

export const projects: Project[] = [
  {
    title: "LLM Fine-Tuning Pipeline",
    description:
      "End-to-end pipeline for fine-tuning open-source LLMs (LLaMA, Mistral) using QLoRA and PEFT. Includes dataset curation, training, evaluation, and deployment on HuggingFace.",
    tags: ["LLaMA", "QLoRA", "PEFT", "HuggingFace", "Python"],
    category: "Fine-Tuning",
    github: "#",
  },
  {
    title: "Domain-Specific Chatbot (Fine-Tuned)",
    description:
      "Fine-tuned GPT-3.5 on proprietary customer support data to build a domain-specific chatbot with 40% improved accuracy over base model responses.",
    tags: ["OpenAI", "Fine-Tuning", "FastAPI", "React"],
    category: "Fine-Tuning",
    github: "#",
  },
  {
    title: "AI Content Generator",
    description:
      "Multi-format content generation platform powered by LLMs. Generates blog posts, social media captions, ad copy, and email templates with customizable tone and style.",
    tags: ["GPT-4", "LangChain", "Next.js", "Tailwind"],
    category: "AI Content",
    github: "#",
    demo: "#",
  },
  {
    title: "AI Blog Writer with SEO",
    description:
      "Automated blog writing tool that generates SEO-optimized long-form articles with keyword research, outline generation, and structured content output.",
    tags: ["OpenAI", "Serper API", "Python", "Streamlit"],
    category: "AI Content",
    github: "#",
  },
  {
    title: "AI Humanizer & Rewriter",
    description:
      "Tool that rewrites AI-generated text to sound more natural and human-like, bypassing AI detection while preserving meaning and context.",
    tags: ["LLM", "NLP", "FastAPI", "Next.js"],
    category: "AI Content",
    github: "#",
    demo: "#",
  },
  {
    title: "RAG Document Q&A System",
    description:
      "Retrieval-Augmented Generation system for querying large document collections. Uses vector embeddings, FAISS indexing, and contextual chunk retrieval.",
    tags: ["LangChain", "FAISS", "OpenAI", "ChromaDB"],
    category: "RAG",
    github: "#",
  },
  {
    title: "Multi-Source RAG Pipeline",
    description:
      "Advanced RAG pipeline that ingests PDFs, web pages, and databases. Features hybrid search (semantic + keyword), re-ranking, and citation tracking.",
    tags: ["LlamaIndex", "Pinecone", "Python", "Redis"],
    category: "RAG",
    github: "#",
  },
  {
    title: "Autonomous Research Agent",
    description:
      "Multi-step AI agent that autonomously researches topics using web search, summarizes findings, and produces structured reports with source citations.",
    tags: ["CrewAI", "LangGraph", "Tavily", "Python"],
    category: "Agents",
    github: "#",
  },
  {
    title: "Multi-Agent Workflow System",
    description:
      "Orchestration framework for coordinating multiple AI agents to complete complex tasks — planning, execution, review, and iterative refinement.",
    tags: ["LangGraph", "AutoGen", "FastAPI", "Docker"],
    category: "Agents",
    github: "#",
  },
  {
    title: "Code Review Agent",
    description:
      "AI-powered code review agent that analyzes pull requests, identifies bugs, suggests improvements, and enforces coding standards automatically.",
    tags: ["GPT-4", "GitHub API", "Python", "AST"],
    category: "Agents",
    github: "#",
  },
];
