import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "GPT-2 Implementation from Scratch",
    description: "Complete GPT-2 architecture with custom tokenization and multi-head self-attention, achieving 97%+ accuracy on spam classification.",
    tags: ["PyTorch", "Transformers", "NLP", "Transfer Learning"],
    github: "https://github.com/Manish3451/LLM-From-Scratch"
  },
  {
    title: "Multi-Document RAG Application",
    description: "Retrieval-Augmented Generation system enabling natural language querying across documents with semantic search.",
    tags: ["RAG", "ChromaDB", "OpenAI", "Streamlit"],
    github: "https://github.com/Manish3451/Multi_Doc_Rag"
  },
  {
    title: "Book Recommendation Engine",
    description: "Semantic recommendation system using Word2Vec embeddings with 90%+ accuracy, deployed as containerized microservices.",
    tags: ["Word2Vec", "FastAPI", "Docker", "Render"],
    github: "https://github.com/Manish3451/Book-Recommendation-System"
  },
  {
    title: "Seq2Seq with Bahdanau Attention",
    description: "Encoder-decoder architecture with attention mechanism achieving 95%+ accuracy with dynamic teacher forcing.",
    tags: ["PyTorch", "Attention", "Seq2Seq", "Deep Learning"],
    github: "https://github.com/Manish3451/SequenceModels"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="glass rounded-2xl p-8 animate-fade-in hover-glow-cyan transition-all group"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>

              <p className="text-foreground/80 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
