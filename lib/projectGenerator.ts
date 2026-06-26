import { Project, ProjectFilters } from '@/types/project';

const categories = [
  'Saúde', 'Educação', 'Produtividade', 'Entretenimento', 'Finanças',
  'Comércio', 'Social', 'Tecnologia', 'Sustentabilidade', 'Transporte',
  'Alimentação', 'Viagens', 'Esportes', 'Arte', 'Música'
];

const platforms = ['web', 'android', 'ios', 'windows', 'linux', 'macos'];

const projectTemplates = [
  {
    category: 'Saúde',
    templates: [
      {
        name: 'MindFlow',
        slogan: 'Sua saúde mental, simplificada',
        shortDescription: 'App de meditação e bem-estar mental com IA personalizada',
        problem: 'Ansiedade e estresse afetam milhões de pessoas que não têm acesso fácil a ferramentas de saúde mental',
        targetAudience: 'Adultos de 25-45 anos que buscam equilíbrio mental',
        differential: 'IA que adapta meditações ao seu estado emocional em tempo real'
      },
      {
        name: 'FitTrack AI',
        slogan: 'Seu corpo, seus dados, sua evolução',
        shortDescription: 'Plataforma de fitness com análise biométrica avançada',
        problem: 'Falta de personalização em apps de fitness tradicionais',
        targetAudience: 'Entusiastas de fitness e atletas amadores',
        differential: 'Análise de desempenho baseada em IA com recomendações personalizadas'
      }
    ]
  },
  {
    category: 'Educação',
    templates: [
      {
        name: 'LearnLoop',
        slogan: 'Aprenda no seu ritmo, retenha para sempre',
        shortDescription: 'Plataforma de aprendizado com spaced repetition adaptativo',
        problem: 'Alunos esquecem 80% do que aprendem em semanas',
        targetAudience: 'Estudantes universitários e profissionais',
        differential: 'Algoritmo de repetição espaçada personalizado por IA'
      },
      {
        name: 'SkillSwap',
        slogan: 'Troque conhecimento, cresça junto',
        shortDescription: 'Marketplace de troca de habilidades peer-to-peer',
        problem: 'Cursos online são caros e impessoais',
        targetAudience: 'Profissionais buscando aprender novas habilidades',
        differential: 'Modelo de troca de habilidades sem custo financeiro'
      }
    ]
  },
  {
    category: 'Produtividade',
    templates: [
      {
        name: 'FlowState',
        slogan: 'Entre no fluxo, permaneça produtivo',
        shortDescription: 'App de gestão de tempo focado em estados de flow',
        problem: 'Interrupções constantes quebram concentração e produtividade',
        targetAudience: 'Trabalhadores remotos e freelancers',
        differential: 'Detecção de padrões de produtividade com bloqueio inteligente'
      },
      {
        name: 'TaskNexus',
        slogan: 'Todas as tarefas, um único universo',
        shortDescription: 'Hub de produtividade que integra todas as suas ferramentas',
        problem: 'Ferramentas de produtividade fragmentadas causam caos',
        targetAudience: 'Equipes e gestores de projetos',
        differential: 'Integração universal com API aberta'
      }
    ]
  },
  {
    category: 'Finanças',
    templates: [
      {
        name: 'WealthWise',
        slogan: 'Investimentos inteligentes para todos',
        shortDescription: 'Plataforma de investimentos com recomendações de IA',
        problem: 'Investimentos são complexos e intimidantes para iniciantes',
        targetAudience: 'Jovens profissionais começando a investir',
        differential: 'IA que explica investimentos em linguagem simples'
      },
      {
        name: 'BudgetBuddy',
        slogan: 'Seu dinheiro, sob controle',
        shortDescription: 'App de gestão financeira com previsão de gastos',
        problem: 'Dificuldade em prever gastos e manter orçamento',
        targetAudience: 'Famílias e jovens adultos',
        differential: 'Previsão de gastos baseada em histórico com ML'
      }
    ]
  },
  {
    category: 'Entretenimento',
    templates: [
      {
        name: 'StoryForge',
        slogan: 'Crie histórias, compartilhe mundos',
        shortDescription: 'Plataforma de criação de histórias colaborativas',
        problem: 'Criadores de conteúdo não têm fácil colaboração',
        targetAudience: 'Escritores e criadores de conteúdo',
        differential: 'IA que sugere plot twists baseados no estilo do autor'
      },
      {
        name: 'GameQuest',
        slogan: 'Descubra seu próximo jogo favorito',
        shortDescription: 'Recomendador de jogos com análise profunda',
        problem: 'Muitos jogos, difícil encontrar os certos',
        targetAudience: 'Gamers casuais e hardcore',
        differential: 'Análise de preferências com matching de jogabilidade'
      }
    ]
  },
  {
    category: 'Tecnologia',
    templates: [
      {
        name: 'CodeMentor',
        slogan: 'Programação, desmistificada',
        shortDescription: 'Plataforma de aprendizado de código com revisão de IA',
        problem: 'Aprender a programar é solitário e frustrante',
        targetAudience: 'Iniciantes em programação',
        differential: 'Revisão de código em tempo real com explicações'
      },
      {
        name: 'DevSync',
        slogan: 'Desenvolvedores sincronizados',
        shortDescription: 'Plataforma de pair programming remoto',
        problem: 'Pair programming remoto é difícil de organizar',
        targetAudience: 'Desenvolvedores remotos',
        differential: 'Matching inteligente baseado em stack e horário'
      }
    ]
  },
  {
    category: 'Sustentabilidade',
    templates: [
      {
        name: 'EcoTrack',
        slogan: 'Sua pegada, visível',
        shortDescription: 'App de rastreamento de pegada de carbono pessoal',
        problem: 'Dificuldade em medir e reduzir impacto ambiental',
        targetAudience: 'Consumidores conscientes',
        differential: 'Scanner de produtos com análise de impacto'
      },
      {
        name: 'GreenMarket',
        slogan: 'Compre local, impacte global',
        shortDescription: 'Marketplace de produtos locais e sustentáveis',
        problem: 'Produtos sustentáveis são difíceis de encontrar',
        targetAudience: 'Consumidores eco-conscientes',
        differential: 'Geolocalização de produtores locais com rastreamento'
      }
    ]
  },
  {
    category: 'Social',
    templates: [
      {
        name: 'ConnectHub',
        slogan: 'Conexões que importam',
        shortDescription: 'Rede social focada em networking profissional',
        problem: 'LinkedIn é muito formal, redes sociais são muito casuais',
        targetAudience: 'Profissionais em transição de carreira',
        differential: 'Matching baseado em interesses e objetivos profissionais'
      },
      {
        name: 'CommunityCircle',
        slogan: 'Sua comunidade, digital',
        shortDescription: 'Plataforma para gestão de comunidades locais',
        problem: 'Comunidades locais não têm ferramentas digitais adequadas',
        targetAudience: 'Líderes comunitários e ONGs',
        differential: 'Ferramentas específicas para gestão de voluntários'
      }
    ]
  },
  {
    category: 'Comércio',
    templates: [
      {
        name: 'ShopSmart',
        slogan: 'Compre melhor, pague menos',
        shortDescription: 'Comparador de preços com histórico e previsão',
        problem: 'Preços variam muito entre lojas e no tempo',
        targetAudience: 'Consumidores que buscam economia',
        differential: 'Previsão de preços com ML e alertas automáticos'
      },
      {
        name: 'LocalLoot',
        slogan: 'Descubra o comércio local',
        shortDescription: 'Marketplace para pequenos negócios locais',
        problem: 'Pequenos negócios não têm presença digital',
        targetAudience: 'Pequenos empresários e consumidores locais',
        differential: 'Zero comissão para primeiros 6 meses'
      }
    ]
  },
  {
    category: 'Transporte',
    templates: [
      {
        name: 'RideShare',
        slogan: 'Divida a viagem, multiplique a experiência',
        shortDescription: 'Plataforma de carpooling para viagens longas',
        problem: 'Viagens longas são caras e solitárias',
        targetAudience: 'Viajantes com orçamento limitado',
        differential: 'Matching baseado em perfil de viajante e preferências'
      },
      {
        name: 'TransitGo',
        slogan: 'Sua cidade, seus horários',
        shortDescription: 'App de transporte público em tempo real',
        problem: 'Transporte público é imprevisível e confuso',
        targetAudience: 'Comutadores diários',
        differential: 'Integração com todos os modais de transporte'
      }
    ]
  },
  {
    category: 'Alimentação',
    templates: [
      {
        name: 'MealPlan AI',
        slogan: 'Nutrição personalizada, simplificada',
        shortDescription: 'Planejador de refeições com IA nutricional',
        problem: 'Planejar refeições saudáveis é demorado e complexo',
        targetAudience: 'Pessoas busy que querem comer bem',
        differential: 'Adaptação automática a restrições e preferências'
      },
      {
        name: 'FoodShare',
        slogan: 'Comida não é lixo',
        shortDescription: 'App para compartilhar sobras de alimentos',
        problem: 'Muito comida é desperdiçada diariamente',
        targetAudience: 'Famílias e restaurantes',
        differential: 'Sistema de pontos e gamificação'
      }
    ]
  },
  {
    category: 'Viagens',
    templates: [
      {
        name: 'TripCraft',
        slogan: 'Viagens feitas sob medida',
        shortDescription: 'Planejador de viagens com IA personalizada',
        problem: 'Planejar viagens é estressante e consome tempo',
        targetAudience: 'Viajantes que buscam experiências únicas',
        differential: 'Itinerários baseados em estilo de viagem pessoal'
      },
      {
        name: 'LocalGuide',
        slogan: 'Viva como um local',
        shortDescription: 'Guia de viagens com recomendações de locais',
        problem: 'Guias turísticos são genéricos e superficiais',
        targetAudience: 'Viajantes experientes',
        differential: 'Conteúdo gerado por residentes locais'
      }
    ]
  },
  {
    category: 'Esportes',
    templates: [
      {
        name: 'SportMatch',
        slogan: 'Seu jogo, seus parceiros',
        shortDescription: 'App para encontrar parceiros de esportes',
        problem: 'Difícil encontrar pessoas para jogar esportes',
        targetAudience: 'Entusiastas de esportes amadores',
        differential: 'Matching por nível e localização'
      },
      {
        name: 'PerformancePro',
        slogan: 'Até onde você pode ir?',
        shortDescription: 'App de análise de performance esportiva',
        problem: 'Atletas amadores não têm acesso a análise profissional',
        targetAudience: 'Atletas amadores sérios',
        differential: 'Análise de vídeo com IA para técnica'
      }
    ]
  },
  {
    category: 'Arte',
    templates: [
      {
        name: 'ArtCollab',
        slogan: 'Crie juntos, inspire-se',
        shortDescription: 'Plataforma de colaboração artística',
        problem: 'Artistas trabalham isolados sem feedback',
        targetAudience: 'Artistas digitais e tradicionais',
        differential: 'Ferramentas de colaboração em tempo real'
      },
      {
        name: 'GalleryAI',
        slogan: 'Sua arte, seu mercado',
        shortDescription: 'Marketplace de arte com curadoria de IA',
        problem: 'Galerias tradicionais são excludentes',
        targetAudience: 'Artistas emergentes',
        differential: 'Curadoria inclusiva com algoritmos justos'
      }
    ]
  },
  {
    category: 'Música',
    templates: [
      {
        name: 'BeatForge',
        slogan: 'Sua música, seu estúdio',
        shortDescription: 'DAW baseada em nuvem com colaboração',
        problem: 'Produção musical requer hardware caro',
        targetAudience: 'Produtores musicais iniciantes',
        differential: 'Colaboração em tempo real com biblioteca de samples'
      },
      {
        name: 'SoundMatch',
        slogan: 'Encontre seu som',
        shortDescription: 'App para encontrar músicos para colaborar',
        problem: 'Difícil encontrar músicos com estilo compatível',
        targetAudience: 'Músicos independentes',
        differential: 'Análise de estilo musical para matching'
      }
    ]
  }
];

