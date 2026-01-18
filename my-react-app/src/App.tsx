import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Briefcase,
  GraduationCap,
  User,
  ChevronDown,
  Sparkles,
} from "lucide-react";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("om");
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // TILPASS DENNE INFORMASJONEN MED DIN EGEN DATA
  const portfolio = {
    navn: "Ditt Navn",
    tittel: "Full Stack Utvikler",
    beskrivelse:
      "Passionert utvikler med erfaring innen moderne webutvikling. Spesialisert i React, Node.js og TypeScript.",
    kontakt: {
      email: "din.epost@example.com",
      github: "https://github.com/dittnavn",
      linkedin: "https://linkedin.com/in/dittnavn",
    },
    ferdigheter: [
      {
        kategori: "Frontend",
        skills: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
        color: "from-blue-500 to-cyan-500",
      },
      {
        kategori: "Backend",
        skills: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
        color: "from-green-500 to-emerald-500",
      },
      {
        kategori: "Verktøy",
        skills: ["Git", "Docker", "VS Code", "Figma"],
        color: "from-purple-500 to-pink-500",
      },
    ],
    prosjekter: [
      {
        tittel: "E-handelssystem",
        beskrivelse: "Full stack e-handelsløsning med React og Node.js",
        teknologier: ["React", "Node.js", "PostgreSQL"],
        link: "https://github.com/dittnavn/prosjekt1",
        gradient: "from-orange-500 to-red-500",
      },
      {
        tittel: "Oppgavebehandler",
        beskrivelse: "Sanntids oppgavebehandlingsapp med WebSocket",
        teknologier: ["React", "Socket.io", "MongoDB"],
        link: "https://github.com/dittnavn/prosjekt2",
        gradient: "from-blue-500 to-purple-500",
      },
      {
        tittel: "Værmeldingsapp",
        beskrivelse: "Responsiv værapp med API-integrasjon",
        teknologier: ["React", "REST API", "Tailwind"],
        link: "https://github.com/dittnavn/prosjekt3",
        gradient: "from-cyan-500 to-blue-500",
      },
    ],
    erfaring: [
      {
        stilling: "Full Stack Utvikler",
        selskap: "Tech Bedrift AS",
        periode: "2022 - Nåværende",
        beskrivelse:
          "Utvikler og vedlikeholder webapplikasjoner for kunder i ulike bransjer.",
      },
      {
        stilling: "Frontend Utvikler",
        selskap: "Digital Byrå",
        periode: "2020 - 2022",
        beskrivelse:
          "Spesialisert på å lage responsive brukergrensesnitt med React.",
      },
    ],
    utdanning: [
      {
        grad: "Bachelor i Informatikk",
        institusjon: "Universitetet",
        periode: "2017 - 2020",
      },
    ],
  };

  const sections = [
    { id: "om", label: "Om meg", icon: User },
    { id: "ferdigheter", label: "Ferdigheter", icon: Code },
    { id: "prosjekter", label: "Prosjekter", icon: Briefcase },
    { id: "erfaring", label: "Erfaring", icon: Briefcase },
    { id: "utdanning", label: "Utdanning", icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-slate-950 overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-900 to-cyan-900/20"></div>
        <div
          className="absolute w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"
          style={{
            left: `${mousePosition.x / 20}px`,
            top: `${mousePosition.y / 20}px`,
            transition: "all 0.3s ease-out",
          }}
        ></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="backdrop-blur-md bg-slate-900/30 border-b border-white/10 sticky top-0 z-50 transition-all duration-300">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <nav className="flex flex-wrap gap-2 justify-center">
              {sections.map(({ id, label, icon: Icon }, idx) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 group ${
                    activeSection === id
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-105"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 hover:scale-105"
                  }`}
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both`,
                  }}
                >
                  <Icon
                    size={18}
                    className={
                      activeSection === id
                        ? "animate-pulse"
                        : "group-hover:rotate-12 transition-transform"
                    }
                  />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl animate-pulse"></div>
              <div className="relative w-40 h-40 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-2xl animate-float">
                {portfolio.navn.charAt(0)}
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent mb-4 animate-gradient">
              {portfolio.navn}
            </h1>

            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="text-yellow-400 animate-pulse" size={24} />
              <p className="text-3xl text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-semibold">
                {portfolio.tittel}
              </p>
              <Sparkles className="text-yellow-400 animate-pulse" size={24} />
            </div>

            <div className="flex gap-4 justify-center mb-8">
              {[
                {
                  href: `mailto:${portfolio.kontakt.email}`,
                  icon: Mail,
                  delay: "0s",
                },
                { href: portfolio.kontakt.github, icon: Github, delay: "0.1s" },
                {
                  href: portfolio.kontakt.linkedin,
                  icon: Linkedin,
                  delay: "0.2s",
                },
              ].map(({ href, icon: Icon, delay }, idx) => (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-110 hover:rotate-6 group border border-white/10"
                  style={{ animation: `fadeInUp 0.5s ease-out ${delay} both` }}
                >
                  <Icon
                    className="text-purple-300 group-hover:text-white transition-colors"
                    size={28}
                  />
                </a>
              ))}
            </div>

            <ChevronDown
              className="text-purple-400 animate-bounce mx-auto"
              size={32}
            />
          </div>

          {/* Content Sections */}
          <div
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl transition-all duration-500"
            style={{
              animation: "fadeIn 0.5s ease-out",
            }}
          >
            {activeSection === "om" && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-6">
                  Om meg
                </h2>
                <p className="text-slate-300 text-xl leading-relaxed">
                  {portfolio.beskrivelse}
                </p>
              </div>
            )}

            {activeSection === "ferdigheter" && (
              <div className="space-y-8 animate-fadeIn">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-8">
                  Ferdigheter
                </h2>
                {portfolio.ferdigheter.map((gruppe, idx) => (
                  <div
                    key={idx}
                    className="space-y-4"
                    style={{
                      animation: `slideInLeft 0.5s ease-out ${idx * 0.2}s both`,
                    }}
                  >
                    <h3
                      className={`text-2xl font-semibold bg-gradient-to-r ${gruppe.color} bg-clip-text text-transparent`}
                    >
                      {gruppe.kategori}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {gruppe.skills.map((skill, i) => (
                        <span
                          key={i}
                          className={`px-6 py-3 bg-gradient-to-r ${gruppe.color} bg-opacity-20 text-white rounded-xl border border-white/20 hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-default`}
                          style={{
                            animation: `fadeInUp 0.5s ease-out ${
                              i * 0.1
                            }s both`,
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeSection === "prosjekter" && (
              <div className="space-y-8 animate-fadeIn">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-8">
                  Prosjekter
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {portfolio.prosjekter.map((prosjekt, idx) => (
                    <div
                      key={idx}
                      className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                      style={{
                        animation: `fadeInUp 0.5s ease-out ${idx * 0.15}s both`,
                      }}
                    >
                      <div
                        className={`w-full h-2 bg-gradient-to-r ${prosjekt.gradient} rounded-full mb-4`}
                      ></div>
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                        {prosjekt.tittel}
                      </h3>
                      <p className="text-slate-300 mb-4">
                        {prosjekt.beskrivelse}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {prosjekt.teknologier.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-white/10 text-purple-300 rounded-lg text-sm border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a
                        href={prosjekt.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 group/link"
                      >
                        Se prosjekt
                        <ExternalLink
                          size={16}
                          className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
                        />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "erfaring" && (
              <div className="space-y-8 animate-fadeIn">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-8">
                  Arbeidserfaring
                </h2>
                {portfolio.erfaring.map((jobb, idx) => (
                  <div
                    key={idx}
                    className="relative pl-8 pb-8 border-l-4 border-purple-500/50 hover:border-purple-500 transition-all duration-300"
                    style={{
                      animation: `slideInLeft 0.5s ease-out ${idx * 0.2}s both`,
                    }}
                  >
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {jobb.stilling}
                    </h3>
                    <p className="text-purple-300 mb-3 font-medium">
                      {jobb.selskap} | {jobb.periode}
                    </p>
                    <p className="text-slate-300 text-lg">{jobb.beskrivelse}</p>
                  </div>
                ))}
              </div>
            )}

            {activeSection === "utdanning" && (
              <div className="space-y-8 animate-fadeIn">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-8">
                  Utdanning
                </h2>
                {portfolio.utdanning.map((edu, idx) => (
                  <div
                    key={idx}
                    className="relative pl-8 border-l-4 border-cyan-500/50 hover:border-cyan-500 transition-all duration-300"
                    style={{
                      animation: `slideInLeft 0.5s ease-out ${idx * 0.2}s both`,
                    }}
                  >
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full animate-pulse"></div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {edu.grad}
                    </h3>
                    <p className="text-cyan-300 font-medium">
                      {edu.institusjon} | {edu.periode}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-slate-400 py-12 border-t border-white/10">
          <p className="text-lg">
            © 2026 {portfolio.navn}. Laget med ❤️ React og Tailwind CSS.
          </p>
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
