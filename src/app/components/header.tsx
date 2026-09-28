import { FileTextIcon, GlobeIcon, MailIcon, PhoneIcon } from "lucide-react";
import type React from "react";
import { Avatar } from "@/components/avatar";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { XIcon } from "@/components/icons/x-icon";
import { Button } from "@/components/ui/button";
import type { UiStrings } from "@/data/ui-strings";
import type { IconType, ResumeData } from "@/lib/types";

// Type-safe icon mapping
const ICON_MAP: Record<
  IconType,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  globe: GlobeIcon,
  mail: MailIcon,
  phone: PhoneIcon,
  fileText: FileTextIcon,
} as const;

interface LocationLinkProps {
  location: ResumeData["location"];
  locationLink: ResumeData["locationLink"];
}

function LocationLink({ location, locationLink }: LocationLinkProps) {
  return (
    <p className="max-w-md items-center text-pretty font-mono text-xs text-foreground">
      <a
        className="inline-flex gap-x-1.5 align-baseline leading-none hover:underline"
        href={locationLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Location: ${location}`}
      >
        <GlobeIcon className="size-3" aria-hidden="true" />
        {location}
      </a>
    </p>
  );
}

interface SocialButtonProps {
  href: string;
  iconType: IconType;
  label: string;
}

function SocialButton({ href, iconType, label }: SocialButtonProps) {
  const IconComponent = ICON_MAP[iconType];

  return (
    <Button className="size-8" variant="outline" size="icon" asChild={true}>
      <a
        href={href}
        aria-label={label}
        target="_blank"
        rel="noopener noreferrer"
      >
        <IconComponent className="size-4" aria-hidden="true" />
      </a>
    </Button>
  );
}

interface ContactButtonsProps {
  contact: ResumeData["contact"];
  personalWebsiteUrl?: string;
  resumePdfUrl?: string;
  strings: UiStrings;
}

function ContactButtons({
  contact,
  personalWebsiteUrl,
  resumePdfUrl,
  strings,
}: ContactButtonsProps) {
  return (
    <ul
      className="flex list-none gap-x-1 pt-1 font-mono text-sm text-foreground/80 print:hidden"
      aria-label="Contact links"
    >
      {personalWebsiteUrl && (
        <li>
          <SocialButton
            href={personalWebsiteUrl}
            iconType="globe"
            label="Personal website"
          />
        </li>
      )}
      {contact.email && (
        <li>
          <SocialButton
            href={`mailto:${contact.email}`}
            iconType="mail"
            label="Email"
          />
        </li>
      )}
      {contact.tel && (
        <li>
          <SocialButton
            href={`tel:${contact.tel}`}
            iconType="phone"
            label="Phone"
          />
        </li>
      )}
      {contact.social.map((social) => (
        <li key={social.name}>
          <SocialButton
            href={social.url}
            iconType={social.icon}
            label={social.name}
          />
        </li>
      ))}
      {resumePdfUrl && (
        <li>
          <SocialButton
            href={resumePdfUrl}
            iconType="fileText"
            label={strings.pdfResume}
          />
        </li>
      )}
      <li>
        <Button
          className="h-8 px-2 font-mono text-xs"
          variant="outline"
          asChild={true}
        >
          <a
            href={strings.alternate.path}
            hrefLang={strings.alternate.locale}
            lang={strings.alternate.locale}
            aria-label={
              strings.alternate.locale === "en"
                ? "Switch to English"
                : "Türkçe'ye geç"
            }
          >
            {strings.alternate.label}
          </a>
        </Button>
      </li>
    </ul>
  );
}

interface PrintContactProps {
  contact: ResumeData["contact"];
  personalWebsiteUrl?: string;
}

function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/** Formats +905384120194 as +90 538 412 01 94 for readability */
function formatPhone(tel: string) {
  const match = tel
    .replace(/\s/g, "")
    .match(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return match ? `+90 ${match.slice(1).join(" ")}` : tel;
}

/**
 * Plain-text contact line for print/PDF: every link is spelled out so ATS
 * parsers and paper readers get the full URLs.
 */
function PrintContact({ contact, personalWebsiteUrl }: PrintContactProps) {
  const items = [
    contact.email && { href: `mailto:${contact.email}`, text: contact.email },
    contact.tel && {
      href: `tel:${contact.tel}`,
      text: formatPhone(contact.tel),
    },
    personalWebsiteUrl && {
      href: personalWebsiteUrl,
      text: displayUrl(personalWebsiteUrl),
    },
    ...contact.social.map((social) => ({
      href: social.url,
      text: displayUrl(social.url),
    })),
  ].filter((item): item is { href: string; text: string } => Boolean(item));

  return (
    <div className="hidden flex-wrap gap-x-2 font-mono text-sm text-foreground/80 print:flex print:text-[11px]">
      {items.map((item, index) => (
        <span key={item.href} className="inline-flex gap-x-2">
          {index > 0 && <span aria-hidden="true">/</span>}
          <a className="underline hover:text-foreground/70" href={item.href}>
            {item.text}
          </a>
        </span>
      ))}
    </div>
  );
}

interface HeaderProps {
  data: ResumeData;
  strings: UiStrings;
}

export function Header({ data, strings }: HeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex-1 space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight" id="resume-name">
          {data.name}
        </h1>
        <p className="max-w-md text-pretty font-mono text-sm text-foreground/80 print:text-[12px]">
          {data.about}
        </p>

        <LocationLink
          location={data.location}
          locationLink={data.locationLink}
        />

        <ContactButtons
          contact={data.contact}
          personalWebsiteUrl={data.personalWebsiteUrl}
          resumePdfUrl={data.resumePdfUrl}
          strings={strings}
        />

        <PrintContact
          contact={data.contact}
          personalWebsiteUrl={data.personalWebsiteUrl}
        />
      </div>

      <Avatar
        className="size-28 ring-1 ring-muted"
        src={data.avatarUrl}
        alt={`${data.name}'s profile picture`}
        fallback={data.initials}
      />
    </header>
  );
}