const technologies = {
  web: ['React', 'Next.js', 'Vue.js', 'Angular', 'Svelte'],
  mobile: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  backend: ['Node.js', 'Python', 'Go', 'Rust', 'Java'],
  database: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase'],
  ai: ['OpenAI API', 'TensorFlow', 'PyTorch', 'Hugging Face'],
  cloud: ['AWS', 'Vercel', 'Google Cloud', 'Azure']
};

const monetizationModels = [
  'Assinatura mensal com tier gratuito',
  'Modelo freemium com funcionalidades premium',
  'Compras in-app permanentes',
  'Publicidade nativa não intrusiva',
  'Venda única com suporte premium',
  'Licenciamento para empresas',
  'Marketplace com comissão',
  'Doações e Patreon'
];

const colorPalettes = [
  ['#3B82F6', '#1E40AF', '#60A5FA', '#93C5FD'],
  ['#10B981', '#047857', '#34D399', '#6EE7B7'],
  ['#8B5CF6', '#5B21B6', '#A78BFA', '#C4B5FD'],
  ['#F59E0B', '#B45309', '#FBBF24', '#FCD34D'],
  ['#EF4444', '#B91C1C', '#F87171', '#FCA5A5'],
  ['#06B6D4', '#0E7490', '#22D3EE', '#67E8F9'],
  ['#EC4899', '#BE185D', '#F472B6', '#F9A8D4'],
  ['#6366F1', '#4338CA', '#818CF8', '#A5B4FC']
];

