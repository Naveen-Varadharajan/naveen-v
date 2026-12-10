import { isPlaceholder } from "../utils";

export default function ExtLink({ href, children, className = "", ...rest }) {
  if (isPlaceholder(href)) {
    return (
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        aria-disabled="true"
        title="Placeholder: add your real link in src/data"
        className={`${className} cursor-not-allowed opacity-50`}
        {...rest}
      >
        {children}
      </a>
    );
  }
  const external = !href.startsWith("mailto:");
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
