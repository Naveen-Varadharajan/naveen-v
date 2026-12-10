import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { profile } from "../data/profile";
import { isPlaceholder } from "../utils";
import Section from "../components/Section";
import SocialLinks from "../components/SocialLinks";

const empty = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (!v.subject.trim()) e.subject = "Enter a subject.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return setStatus("");
    if (isPlaceholder(profile.email)) {
      return setStatus("Add your real email in src/data/profile.js so this form knows where to send messages.");
    }
    const body = `${values.message}\n\nFrom: ${values.name} (${values.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message ready to send. If it doesn't, email me directly at the address on the left.");
  };

  const field = "mt-2 w-full border bg-panel px-4 py-3 text-white placeholder:text-mute/60 focus:border-lime focus:outline-none";
  const renderField = ({ name, label, type = "text", area }) => {
    const Tag = area ? "textarea" : "input";
    return (
      <div key={name}>
        <label htmlFor={name} className="text-sm font-medium">{label}</label>
        <Tag
          id={name}
          name={name}
          type={area ? undefined : type}
          rows={area ? 5 : undefined}
          value={values[name]}
          onChange={onChange}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          className={`${field} ${errors[name] ? "border-red-400" : "border-edge"}`}
        />
        {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-400">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <Section id="contact">
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">{profile.contact.heading}</h2>
          <p className="mt-5 leading-relaxed text-mute">{profile.contact.text}</p>
          <a
            href={isPlaceholder(profile.email) ? "#contact" : `mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-3 font-display text-xl hover:text-lime"
          >
            <Mail size={20} /> {profile.email}
          </a>
          <div className="mt-6"><SocialLinks withLabels /></div>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-5 md:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            {renderField({ name: "name", label: "Name" })}
            {renderField({ name: "email", label: "Email", type: "email" })}
          </div>
          {renderField({ name: "subject", label: "Subject" })}
          {renderField({ name: "message", label: "Message", area: true })}
          <button type="submit" className="btn btn-primary"><Send size={16} /> Send message</button>
          <p className="text-sm text-mute" role="status">
            {status || "This form opens your email app. A built-in form backend is planned for a future version."}
          </p>
        </form>
      </div>
    </Section>
  );
}