function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomItems<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateScore(): { score: number; reason: string } {
  const score = Math.floor(Math.random() * 40) + 60;
  const reasons = [
    'Alto potencial devido à tendência de mercado',
    'Diferencial competitivo claro e executável',
    'Mercado em crescimento com demanda latente',
    'Solução para problema real e comprovado',
    'Modelo de negócio sustentável e escalável',
    'Tecnologia acessível e bem estabelecida',
    'Barreira de entrada moderada para competidores',
    'Potencial de viralização através de redes sociais',
    'Monetização diversificada e resiliente',
    'Comunidade engajada possível desde o início'
  ];
  return {
    score,
    reason: getRandomItem(reasons)
  };
}

function generateProject(interest?: string, filters?: ProjectFilters): Project {
  let category = interest ? 
    categories.find(c => c.toLowerCase().includes(interest.toLowerCase())) || 
    getRandomItem(categories) : 
    getRandomItem(categories);
  
  if (filters?.category) {
    category = filters.category;
  }

  const categoryData = projectTemplates.find(c => c.category === category);
  const template = categoryData ? getRandomItem(categoryData.templates) : null;

  const baseName = template?.name || generateName();
  const baseSlogan = template?.slogan || generateSlogan();

  const selectedPlatforms = filters?.platform || getRandomItems(platforms, 3);
  const useAI = filters?.useAI !== undefined ? filters.useAI : Math.random() > 0.3;

  const project: Project = {
    id: Date.now().toString(),
    createdAt: new Date(),
    
    identity: {
      name: baseName,
      slogan: baseSlogan,
      category,
      shortDescription: template?.shortDescription || generateShortDescription(category),
      fullDescription: generateFullDescription(category, baseName)
    },
    
    summary: {
      problem: template?.problem || generateProblem(category),
      targetAudience: template?.targetAudience || generateTargetAudience(category),
      differential: template?.differential || generateDifferential(category),
      howItWorks: generateHowItWorks(category),
      benefits: generateBenefits(category)
    },
    
    market: {
      competitors: generateCompetitors(category),
      strengths: generateStrengths(),
      weaknesses: generateWeaknesses(),
      opportunities: generateOpportunities(category),
      risks: generateRisks(category),
      growthPotential: getRandomItem(['Alto', 'Muito Alto', 'Moderado', 'Exponencial'])
    },
    
    development: {
      technologies: selectedPlatforms.includes('web') ? 
        ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] : 
        getRandomItems(technologies.mobile, 2),
      languages: getRandomItems(['TypeScript', 'Python', 'JavaScript', 'Go', 'Rust'], 3),
      frameworks: getRandomItems(['Next.js', 'React Native', 'Express', 'FastAPI'], 2),
      database: getRandomItem(technologies.database),
      apis: useAI ? ['OpenAI API', 'Stripe', 'Firebase'] : ['Stripe', 'Firebase', 'Google Maps'],
      architecture: selectedPlatforms.includes('web') ? 
        'Next.js App Router com Server Components e API Routes' : 
        'Arquitetura cliente-servidor com REST API'
    },
    
    roadmap: {
      mvp: generateMVP(category),
      futureFeatures: generateFutureFeatures(category),
      developmentOrder: generateDevelopmentOrder(),
      estimatedTime: getRandomItem(['2-3 meses', '3-4 meses', '4-6 meses', '6-9 meses'])
    },
    
    monetization: {
      subscription: getRandomItem(monetizationModels),
      freePlan: 'Versão básica com limitações de uso',
      inAppPurchases: 'Funcionalidades premium avançadas',
      advertising: 'Opcional para usuários gratuitos',
      oneTimeSale: 'Licença vitalícia para empresas',
      licensing: 'API para integrações de terceiros',
      marketplace: 'Comissão de 10-15% em transações',
      otherIdeas: ['White-label para empresas', 'Consultoria personalizada', 'Treinamentos']
    },
    
    branding: {
      logoSuggestion: generateLogoSuggestion(baseName),
      colorPalette: getRandomItem(colorPalettes),
      typography: getRandomItem(['Inter', 'Poppins', 'Roboto', 'Montserrat', 'Open Sans']),
      visualStyle: getRandomItem(['Minimalista', 'Moderno', 'Playful', 'Profissional', 'Tech-forward']),
      brandIdentity: generateBrandIdentity(category)
    },
    
    marketing: {
      launchStrategy: generateLaunchStrategy(category),
      domainName: generateDomainName(baseName),
      tiktokIdeas: generateTikTokIdeas(category),
      instagramIdeas: generateInstagramIdeas(category),
      youtubeIdeas: generateYoutubeIdeas(category),
      growthStrategy: generateGrowthStrategy(),
      seoStrategy: generateSEOStrategy(category)
    },
    
    financial: {
      estimatedCost: getRandomItem(['$10k-$25k', '$25k-$50k', '$50k-$100k', '$100k-$250k']),
      complexity: getRandomItem(['Baixa', 'Média', 'Média-Alta', 'Alta']),
      developmentTime: getRandomItem(['2-3 meses', '3-4 meses', '4-6 meses', '6-9 meses']),
      teamNeeded: generateTeamNeeded(filters?.teamSize),
      successChance: getRandomItem(['60-70%', '70-80%', '80-90%', '90%+']),
      scalability: getRandomItem(['Alta', 'Muito Alta', 'Moderada', 'Exponencial'])
    },
    
    aiScores: {
      originality: generateScore(),
      profitPotential: generateScore(),
      developmentEase: generateScore(),
      scalability: generateScore(),
      viralPotential: generateScore(),
      innovation: generateScore()
    },
    
    extras: {
      availableDomains: generateAvailableDomains(baseName),
      domainExtensions: ['.com', '.app', '.ai', '.io', '.co', '.tech'],
      mascotIdeas: generateMascotIdeas(category),
      alternativeSlogans: generateAlternativeSlogans(baseName, category),
      appName: baseName,
      companyName: `${baseName} Technologies`
    }
  };

  return project;
}

