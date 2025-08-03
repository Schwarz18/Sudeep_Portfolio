"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Award,
  MapPin,
  Calendar,
  Code,
  Cloud,
  Database,
  Brain,
  Server,
  Menu,
  X,
  ArrowDown,
  MousePointer,
  Sparkles,
} from "lucide-react"

const TypewriterText = ({ texts }: { texts: string[] }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const fullText = texts[currentTextIndex]

        if (isDeleting) {
          setCurrentText(fullText.substring(0, currentText.length - 1))
        } else {
          setCurrentText(fullText.substring(0, currentText.length + 1))
        }

        if (!isDeleting && currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1500)
        } else if (isDeleting && currentText === "") {
          setIsDeleting(false)
          setCurrentTextIndex((prev) => (prev + 1) % texts.length)
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentTextIndex, texts])

  return (
    <span className="text-blue-400">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = scrollPx / winHeightPx
      setScrollProgress(scrolled)
    }

    window.addEventListener("scroll", updateScrollProgress)
    return () => window.removeEventListener("scroll", updateScrollProgress)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-50">
      <div
        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
        style={{ width: `${scrollProgress * 100}%` }}
      />
    </div>
  )
}

const AnimatedSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      } ${className}`}
    >
      {children}
    </div>
  )
}

const FloatingParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-blue-400/20 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${10 + Math.random() * 20}s`,
          }}
        />
      ))}
    </div>
  )
}

const InteractiveCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div
      className={`relative overflow-hidden transition-all duration-300 ${isHovered ? "scale-105" : ""} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered && (
        <div
          className="absolute pointer-events-none"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
        </div>
      )}
      {children}
    </div>
  )
}

const SkillCard = ({
  name,
  icon: Icon,
  delay,
  color,
}: {
  name: string
  icon: any
  delay: number
  color: string
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  return (
    <InteractiveCard>
      <Card
        ref={ref}
        className={`p-6 sm:p-8 bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-${color}-500/20 ${
          isVisible ? "animate-in fade-in slide-in-from-bottom duration-1000" : "opacity-0"
        }`}
        style={{ animationDelay: `${delay}ms` }}
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`p-4 bg-${color}-500/20 rounded-2xl`}>
            <Icon className={`h-12 w-12 text-${color}-400`} />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-white">{name}</h3>
          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full bg-${color}-400 animate-pulse`}
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </div>
        </div>
      </Card>
    </InteractiveCard>
  )
}

