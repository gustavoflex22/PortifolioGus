export type Locale = "en" | "pt";

export const translations = {
  en: {
    // Navigation
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      resume: "Resume",
    },

    // Hero
    hero: {
      greeting: "Hi, my name is",
      name: "Gustavo Felex.",
      tagline: "I build solutions with data & software.",
      description: [
        "Software Engineering student at ",
        "FIAP",
        " with a technical background in IT, specializing in ",
        "Python",
        ", ",
        "SQL",
        ", and ",
        "data analysis",
        ". Currently working as an IT Analyst at ",
        "Fradel-Med",
        ", applying technology to optimize processes in the medical devices industry.",
      ],
      viewWork: "View My Work",
      getInTouch: "Get In Touch",
    },

    // About
    about: {
      number: "01",
      title: "About Me",
      p1: [
        "I'm a ",
        "Software Engineering",
        " student at ",
        "FIAP",
        " in São Paulo, Brazil, with a completed technical degree in ",
        "Information Technology",
        " from Senac. My journey in tech is fueled by a passion for building efficient solutions and a commitment to continuous learning.",
      ],
      p2: [
        "What sets me apart is my ",
        "international experience",
        " — I spent 11 months as an exchange student at Milwaukie High School in Oregon, USA, which gave me fluency in English and a global perspective on problem-solving and teamwork.",
      ],
      p3: [
        "Currently, I work as an ",
        "IT Analyst at Fradel-Med",
        ", a medical devices manufacturer where I apply programming skills in C++ and Python to support quality control and process automation. Before transitioning to IT, I gained hands-on experience as a CNC Machining Technician at the same company, giving me a deep understanding of precision manufacturing and mechanical engineering processes.",
      ],
      p4: [
        "I hold certifications in ",
        "Big Data",
        ", ",
        "Algorithms",
        ", and ",
        "Financial Management",
        " from FIAP, and I'm continuously expanding my knowledge through courses in Python, SQL, and full-stack development.",
      ],
    },

    // Skills
    skills: {
      number: "02",
      title: "Skills & Technologies",
      categories: [
        {
          title: "Languages",
          skills: ["Python", "SQL", "JavaScript", "HTML", "CSS", "C++"],
        },
        {
          title: "Data & Analytics",
          skills: ["Power BI", "Jupyter Notebook", "Excel", "Big Data"],
        },
        {
          title: "Frameworks & Tools",
          skills: ["TypeScript", "React Native", "Next.js", "Git & GitHub"],
        },
        {
          title: "Software & Platforms",
          skills: ["Packet Tracer", "Maya", "Word", "PowerPoint"],
        },
        {
          title: "Languages Spoken",
          skills: [
            "Portuguese (Native)",
            "English (Fluent)",
            "Spanish (Intermediate)",
          ],
        },
        {
          title: "Soft Skills",
          skills: [
            "Clear Communication",
            "Teamwork",
            "Adaptability",
            "Fast Learner",
            "Proactive",
          ],
        },
      ],
    },

    // Experience
    experience: {
      number: "03",
      title: "Experience & Education",
      items: [
        {
          company: "Fradel-Med",
          role: "IT Analyst",
          period: "Jun 2025 — Present",
          description: [
            "Transitioned from machining to IT, applying programming expertise to optimize internal processes.",
            "Developing automation solutions using Python and C++ for quality control and production workflows.",
            "Supporting the company's digital transformation initiatives in medical device manufacturing.",
          ],
          skills: ["Python", "C++", "IT Infrastructure", "Process Automation"],
        },
        {
          company: "Fradel-Med",
          role: "CNC Machining Technician",
          period: "Jun 2023 — Jun 2025",
          description: [
            "Operated and programmed CNC machines for manufacturing precision medical device components.",
            "Read and interpreted technical drawings and mechanical engineering blueprints.",
            "Used C++ and Python to support quality control and process automation.",
            "Performed preventive and corrective maintenance on manufacturing equipment.",
            "Contributed to continuous improvement of production processes.",
          ],
          skills: [
            "CNC Programming",
            "Python",
            "C++",
            "Technical Drawing",
            "Quality Control",
          ],
        },
        {
          company: "FIAP",
          role: "Software Engineering Student",
          period: "2024 — Present (Expected 2027)",
          description: [
            "Bachelor's degree program in Software Engineering at one of Brazil's top technology universities.",
            "Hands-on academic projects using Python, Power BI, and web development technologies.",
            "Participated in challenge-based learning solving real-world problems in healthcare and sustainability.",
            "Earned certifications in Big Data, Algorithms, Financial Management, and Social Sustainability.",
          ],
          skills: ["Python", "Power BI", "SQL", "Web Development", "Big Data"],
        },
        {
          company: "Milwaukie High School",
          role: "Exchange Student",
          period: "Oregon, USA — 11 months",
          description: [
            "Completed senior year at an American high school through an international exchange program.",
            "Achieved English fluency and developed cross-cultural communication skills.",
            "Gained international perspective and demonstrated strong adaptability.",
          ],
          skills: [
            "English Fluency",
            "Cross-Cultural Communication",
            "Adaptability",
          ],
        },
      ],
    },

    // Projects
    projects: {
      number: "04",
      title: "Projects",
      featuredLabel: "Featured Project",
      otherTitle: "Other Noteworthy Projects",
      featured: [
        {
          title: "Fradelmed — Corporate Website",
          subtitle: "Fradel-Med Ind. e Com. de Aparelhos Médicos",
          description:
            "Designed and developed the official corporate website for Fradel-Med, a medical devices manufacturer based in São Paulo. Built a modern, responsive site to showcase the company's products, history, and services, applying full-stack web development skills and professional UI/UX design to deliver a polished digital presence for the brand.",
          tech: [
            "HTML",
            "CSS",
            "JavaScript",
            "Responsive Design",
            "UI/UX",
          ],
          period: "2025",
          github: "https://github.com/gustavoflex22/Fradelmed",
        },
        {
          title: "HealVision",
          subtitle: "Challenge: Instituto da Criança — Hospital das Clínicas",
          description:
            "A virtual reality integration for blood test procedures targeting pediatric patients aged 4-18. The solution provides personalized immersive experiences to reduce stress, shorten procedure time, and optimize hospital workflow for patients and their companions.",
          tech: [
            "VR",
            "Healthcare UX",
            "Patient Experience",
            "Process Optimization",
          ],
          period: "2023–2024",
        },
        {
          title: "BLUE — Ocean Monitoring System",
          subtitle: "Global Solution: Oceans20 (O20)",
          description:
            "A sustainable environmental monitoring system for coastal and high-risk water areas. Uses sensors and AI to detect environmental anomalies, powered by solar and tidal energy for continuous preventive and corrective actions to protect ocean health.",
          tech: [
            "IoT Sensors",
            "AI/ML",
            "Sustainable Energy",
            "Data Visualization",
          ],
          period: "2024",
        },
        {
          title: "App do Mecânico",
          subtitle: "Challenge: Rede Âncora",
          description:
            "A platform connecting mechanics, customers, and auto parts distributors. Features include vehicle plate-based parts search, proximity-based store finder, plate-organized shipment separation, and simplified communication between all parties.",
          tech: ["Mobile App", "API Integration", "Geolocation", "UX Design"],
          period: "2024–2025",
        },
        {
          title: "Wildfire Detection System",
          subtitle: "Global Solution: Queimadas",
          description:
            "A technology-driven solution for early detection and prevention of wildfires. Implements research laboratories in high-risk areas to examine and detect precursor signs of fires, enabling proactive emergency response.",
          tech: [
            "Sensor Networks",
            "Data Analysis",
            "Prevention Systems",
            "Python",
          ],
          period: "2025",
        },
      ],
      other: [
        {
          title: "iOS Calculator",
          description:
            "A calculator application replicating the iOS design language with full arithmetic operations and clean UI.",
          tech: ["Mobile", "UI/UX", "iOS Design"],
          github: "https://github.com/gustavoflex22/calculadora-ios",
        },
        {
          title: "Airbnb Website Clone",
          description:
            "A front-end recreation of the Airbnb platform, focusing on responsive design and modern web development practices.",
          tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
          github: "https://github.com/gustavoflex22/CP1-WebDev-Site-Airbnb",
        },
        {
          title: "Android Checkpoint App",
          description:
            "A mobile application built with TypeScript for Android, demonstrating cross-platform development skills.",
          tech: ["TypeScript", "React Native", "Mobile"],
          github: "https://github.com/gustavoflex22/Checkpoint-android",
        },
        {
          title: "Data Analysis Projects",
          description:
            "Collection of data analysis and visualization projects using Jupyter Notebooks, exploring datasets with Python and pandas.",
          tech: ["Python", "Jupyter", "Data Analysis", "Pandas"],
          github: "https://github.com/gustavoflex22/dados",
        },
        {
          title: "C++ Projects",
          description:
            "A collection of C++ programming exercises and projects covering algorithms, data structures, and automation concepts.",
          tech: ["C++", "Algorithms", "Data Structures"],
          github: "https://github.com/gustavoflex22/c-",
        },
      ],
    },

    // Contact
    contact: {
      number: "05",
      title: "Get In Touch",
      description:
        "I'm currently open to new opportunities and always happy to connect. Whether you have a project in mind, a question, or just want to say hello — my inbox is always open.",
      sayHello: "Say Hello",
      connectLinkedIn: "Connect on LinkedIn",
    },

    // Footer
    footer: {
      builtBy: "Built by Gustavo Felex",
    },
  },

  pt: {
    // Navigation
    nav: {
      about: "Sobre",
      skills: "Habilidades",
      experience: "Experiência",
      projects: "Projetos",
      contact: "Contato",
      resume: "Currículo",
    },

    // Hero
    hero: {
      greeting: "Olá, meu nome é",
      name: "Gustavo Felex.",
      tagline: "Construo soluções com dados e software.",
      description: [
        "Estudante de Engenharia de Software na ",
        "FIAP",
        " com formação técnica em TI, especializado em ",
        "Python",
        ", ",
        "SQL",
        " e ",
        "análise de dados",
        ". Atualmente trabalhando como Analista de TI na ",
        "Fradel-Med",
        ", aplicando tecnologia para otimizar processos na indústria de dispositivos médicos.",
      ],
      viewWork: "Ver Meus Projetos",
      getInTouch: "Entre em Contato",
    },

    // About
    about: {
      number: "01",
      title: "Sobre Mim",
      p1: [
        "Sou estudante de ",
        "Engenharia de Software",
        " na ",
        "FIAP",
        " em São Paulo, Brasil, com formação técnica em ",
        "Tecnologia da Informação",
        " pelo Senac. Minha jornada na tecnologia é impulsionada pela paixão em construir soluções eficientes e pelo compromisso com o aprendizado contínuo.",
      ],
      p2: [
        "O que me diferencia é minha ",
        "experiência internacional",
        " — passei 11 meses como estudante de intercâmbio na Milwaukie High School em Oregon, EUA, o que me proporcionou fluência em inglês e uma perspectiva global sobre resolução de problemas e trabalho em equipe.",
      ],
      p3: [
        "Atualmente, trabalho como ",
        "Analista de TI na Fradel-Med",
        ", uma fabricante de dispositivos médicos onde aplico habilidades de programação em C++ e Python para apoiar o controle de qualidade e automação de processos. Antes da transição para TI, adquiri experiência prática como Técnico de Usinagem CNC na mesma empresa, o que me deu uma compreensão profunda de manufatura de precisão e processos de engenharia mecânica.",
      ],
      p4: [
        "Possuo certificações em ",
        "Big Data",
        ", ",
        "Algoritmos",
        " e ",
        "Gestão Financeira",
        " pela FIAP, e estou continuamente expandindo meus conhecimentos através de cursos em Python, SQL e desenvolvimento full-stack.",
      ],
    },

    // Skills
    skills: {
      number: "02",
      title: "Habilidades e Tecnologias",
      categories: [
        {
          title: "Linguagens",
          skills: ["Python", "SQL", "JavaScript", "HTML", "CSS", "C++"],
        },
        {
          title: "Dados e Analytics",
          skills: ["Power BI", "Jupyter Notebook", "Excel", "Big Data"],
        },
        {
          title: "Frameworks e Ferramentas",
          skills: ["TypeScript", "React Native", "Next.js", "Git & GitHub"],
        },
        {
          title: "Software e Plataformas",
          skills: ["Packet Tracer", "Maya", "Word", "PowerPoint"],
        },
        {
          title: "Idiomas",
          skills: [
            "Português (Nativo)",
            "Inglês (Fluente)",
            "Espanhol (Intermediário)",
          ],
        },
        {
          title: "Habilidades Interpessoais",
          skills: [
            "Comunicação Clara",
            "Trabalho em Equipe",
            "Adaptabilidade",
            "Aprendizado Rápido",
            "Proatividade",
          ],
        },
      ],
    },

    // Experience
    experience: {
      number: "03",
      title: "Experiência e Formação",
      items: [
        {
          company: "Fradel-Med",
          role: "Analista de TI",
          period: "Jun 2025 — Presente",
          description: [
            "Transição da usinagem para TI, aplicando expertise em programação para otimizar processos internos.",
            "Desenvolvendo soluções de automação usando Python e C++ para controle de qualidade e fluxos de produção.",
            "Apoiando as iniciativas de transformação digital da empresa na fabricação de dispositivos médicos.",
          ],
          skills: [
            "Python",
            "C++",
            "Infraestrutura de TI",
            "Automação de Processos",
          ],
        },
        {
          company: "Fradel-Med",
          role: "Técnico de Usinagem CNC",
          period: "Jun 2023 — Jun 2025",
          description: [
            "Operação e programação de máquinas CNC para fabricação de componentes de dispositivos médicos de precisão.",
            "Leitura e interpretação de desenhos técnicos e projetos de engenharia mecânica.",
            "Uso de C++ e Python para apoiar controle de qualidade e automação de processos.",
            "Manutenção preventiva e corretiva em equipamentos de fabricação.",
            "Contribuição para a melhoria contínua dos processos de produção.",
          ],
          skills: [
            "Programação CNC",
            "Python",
            "C++",
            "Desenho Técnico",
            "Controle de Qualidade",
          ],
        },
        {
          company: "FIAP",
          role: "Estudante de Engenharia de Software",
          period: "2024 — Presente (Previsão 2027)",
          description: [
            "Bacharelado em Engenharia de Software em uma das principais universidades de tecnologia do Brasil.",
            "Projetos acadêmicos práticos usando Python, Power BI e tecnologias de desenvolvimento web.",
            "Participação em aprendizado baseado em desafios resolvendo problemas reais em saúde e sustentabilidade.",
            "Certificações em Big Data, Algoritmos, Gestão Financeira e Sustentabilidade Social.",
          ],
          skills: [
            "Python",
            "Power BI",
            "SQL",
            "Desenvolvimento Web",
            "Big Data",
          ],
        },
        {
          company: "Milwaukie High School",
          role: "Estudante de Intercâmbio",
          period: "Oregon, EUA — 11 meses",
          description: [
            "Conclusão do último ano em uma escola americana através de um programa de intercâmbio internacional.",
            "Fluência em inglês e desenvolvimento de habilidades de comunicação intercultural.",
            "Perspectiva internacional e forte capacidade de adaptação.",
          ],
          skills: [
            "Fluência em Inglês",
            "Comunicação Intercultural",
            "Adaptabilidade",
          ],
        },
      ],
    },

    // Projects
    projects: {
      number: "04",
      title: "Projetos",
      featuredLabel: "Projeto Destaque",
      otherTitle: "Outros Projetos Notáveis",
      featured: [
        {
          title: "Fradelmed — Site Corporativo",
          subtitle: "Fradel-Med Ind. e Com. de Aparelhos Médicos",
          description:
            "Design e desenvolvimento do site corporativo oficial da Fradel-Med, fabricante de dispositivos médicos em São Paulo. Construção de um site moderno e responsivo para apresentar os produtos, história e serviços da empresa, aplicando habilidades de desenvolvimento web full-stack e design UI/UX profissional para entregar uma presença digital polida para a marca.",
          tech: [
            "HTML",
            "CSS",
            "JavaScript",
            "Design Responsivo",
            "UI/UX",
          ],
          period: "2025",
          github: "https://github.com/gustavoflex22/Fradelmed",
        },
        {
          title: "HealVision",
          subtitle:
            "Challenge: Instituto da Criança — Hospital das Clínicas",
          description:
            "Uma integração de realidade virtual para procedimentos de coleta de sangue direcionada a pacientes pediátricos de 4 a 18 anos. A solução oferece experiências imersivas personalizadas para reduzir o estresse, diminuir o tempo do procedimento e otimizar o fluxo hospitalar para pacientes e acompanhantes.",
          tech: [
            "VR",
            "UX em Saúde",
            "Experiência do Paciente",
            "Otimização de Processos",
          ],
          period: "2023–2024",
        },
        {
          title: "BLUE — Sistema de Monitoramento Oceânico",
          subtitle: "Global Solution: Oceans20 (O20)",
          description:
            "Um sistema sustentável de monitoramento ambiental para áreas costeiras e águas de alto risco. Utiliza sensores e IA para detectar anomalias ambientais, alimentado por energia solar e das marés para ações preventivas e corretivas contínuas de proteção à saúde dos oceanos.",
          tech: [
            "Sensores IoT",
            "IA/ML",
            "Energia Sustentável",
            "Visualização de Dados",
          ],
          period: "2024",
        },
        {
          title: "App do Mecânico",
          subtitle: "Challenge: Rede Âncora",
          description:
            "Uma plataforma conectando mecânicos, clientes e distribuidores de autopeças. Inclui busca de peças por placa do veículo, localizador de lojas por proximidade, separação de remessas organizadas por placa e comunicação simplificada entre todas as partes.",
          tech: [
            "App Mobile",
            "Integração de API",
            "Geolocalização",
            "Design UX",
          ],
          period: "2024–2025",
        },
        {
          title: "Sistema de Detecção de Incêndios Florestais",
          subtitle: "Global Solution: Queimadas",
          description:
            "Uma solução tecnológica para detecção precoce e prevenção de incêndios florestais. Implementa laboratórios de pesquisa em áreas de alto risco para examinar e detectar sinais precursores de incêndios, possibilitando resposta emergencial proativa.",
          tech: [
            "Redes de Sensores",
            "Análise de Dados",
            "Sistemas de Prevenção",
            "Python",
          ],
          period: "2025",
        },
      ],
      other: [
        {
          title: "Calculadora iOS",
          description:
            "Uma aplicação calculadora replicando a linguagem de design iOS com operações aritméticas completas e interface limpa.",
          tech: ["Mobile", "UI/UX", "Design iOS"],
          github: "https://github.com/gustavoflex22/calculadora-ios",
        },
        {
          title: "Clone do Site Airbnb",
          description:
            "Uma recriação front-end da plataforma Airbnb, focando em design responsivo e práticas modernas de desenvolvimento web.",
          tech: ["HTML", "CSS", "JavaScript", "Design Responsivo"],
          github: "https://github.com/gustavoflex22/CP1-WebDev-Site-Airbnb",
        },
        {
          title: "App Android Checkpoint",
          description:
            "Uma aplicação mobile construída com TypeScript para Android, demonstrando habilidades de desenvolvimento cross-platform.",
          tech: ["TypeScript", "React Native", "Mobile"],
          github: "https://github.com/gustavoflex22/Checkpoint-android",
        },
        {
          title: "Projetos de Análise de Dados",
          description:
            "Coleção de projetos de análise e visualização de dados usando Jupyter Notebooks, explorando datasets com Python e pandas.",
          tech: ["Python", "Jupyter", "Análise de Dados", "Pandas"],
          github: "https://github.com/gustavoflex22/dados",
        },
        {
          title: "Projetos C++",
          description:
            "Uma coleção de exercícios e projetos de programação em C++ cobrindo algoritmos, estruturas de dados e conceitos de automação.",
          tech: ["C++", "Algoritmos", "Estruturas de Dados"],
          github: "https://github.com/gustavoflex22/c-",
        },
      ],
    },

    // Contact
    contact: {
      number: "05",
      title: "Entre em Contato",
      description:
        "Estou aberto a novas oportunidades e sempre feliz em conectar. Seja para um projeto, uma pergunta, ou apenas para dizer olá — minha caixa de entrada está sempre aberta.",
      sayHello: "Diga Olá",
      connectLinkedIn: "Conecte no LinkedIn",
    },

    // Footer
    footer: {
      builtBy: "Feito por Gustavo Felex",
    },
  },
} as const;

export type Translations = (typeof translations)["en"];