function generateName(): string {
  const prefixes = ['Smart', 'Quick', 'Pro', 'Meta', 'Hyper', 'Neo', 'Ultra', 'Super', 'Mega', 'Eco'];
  const roots = ['Flow', 'Hub', 'Sync', 'Link', 'Core', 'Base', 'Zone', 'Spot', 'Wave', 'Pulse'];
  const suffixes = ['ify', 'ly', 'io', 'ai', 'app', 'lab', 'box', 'kit', 'pro', 'max'];
  
  return `${getRandomItem(prefixes)}${getRandomItem(roots)}${getRandomItem(suffixes)}`;
}

function generateSlogan(): string {
  const slogans = [
    'O futuro, hoje',
    'Simples. Poderoso. Seu.',
    'Inovação que funciona',
    'Tecnologia com propósito',
    'Soluções reais, resultados reais',
    'A próxima evolução',
    'Pense diferente, faça melhor',
    'Sua vida, simplificada'
  ];
  return getRandomItem(slogans);
}

function generateShortDescription(category: string): string {
  return `Plataforma inovadora de ${category.toLowerCase()} que utiliza tecnologia de ponta para transformar a experiência do usuário.`;
}

function generateFullDescription(category: string, name: string): string {
  return `${name} é uma plataforma revolucionária no setor de ${category} que combina inteligência artificial, design intuitivo e funcionalidades avançadas para entregar uma experiência única. 

Nossa missão é democratizar o acesso a soluções de ${category.toLowerCase()} de alta qualidade, tornando-as acessíveis para todos. Com uma arquitetura escalável e foco na experiência do usuário, ${name} está posicionada para liderar o mercado e criar um impacto significativo.

A plataforma foi desenvolvida pensando nas necessidades reais dos usuários, com feedback contínuo e iterações baseadas em dados. Cada funcionalidade foi cuidadosamente planejada para resolver problemas específicos e entregar valor tangível desde o primeiro dia.`;
}

