'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Briefcase,
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  Terminal,
  Database,
  Palette,
  Cloud,
  Award
} from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    frontend: [
      { name: 'React', level: 'Básico' },
      { name: 'Next.js', level: 'Básico' },
      { name: 'TypeScript', level: 'Básico' },
      { name: 'Tailwind CSS', level: 'Básico' },
      { name: 'JavaScript', level: 'Intermedio' },
      { name: 'HTML/CSS', level: 'Avanzado' },
      { name: 'Vue js', level: 'intermedio' },
      { name: 'BootStrap', level: 'Intermedio' }
    ],
    backend: [
      { name: 'Node.js', level: 'Básico' },
      { name: 'Laravel', level: 'Intermedio' },
      { name: 'REST APIs', level: 'Básico' }
    ],
    database: [
      { name: 'PostgreSQL', level: 'Intermedio' },
      { name: 'SQL Server', level: 'Intermedio' },
      { name: 'Supabase', level: 'Básico' },
      { name: 'MySQL', level: 'Intermedio' }
    ],
    tools: [
      { name: 'Git & GitHub', level: 'intermedio' },
      { name: 'Docker', level: 'Básico' },
      { name: 'Vercel', level: 'Básico' },
      { name: 'VS Code', level: 'Intermedio' }
    ],
    language: [
      { name: 'PHP', level: 'Intermedio' },
      { name: 'C#', level: 'Intermedio' },
      { name: 'Visual Basic', level: 'Intermedio' },
      { name: 'Java', level: 'Básico' },
      { name: 'ASP.NET', level: 'Intermedio' },
      { name: 'C, C++', level: 'Básico' },
      { name: 'Kotlin', level: 'Básico' }
    ]
  };

  const projects = [
    {
      title: 'Citas Médicas',
      description: 'Sistema de gestión de citas médicas con recordatorios y notificaciones.',
      image: 'https://res.cloudinary.com/dxdwbjm8o/image/upload/v1762819840/cita_aqfcm8.png',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS','Supabase'],
      github: 'https://github.com/CarlosFrankOre/medical-appointments',
      demo: 'https://medical-appointments-brown.vercel.app/',
      role: 'Desarrollador Full-Stack'
    },
    {
      title: 'AMUSNOR',
      description: 'Gestión de riesgos de la municipalidades que conforman la asociación.',
      image: 'https://res.cloudinary.com/dxdwbjm8o/image/upload/v1762819948/amusnor_sh9vgl.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      role: 'Desarrollador Full-Stack'
    },
    {
      title: 'Sitio Web Radio Sumpul',
      description: 'Desarrollo estático de sitio web para radio sumpul.',
      image: 'https://res.cloudinary.com/dxdwbjm8o/image/upload/v1762819915/radio_o0benj.png',
      technologies: ['HTML', 'JavaScript', 'CSS'],
      role: 'Desarrollador Full-Stack'
    }
  ];

  const experience = [
    {
      title: 'Docente Hora Clase UMOAR',
      company: 'Universidad Monseñor Oscar Arnulfo Romero.',
      period: '2019 - Presente',
      description: 'Materias impartidas:Desarrollo Web, Programación de Sistemas, Base de Datos I y II, Redes I, Administración de Centro de Computo.'
    },
    {
      title: 'Docente Hora Clase UNAB',
      company: 'Universidad Dr. Andres Bello Chalatenango.',
      period: '2012 - 2013',
      description: 'Materias: Ingeniería de Software, Programación Aplicada II, Informática, Software Utilitarios.'
    },
    {
      title: 'Docente Hora Clase ITCHA',
      company: 'Instituto Tecnológico de Chalatenango.',
      period: '2012 - 2013',
      description: 'Materias: Programación I, II y III, Tecnologías de Internet, Base de Datos, Construcción de Aplicaciones con ASP.NET, Redes I y II, otras.'
    },
    {
      title: 'Instructor Cursos INSAFORP',
      company: 'Instituto Salvadoreño de Formación Profesional.',
      period: '2010 - 2023',
      description: 'Cursos: Creación de Sitios Web, Lenguaje de Programación Nivel I y II, Visual Basic, Microsoft Excel Basíco, Intermedio y Avanzado, otros.'
    },
    {
      title: 'Desarrollador Junior',
      company: 'Instituto Tecnológico de Chalatenango.',
      period: '2007 - 2009',
      description: 'Programador en proyecto de Investigación para AMUSNOR.'
    }
  ];

  const education = [
    {
      degree: 'Licenciatura en Ciencias de la Computación',
      institution: 'Universidad Monseñor Oscar Arnulfo Romero',
      year: '2007 - 2011',
      description: 'Enfoque en desarrollo de software y arquitectura de sistemas.'
    },
    {
      degree: 'Formación Pedagógica para Profesionales',
      institution: 'Universidad Dr. Andrés Bello, Chalatenango',
      year: '2014-2015',
      description: 'Formación pedagógica para obtener escalafón nivel 1 del Ministerio de Educación.'
    },
    {
      degree: 'Full-Stack Jr',
      institution: 'Kódigo',
      year: '2025',
      description: 'Certificación completa en desarrollo web full-stack jr, incluyendo frameworks modernos y mejores prácticas.'
    },
    {
      degree: 'Técnico en Ingeniería en Computación',
      institution: 'Instituto Tecnológico de Chalatenango',
      year: '2005-2006',
      description: 'Enfoque en desarrollo de software y administración de sistemas.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Code2 className="h-6 w-6 text-slate-900 dark:text-white" />
              <span className="font-bold text-xl text-slate-900 dark:text-white">Portafolio</span>
            </div>

            <div className="hidden md:flex space-x-8">
              {['Inicio', 'Sobre Mí', 'Habilidades', 'Proyectos', 'Experiencia', 'Contacto'].map((item, index) => {
                const sectionId = ['home', 'about', 'skills', 'projects', 'experience', 'contact'][index];
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId)}
                    className={`text-sm font-medium transition-colors hover:text-slate-900 dark:hover:text-white ${
                      activeSection === sectionId
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <button
              className="md:hidden text-slate-900 dark:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="px-4 py-4 space-y-3">
              {['Inicio', 'Sobre Mí', 'Habilidades', 'Proyectos', 'Experiencia', 'Contacto'].map((item, index) => {
                const sectionId = ['home', 'about', 'skills', 'projects', 'experience', 'contact'][index];
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId)}
                    className="block w-full text-left text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium"
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
        <div className="max-w-7xl w-full mx-auto">
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-600 dark:text-slate-400">Disponible para proyectos</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-5xl font-bold text-slate-900 dark:text-white">
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">Carlos Orellana</span>
            </h1>

            {/* Personal photo: replace /profile.jpg in public/ with your image or update the src */}
            <div className="flex justify-center mt-6">
              <img
                src="https://res.cloudinary.com/dxdwbjm8o/image/upload/v1762828831/perfil_w99t2k.jpg"
                alt="Carlos Orellana"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700 ring-4 ring-white dark:ring-slate-900 shadow-xl transform hover:scale-105 transition-transform"
              />
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-4xl font-bold text-slate-900 dark:text-white mt-6">cafadev</h2>

            <p className="text-2xl sm:text-3xl text-slate-600 dark:text-slate-400 font-medium">
              Desarrollador Full-Stack Jr y Docente Universitario
            </p>

            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Especializado en crear experiencias web con React, Next.js y tecnologías modernas.
              Transformo ideas en productos digitales escalables y de alto rendimiento.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 min-w-[200px] group"
              >
                Ver mis Proyectos
                <ChevronDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="min-w-[200px] dark:border-white dark:text-white hover:bg-blue-200 dark:hover:bg-blue-700 "
              >
                Contactar
              </Button>
            </div>

            <div className="flex justify-center space-x-6 pt-8">
              <a
                href="https://github.com/CarlosFrankOre"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/carlos-orellana/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:itchacf@gmail.com"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Sobre Mí</h2>
            <div className="w-20 h-1 bg-slate-900 dark:bg-white mx-auto"></div>
          </div>

          <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
            <p>
              Soy un apasionado por la tecnología, con experiencia en docencia universitaria superior, principalmente en el área de programación y bases de datos.
            </p>

            <p>
              He participado en el desarrollo de proyectos de desarrollo de software, uno en entorno escritorio y otro web (actualmente).
            </p>

            <p>
              Cuando no estoy programando, me gusta mantenerme actualizado con las últimas tendencias en desarrollo web,
              practicar y compartir conocimientos con la comunidad de educativa.
            </p>
          </div>
        </div>
      </section>

  <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Habilidades y Tecnologías</h2>
            <div className="w-20 h-1 bg-slate-900 dark:bg-white mx-auto"></div>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Herramientas y tecnologías con las que trabajo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <Palette className="h-6 w-6 text-slate-900 dark:text-white" />
                  </div>
                  <CardTitle>Frontend</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {skills.frontend.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{skill.name}</span>
                    <Badge variant="secondary" className="text-xs px-2 py-0.5 rounded-full bg-slate-300 dark:bg-blue-900 text-slate-900 dark:text-white">{skill.level}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <Terminal className="h-6 w-6 text-slate-900 dark:text-white" />
                  </div>
                  <CardTitle>Backend</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {skills.backend.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{skill.name}</span>
                    <Badge variant="secondary" className="text-xs px-2 py-0.5 rounded-full bg-slate-300 dark:bg-blue-900 text-slate-900 dark:text-white">{skill.level}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <Database className="h-6 w-6 text-slate-900 dark:text-white" />
                  </div>
                  <CardTitle>Bases de Datos</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {skills.database.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{skill.name}</span>
                    <Badge variant="secondary" className="text-xs px-2 py-0.5 rounded-full bg-slate-300 dark:bg-blue-900 text-slate-900 dark:text-white">{skill.level}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <Cloud className="h-6 w-6 text-slate-900 dark:text-white" />
                  </div>
                  <CardTitle>Herramientas</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {skills.tools.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{skill.name}</span>
                    <Badge variant="secondary" className="text-xs px-2 py-0.5 rounded-full bg-slate-300 dark:bg-blue-900 text-slate-900 dark:text-white">{skill.level}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <Code2 className="h-6 w-6 text-slate-900 dark:text-white" />
                  </div>
                  <CardTitle>Lenguajes</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {skills.language.map((skill) => (
                  <div key={skill.name} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{skill.name}</span>
                    <Badge variant="secondary" className="text-xs px-2 py-0.5 rounded-full bg-slate-300 dark:bg-blue-900 text-slate-900 dark:text-white">{skill.level}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="projects" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Proyectos Destacados</h2>
            <div className="w-20 h-1 bg-slate-900 dark:bg-white mx-auto"></div>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Una selección de mis trabajos más recientes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge className="bg-white/90 text-slate-900 hover:bg-white">
                      {project.role}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-slate-600 dark:text-white">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs text-slate-700 dark:text-white dark:border-white dark:bg-blue-900">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 hover:bg-slate-200"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Código
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-slate-900 hover:bg-slate-600 text-white"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

  <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Experiencia y Educación</h2>
            <div className="w-20 h-1 bg-slate-900 dark:bg-white mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  <Briefcase className="h-6 w-6 text-slate-900 dark:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Experiencia Laboral</h3>
              </div>

              {experience.map((exp, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{exp.title}</CardTitle>
                        <CardDescription className="text-sm font-medium mt-1 dark:text-white">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="text-xs whitespace-nowrap dark:text-white dark:border-white dark:bg-blue-900">
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-slate-900 dark:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Educación y Certificaciones</h3>
              </div>

              {education.map((edu, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{edu.degree}</CardTitle>
                        <CardDescription className="text-sm font-medium mt-1 dark:text-white">
                          {edu.institution}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="text-xs dark:text-white dark:border-white dark:bg-blue-900">
                        {edu.year}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {edu.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 dark:bg-slate-950 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full">
              <Award className="h-4 w-4" />
              <span className="text-sm">Conectemos</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold">¿Interesado en trabajar juntos?</h2>

            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Siempre estoy abierto a discutir nuevos proyectos, ideas creativas u oportunidades para formar parte de tu equipo.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-slate-900 hover:bg-slate-200 min-w-[200px]"
                asChild
              >
                <a href="mailto:itchacf@gmail.com">
                  <Mail className="h-5 w-5 mr-2" />
                  Enviar Email
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-blue-700 min-w-[200px]"
                asChild
              >
                <a href="https://www.linkedin.com/in/carlos-orellana/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5 mr-2" />
                  LinkedIn
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-blue-700 min-w-[200px]"
                asChild
              >
                <a href="https://github.com/CarlosFrankOre" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5 mr-2" />
                  GitHub
                </a>
              </Button>
            </div>

            <Separator className="my-12 bg-white/20" />

            <div className="text-center text-sm text-slate-400">
              <p>&copy; {new Date().getFullYear()} Carlos Orellana. Todos los derechos reservados.</p>
              <p className="mt-2">Diseñado y desarrollado con React, Next.js y Tailwind CSS</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
