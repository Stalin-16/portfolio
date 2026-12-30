import { PROFILE } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import { useClock } from "../hooks/useClock";
import Magnetic from "./ui/Magnetic";
import SplitText from "./ui/SplitText";
import Reveal from "./ui/Reveal";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./ui/Icons";
import "../styles/contact.css";

const YEAR = new Date().getFullYear();

const LINKS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, Icon: MailIcon },
  { label: "LinkedIn", value: "in/stalinb", href: PROFILE.linkedin, Icon: LinkedInIcon, external: true },
  { label: "GitHub", value: "@Stalin-16", href: PROFILE.github, Icon: GitHubIcon, external: true },
  { label: "Phone", value: PROFILE.phone, href: PROFILE.phoneHref, Icon: PhoneIcon },
];

export default function Contact({ copied, onCopy, onNavigate }) {
  const titleRef = useReveal();
  const time = useClock();

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact__wrap">
        <div className="contact__top mono">
          <span>
            <span className="contact__idx">05</span> Contact
          </span>
          <span className="contact__open">
            <i aria-hidden="true" /> Open to new roles · {PROFILE.workLocations}
          </span>
        </div>

        <h2 ref={titleRef} id="contact-title" className="contact__title">
          <span className="contact__line">
            <SplitText text="Let's build" />
          </span>
          <span className="contact__line contact__line--indent">
            <SplitText text="*something*" offset={2} />
          </span>
          <span className="contact__line">
            <SplitText text="reliable." offset={3} />
          </span>
        </h2>

        <div className="contact__grid">
          <Reveal className="contact__intro">
            <p className="contact__lede">{PROFILE.lookingFor}</p>
            <Magnetic strength={0.18}>
              <button
                type="button"
                className={`contact__copy ${copied ? "is-copied" : ""}`}
                onClick={onCopy}
                data-cursor={copied ? "Copied" : "Copy"}
              >
                <span className="contact__copy-label mono">
                  {copied ? "✓ Copied to clipboard" : "Click to copy email"}
                </span>
                <span className="contact__copy-email">{PROFILE.email}</span>
              </button>
            </Magnetic>
          </Reveal>

          <ul className="contact__links">
            {LINKS.map(({ label, value, href, external, ...link }, i) => {
              const Icon = link.Icon;
              return (
              <Reveal as="li" key={label} delay={i * 70}>
                <a
                  href={href}
                  className="clink"
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className="clink__icon">
                    <Icon width={18} height={18} />
                  </span>
                  <span className="clink__label">{label}</span>
                  <span className="clink__value mono">{value}</span>
                  <span className="clink__arrow">
                    <ArrowIcon dir="ne" width={22} height={22} />
                  </span>
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </Reveal>
              );
            })}
          </ul>
        </div>

        <footer className="contact__foot mono">
          <span>
            © {YEAR} {PROFILE.firstName} {PROFILE.lastName} · {PROFILE.role}
          </span>
          <span>
            {PROFILE.location} {time && <>· {time} IST</>}
          </span>
          <a
            href="#top"
            className="contact__totop"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("top");
            }}
          >
            Back to top <ArrowIcon dir="up" width={14} height={14} />
          </a>
        </footer>
      </div>
    </section>
  );
}
