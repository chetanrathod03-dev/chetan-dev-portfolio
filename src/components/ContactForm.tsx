import { useState } from "react";
import { motion } from "framer-motion";
import { submitContactForm } from "../services/supabaseClient";

interface ContactFormProps {
  onSuccess?: () => void;
}

export function ContactForm({ onSuccess }: ContactFormProps) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    setError("");
    setLoading(true);

    try {

      if (!formData.name || !formData.email || !formData.message) {
        throw new Error("Please fill in all fields");
      }

      await submitContactForm(formData);

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        message: "",
      });

      onSuccess?.();

      // Auto hide success message
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);

    } catch (err) {

      const message =
        err instanceof Error ? err.message : "Failed to send message";

      setError(message);

      // Auto hide error message
      setTimeout(() => {
        setError("");
      }, 5000);

    } finally {
      setLoading(false);
    }
  };

  return (

<motion.form
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
viewport={{ once: true }}
onSubmit={handleSubmit}
className="space-y-5"
>

{/* Success Message */}
{submitted && (
<motion.div
initial={{ opacity: 0, y: -10 }}
animate={{ opacity: 1, y: 0 }}
className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg"
>
Thank you! Your message has been sent successfully.
</motion.div>
)}

{/* Error Message */}
{error && (
<motion.div
initial={{ opacity: 0, y: -10 }}
animate={{ opacity: 1, y: 0 }}
className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
>
{error}
</motion.div>
)}

{/* Name */}
<div>
<label className="block text-sm font-medium mb-2">
Name
</label>

<input
type="text"
name="name"
value={formData.name}
onChange={handleChange}
placeholder="Your Name"
disabled={loading}
className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition text-white"
/>

</div>

{/* Email */}
<div>
<label className="block text-sm font-medium mb-2">
Email
</label>

<input
type="email"
name="email"
value={formData.email}
onChange={handleChange}
placeholder="your.email@example.com"
disabled={loading}
className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition text-white"
/>

</div>

{/* Message */}
<div>
<label className="block text-sm font-medium mb-2">
Message
</label>

<textarea
name="message"
value={formData.message}
onChange={handleChange}
rows={4}
placeholder="Tell me about your project or opportunity..."
disabled={loading}
className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition resize-none text-white"
/>

</div>

{/* Submit Button */}
<motion.button
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
type="submit"
disabled={loading}
className="w-full px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
>

{loading ? "Sending..." : "Send Message"}

</motion.button>

</motion.form>

  );
}