function generateProblem(category: string): string {
  const problems = [
    `O setor de ${category.toLowerCase()} sofre com soluções fragmentadas e caras`,
    `Falta de integração entre ferramentas de ${category.toLowerCase()}`,
    `Usuários enfrentam barreiras de entrada altas em ${category.toLowerCase()}`,
    `Soluções atuais de ${category.toLowerCase()} são complexas e pouco intuitivas`,
    `O mercado de ${category.toLowerCase()} carece de inovação real`
  ];
  return getRandomItem(problems);
}

function generateTargetAudience(category: string): string {
  const audiences = [
    `Profissionais de ${category.toLowerCase()} buscando eficiência`,
    `Consumidores modernos de 25-45 anos`,
    `Empresas de pequeno e médio porte`,
    `Usuários tech-savvy que valorizam experiência`,
    `Entusiastas de ${category.toLowerCase()}`
  ];
  return getRandomItem(audiences);
}

function generateDifferential(category: string): string {
  const differentials = [
    `IA que aprende e adapta ao usuário automaticamente`,
    `Integração nativa com todas as principais ferramentas`,
    `Interface 3x mais intuitiva que concorrentes`,
    `Preço 50% menor com funcionalidades superiores`,
    `Comunidade ativa com suporte 24/7`
  ];
  return getRandomItem(differentials);
}

