import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { personalData } from "@/data/personal";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  twitter: Twitter,
} as const;

export default function SocialLinks() {
  return (
    <div className="flex gap-5">
      {personalData.socialLinks.map((link) => {
        const Icon = iconMap[link.icon];
        return (
          <a
            key={link.platform}
            href={link.url}
            target={link.icon === "mail" ? undefined : "_blank"}
            rel={link.icon === "mail" ? undefined : "noopener noreferrer"}
            aria-label={link.platform}
            className="text-slate-400 transition-colors hover:text-blue-600"
          >
            <Icon className="h-5 w-5" />
          </a>
        );
      })}
    </div>
  );
}
