import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/portfolio";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((currentData) => ({
      ...currentData,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border/60 px-6 py-24 md:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-primary">
            07 / Start a conversation
          </p>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Have an interesting idea? Let’s build something meaningful.
          </h2>
          <p className="mt-6 max-w-xl leading-7 text-muted-foreground">
            I’m open to connecting with engineers, researchers, technology teams, and people
            exploring thoughtful ideas.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex w-fit max-w-full items-center gap-3 text-base font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
            >
              <Mail size={18} className="shrink-0 text-primary" aria-hidden="true" />
              <span className="break-all">{profile.email}</span>
              <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            </a>
            <p className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin size={18} className="shrink-0 text-primary" aria-hidden="true" />
              {profile.location}
            </p>
            <a
              href="tel:+9779861029223"
              className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Phone size={18} className="text-primary" aria-hidden="true" />
              +977 9861029223
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            Email fallback
          </p>
          <h3 className="mt-3 text-xl font-semibold">Prepare a message</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            This form opens a draft in your email app. Review and send it there; this website
            cannot send or confirm delivery.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                Your name
              </label>
              <Input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="border-border/70 bg-background/80"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                Email address
              </label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="border-border/70 bg-background/80"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <Textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                required
                className="resize-y border-border/70 bg-background/80"
              />
            </div>
            <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Mail size={18} aria-hidden="true" />
              Open email draft
            </Button>
            <p className="text-xs leading-5 text-muted-foreground" role="note">
              Your entries stay in this form. Nothing is sent until you review and send the draft
              from your email app.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
