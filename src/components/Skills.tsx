const skillCategories = [
  {
    title: "Languages & Libraries",
    skills: ["Python", "NumPy", "Pandas", "Scikit-Learn", "PyTorch", "FastAPI", "Git"]
  },
  {
    title: "Machine Learning",
    skills: ["Supervised Learning", "Unsupervised Learning", "Feature Engineering", "Hyperparameter Optimization"]
  },
  {
    title: "Deep Learning & LLMs",
    skills: ["Transformers", "LoRA/QLoRA", "Prompt Engineering", "RAG", "Attention Mechanisms"]
  },
  {
    title: "MLOps & Infrastructure",
    skills: ["Docker", "AWS S3", "AWS EC2", "CI/CD Pipelines", "Model Deployment", "Monitoring"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx} 
              className="glass rounded-2xl p-8 animate-fade-in hover:border-primary/30 transition-all"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 bg-muted/50 rounded-lg text-sm font-medium text-foreground/90 border border-border hover:border-primary/50 hover:bg-primary/10 transition-all cursor-default"
                  >
                    {skill}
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

export default Skills;
