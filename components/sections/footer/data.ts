import { Mail, Phone } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/sections/_components/icons";

export const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "kenfrianeza.dev@gmail.com",
    href: "mailto:kenfrianeza.dev@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+63 976 341 3896",
    href: "tel:+639763413896",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "Ken Frianeza",
    href: "https://www.linkedin.com/in/ken-frianeza-18a598370/",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "kenfrianeza-dev",
    href: "https://github.com/kenfrianeza-dev",
  },
] as const;