function generateHowItWorks(category: string): string {
  return `1. Usuário se cadastra em menos de 30 segundos\n2. IA personaliza a experiência baseada no perfil\n3. Funcionalidades principais são apresentadas de forma guiada\n4. Usuário começa a ver resultados imediatos\n5. Sistema aprende com o uso e otimiza continuamente`;
}

function generateBenefits(category: string): string[] {
  const benefits = [
    `Economia de tempo significativa em tarefas de ${category.toLowerCase()}`,
    `Redução de custos em até 60% comparado a soluções tradicionais`,
    `Acesso a insights e dados antes indisponíveis`,
    `Experiência personalizada que evolui com você`,
    `Suporte e comunidade ativos 24/7`,
    `Atualizações constantes com novas funcionalidades`,
    `Segurança e privacidade de dados como prioridade`,
    `Integração fácil com ferramentas que você já usa`
  ];
  return getRandomItems(benefits, 5);
}

function generateCompetitors(category: string): string[] {
  const genericCompetitors = ['Soluções tradicionais do mercado', 'Concorrentes estabelecidos', 'Novas startups do setor'];
  return getRandomItems(genericCompetitors, 3);
}

function generateStrengths(): string[] {
  return [
    'Tecnologia proprietária e inovadora',
    'Equipe experiente e dedicada',
    'Modelo de negócio escalável',
    'Produto validado com early adopters',
    'Custo de aquisição de cliente competitivo'
  ];
}

