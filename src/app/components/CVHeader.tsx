import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
} from "lucide-react";

interface CVHeaderProps {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  imageUrl: string;
}

export function CVHeader({
  name,
  title,
  email,
  phone,
  location,
  linkedin,
  github,
  imageUrl,
}: CVHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 md:p-12 cv-header cv-header-bg">
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
        {/* Info */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl mb-2">{name}</h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-4">
            {title}
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm md:text-base">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 hover:text-blue-200 transition"
            >
              <Mail className="w-4 h-4" />
              <span>{email}</span>
            </a>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-3 text-sm">
            <a
              href={`https://${linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-200 transition"
            >
              <Linkedin className="w-4 h-4" />
              <span>{linkedin}</span>
            </a>
            <a
              href={`https://${github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-200 transition"
            >
              <Github className="w-4 h-4" />
              <span>{github}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}