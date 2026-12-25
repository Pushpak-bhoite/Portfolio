import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import { FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa6";
import { SOCIAL_MEDIA_LINKS } from "../constants";

const linkedin = SOCIAL_MEDIA_LINKS.find((l) => l.href.includes("linkedin"))?.href;
const github = SOCIAL_MEDIA_LINKS.find((l) => l.href.includes("github"))?.href;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const [isSending, setIsSending] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
        console.log('prev',prev)
        return {
            ...prev,
            [name]: value,
          }
    });
  };

  const validate = () => {
    let errors = {};
    if (!formData.name) errors.name = "Name is required";
    if (!formData.email) {
      errors.email = "Email is required  ";
    } else if (/\S=@\s.\s+/.test(formData.email)) {
      errors.email = " Email is invalid ";
    }

    if (!formData.message) errors.message = "Message is required";
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setIsSending(true);

      emailjs
        .send(
          "service_l4tndil",
          "template_4pryto6",
          formData,
          "gsXoTmzH3Yn5cXHgL"
        )
        .then((response) => {
          console.log("SUCCESS!", response.status, response.text);
          toast.success("Message  sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        })
        .catch((error) => {
          console.log(error);
          toast.error("failed to send message. Please try again later");
        })
        .finally(() => {
          setIsSending(false);
        });
    }
  };
  console.log(formData);
  const inputClass =
    "w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/30 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-stone-500";
  const labelClass = "mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300";

  return (
    <section className="container mx-auto mt-28 px-4 lg:mt-36" id="contact">
      <Toaster />
      <div className="mx-auto grid max-w-6xl gap-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-lg shadow-stone-200/50 md:grid-cols-5 md:p-10 lg:gap-16 dark:border-white/10 dark:bg-gradient-to-b dark:from-zinc-900 dark:to-zinc-950 dark:shadow-none">
        <div className="flex flex-col justify-center md:col-span-2">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-yellow-400">
            Contact
          </p>
          <h2 className="mb-4 text-4xl font-semibold tracking-tighter lg:text-5xl">
            Let's Connect
          </h2>
          <p className="mb-8 text-stone-600 dark:text-stone-400">
            Open to Python Full-stack and Generative AI roles. Have an opportunity, a project or just want to say hi? Drop a message and I'll get back to you.
          </p>
          <div className="flex flex-wrap gap-3">
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-yellow-400 hover:bg-stone-100 dark:border-white/20 dark:hover:bg-white/10">
                <FaLinkedin className="text-lg text-sky-600" /> LinkedIn
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-yellow-400 hover:bg-stone-100 dark:border-white/20 dark:hover:bg-white/10">
                <FaGithub className="text-lg" /> GitHub
              </a>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 md:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                placeholder="Your name"
                onChange={handleChange}
                className={inputClass}
              />
              {errors.name && <p className="mt-1 text-sm text-pink-700">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                placeholder="you@company.com"
                onChange={handleChange}
                className={inputClass}
              />
              {errors.email && <p className="mt-1 text-sm text-pink-700">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              placeholder="Tell me about the role or project..."
              onChange={handleChange}
              className={`${inputClass} resize-none`}
              rows={5}
            />
            {errors.message && <p className="mt-1 text-sm text-pink-700">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className={`flex w-full items-center justify-center gap-2 rounded-lg bg-yellow-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-yellow-300 ${isSending ? "cursor-not-allowed opacity-50" : ""}`}
            disabled={isSending}
          >
            {isSending ? "Sending..." : <>Send Message <FaPaperPlane /></>}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
