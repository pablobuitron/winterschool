import React, { useState } from 'react';
import { Home, Menu, X } from 'lucide-react';

interface Member {
  name: string;
  affiliation: string;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => {
    // Detectar hash al cargar la página
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  });

  /* ---------- DATA ---------- 
  const organizingCommittee: Member[] = [
    { name: 'Roberto Cavoretto', affiliation: 'University of Turin, Italy' },
    { name: 'Clemente Cesarano', affiliation: 'Uninettuno University, Italy' },
    { name: 'Alessandra De Rossi', affiliation: 'University of Turin, Italy' },
    { name: 'Incoronata Notarangelo', affiliation: 'University of Turin, Italy' },
    { name: 'Alvise Sommariva', affiliation: 'University of Padua, Italy' },
  ];*/

  const organizingCommittee: Member[] = [
    { name: 'Dario Assante', affiliation: 'University UNINETTUNO, Italy' },
    { name: 'Pablo Buitron', affiliation: 'University UNINETTUNO, Italy' },
    { name: 'Clemente Cesarano', affiliation: 'University UNINETTUNO, Italy' },
    { name: 'Alessandro Pollini', affiliation: 'University UNINETTUNO, Italy' },
  ];

  const scientificCommittee: Member[] = [/*
    { name: 'Roberto Cavoretto', affiliation: 'University of Turin, Italy' },
    { name: 'Clemente Cesarano', affiliation: 'Uninettuno University' },
    { name: 'Alessandra De Rossi', affiliation: 'University of Turin, Italy' },
    { name: 'Luisa Fermo', affiliation: 'University of Cagliari, Italy' },
    { name: 'Francisco Marcellan', affiliation: 'University Carlos III Madrid, Spain' },
    { name: 'Nicola Mastronardi', affiliation: 'IAC - CNR, Italy' },
    { name: 'Amir Noorizadegan', affiliation: 'Hong Kong Baptist University' },
    { name: 'Incoronata Notarangelo', affiliation: 'University of Turin, Italy' },
    { name: 'Giuseppe Rodriguez', affiliation: 'University of Cagliari, Italy' },
    { name: 'Alvise Sommariva', affiliation: 'University of Padua, Italy' },*/
  ];

  const navItems = [
    //'',
    'Home',
    'About',
    'Committees',
    'Lecturers',
    'Seminars',
    'Pre-School',
    'Working Groups',
    'Posters',
    'Program',
    'Registration',
    'Recommended and Partner Hotels',
    'Important Dates',
    //'Sponsors',
    'Venue',
  ];

  const handleNavClick = (section: string) => {
    const sectionId = section.toLowerCase().replace(/ /g, '-');
    setActiveSection(sectionId);
    setIsMenuOpen(false);

    // Actualizar hash en la URL
    window.location.hash = sectionId;
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection />;
      case 'about':
        return <AboutSection />;
      case 'committees':
        return (
          <CommitteesSection
            organizingCommittee={organizingCommittee}
            scientificCommittee={scientificCommittee}
          />
        );
      case 'lecturers':
        return <LecturersSection />;
      case 'seminars':
        return <SeminarsSection />;
      case 'pre-school':
        return <PreSchoolSection />;
      case 'working-groups':
        return <WorkingGroupsSection />;
      case 'posters':
        return <PostersSection />;
      case 'program':
        return <ProgramSection />;
      case 'registration':
        return <RegistrationSection />;
      case 'recommended-and-partner-hotels':
        return <HotelsSection />;
      case 'important-dates':
        return <ImportantDatesSection />;
      //case 'sponsors':
        //return <SponsorsSection />;
      case 'venue':
        return <VenueSection />;
      default:
        return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-[#F53A4B] shadow-lg sticky top-0 z-50">
        <div className="max-w-none mx-auto px-4 sm:px-5 lg:px-6">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-[#17172F] whitespace-nowrap">
              <button onClick={() => handleNavClick('home')}>
                {' '}
                Winter School 2027
              </button>
            </h1>

            <div className="hidden md:block">
              <div className="ml-4 flex items-center space-x-4">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className={`px-3 py-2 text-sm rounded-md transition-colors text-center leading-tight ${activeSection === item.toLowerCase().replace(/ /g, '-')
                        ? 'bg-[#17172F] text-white font-bold'
                        : 'text-[#17172F] hover:bg-gray-100 hover:text-[#F53A4B] font-normal'
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-[#17172F]"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-[#F53A4B] border-t border-[#17172F]/20">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`block w-full text-left px-3 py-2 text-base rounded-md transition-colors ${activeSection ===
                      item.toLowerCase().replace(/ /g, '-')
                    ? 'bg-[#17172F] text-white font-bold'
                    : 'text-[#17172F] hover:bg-gray-100 hover:text-[#F53A4B] font-normal'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1">
        {renderContent()}
      </main>

      <FooterSection />
    </div>
  );
}

/* ---------- SECTION WRAPPER ---------- */
const SectionWrapper: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div>
    <section className="bg-[#666666] text-[#17172F] py-20 text-center">
      <h2 className="text-4xl font-bold">{title}</h2>
    </section>

    <section className="py-16 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-800 text-base leading-relaxed">
      {children}
    </section>
  </div>
);

/* ---------- HOME ---------- */
const HomeSection: React.FC = () => (
  <>
    <section className="relative bg-[#666666] text-[#17172F] py-10 lg:py-12 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ---------- LEFT CONTENT ---------- */}
          <div className="flex flex-col justify-center min-w-0">

            {/* First line */}
            <p
              className="mb-5 text-[16px] leading-[24px] font-bold"
              style={{
                fontFamily: "'Courier New', Courier, monospace",
              }}
            >
              International and Interdisciplinary winter school on
            </p>

            {/* Main title */}
            <h1
              className="font-bold mb-7 text-[40px] sm:text-[56px] lg:text-[72px] leading-[1.05]"
              style={{
                fontFamily: "'Courier New', Courier, monospace",
              }}
            >
              Computational
              <br />
              Learning and
              <br />
              Design
            </h1>

            {/* Subtitle */}
            <p
              className="font-bold mb-10 text-[22px] sm:text-[24px] lg:text-[26px] leading-[1.3]"
              style={{
                fontFamily: "'Courier New', Courier, monospace",
              }}
            >
              Practical Experiments
              <br />
              and Industrial Cases
            </p>

            {/* Date and venue */}
            <div
              className="space-y-1"
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              <p className="text-xl md:text-2xl font-bold">
                February 1–5, 2027
              </p>

              <p className="text-lg md:text-xl">
                Domus Academy
              </p>

              <p className="text-lg md:text-xl">
                Via Carlo Darwin, 20 — Milano, Italy
              </p>
            </div>

          </div>

          {/* ---------- IMAGE ---------- */}
          <div className="flex items-center justify-center">
            <div className="relative w-full">
              <img
                src="./arteprogramata.png"
                alt="Arte programmata. 25 riquadri in bianco e nero"
                className="w-full aspect-square rounded-2xl shadow-2xl border border-white/30 object-cover"
              />

              <div className="absolute bottom-3 right-3 max-w-[85%] rounded-lg bg-black/65 px-4 py-3 text-right text-xs md:text-sm leading-relaxed text-white backdrop-blur-sm">
                <span className="font-semibold italic">
                  Arte programmata. 25 riquadri in bianco e nero.
                </span>
                <br />
                <span className="text-white/85">
                  (E. Mari, for the catalogue of the exhibition{' '}
                  <em>Arte Programmata</em> in Düsseldorf, 1963, image from MoMA)
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <section className="relative z-10 bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">

        <div className="space-y-14">

          <div>
            <p className="text-left mb-6">
              <strong>Organized by:</strong>
            </p>

            <div className="flex flex-wrap justify-start items-center gap-12">

              {/* UNINETTUNO */}
              <a
                href="https://www.uninettunouniversity.net/it/default.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./uninettuno-logo.png"
                  alt="Università Telematica Internazionale UNINETTUNO"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

              {/* Computational Learning and Design */}
              <a
                href="https://sites.google.com/uninettunouniversity.net/cld"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./CLDLOGO.png"
                  alt="Computational Learning and Design"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

              {/* UNINETTUNO maths */}
              <a
                href="https://www.uninettunouniversity.net/en/sezione-di-matematica.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./uninetlogo.png"
                  alt="Università Telematica Internazionale UNINETTUNO Section of mathematics"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

            </div>
          </div>

          <div>
            <p className="text-left mb-6">
              <strong>Partners:</strong>
            </p>

            <div className="flex flex-wrap justify-start items-center gap-12">

              {/* Domus Academy */}
              <a
                href="https://www.domusacademy.com/it/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./domus-academy-logo.png"
                  alt="Domus Academy"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

              {/* SIMAI */}
              <a
                href="https://simai.uninettunouniversity.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./simai-logo.svg"
                  alt="SIMAI"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

              {/* ANA&A */}
              <a
                href="https://simai.uninettunouniversity.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./annalogo.png"
                  alt="ANA&A – Approssimazione Numerica ed Analitica"
                  className="h-40 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

            </div>
          </div>

          <div>
            <p className="text-left mb-6">
              <strong>Funded by:</strong>
            </p>

            <div className="flex flex-wrap justify-start items-center gap-12">

              {/* EIT HEI */}
              <a
                href="https://eit-hei.eu/funded-projects/explorer/impact-campus/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./eitlogo.png"
                  alt="EIT HEI"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

              {/* IMPACT Campus */}
              <a
                href="https://www.impact-campus.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./impactcampuslogo.png"
                  alt="IMPACT Campus"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>

            </div>
          </div>

          <div>
            <p className="text-left mb-6">
              <strong>Hosted at:</strong>
            </p>

            <div className="flex flex-wrap justify-start items-center gap-12">
              <a
                href="https://www.domusacademy.com/it/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img
                  src="./domus-academy-logo.png"
                  alt="Domus Academy"
                  className="h-32 object-contain bg-white p-4 rounded-lg shadow"
                />
              </a>
            </div>
          
          </div>
        </div>
      </div>
    </section>
  </>
);

/* ---------- ABOUT ---------- */
const AboutSection: React.FC = () => (
  <SectionWrapper title="About the Winter School">
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-10">
        <div className="text-gray-700 text-lg leading-relaxed space-y-6">
          <p>
            The{' '}
            <strong className="text-[#17172F]">
              Winter School on Computational Learning and Design
            </strong>{' '}
            will take place at <strong>Domus Academy</strong> in Milan, Italy,
            from <strong>February 1 to 5, 2027</strong>.
          </p>

          <p>
            The Winter School aims to bring together students, researchers, educators and professionals interested in the intersection of industrial design, computational methods, applied mathematics and cognitive science. The initiative starts from the assumption that these disciplines share a common ground for dialogue in the form of logic, and what this means for the way in which we construct, evaluate and interact with computational, adaptive and intelligent artefacts.
          </p>

          <p>
            Through lectures, seminars and collaborative activities,
            participants will explore emerging approaches that combine
            computational thinking, data-driven methods and creative design
            processes.
          </p>

          <p>
            The event will provide an interdisciplinary environment for
            discussing current challenges, exchanging ideas and fostering
            collaborations between academia, industry and the design community.
          </p>

          <p className="font-medium text-[#17172F]">
            Further information about lecturers, activities, registration and
            the scientific programme will be announced soon.
          </p>
        </div>
      </div>
    </div>
  </SectionWrapper>
);

/* ---------- COMMITTEES ---------- */
const CommitteesSection: React.FC<{
  organizingCommittee: Member[];
  scientificCommittee: Member[];
}> = ({ organizingCommittee, scientificCommittee }) => (
  <SectionWrapper title="Committees">
    <div className="max-w-3xl mx-auto space-y-10">

      <div>
        <h3 className="text-2xl font-semibold text-[#17172F] mb-6">
          Organizing Committee
        </h3>

        <div className="space-y-6">

          <div>
            <h4 className="text-lg font-semibold text-[#17172F] mb-2">
              Scientific Direction
            </h4>

            <p>
              Clemente Cesarano (University UNINETTUNO, Italy)
            </p>
            <p>
              Alessandro Pollini (University UNINETTUNO, Italy)
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-[#17172F] mb-2">
              Advisory
            </h4>

            <p>
              Dario Assante (University UNINETTUNO, Italy)
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-[#17172F] mb-2">
              Technical Support
            </h4>

            <p>
              Pablo Buitron (University UNINETTUNO, Italy)
            </p>
          </div>

        </div>
      </div>

      {scientificCommittee.length > 0 && (
        <div>
          <h3 className="text-2xl font-semibold text-[#17172F] mb-4">
            Scientific Committee
          </h3>

          <ul className="space-y-1">
            {scientificCommittee.map((member, index) => (
              <li key={index}>
                {member.name} ({member.affiliation})
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  </SectionWrapper>
);

/* ---------- WORKING GROUPS ---------- 
const WorkingGroupsSection: React.FC = () => (
  <SectionWrapper title="Working Groups">
    <div className="max-w-3xl mx-auto space-y-6 text-base leading-relaxed">
      <p>
        Working Groups will provide participants with the opportunity to
        collaborate on interdisciplinary topics related to computational
        learning, mathematics and design.
      </p>

      <p>
        Further information about the topics, coordinators and activities will
        be announced soon.
      </p>
    </div>
  </SectionWrapper>
);

/* ---------- WORKING GROUPS ---------- */
const WorkingGroupsSection: React.FC = () => (
  <SectionWrapper title="Working Groups">
    <div className="max-w-5xl mx-auto text-gray-800 space-y-12">

      {/* ---------- WG 1 ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="mb-8">
          Working Groups will provide participants with the opportunity to
          collaborate on interdisciplinary topics related to computational
          learning, mathematics and design.
        </p>
        <h3 className="text-2xl font-semibold text-[#17172F]">
          WG 1 – Differential Equations / Adaptive Interaction Design
        </h3>

        <div className="mt-3">
          <p className="font-semibold">
            Alessandro Pollini – University UNINETTUNO
          </p>
          <p className="font-semibold">
            Clemente Cesarano – University UNINETTUNO
          </p>
        </div>

        <h4 className="text-lg font-semibold mt-6">
          Systems that change over time
        </h4>

        <p className="mt-4 text-base leading-relaxed">
          The working group investigates the intersection between the
          mathematical modeling of dynamical systems through differential
          equations, which describe their evolution, stability, and rates of
          change, and the design of interactions and interfaces that are
          themselves capable of adapting over time to context, behavior, and
          user state.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          The focus will be on translating principles of continuous variation
          and feedback into design decisions that determine when and how an
          interactive system updates, while preserving legibility and
          predictability for the user.
        </p>

        <p className="mt-5 text-base leading-relaxed italic text-[#17172F]">
          How can the mathematics of continuous change be used to design
          systems that adapt over time while remaining understandable and
          reliable, rather than appearing arbitrary or unpredictable to the
          user?
        </p>
      </div>

      {/* ---------- WG 2 ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <h3 className="text-2xl font-semibold text-[#17172F]">
          WG 2 – Human-in-the-Loop / Cybernetic Control in Human–AI Systems
        </h3>

        <div className="mt-3">
          <p className="font-semibold">
            Andrea Beretta - Humane Technology Lab HTLAB - Università Cattolica del Sacro Cuore
          </p>
          <p className="font-semibold">  
            Luca D’Elia - Sapienza University of Rome
          </p>
        </div>

        <h4 className="text-lg font-semibold mt-6">
          From supervision to collaborative agency
        </h4>

        <p className="mt-4 text-base leading-relaxed italic text-[#17172F]">
          How can the transition from the human-in-the-loop paradigm to models of
          human-in-control and human–machine teaming, interpreted through systems
          and control theory, redefine control in AI systems as an emergent property
          of the interaction between human and artificial agents?
        </p>

        <p className="mt-4 text-base leading-relaxed">
          The working group will focus on a critical discussion of the transition
          from models of human supervision of AI toward configurations of
          distributed and collaborative control. The focus will be on the limits of
          supervisory human control in complex AI systems, where loss of situational
          awareness, automation bias, over-trust, and feedback loops may make human
          presence formally guaranteed but operationally ineffective, while
          progressively affecting the operator&apos;s own judgment capabilities.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          The interdisciplinary dialogue between systems and control theory and
          Human-Centered AI will explore control as an emergent capability of the
          Human–AI system rather than as the exclusive prerogative of an individual
          operator.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          Particular attention will be devoted to the dynamic calibration of trust,
          reliance, and autonomy through feedback, friction, and bidirectional
          communication, exploring human–machine teaming as a model for distributing
          roles, authority, and decision-making capabilities according to context,
          counteracting dynamics of overreliance, and preserving genuinely meaningful
          human control.
        </p>
      </div>
      



      {/* ---------- WG 3 ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <h3 className="text-2xl font-semibold text-[#17172F]">
          WG 3 – Social Network Theory / Strategic Design for Manufacturing
          Districts
        </h3>

        <div className="mt-3">
          <p className="font-semibold">
            Gabriele Goretti – University of Pisa
          </p>
          <p className="font-semibold">
            Caterina Dastoli – University of Pisa
          </p>
        </div>

        <h4 className="text-lg font-semibold mt-6">
          From industrial network dynamics to infrastructures for coopetition
        </h4>

        <p className="mt-4 text-base leading-relaxed">
          The working group will focus on a critical discussion of the
          transition of manufacturing districts from linear supply-chain
          models and fragmented competition toward ecosystem-based relational
          models founded on coopetition.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          The focus will be on the interdisciplinary dialogue between the
          application of Social Network Theory and its role in understanding
          industrial complex adaptive systems, together with the adoption of
          strategic and systemic design.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          The latter is understood as a discipline capable of facilitating
          collaboration and defining rules and formats of interaction,
          adapting its design tools to the dynamic logic of complex adaptive
          systems in order to foster network trust and the emergence of new
          frameworks for coopetition.
        </p>

        <p className="mt-5 text-base leading-relaxed italic text-[#17172F]">
          How can the combination of Social Network Theory and a systemic
          design approach enable the self-organization of SMEs, transforming
          historical rivalry into cooperative and resilient manufacturing
          ecosystems?
        </p>
      </div>

      {/* ---------- WG 4 ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <h3 className="text-2xl font-semibold text-[#17172F]">
          WG 4 – Knowledge-Based Systems / Information Design
        </h3>

        <div className="mt-3">
          <p className="font-semibold">
            Alessandra Scarcelli – Polytechnic University of Bari
          </p>
          <p className="font-semibold">
            Marina Ricci – CNR-STIIMA / Polytechnic University of Bari
          </p>
        </div>

        <h4 className="text-lg font-semibold mt-6">
          From computational architectures to representations for
          understanding
        </h4>

        <p className="mt-4 text-base leading-relaxed">
          The working group will examine the ways in which the
          logical-computational structures of knowledge interact with visual
          models oriented toward human cognition.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          The focus will be on the formalization of systemic relationships,
          the explicit representation of latent model assumptions, and the
          formal communication of uncertainty while preserving the integrity
          of meaning.
        </p>

        <p className="mt-5 text-base leading-relaxed italic text-[#17172F]">
          How can representation frameworks be designed to enable users to
          interpret, validate, and critically evaluate a model&apos;s learning
          process?
        </p>
      </div>

      {/* ---------- WG 5 ---------- */}
      <div>
        <h3 className="text-2xl font-semibold text-[#17172F]">
          WG 5 – Simulated Personalities / Cognitive Modeling
        </h3>

        <div className="mt-3">
          <p className="font-semibold">
            Giuseppe Corbelli – University UNINETTUNO
          </p>
          <p className="font-semibold">
            Marco Cremaschi – University of Milano-Bicocca
          </p>
        </div>

        <h4 className="text-lg font-semibold mt-6">
          From personality constructs to traceable computational states
        </h4>

        <p className="mt-4 text-base leading-relaxed">
          The working group will examine how personality constructs, such as
          traits, values, memory, and affective states, can be translated into
          explicit computational representations, particularly when governed
          within Large Language Models (LLMs).
        </p>

        <p className="mt-4 text-base leading-relaxed">
          The focus will be on distinguishing stable dispositions from
          situated states, and on ensuring the traceability of the
          transformations that a model undergoes over time, without confusing
          the functional fidelity of a simulation with the existence of a
          mind.
        </p>
      </div>

      {/* ---------- WG 6 ---------- */}
      <div>
        <h3 className="text-2xl font-semibold text-[#17172F]">
          WG 6 – Artificial Intelligence of Things (AIoT)
        </h3>

        <div className="mt-3">
          <p className="font-semibold">
            Dario Assante – University UNINETTUNO
          </p>
        </div>

        <h4 className="text-lg font-semibold mt-6">
          From connected data to intelligent decisions
        </h4>

        <p className="mt-4 text-base leading-relaxed">
          Artificial Intelligence of Things combines Artificial Intelligence (AI)
          and Internet of Things (IoT) technologies to create connected systems
          capable not only of collecting and exchanging data, but also of
          interpreting information, learning from data, and supporting intelligent
          decision-making.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          This working group will introduce participants to the fundamental concepts
          and architecture of AIoT through a practical, case-based activity.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          Participants will explore how data generated by sensors and connected
          devices can be transformed into meaningful information and used by
          AI-based systems to produce predictions, recommendations, or automated
          actions.
        </p>
      </div>

    </div>
  </SectionWrapper>
);

/* ---------- POSTERS ---------- */
const PostersSection: React.FC = () => (
  <SectionWrapper title="Posters">
    <div className="max-w-4xl mx-auto text-gray-800 space-y-8">

      <div>
        <p className="text-base leading-relaxed">
          Participants are encouraged to present their research results during
          the poster session. Poster abstracts (one page in PDF format) should
          be submitted by <strong>January 10, 2027</strong>, via email to{' '}
          <strong>Clemente Cesarano</strong> (
          <a
            href="mailto:c.cesarano@uninettuno.it"
            className="text-blue-700 underline hover:text-[#17172F]"
          >
            c.cesarano@uninettuno.it
          </a>
          ) and <strong>Alessandro Pollini</strong> (
          <a
            href="mailto:a.pollini@uninettuno.it"
            className="text-blue-700 underline hover:text-[#17172F]"
          >
            a.pollini@uninettuno.it
          </a>
          ).
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-[#17172F] mb-4">
          Poster Submission Guidelines
        </h3>

        <p className="text-base leading-relaxed mb-5">
          Please provide a high-resolution PDF version of the poster.
        </p>

        <p className="text-base leading-relaxed mb-4">
          The submitted material must include the following:
        </p>

        <ul className="list-disc pl-6 space-y-3 text-base leading-relaxed">
          <li>
            <strong>Title in English:</strong> maximum 55 characters,
            including spaces, using British English.
          </li>

          <li>
            <strong>Subtitle in English:</strong> maximum 100 characters,
            including spaces, using British English.
          </li>

          <li>
            <strong>Abstract in English:</strong> maximum 3,000 characters,
            including spaces, using British English.
          </li>

          <li>
            <strong>Five keywords in English</strong>, using British English.
          </li>

          <li>
            <strong>Main text in English:</strong> minimum 6,000 and maximum
            12,000 characters, including spaces.
          </li>

          <li>
            <strong>Bibliographical references:</strong> APA Style, 7th
            edition, with a maximum of 1,700 characters including spaces.
          </li>

          <li>
            <strong>One image:</strong> JPG format, 300 dpi, with a minimum
            width of 20 cm, accompanied by a caption in English or Italian.
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-[#17172F] mb-3">
          Contributor Information
        </h3>

        <p className="text-base leading-relaxed">
          Personal details, roles and affiliations of all contributors will
          also be required. This information will only be made public after the
          completion of the double-blind peer review process.
        </p>

        <p className="mt-4 text-base leading-relaxed">
          For each contributor, please provide their name, role, institutional
          affiliation, contact details and ORCID.
        </p>
      </div>

    </div>
  </SectionWrapper>
);

/* ---------- LECTURERS ---------- */
const LecturersSection: React.FC = () => (
  <SectionWrapper title="Lecturers">
    <div className="max-w-6xl mx-auto text-gray-800">
      <p className="text-base leading-relaxed mb-8">
        The three minicourses of 160 minutes each are:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border-r-0 md:border-r border-gray-200 md:pr-8">
          <p className="text-lg font-semibold">Claus-Christian Carbon</p>
          <p className="text-base text-gray-600 mt-1">
            Faculty of Human Sciences and Education University of Bamberg,
            Germany
          </p>

          <div className="mt-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Title
            </p>
            <h3 className="text-lg font-semibold leading-snug mt-1">
              Psychology for AI: What We Gain, What We Lose, and How We Change
            </h3>
          </div>
        </div>

        <div className="border-r-0 md:border-r border-gray-200 md:pr-8">
          <p className="text-lg font-semibold">Luigi Laura</p>
          <p className="text-base text-gray-600 mt-1">
            Faculty of Engineering <br /> University Uninettuno, Italy
          </p>

          <div className="mt-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Title
            </p>
            <h3 className="text-lg font-semibold leading-snug mt-1">
              From the Algorithms of Babylon to the AI Agents of Silicon Valley
            </h3>
          </div>
        </div>

        <div>
          <p className="text-lg font-semibold">Maria Antonietta Grasso</p>
          <p className="text-base text-gray-600 mt-1">
            Naver Labs <br /> Grenoble, France
          </p>

          <div className="mt-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Title
            </p>
            <h3 className="text-lg font-semibold leading-snug mt-1">
              Designing AI in Context: Adaptability and Trust
            </h3>
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
);

/* ---------- SEMINARS ---------- */
const SeminarsSection: React.FC = () => (
  <SectionWrapper title="Seminars">
    <div className="max-w-5xl mx-auto text-gray-800 space-y-12">

      {/* ---------- Simone Pozzi ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">Simone Pozzi</p>

        <p className="text-base text-gray-600 mt-1">
          DeepBlue s.r.l. <br /> Roma, Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            Designing for the Unpredictable: New AI Error Modes and Explainable AI
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <p className="mt-2 text-base leading-relaxed">
            The shift to Generative AI has radically altered a key concept in Interaction Design: human error.
            Historically, incorrect user actions have been categorized through deterministic frameworks, where errors were observable physical actions—the classic "wrong click".
            As AI generates plausible but sometimes flawed responses, users face new error modes such as misalignment of goals, manipulation, disruption of conversation flows, and context gaps. These undesired outcomes are significantly harder to detect than traditional errors.
            This workshop explores the concept of Operational Explainable AI (XAI) as a design tool to mitigate this risk. Through a hands-on exercise based on the Construal Level Theory (CLT), participants will redesign everyday AI applications, calibrating algorithmic visibility to balance transparency, cognitive load, and user trust.
          </p>
        </div>
      </div>

      {/* ---------- Carlo Consoli ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">Carlo Consoli</p>

        <p className="text-base text-gray-600 mt-1">
          DOS Design <br /> Roma, Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            Deconstructing Artificial Intelligence: Methods, Models, Use Cases
            and Ethical Aspects for Building Valuable AI Initiatives
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <div className="mt-2 text-base leading-relaxed space-y-4">
            <p>
              The seminar explores Artificial Intelligence as a driving force
              of modern digital transformation. It aims to guide participants
              through the theoretical, methodological and practical evolution
              of AI, from its key concepts to the most recent innovations in
              Machine Learning, Natural Language Processing (NLP) and
              Generative AI.
            </p>

            <p>
              The seminar will examine the scientific foundations underlying
              the individual disciplines, successful operational
              methodologies, such as the iterative CRISP-DM methodology, and
              concrete use cases from industrial and business contexts.
            </p>

            <p>
              The seminar will conclude with an introduction to ethical issues
              and the resulting implications for the development of an
              “Ethical by Design” approach to Artificial Intelligence.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Angelo Donvito ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">Angelo Donvito</p>

        <p className="text-base text-gray-600 mt-1">
          DIGIMAT <br /> Matera, Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            TBA
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <p className="mt-2 text-base leading-relaxed">
            TBA
          </p>
        </div>
      </div>

      {/* ---------- Gian Marco Todesco ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">Gian Marco Todesco</p>

        <p className="text-base text-gray-600 mt-1">
          Arakne s.r.l.
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            Creative Coding: Drawing with Code, Live in the Browser
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <p className="mt-2 text-base leading-relaxed">
            In 1962 the Arte Programmata exhibition in Milan showed that a few
            explicit rules can generate rich visual forms. Today, a web browser and a
            text editor are all it takes to explore the same idea. In this live coding
            session we will write short JavaScript programs that draw and animate,
            starting from an empty page and using mostly the plain HTML Canvas.
            Unlike the generative models of machine learning, here every shape can be
            traced back to a line of code that anyone can read and change.
          </p>
        </div>
      </div>

      {/* ---------- Antonio Rizzo ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">Antonio Rizzo</p>

        <p className="text-base text-gray-600 mt-1">
          DISPOC <br />
          University of Siena, Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            As We May Think, Together
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <p className="mt-2 text-base leading-relaxed">
            In 1945 Vannevar Bush imagined the Memex, a device that would let each of us build associative trails through the record of knowledge. Eight decades later, the Memex talks back. Large language models propose the trails themselves, opening a new form of dialogue, and therefore of thought. This lecture keeps Bush’s promise but profoundly changes its conditions. LLMs are trained toward the plausible and the pleasing, not the true or the new. The cost falls on judgment calls without ground truth, which is where design, abductive by nature, lives. Recent experiments show that experts largely adopt the leanings of the AI agents they work with, then defend those choices as their own, often without noticing where they came from. Drawing on a framework that carries dialogic support from diagnostic to design reasoning, where divergence must come before convergence, I propose three conditions for designing with LLMs: friction, alterity and verification. Finally, I ask who decides which possibilities become actions.
          </p>
        </div>
      </div>

      {/* ---------- Fabio Antonio Figoli & Lucia Rosa Elena Rampino ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">
          Fabio Antonio Figoli
          <br />
          Lucia Rosa Elena Rampino
        </p>

        <p className="text-base text-gray-600 mt-1">
          Politecnico di Milano
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            Making Room for Friction: A Design Strategy for Human-Centred AI
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <div className="mt-2 text-base leading-relaxed space-y-4">
            <p>
              As generative AI becomes increasingly integrated into professional
              workflows, much of its development focuses on making interactions
              faster, easier, and more seamless. While these are valuable goals,
              reducing friction is not always synonymous with improving the quality
              of human–AI interaction. In some contexts, moments of hesitation,
              questioning, or deliberate effort can play an important role in
              supporting human agency, critical thinking, and professional judgement.
            </p>

            <p>
              Friction, usually seen as a flaw to design away, can instead be used
              deliberately in human–AI interaction to help keep people and their work
              at the centre of the workflow. It can shape how much time and effort a
              task takes, which decisions stay in people’s hands and which tools they
              use. Many of these possibilities remain unexplored, and we invite
              participants to investigate them with us.
            </p>

            <p>
              Research on slow technology and productive friction has focused on how
              friction can help people think critically about AI and develop AI
              literacy, especially in education. We argue that it can also shape how
              AI is designed and integrated into professional workflows. Designing
              for friction can encourage more deliberate choices about when and how
              AI should support human activities, rather than simply automate them.
              It can also help practitioners remain actively engaged in their work
              and accountable for the results.
            </p>

            <p>
              The seminar combines a one-hour lecture with a one-hour hands-on
              workshop. In the lecture, we’ll look at how people use AI in creative
              work and where friction already arises. In the workshop, participants
              will use real industry challenges to sketch how friction could guide
              the design of a new class of human-AI interaction.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Paolo Spada ---------- */}
      <div>
        <p className="text-xl font-semibold">Paolo Spada</p>

        <p className="text-base text-gray-600 mt-1">
          SpadaConcept s.r.l. <br /> Torino, Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            TBA
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <p className="mt-2 text-base leading-relaxed">
            TBA
          </p>
        </div>
      </div>

      {/* ---------- Giovanni Caruso---------- */}
      <div>
        <p className="text-xl font-semibold">Giovanni Caruso</p>

        <p className="text-base text-gray-600 mt-1">
          Domus Academy <br /> Milano, Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            AI functional fixedness and the challenge of designing beyond efficiency
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <p className="mt-2 text-base leading-relaxed">
            The seminar examines what drives design students, even when explicitly invited to move beyond utility in AI artefact design, to drift back toward efficiency-driven outcomes. Drawing on two workshop series, it traces this recurring pattern across five annotated cases and identifies the cultural, cognitive, and material forces sustaining it. Building on the theory of functional fixedness, the authors extend the concept from the individual object to a structural, cultural level, offering a new theoretical lens for understanding designers' relationship to AI. The seminar closes by sketching directions for future pedagogical inquiry aimed at disrupting this condition.
          </p>
        </div>
      </div>


    </div>
  </SectionWrapper>
);


/* ---------- PRE-SCHOOL ---------- */
const PreSchoolSection: React.FC = () => (
  <SectionWrapper title="Pre-School">
    <div className="max-w-5xl mx-auto text-gray-800 space-y-12">

      <p className="text-base leading-relaxed">
        The Pre-School session, held on Monday, February 1, 2027, is dedicated
        to contributions from PhD candidates working across computational
        learning, design, psychology, artificial intelligence and related
        interdisciplinary fields.
      </p>

      {/* ---------- EVA LOPRIENO ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">
          Eva Loprieno
        </p>

        <p className="text-base text-gray-600 mt-1">
          PhD Candidate in Cognitive Design, ISIA Firenze
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            Cognitive Design as a Critical Stance: Towards a Shared Vocabulary
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <div className="mt-2 text-base leading-relaxed space-y-4">
            <p>
              This talk introduces Cognitive Design as a critical stance, not
              as a method. It directs design attention to the cognitive and
              emotional experience of the people who work within technical and
              organisational systems, and asks how that experience can be named
              and discussed.
            </p>

            <p>
              The argument builds on a workshop on cognitive issues held in
              collaboration with doctoral students in Service Design at
              Sapienza Università di Roma.
            </p>

            <p>
              The talk proposes that such a stance benefits from a shared
              vocabulary. Cognitive Design is still developing a stable
              position within design and a terminology common to researchers
              and practitioners. It is therefore necessary to first define the
              tools this discipline examines in the field of design, and only
              then to ask how we might design.
            </p>

            <p>
              The starting point is cognitive friction: the situations in which
              human agents, automated systems and digital environments generate
              cognitive load and progressively erode agency. These phenomena
              are increasingly visible as AI-supported and immersive systems
              shape decisions and behaviour, which makes the question timely.
            </p>

            <p>
              The discussion will ask what a shared vocabulary should make
              visible, which terms hold across disciplines such as design and
              cognitive psychology, and where their meanings diverge.
              Divergences are treated as a result to be documented, not as a
              problem to be removed.
            </p>

            <p>
              The slot combines a talk with a fifteen-minute individual
              exercise, in which each participant gives a definition to a few
              words they find relevant to the theme. The session aims to give
              participants a usable language for Cognitive Design in the design
              field and to test its limits.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- CARMELA SPORTELLI ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">
          Carmela Sportelli
        </p>

        <p className="text-base text-gray-600 mt-1">
          Faculty of Psychology, International Telematic University UNINETTUNO,
          Rome, Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            Designing Psychosocial Intervention Procedures: Conversational
            Storytelling, Counter-Speech, and Future AI Integration
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <p className="mt-2 text-base leading-relaxed">
            This talk explores how digital intervention procedures can be
            designed to address complex psychosocial challenges, ranging from
            countering online hate speech to fostering awareness around sexism
            and racism. Building on psychosocial theories of attitude change,
            bystander intervention, and moral disengagement, we examine
            concrete applications of interactive chat-based interventions,
            such as Brillamenti (targeting gender-based hate speech) and
            Giramenti (addressing racial hate speech), to show how
            conversational storytelling can promote prosocial bystander
            counter-speech without triggering defensive reactance. Drawing on
            self-persuasion, role modeling, and intergroup contact via
            conversational agents, we discuss how non-judgmental,
            dialogue-driven environments reduce perceived persuasive pressure,
            having the potential to strengthen personal responsibility, and
            equip users with constructive counter-speech strategies and moral
            alternatives. At the same time, user experience findings highlight
            important design trade-offs involving cognitive load, pacing, and
            script rigidity, opening key questions on the future integration of
            artificial intelligence, including Large Language Models (LLMs).
            While generative AI offers promising pathways toward adaptive,
            personalized dialogue, it also introduces methodological and
            ethical challenges regarding experimental control, standardization,
            and participant safety, pointing toward hybrid architectures that
            balance transparency and protection with conversational
            responsiveness.
          </p>
        </div>
      </div>

      {/* ---------- KHIRA ALOULOU & LOTTA STRAUBE ---------- */}
      <div className="border-b border-gray-200 pb-10">
        <p className="text-xl font-semibold">
          Khira Aloulou and Lotta Straube
        </p>

        <p className="text-base text-gray-600 mt-1">
          Department of General Psychology and Methodology,
          Otto-Friedrich-University of Bamberg
          <br />
          Lotta Straube: Coburg University of Applied Sciences and Arts,
          Kronach
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            Working at the Crossroad of Disciplines: What Does Design Need and
            What Does It Have to Offer?
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <div className="mt-2 text-base leading-relaxed space-y-4">
            <p>
              This talk is a discussion of possibilities when it comes to
              enhancing and leveraging design’s interdisciplinarity as a
              resource for social and environmental impact. Building on the
              premises of Communicative Umwelt as a psychological concept
              (Carbon, 2026), we discuss concrete examples of dynamic interplay
              between human agents such as designers and consumers, design
              artefacts and institutional structures.
            </p>

            <p>
              Through a two-fold structure in this talk we argue what design
              needs and what it has to offer. The first section consists of
              examples where design is better developed through data-driven
              approaches. Namely how we can strive for social inclusion and
              sustainable design by means of continuous user feedback. In
              addition, we highlight how interprofessional collaboration can
              lead to more pertinent design outcomes. The examples we’ll be
              presenting are drawing from practical experiences in the
              healthcare and fashion sectors.
            </p>

            <p>
              The second section examines how design&apos;s contribution goes
              beyond the material artifact. In fact, “Design Thinking” has
              gained a lot of popularity and has become a buzzword that
              corporations like to use to promote their innovative spirit.
              However, thinking as a designer is not limited to a sales pitch.
              It is the management of complex and uncertain situations. It’s
              also the use of constraints as motors for innovation and to think
              through systems rather than fixed elements. Designers’
              familiarity with complex problems makes their expertise valuable
              not only for what it has to offer in terms of artefacts but also
              in terms of guiding societal transformation.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- PABLO BUITRON ---------- */}
      <div>
        <p className="text-xl font-semibold">
          Pablo Buitron
        </p>

        <p className="text-base text-gray-600 mt-1">
          PhD Candidate, International Telematic University UNINETTUNO, Rome,
          Italy
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Title
          </p>

          <h3 className="text-lg font-semibold leading-snug mt-1">
            From Heterogeneous Data to Reliable Predictions: Designing
            Physics-Aware Machine Learning for Remote Sensing
          </h3>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Abstract
          </p>

          <div className="mt-2 text-base leading-relaxed space-y-4">
            <p>
              Machine learning models increasingly combine heterogeneous
              sources of information, yet predictive performance alone does not
              guarantee that a model has learned meaningful relationships. This
              is particularly evident in remote sensing applications, where
              satellite observations, meteorological variables, soil
              properties and field measurements describe the same physical
              system at different spatial and temporal scales.
            </p>

            <p>
              This talk presents the problem through the development of machine
              learning models for crop yield prediction using multi-source
              agricultural data. The discussion focuses on a practical
              question: how can a learning system be designed so that its
              predictions are not only accurate, but also consistent with the
              structure and physical constraints of the problem?
            </p>

            <p>
              Starting from conventional machine learning baselines, the talk
              explores the role of feature engineering, temporal information,
              spatial grouping, model validation and interpretability in
              identifying when a model is learning genuine patterns and when
              it is exploiting accidental correlations in the data. Particular
              attention is given to the integration of domain knowledge into
              the learning process, moving toward physics-aware approaches in
              which known relationships and constraints can guide model design
              and evaluation.
            </p>

            <p>
              The session will use examples from remote sensing and precision
              agriculture to illustrate a broader challenge in computational
              learning: designing models that remain interpretable, robust and
              scientifically meaningful when confronted with complex
              real-world data. The goal is to encourage participants to think
              beyond model accuracy and consider how the structure of a
              problem should influence the way a learning system is built,
              tested and ultimately trusted.
            </p>
          </div>
        </div>
      </div>

    </div>
  </SectionWrapper>
);

/* ---------- PROGRAM ---------- */
const ProgramSection: React.FC = () => {
  const c = {
    head: 'bg-amber-100',
    time: 'bg-amber-50',
    gray: 'bg-gray-100',
    opening: 'bg-amber-100',
    invited: 'bg-[#cfe0f8]',
    industrial: 'bg-[#f4cccc]',
    workingGroup: 'bg-[#d9ead3]',
    lab: 'bg-[#d9ead3]',
    studentLecture: 'bg-[#c9daf8]',
    seminar: 'bg-[#fff2cc]',
    conclusion: 'bg-[#d0e0e3]',
    coffee: 'bg-white',
    lunch: 'bg-white',
    dinner: 'bg-white',
  };

  return (
    <SectionWrapper title="Program">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-900">
            International and Interdisciplinary Winter School on Computational
            Learning and Design
          </h3>

          <p className="text-lg italic text-gray-600 mt-2">
            Practical Experiments and Industrial Cases
          </p>
        </div>

        {/* Tabla con scroll horizontal en pantallas pequeñas */}
        <div className="overflow-x-auto rounded-lg border border-gray-300">
          <table className="min-w-[1100px] w-full text-sm">

            {/* ---------- HEADER ---------- */}
            <thead>
              <tr className="text-center text-gray-800">
                <th className={`p-3 font-semibold ${c.head}`}>
                  Time
                </th>

                <th className={`p-3 font-semibold ${c.head}`}>
                  Monday
                  <div className="font-normal text-xs mt-1">
                    01/02/2027
                  </div>
                </th>

                <th className={`p-3 font-semibold ${c.head}`}>
                  Tuesday
                  <div className="font-normal text-xs mt-1">
                    02/02/2027
                  </div>
                </th>

                <th className={`p-3 font-semibold ${c.head}`}>
                  Wednesday
                  <div className="font-normal text-xs mt-1">
                    03/02/2027
                  </div>
                </th>

                <th className={`p-3 font-semibold ${c.head}`}>
                  Thursday
                  <div className="font-normal text-xs mt-1">
                    04/02/2027
                  </div>
                </th>

                <th className={`p-3 font-semibold ${c.head}`}>
                  Friday
                  <div className="font-normal text-xs mt-1">
                    05/02/2027
                  </div>
                </th>
              </tr>

              <tr className="text-center text-gray-600">
                <th className={`p-2 ${c.time}`}></th>
                <th className="p-2 bg-white font-normal">Team</th>
                <th className="p-2 bg-white font-normal">Team</th>
                <th className="p-2 bg-white font-normal">Team</th>
                <th className="p-2 bg-white font-normal">Team</th>
                <th className="p-2 bg-white font-normal">Team</th>
              </tr>
            </thead>

            <tbody className="[&>tr>td]:border [&>tr>td]:border-gray-300 align-middle">

              {/* ---------- 08:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  08:30
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 font-medium ${c.opening}`}>
                  Welcome and Launch
                  <br />
                  Introduction and presentation of the Winter School
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
              </tr>

              {/* ---------- 09:00–09:40 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  09:00–09:40
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 01 - Claus-Christian Carbon
                  <br />
                  “Psychology for AI: What We Gain, What We Lose, and How We Change”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 03 - Maria Antonietta Grasso
                  <br />
                  “Designing AI in Context: Adaptability and Trust”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 02 - Luigi Laura
                  <br />
                  “From the Algorithms of Babylon to the AI Agents of Silicon Valley.”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 01 - Claus-Christian Carbon
                  <br />
                  “Psychology for AI: What We Gain, What We Lose, and How We Change”
                </td>
              </tr>

              {/* ---------- 09:40–10:20 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  09:40–10:20
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 02 - Luigi Laura
                  <br />
                  “From the Algorithms of Babylon to the AI Agents of Silicon Valley.”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 01 - Claus-Christian Carbon
                  <br />
                  “Psychology for AI: What We Gain, What We Lose, and How We Change”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 01 - Claus-Christian Carbon
                  <br />
                  “Psychology for AI: What We Gain, What We Lose, and How We Change”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 02 - Luigi Laura
                  <br />
                  “From the Algorithms of Babylon to the AI Agents of Silicon Valley.”
                </td>
              </tr>

              {/* ---------- 10:20–10:40 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  10:20–10:40
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 text-center ${c.coffee}`}>
                  Coffee
                </td>

                <td className={`p-3 text-center ${c.coffee}`}>
                  Coffee
                </td>

                <td className={`p-3 text-center ${c.coffee}`}>
                  Coffee
                </td>

                <td className={`p-3 text-center ${c.coffee}`}>
                  Coffee
                </td>
              </tr>

              {/* ---------- 10:30–11:20 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  10:40–11:20
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 03 - Maria Antonietta Grasso
                  <br />
                  “Designing AI in Context: Adaptability and Trust”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 02 - Luigi Laura
                  <br />
                  “From the Algorithms of Babylon to the AI Agents of Silicon Valley.”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 03 - Maria Antonietta Grasso
                  <br />
                  “Designing AI in Context: Adaptability and Trust”
                </td>

                <td className={`p-3 font-medium ${c.invited}`}>
                  MC 03 - Maria Antonietta Grasso
                  <br />
                  “Designing AI in Context: Adaptability and Trust”
                </td>
              </tr>

              {/* ---------- 11:20–12:10 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  11:20–12:10
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 font-medium ${c.industrial}`}>
                  Seminar 1
                </td>

                <td className={`p-3 font-medium ${c.industrial}`}>
                  Seminar 3
                </td>

                <td className={`p-3 font-medium ${c.industrial}`}>
                  Seminar 5
                </td>

                <td
                  rowSpan={2}
                  className={`p-3 font-medium align-middle ${c.workingGroup}`}
                >
                  Working Groups
                </td>
              </tr>

              {/* ---------- 12:10–12:40 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  12:10–12:40
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 font-medium ${c.industrial}`}>
                  Seminar 2
                </td>

                <td className={`p-3 font-medium ${c.industrial}`}>
                  Seminar 4
                </td>

                <td className={`p-3 font-medium ${c.industrial}`}>
                  Seminar 6
                </td>
              </tr>

              {/* ---------- Closing ---------- */}
              <tr>
                <td className={`p-2 text-center ${c.time}`}></td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>

                <td className={`p-3 ${c.workingGroup}`}>
                  Closing and next steps
                </td>
              </tr>

              {/* ---------- 13:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  13:00
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 text-center ${c.lunch}`}>
                  Lunch
                </td>

                <td className={`p-3 text-center ${c.lunch}`}>
                  Lunch
                </td>

                <td className={`p-3 text-center ${c.lunch}`}>
                  Lunch
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 13:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  13:30
                </td>

                <td className={`p-3 font-medium ${c.seminar}`}>
                  Welcome to the Students&apos; Seminar – Pre-Winter School
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
              </tr>

              {/* ---------- 14:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  14:00
                </td>

                <td className={`p-3 ${c.seminar}`}>
                  Introduction and presentation of the seminar
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
              </tr>

              {/* ---------- 14:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  14:30
                </td>

                <td className={`p-3 font-medium ${c.studentLecture}`}>
                  Lecture – PhD student 1
                </td>

                <td
                  rowSpan={2}
                  className={`p-3 font-medium align-middle ${c.lab}`}
                >
                  Lab 1 – Hands-on experiments:
                  <br />
                  Group discussion on industrial cases
                </td>

                <td
                  rowSpan={2}
                  className={`p-3 font-medium align-middle ${c.lab}`}
                >
                  Lab 3 – Hands-on experiments:
                  <br />
                  Group discussion on industrial cases
                </td>

                <td
                  rowSpan={2}
                  className={`p-3 font-medium align-middle ${c.lab}`}
                >
                  Lab 5 – Hands-on experiments:
                  <br />
                  Group discussion on industrial cases
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 15:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  15:00
                </td>

                <td className={`p-3 font-medium ${c.studentLecture}`}>
                  Lecture – PhD student 2
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 15:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  15:30
                </td>

                <td className={c.gray}></td>

                <td
                  rowSpan={3}
                  className={`p-3 font-medium align-middle ${c.workingGroup}`}
                >
                  Working Groups
                </td>

                <td
                  rowSpan={3}
                  className={`p-3 font-medium align-middle ${c.workingGroup}`}
                >
                  Working Groups
                </td>

                <td
                  rowSpan={3}
                  className={`p-3 font-medium align-middle ${c.workingGroup}`}
                >
                  Working Groups
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 16:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  16:00
                </td>

                <td className={`p-3 font-medium ${c.studentLecture}`}>
                  Lecture – PhD student 3
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 16:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  16:30
                </td>

                <td className={`p-3 font-medium ${c.studentLecture}`}>
                  Lecture – PhD student 4
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 17:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  17:00
                </td>

                <td className={c.gray}></td>

                <td className={`p-3 text-center ${c.coffee}`}>
                  Coffee
                </td>

                <td className={`p-3 text-center ${c.coffee}`}>
                  Coffee
                </td>

                <td className={`p-3 text-center ${c.coffee}`}>
                  Coffee
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 17:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  17:30
                </td>

                <td className={`p-3 ${c.conclusion}`}>
                  Conclusion
                </td>

                <td
                  rowSpan={2}
                  className={`p-3 font-medium align-middle ${c.lab}`}
                >
                  Lab 2 – Hands-on experiments:
                  <br />
                  Group discussion on industrial cases
                </td>

                <td
                  rowSpan={2}
                  className={`p-3 font-medium align-middle ${c.lab}`}
                >
                  Lab 4 – Hands-on experiments:
                  <br />
                  Group discussion on industrial cases
                </td>

                <td
                  rowSpan={2}
                  className={`p-3 font-medium align-middle ${c.lab}`}
                >
                  Lab 6 – Hands-on experiments:
                  <br />
                  Group discussion on industrial cases
                </td>

                <td className={c.gray}></td>
              </tr>

              {/* ---------- 18:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  18:00
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
              </tr>

              {/* ---------- 18:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  18:30
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
              </tr>

              {/* ---------- 19:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  19:00
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
              </tr>

              {/* ---------- 19:30 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  19:30
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>
              </tr>

              {/* ---------- 20:00 ---------- */}
              <tr>
                <td className={`p-2 text-center font-medium ${c.time}`}>
                  20:00
                </td>

                <td className={c.gray}></td>
                <td className={c.gray}></td>
                <td className={c.gray}></td>

                <td className={`p-3 text-center font-medium ${c.dinner}`}>
                  Social Dinner
                </td>

                <td className={c.gray}></td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          MC = Mini Course
        </p>

        {/*<p>
          WG = Working Groups
        </p>*/}

        {/* ---------- LEGEND ---------- */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">
            Legend
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-5 w-12 rounded ${c.opening}`}
              />
              <span>Opening / Introduction</span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-5 w-12 rounded ${c.invited}`}
              />
              <span>MC</span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-5 w-12 rounded ${c.industrial}`}
              />
              <span>Industrial Cases</span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-5 w-12 rounded ${c.workingGroup}`}
              />
              <span>Working Groups / Labs</span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-5 w-12 rounded ${c.studentLecture}`}
              />
              <span>PhD Student Lectures</span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-5 w-12 rounded ${c.conclusion}`}
              />
              <span>Conclusion</span>
            </div>

          </div>
        </div>

      </div>
    </SectionWrapper>
  );
};

/* ---------- REGISTRATION ---------- */
const RegistrationSection: React.FC = () => (
  <SectionWrapper title="Registration">
    <div className="max-w-3xl mx-auto text-gray-800 text-base leading-relaxed space-y-6">
      <p>
        All activities of the{' '}
        <strong>Winter School on Computational Learning and Design</strong>{' '}
        will be held at <strong>Domus Academy</strong> in Milan, Italy.
      </p>

      <ul className="list-none space-y-2">
        <li>
          <strong>Dates:</strong> February 1–5, 2027
        </li>

        <li>
          <strong>Mode of study:</strong> on campus
        </li>

        <li>
          <strong>Venue:</strong> Domus Academy, Milan
        </li>
      </ul>

      <p>
        The fee is set at <strong>€250.00 plus VAT</strong> and includes—in
        addition to participation in all school activities—coffee breaks and the
        social dinner.
      </p>

      <p>
        Please be informed that as of <strong>November 30th, 2026</strong>, those
        who have filled out the application form will be contacted via email by{' '}
        <strong>Dr. Tiziana Giovannelli</strong> (
        <a
          href="mailto:tiziana.giovannelli@uninettunouniversity.net"
          className="text-blue-700 underline hover:text-[#17172F]"
        >
          tiziana.giovannelli@uninettunouniversity.net
        </a>
        ), who will send you a link to complete the final registration and payment
        for the{' '}
        <strong>Winter School on Computational Learning and Design</strong>.
      </p>

      <p>
        You can register{" "}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSe9T4RHCgxVi65PdoA0hvUKMNMn4FINWV8rgmPWgfNWFt1OLw/viewform?usp=publish-editor"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 underline hover:text-blue-900"
        >
          here
        </a>
        .
      </p>
    </div>
  </SectionWrapper>
);


/* ---------- RECOMMENDED AND PARTNER HOTELS ---------- */
const HotelsSection: React.FC = () => (
  <SectionWrapper title="Recommended and Partner Hotels">
    <div className="max-w-4xl mx-auto text-gray-800 space-y-8">

      <div>
        <h3 className="text-2xl font-semibold text-[#17172F]">
          Hotel Combo Milano
        </h3>

        <p className="mt-3 text-base leading-relaxed">
          Participants of the Winter School can book their accommodation at
          Combo Milano.
        </p>

        <p className="mt-3">
          <a
            href="https://thisiscombo.com/it/citta/milano"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline hover:text-[#17172F]"
          >
            Visit Combo Milano
          </a>
        </p>

        <p className="mt-4 text-base">
          <strong>Discount code:</strong>{' '}
          <span className="font-semibold">winterschool@combo</span>
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-[#17172F]">
          B&B Hotel MILANO La Spezia
        </h3>

        <p className="mt-3 text-base leading-relaxed">
          Participants of the Winter School can book their accommodation at
          B&B Hotel MILANO La Spezia located at Via Spezia 25, Milan
        </p>

        <p className="mt-3">
          <a
            href="https://www.hotel-bb.com/es/hotel/milano-la-spezia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline hover:text-[#17172F]"
          >
            Visit B&B Hotel MILANO La Spezia
          </a>
        </p>
      </div>

    </div>
  </SectionWrapper>
);



/* ---------- IMPORTANT DATES ---------- */
const ImportantDatesSection: React.FC = () => (
  <SectionWrapper title="Important Dates">
    <div className="max-w-4xl mx-auto text-gray-800 space-y-4">

      <p className="text-base leading-relaxed">
        <strong>November 30:</strong> Registration deadline
      </p>

      <p className="text-base leading-relaxed">
        <strong>December 10:</strong> Payment deadline
      </p>

      <p className="text-base leading-relaxed">
        <strong>January 10:</strong> Poster abstract submission deadline
      </p>

    </div>
  </SectionWrapper>
);

/* ---------- SPONSORS ---------- 
const SponsorsSection: React.FC = () => (
  <SectionWrapper title="Sponsors">
    <div className="max-w-3xl mx-auto text-gray-800 text-base leading-relaxed space-y-6">
      <div className="flex flex-wrap justify-start items-center gap-12">

        
        <a
          href="https://eit-hei.eu/funded-projects/explorer/impact-campus/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105"
        >
          <img
            src="./eitlogo.png"
            alt="EIT HEI"
            className="h-32 object-contain bg-white p-4 rounded-lg shadow"
          />
        </a>

        
        <a
          href="https://www.impact-campus.info/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105"
        >
          <img
            src="./impactcampuslogo.png"
            alt="IMPACT Campus"
            className="h-32 object-contain bg-white p-4 rounded-lg shadow"
          />
        </a>

      </div>
    </div>
  </SectionWrapper>
);*/

/*----- VENUE -------- */
/* ---------- VENUE ---------- */
const VenueSection: React.FC = () => (
  <SectionWrapper title="Venue">
    <div className="max-w-3xl mx-auto text-gray-800 text-base leading-relaxed space-y-6">
      <div className="text-center">
        <p className="font-semibold">DOMUS ACADEMY</p>

        <p>Via Carlo Darwin, 20</p>

        <p>20143 Milano MI, Italy</p>

        <p>
          <a
            href="https://www.domusacademy.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline hover:text-[#17172F]"
          >
            www.domusacademy.com
          </a>
        </p>
      </div>

      <p>
        The Winter School will take place at <strong>Domus Academy</strong>,
        an international institution located in Milan.
      </p>

      <p>
        The campus can be reached using Milan’s public transport network.
        Further information about transportation and accommodation will be
        provided soon.
      </p>

      <div className="text-center">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Domus+Academy+Via+Carlo+Darwin+20+Milano"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 underline hover:text-[#17172F]"
        >
          View Domus Academy on Google Maps
        </a>
      </div>
    </div>
  </SectionWrapper>
);


/* ---------- FOOTER ---------- */
const FooterSection: React.FC = () => (
  <footer className="mt-16">
    <div className="relative w-full overflow-hidden">
      <img
        src="./vasarely-footer.jpg"
        alt='Victor Vasarely, "Folklore planetario", unità plastica, 1963'
        className="w-full h-56 md:h-72 object-cover"
      />

      <div className="absolute inset-x-0 bottom-0 bg-black/60 px-6 py-4">
        <p className="text-sm md:text-base text-white text-right">
          Detail — Victor Vasarely, <em>“Folklore planetario”</em>, unità plastica, 1963.
        </p>
      </div>
    </div>
  </footer>
);

export default App;