const ProjectCard = ({
  title,
  description,
  link,
  tech,
  index,
}: {
  title: string
  description: string
  link: string
  tech: string[]
  index: number
}) => (
  <AnimatedSection className={`delay-${index * 200}`}>
    <InteractiveCard>
      <Card className="group bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 h-full">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start gap-4">
            <CardTitle className="text-lg sm:text-xl text-white group-hover:text-blue-400 transition-colors leading-tight">
              {title}
            </CardTitle>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-blue-400 transition-all duration-300 flex-shrink-0 p-2 hover:scale-110"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <CardDescription className="mb-4 text-sm sm:text-base leading-relaxed text-white/80">
            {description}
          </CardDescription>
          <div className="flex flex-wrap gap-2">
            {tech.map((t, i) => (
              <Badge
                key={t}
                variant="secondary"
                className="text-xs bg-blue-500/20 text-blue-300 border-blue-500/30 hover:bg-blue-500/30 transition-colors"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {t}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </InteractiveCard>
  </AnimatedSection>
)

const ExperienceItem = ({
  title,
  company,
  duration,
  location,
  description,
  index,
}: {
  title: string
  company: string
  duration: string
  location: string
  description: string
  index: number
}) => (
  <AnimatedSection className={`delay-${index * 300}`}>
    <div className="relative pl-6 sm:pl-8 pb-8 border-l-2 border-blue-400/30 last:border-l-0">
      <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full animate-pulse shadow-lg shadow-blue-500/50"></div>
      <InteractiveCard>
        <div className="bg-white/5 backdrop-blur-md p-4 sm:p-6 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/20">
          <h3 className="text-lg sm:text-xl font-semibold text-blue-400 mb-1">{title}</h3>
          <p className="text-base sm:text-lg font-medium text-white mb-2">{company}</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-white/60 mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {duration}
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {location}
            </div>
          </div>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">{description}</p>
        </div>
      </InteractiveCard>
    </div>
  </AnimatedSection>
)

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const skills = [
    { name: "HTML/CSS", icon: Code, delay: 200, color: "orange" },
    { name: "JavaScript", icon: Code, delay: 400, color: "yellow" },
    { name: "ASP.NET Core", icon: Server, delay: 600, color: "purple" },
    { name: "AWS", icon: Cloud, delay: 800, color: "blue" },
    { name: "Machine Learning", icon: Brain, delay: 1000, color: "green" },
    { name: "Database", icon: Database, delay: 1200, color: "red" },
  ]

  const projects = [
    {
      title: "Serverless Web Application (AWS)",
      description:
        "A scalable serverless web application built using AWS services including Lambda, API Gateway, and DynamoDB for optimal performance and cost efficiency.",
      link: "https://github.com/Schwarz18/Serverless-web-App",
      tech: ["AWS Lambda", "API Gateway", "DynamoDB", "JavaScript"],
    },
    {
      title: "E-Commerce Platform (.NET)",
      description:
        "A comprehensive microservices-based e-commerce platform built with .NET Core, featuring user authentication, product management, and payment processing.",
      link: "https://github.com/Schwarz18/ECommerce_web",
      tech: ["ASP.NET Core", "Microservices", "SQL Server", "Docker"],
    },
    {
      title: "Car Price Prediction (ML)",
      description:
        "Machine learning model for predicting car prices using various features like brand, model, year, and mileage with high accuracy using regression algorithms.",
      link: "https://github.com/Schwarz18/Car-Price-Prediction",
      tech: ["Python", "Scikit-learn", "Pandas", "Machine Learning"],
    },
  ]

  const experiences = [
    {
      title: "Programmer Analyst Trainee",
      company: "Cognizant",
      duration: "March 2025 - June 2025",
      location: "India",
      description:
        "Gained hands-on experience in ASP.NET Core development, working on enterprise-level web applications. Developed RESTful APIs, implemented authentication systems, and worked with Entity Framework for database operations. Collaborated with cross-functional teams on software development lifecycle and agile methodologies.",
    },
    {
      title: "AWS Simulation Project",
      company: "Remote Project",
      duration: "October 2024",
      location: "Remote",
      description:
        "Completed an intensive AWS simulation project focusing on cloud architecture, serverless computing, and infrastructure management using various AWS services including Lambda, EC2, S3, and RDS.",
    },
  ]

  const navItems = ["About", "Skills", "Projects", "Experience", "Certifications", "Contact"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-x-hidden">
      <ScrollProgress />
      <FloatingParticles />

      {/* Custom Cursor */}
      <div
        className="fixed w-6 h-6 bg-blue-400/30 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-150"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: "scale(1)",
        }}
      />

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%239C92AC' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Fixed Navbar */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-40 border-b border-white/10">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-blue-400 animate-pulse" />
              Sudeep H M
            </h1>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-6 xl:space-x-8">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-white/80 hover:text-white transition-all duration-300 font-medium text-sm xl:text-base hover:scale-110 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-white/20 animate-in slide-in-from-top duration-300">
              <div className="flex flex-col space-y-3 pt-4">
                {navItems.map((item, index) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-white/80 hover:text-white transition-colors font-medium text-left py-2 hover:pl-2 duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="mb-8">
                <div className="inline-block p-4 bg-white/5 backdrop-blur-md rounded-full border border-white/10 mb-6">
                  <MousePointer className="h-12 w-12 text-blue-400 animate-bounce" />
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 animate-in fade-in slide-in-from-bottom duration-1000">
                  Hi, I'm{" "}
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Sudeep
                  </span>
                </h1>
                <div className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 sm:mb-8 h-10 sm:h-12">
                  <TypewriterText texts={["Full-Stack Developer", "AWS Cloud Enthusiast", ".NET Developer"]} />
                </div>
                <p className="text-lg sm:text-xl text-white/80 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
                  Computer Science graduate passionate about building scalable web applications and cloud solutions
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 px-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-700">
                  <Button
                    onClick={() => scrollToSection("projects")}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 h-12 px-8 text-base font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    View My Work
                  </Button>
                  <Button
                    onClick={() => scrollToSection("contact")}
                    variant="outline"
                    size="lg"
                    className="border-white/30 text-white hover:bg-white/10 h-12 px-8 text-base font-medium hover:scale-105 transition-all duration-300"
                  >
                    Get In Touch
                  </Button>
                </div>
              </div>
            </AnimatedSection>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <ArrowDown className="h-6 w-6 text-white/60" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 px-4 relative">
        <div className="container mx-auto">
          <AnimatedSection>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-white">
                About{" "}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Me</span>
              </h2>
              <InteractiveCard>
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
                  <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                    I'm a Computer Science Engineering graduate from{" "}
                    <span className="text-blue-400 font-semibold">NMIT, Bengaluru</span>, with a passion for full-stack
                    development and cloud technologies. My expertise spans across .NET development, AWS cloud services,
                    and machine learning. I enjoy building scalable applications that solve real-world problems and am
                    always eager to learn new technologies and take on challenging projects that push the boundaries of
                    what's possible.
                  </p>
                </div>
              </InteractiveCard>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 sm:py-20 px-4 relative">
        <div className="container mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 text-white">
              My{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Skills</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 max-w-6xl mx-auto">
            {skills.map((skill, index) => (
              <SkillCard key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 sm:py-20 px-4 relative">
        <div className="container mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 text-white">
              Featured{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 sm:py-20 px-4 relative">
        <div className="container mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 text-white">
              My{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
          </AnimatedSection>
          <div className="max-w-4xl mx-auto">
            {experiences.map((experience, index) => (
              <ExperienceItem key={index} {...experience} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-16 sm:py-20 px-4 relative">
        <div className="container mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 text-white">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Certifications
              </span>
            </h2>
          </AnimatedSection>
          <div className="max-w-2xl mx-auto">
            <AnimatedSection>
              <InteractiveCard>
                <Card className="p-6 sm:p-8 bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-4 flex-1">
                      <div className="p-3 bg-yellow-500/20 rounded-lg">
                        <Award className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-400 animate-pulse" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">
                          AWS Academy Cloud Foundations
                        </h3>
                        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                          Comprehensive foundation in AWS cloud services and architecture
                        </p>
                      </div>
                    </div>
                    <a
                      href="https://www.credly.com/badges/15c13bbd-f02c-4588-a013-6c6a7d9e5f07/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-all duration-300 p-2 flex-shrink-0 hover:scale-110"
                    >
                      <ExternalLink className="h-6 w-6" />
                    </a>
                  </div>
                </Card>
              </InteractiveCard>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 px-4 relative">
        <div className="container mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 text-white">
              Get In{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Touch</span>
            </h2>
          </AnimatedSection>
          <div className="max-w-2xl mx-auto text-center">
            <AnimatedSection>
              <InteractiveCard>
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20">
                  <p className="text-base sm:text-lg text-white/90 mb-8 sm:mb-12 leading-relaxed">
                    I'm always open to discussing new opportunities, exciting projects, or collaborating on innovative
                    solutions. As a recent graduate with hands-on experience in full-stack development, I'm eager to
                    contribute to meaningful projects. Let's connect and create something amazing together!
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mb-8 sm:mb-12">
                    <a
                      href="mailto:sudeephm774@gmail.com"
                      className="flex items-center gap-3 text-white/90 hover:text-white transition-all duration-300 p-3 hover:scale-110 bg-white/5 rounded-lg hover:bg-white/10"
                    >
                      <Mail className="h-6 w-6" />
                      <span className="text-base sm:text-lg">sudeephm774@gmail.com</span>
                    </a>
                  </div>
                  <div className="flex justify-center gap-4 sm:gap-6">
                    <a
                      href="https://github.com/Schwarz18"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 sm:p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/30"
                    >
                      <Github className="h-6 w-6 text-white" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/sudeep-h-m/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 sm:p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/30"
                    >
                      <Linkedin className="h-6 w-6 text-white" />
                    </a>
                  </div>
                </div>
              </InteractiveCard>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-md text-white py-8 sm:py-12 px-4 border-t border-white/10">
        <div className="container mx-auto text-center">
          <AnimatedSection>
            <p className="text-white/60 mb-4 text-sm sm:text-base">© 2025 Sudeep H M. Crafted with ❤️ and lots of ☕</p>
            <div className="flex justify-center gap-4 sm:gap-6">
              <a
                href="https://github.com/Schwarz18"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-all duration-300 p-2 hover:scale-110"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sudeep-h-m/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-all duration-300 p-2 hover:scale-110"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:sudeephm774@gmail.com"
                className="text-white/60 hover:text-white transition-all duration-300 p-2 hover:scale-110"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </footer>
    </div>
  )
}
