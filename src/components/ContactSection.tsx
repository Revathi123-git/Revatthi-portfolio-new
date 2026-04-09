import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const PHONE_NUMBER = "916303268572";
const EMAIL = "revathiparisarla@gmail.com";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }

    // Send via WhatsApp
    const whatsappText = encodeURIComponent(
      `Hi Revathi! I'm ${form.name} (${form.email}).\n\n${form.message}`
    );
    window.open(`https://wa.me/${PHONE_NUMBER}?text=${whatsappText}`, "_blank");

    // Also open email
    const mailSubject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:${EMAIL}?subject=${mailSubject}&body=${mailBody}`, "_blank");

    toast({ title: "Message opened in WhatsApp & Email!", description: "Thank you for reaching out." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">Contact</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h3>
          <p className="text-muted-foreground mb-10">
            Have a project in mind? Send me a message — it will reach me on both WhatsApp and Email.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-gradient glow-border rounded-xl p-8 space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Name</label>
              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="bg-secondary border-border focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="bg-secondary border-border focus:ring-primary"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
            <Textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              rows={5}
              className="bg-secondary border-border focus:ring-primary resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button type="submit" variant="hero" size="lg" className="flex-1">
              <Send className="w-4 h-4 mr-2" /> Send Message
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 pt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-primary" /> WhatsApp
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" /> Email
            </span>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