function generateWeaknesses(): string[] {
  return [
    'Marca ainda em construção',
    'Recursos limitados para marketing inicial',
    'Dependência de terceiros para algumas funcionalidades',
    'Necessidade de educação de mercado'
  ];
}

function generateOpportunities(category: string): string[] {
  return [
    `Mercado de ${category.toLowerCase()} em crescimento acelerado`,
    'Tendência de digitalização pós-pandemia',
    'Abertura para novos players com propostas inovadoras',
    'Parcerias estratégicas com empresas estabelecidas',
    'Expansão internacional com baixo custo'
  ];
}

function generateRisks(category: string): string[] {
  return [
    'Entrada de grandes players no mercado',
    'Mudanças regulatórias no setor',
    'Saturação de mercado se não inovar constantemente',
    'Dependência de APIs de terceiros',
    'Riscos cibernéticos e de segurança'
  ];
}

function generateMVP(category: string): string[] {
  return [
    `Funcionalidade core de ${category.toLowerCase()}`,
    'Autenticação e perfil de usuário',
    'Dashboard básico com métricas',
    'Integração com 2-3 serviços principais',
    'Sistema de feedback e suporte'
  ];
}

function generateFutureFeatures(category: string): string[] {
  return [
    `IA avançada para ${category.toLowerCase()}`,
    'Integrações com 10+ serviços',
    'Versão mobile nativa',
    'API para desenvolvedores',
    'Marketplace interno',
    'Funcionalidades sociais e colaborativas',
    'Analytics avançados',
    'White-label para empresas'
  ];
}

function generateDevelopmentOrder(): string[] {
  return [
    '1. Infraestrutura e arquitetura',
    '2. Autenticação e gestão de usuários',
    '3. Funcionalidade core',
    '4. Dashboard e analytics básicos',
    '5. Integrações principais',
    '6. Sistema de pagamentos',
    '7. Mobile responsive',
    '8. AI features',
    '9. Marketplace e extensões'
  ];
}

function generateLogoSuggestion(name: string): string {
  const styles = [
    `Ícone minimalista com as letras ${name.substring(0, 2).toUpperCase()}`,
    'Símbolo abstrato que representa conexão e tecnologia',
    'Logo tipográfico moderno com gradiente sutil',
    'Ícone geométrico com animação sutil',
    'Wordmark com elemento gráfico integrado'
  ];
  return getRandomItem(styles);
}

function generateBrandIdentity(category: string): string {
  return `Marca moderna e acessível que transmite confiança e inovação no setor de ${category.toLowerCase()}. Identidade visual limpa com foco em usabilidade e profissionalismo, apelando tanto para usuários técnicos quanto para o público geral.`;
}

function generateLaunchStrategy(category: string): string {
  return `Lançamento em beta fechado com 100 usuários selecionados, seguido de expansão gradual. Estratégia de content marketing focado em ${category.toLowerCase()} e parcerias com influenciadores do setor. Campanha de PR destacando a inovação e diferenciais do produto.`;
}

function generateDomainName(name: string): string {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `${cleanName}.com`;
}

function generateTikTokIdeas(category: string): string[] {
  return [
    `Tutoriais rápidos de ${category.toLowerCase()} em 15s`,
    'Behind the scenes do desenvolvimento',
    'Dicas e hacks do produto',
    'Trends adaptados para o nicho',
    'User testimonials em formato curto'
  ];
}

function generateInstagramIdeas(category: string): string[] {
  return [
    `Carrosséis educativos sobre ${category.toLowerCase()}`,
    'Reels com demonstrações do produto',
    'Stories com Q&A',
    'Posts de equipe e cultura',
    'Infográficos com dados do setor'
  ];
}

function generateYoutubeIdeas(category: string): string[] {
  return [
    `Tutoriais completos de ${category.toLowerCase()}`,
    'Case studies de sucesso',
    'Comparativos com concorrentes',
    'Vlogs de desenvolvimento',
    'Webinars e Q&A ao vivo'
  ];
}

