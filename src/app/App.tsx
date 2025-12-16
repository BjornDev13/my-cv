import React from "react";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Download } from "lucide-react";
import { CVHeader } from "./components/CVHeader";
import { CVSection } from "./components/CVSection";
import { SkillBadge } from "./components/SkillBadge";
import { ExperienceItem } from "./components/ExperienceItem";
import { ProjectCard } from "./components/ProjectCard";
import { EducationItem } from "./components/EducationItem";

export default function App() {
  const cvRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: cvRef,
    documentTitle: "CV_Joiner_Vargas",
  });

  const skills = {
    frontend: [
      "React",
      "React Native",
      "TypeScript",
      "Next.js",
      "Material Ui",
      "JavaScript",
      "HTML/CSS",
      "Redux",
      "React Query",
      "Zustand",
      "Styled Component",
      "SOLID",
    ],
    tools: [
      "Git",
      "Webpack",
      "Vite",
      "Figma",
      "Expo.js",
      "SDk Integration",
      "Jira",
      "CI/CD",
    ],
    backend: ["Node.js", "REST APIs", "GraphQL", "Express.js"],
  };

  const experiences = [
    {
      title: "Semi-Senior Frontend",
      company: "Grupo Venemergencia",
      period: "2023 - Presente",
      location: "Caracas, Venezuela",
      achievements: [
        "Lideré la arquitectura y desarrollo de interfaces de usuario para un SSO el cual conecta mas de 5 aplicativos",
        "Implementé sistema de geolocalización elaborado en next.js el cual permite obtener la ubicación exacta de una persona",
        "Optimicé el rendimiento de aplicaciones web, mejorando tiempo de carga",
        "He colaborado en la optimización de aplicaciones móviles de atenciones médicas elaboradas en React Native",
        "Fui el encargado de la arquitectura y desarrollo de interfaces de usuario para el sistema de accidentes viales.",
        "Lideré la arquitectura, integracion y desarrollo de la app mobile para eventos de venemergencia",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Grupo AKR",
      period: "2021 - 2023",
      location: "Miranda, Venezuela",
      achievements: [
        "Desarrollé aplicaciones web responsive y accesibles utilizando React, TypeScript y style components",
        "Implementé soluciones de gestión para la comunicacion de marketplaces a través de APIS",
        "Creé componentes reutilizables documentados par el desarrollo de sitios e-commerce",
        "Integré APIs RESTful de Mercado Libre, Odoo y Woocommerce con React Query para optimizar el fetching de datos",
      ],
    },
    {
      title: "Junior Frontend",
      company: "Ministerio de Salud",
      period: "2018 - 2021",
      location: "Caracas, Venezuela",
      achievements: [
        "Mi rol en el Ministerio Popular para la Salud fue como desarrollador full stack Jr",
        "Participando en el desarrollo del SUIS (Sistema Unico Integrado de Salud) y en el desarrollo de un app movile para el registro de pacientrs con covid.",
        "Desarrolle paginas para el control de pacientes con COVID-19 en colaboración del Instituto Nacional de Higiene 'Rafael Rangel'",
        "Desarrolle aplicaciones mobile en react native para el control de pasajeros con posibles sintomas de COVID-19",
      ],
    },
  ];

  const projects = [
    {
      name: "SSO System",
      description:
        "Plataforma completa de SSO integrado la suit de GRupo Venemergencia",
      technologies: [
        "React",
        "TypeScript",
        "Next.js",
        "Material UI",
        "Redux",
      ],
      link: "#",
    },
    {
      name: "Sistema de gestions de laboratorios para el Instituto Nacional de Higiene 'Rafael Rangel'",
      description:
        "Plataforma Completa para la gestion de Laboratorios",
      technologies: [
        "Next.js",
        "TypeScript",
        "Zustan",
        "Style Components",
      ],
      link: "#",
    },
    {
      name: "Autos Venemergecia",
      description:
        "Dashboard interactivo para visualización de datos en tiempo real para el control de autos accidentados y la flota de Venemergencia",
      technologies: ["React", "charts.js", "Redux", "Next.js"],
      link: "#",
    },
    {
      name: "Eventos Venemergencia",
      description:
        "Plataforma para la gestion de eventos realizados en la empresa",
      technologies: [
        "React",
        "React Native",
        "Express.js",
        "Mongo",
        "Redis",
      ],
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto p-6 md:p-8 lg:p-12">
        {/* CV Container */}
        <div
          ref={cvRef}
          className="bg-white rounded-lg shadow-2xl overflow-hidden cv-container"
        >
          {/* Header */}
          <CVHeader
            name="Joiner Vargas"
            title="Senior Front-End"
            email="joiner.vargas@email.com"
            phone="+58 424-143-34-96"
            location="Caracas, Venezuela"
            linkedin="www.linkedin.com/in/joiner-vargas-46709216b"
            github="https://github.com/BjornDev13"
            imageUrl="https://instagram.fccs8-1.fna.fbcdn.net/v/t51.2885-19/513721755_18510394699044305_777113346547195240_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fccs8-1.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QEuZyF4-S-q88_p6bbYi8mKyID1lXYjqF0OOtFHE6kks2R_YlPB53qj2k43Iyu_vtk&_nc_ohc=GMncLkmFL0oQ7kNvwHH8XL7&_nc_gid=FSFgkWuxv0IiQhX3-SHPEA&edm=AP4sbd4BAAAA&ccb=7-5&oh=00_Afn4eIJsbBYTEn50hg_WkJvkRkyBssSlq-7y3OB_eMWUNA&oe=69472B3A&_nc_sid=7a9f4b"
          />

          <div className="p-8 md:p-12">
            {/* Professional Summary */}
            <CVSection title="Resumen Profesional">
              <p className="text-slate-700 leading-relaxed">
                Desarrollador Frontend Senior con más de 4 años
                de experiencia especializado en React,
                TypeScript y tecnologías web modernas.
                Apasionado por crear interfaces de usuario
                excepcionales, accesibles y de alto rendimiento.
                Experiencia comprobada en liderar proyectos
                frontend, implementar sistemas de diseño
                escalables y optimizar aplicaciones web para una
                experiencia de usuario óptima. Comprometido con
                las mejores prácticas, código limpio y la
                mentoría de equipos de desarrollo.
              </p>
            </CVSection>

            {/* Experience */}
            <CVSection title="Experiencia Laboral">
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <ExperienceItem key={index} {...exp} />
                ))}
              </div>
            </CVSection>

            {/* Skills */}
            <CVSection title="Habilidades Técnicas">
              <div className="space-y-4">
                <div>
                  <h4 className="text-slate-600 mb-2">
                    Frontend & UI
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.frontend.map((skill, index) => (
                      <SkillBadge key={index} skill={skill} />
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-slate-600 mb-2">
                    Herramientas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.tools.map((skill, index) => (
                      <SkillBadge key={index} skill={skill} />
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-slate-600 mb-2">
                    Backend & APIs
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.backend.map((skill, index) => (
                      <SkillBadge key={index} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>
            </CVSection>

            {/* Projects */}
            <CVSection title="Proyectos Destacados">
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </div>
            </CVSection>

            {/* Education */}
            <CVSection title="Educación">
              <div className="space-y-6">
                <EducationItem
                  degree="TSU Informatica"
                  institution="IUTA"
                  period="2017 - 2019"
                  details=""
                />
              </div>
            </CVSection>

            {/* Languages & Certifications */}
            <CVSection title="Idiomas & Certificaciones">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-slate-700 mb-2">
                    Idiomas
                  </h4>
                  <ul className="space-y-1 text-slate-600">
                    <li>• Español - Nativo</li>
                    <li>• Inglés - Basico (A1)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-slate-700 mb-2">
                    Certificaciones
                  </h4>
                  <ul className="space-y-1 text-slate-600">
                    <li>• React Avanzado</li>
                    <li>• JavaScript Avanzado</li>
                    <li>• Fundamentos en Docker</li>
                  </ul>
                </div>
              </div>
            </CVSection>
          </div>
        </div>
      </div>
    </div>
  );
}