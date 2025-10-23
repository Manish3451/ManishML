import { BookOpen, Clock } from "lucide-react";

const upcomingTopics = [
  {
    title: "Deep Learning Optimizers",
    category: "Deep Learning",
    readTime: "7 min read"
  },
  {
    title: "Encoder to Decoder Seq2Seq with Bahdanau Attention",
    category: "Deep Learning",
    readTime: "12 min read"
  },
  {
    title: "Building LLM from Scratch Part 1",
    category: "LLMs",
    readTime: "15 min read"
  }
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text">
          Blog
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {upcomingTopics.map((topic, idx) => (
            <div 
              key={idx}
              className="glass rounded-2xl p-8 relative overflow-hidden animate-fade-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Blur overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-muted/50 backdrop-blur-[2px]" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {topic.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-foreground/70 mb-4">
                  {topic.title}
                </h3>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{topic.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-3 glass rounded-full px-8 py-4">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <p className="text-lg font-medium text-foreground/90">
              Blog posts coming soon...
            </p>
          </div>
          
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            I'm currently working on in-depth articles about LLM fine-tuning, MLOps practices, 
            and building production ML systems. Stay tuned!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Blog;
