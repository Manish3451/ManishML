import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Scageon Technologies",
    role: "Machine Learning Engineer",
    duration: "June 2025 – Sep 2025",
    location: "Bengaluru, Karnataka",
    highlights: [
      "Fine-tuned Qwen 3 VLM on 700+ images using QLoRA, achieving 65% accuracy with 80% parameter reduction",
      "Conducted cost-analysis for Veo 3 multimodal model vs open-source alternatives for enterprise deployment",
      "Built analytics pipelines and recommendation systems for OTT platform using Python and SQL"
    ]
  },
  {
    company: "PlanetSpark",
    role: "Data Analyst",
    duration: "Feb 2024 – June 2025",
    location: "Gurugram, Haryana",
    highlights: [
      "Optimized booking system via 4-week pattern analysis, achieving 30% conversion increase",
      "Architected data infrastructure improving conversion (↑3%), reducing churn (↓18%), boosting retention (↑35%)",
      "Deployed real-time Sales Dashboard tracking 3,500+ learners with 80% average assessment scores"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <div 
              key={idx} 
              className="glass rounded-2xl p-8 md:p-10 animate-slide-in hover-glow-cyan transition-all"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>
                  <div className="text-primary font-semibold">{exp.company}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {exp.duration} • {exp.location}
                  </div>
                </div>
              </div>

              <ul className="space-y-3 mt-6">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="flex gap-3 text-foreground/90">
                    <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
