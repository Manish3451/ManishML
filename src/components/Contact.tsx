import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text">
          Get In Touch
        </h2>

        <div className="glass rounded-2xl p-8 md:p-12 animate-fade-in">
          <p className="text-xl text-center text-foreground/90 mb-12">
            Interested in collaborating or discussing ML opportunities? I'd love to hear from you!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center text-center">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <a 
                href="mailto:manishmandal192@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                manishmandal192@gmail.com
              </a>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <a 
                href="tel:+917982908215"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                +91 7982908215
              </a>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-muted-foreground">
                India
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 hover-glow-cyan"
              onClick={() => window.location.href = 'mailto:manishmandal192@gmail.com'}
            >
              Send Message
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