function generateGrowthStrategy(): string {
  return 'Foco em growth hacking com viral loops, programa de referência com incentivos, SEO técnico e conteúdo, parcerias estratégicas, e expansão para novos mercados verticalmente relacionados.';
}

function generateSEOStrategy(category: string): string {
  return `Otimização para palavras-chave de ${category.toLowerCase()} de cauda longa, criação de conteúdo educativo regular, link building através de guest posts, otimização técnica de performance, e estratégia de local SEO quando aplicável.`;
}

function generateTeamNeeded(teamSize?: 'individual' | 'small' | 'large'): string[] {
  if (teamSize === 'individual') {
    return ['Desenvolvedor Full-stack', 'Designer (freelance)', 'Marketing (freelance)'];
  }
  if (teamSize === 'small') {
    return ['CTO/Lead Developer', '2-3 Desenvolvedores', 'Designer UI/UX', 'Product Manager', 'Marketing Manager'];
  }
  return ['CEO', 'CTO', 'CPO', '3-5 Desenvolvedores', 'Designer UI/UX', 'Product Manager', 'Marketing Manager', 'Sales'];
}

function generateAvailableDomains(name: string): string[] {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return [
    `${cleanName}.app`,
    `${cleanName}.io`,
    `get${cleanName}.com`,
    `${cleanName}hq.com`,
    `use${cleanName}.com`
  ];
}

function generateMascotIdeas(category: string): string[] {
  const mascots = [
    'Robô amigável e futurista',
    'Animal estilizado relacionado ao setor',
    'Personagem humano caricaturado',
    'Criatura abstrata e geométrica',
    'Mascote baseado em emoji estilizado'
  ];
  return getRandomItems(mascots, 3);
}

function generateAlternativeSlogans(name: string, category: string): string[] {
  return [
    `${name}: ${category.toLowerCase()} redefinida`,
    `O futuro de ${category.toLowerCase()} é aqui`,
    `${category.toLowerCase()} simples, poderosa, sua`,
    `Inovação em cada ${category.toLowerCase().slice(0, -1)}`,
    `Sua jornada de ${category.toLowerCase()} começa aqui`
  ];
}

export function generateRandomProject(interest?: string, filters?: ProjectFilters): Project {
  return generateProject(interest, filters);
}

export function improveProject(project: Project, improvementType: 'profitable' | 'simple' | 'innovative'): Project {
  const improved = { ...project, id: Date.now().toString(), createdAt: new Date() };
  
  if (improvementType === 'profitable') {
    improved.monetization.subscription = 'Assinatura premium com múltiplos tiers';
    improved.aiScores.profitPotential = { score: 90 + Math.floor(Math.random() * 10), reason: 'Otimizado para maximização de receita' };
    improved.financial.successChance = '85-95%';
  } else if (improvementType === 'simple') {
    improved.development.technologies = ['Next.js', 'React', 'Tailwind CSS'];
    improved.financial.complexity = 'Baixa';
    improved.financial.estimatedCost = '$5k-$15k';
    improved.aiScores.developmentEase = { score: 85 + Math.floor(Math.random() * 15), reason: 'Simplificado para desenvolvimento rápido' };
  } else if (improvementType === 'innovative') {
    improved.development.apis = [...improved.development.apis, 'OpenAI API', 'Claude API', 'Computer Vision'];
    improved.aiScores.innovation = { score: 90 + Math.floor(Math.random() * 10), reason: 'Integrado com tecnologias de ponta' };
    improved.summary.differential = 'Tecnologia revolucionária nunca vista no mercado';
  }
  
  return improved;
}

export function mixProjects(project1: Project, project2: Project): Project {
  return {
    ...project1,
    id: Date.now().toString(),
    createdAt: new Date(),
    identity: {
      ...project1.identity,
      name: `${project1.identity.name.split(' ')[0]}${project2.identity.name.split(' ')[0]}`,
      slogan: project2.identity.slogan,
      category: project1.identity.category
    },
    summary: {
      ...project1.summary,
      differential: `Combina ${project1.summary.differential.toLowerCase()} com ${project2.summary.differential.toLowerCase()}`
    }
  };
}
