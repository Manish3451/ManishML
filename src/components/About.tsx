const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text">
          About Me
        </h2>
        
        <div className="glass rounded-2xl p-8 md:p-12 animate-fade-in">
          <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-6">
            Machine Learning Engineer at Scageon Technologies with expertise in fine-tuning Vision Language Models, 
            building production-ready ML systems, and architecting scalable data pipelines.
          </p>
          
          <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-6">
            Passionate about leveraging cutting-edge deep learning techniques like LoRA/QLoRA for efficient model 
            deployment, developing RAG applications, and implementing MLOps best practices for enterprise-scale systems.
          </p>
          
          <p className="text-lg md:text-xl text-foreground/90 leading-relaxed">
            Strong foundation in transformer architectures, attention mechanisms, and modern NLP pipelines, 
            with hands-on experience deploying containerized ML services using Docker and AWS infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
