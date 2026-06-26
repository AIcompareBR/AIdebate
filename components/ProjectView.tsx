'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, Shuffle, Heart, Download, Share2, Copy, ChevronDown, ChevronUp, TrendingUp, DollarSign, Clock, Users, Zap, Lightbulb } from 'lucide-react';
import { Project } from '@/types/project';
import { improveProject, mixProjects } from '@/lib/projectGenerator';

interface ProjectViewProps {
  project: Project;
  onBack: () => void;
  onRegenerate: () => void;
  onSurprise: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
}

type Section = 'identity' | 'summary' | 'market' | 'development' | 'roadmap' | 'monetization' | 'branding' | 'marketing' | 'financial' | 'aiScores' | 'extras';

export default function ProjectView({
  project,
  onBack,
  onRegenerate,
  onSurprise,
  onToggleFavorite,
  isFavorite
}: ProjectViewProps) {
  const [expandedSections, setExpandedSections] = useState<Section[]>(['identity', 'summary']);
  const [showTools, setShowTools] = useState(false);

  const toggleSection = (section: Section) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleImprove = (type: 'profitable' | 'simple' | 'innovative') => {
    const improved = improveProject(project, type);
    window.location.reload();
  };

  const handleCopy = () => {
    const text = JSON.stringify(project, null, 2);
    navigator.clipboard.writeText(text);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.identity.name,
          text: project.identity.shortDescription,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share failed');
      }
    }
  };

  const handleExport = (format: 'pdf' | 'markdown' | 'txt') => {
    let content = '';
    let filename = '';
    let type = '';

    if (format === 'markdown') {
      content = generateMarkdown(project);
      filename = `${project.identity.name}.md`;
      type = 'text/markdown';
    } else if (format === 'txt') {
      content = generateText(project);
      filename = `${project.identity.name}.txt`;
      type = 'text/plain';
    }

    if (content) {
      const blob = new Blob([content], { type });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const generateMarkdown = (p: Project): string => {
    return `# ${p.identity.name}

${p.identity.slogan}

## Identidade
- **Nome:** ${p.identity.name}
- **Slogan:** ${p.identity.slogan}
- **Categoria:** ${p.identity.category}
- **Descrição Curta:** ${p.identity.shortDescription}
- **Descrição Completa:** ${p.identity.fullDescription}

## Resumo
- **Problema:** ${p.summary.problem}
- **Público-alvo:** ${p.summary.targetAudience}
- **Diferencial:** ${p.summary.differential}
- **Como Funciona:** ${p.summary.howItWorks}
- **Benefícios:**
${p.summary.benefits.map(b => `  - ${b}`).join('\n')}

## Mercado
- **Concorrentes:** ${p.market.competitors.join(', ')}
- **Pontos Fortes:** ${p.market.strengths.join(', ')}
- **Pontos Fracos:** ${p.market.weaknesses.join(', ')}
- **Oportunidades:** ${p.market.opportunities.join(', ')}
- **Riscos:** ${p.market.risks.join(', ')}
- **Potencial de Crescimento:** ${p.market.growthPotential}

## Desenvolvimento
- **Tecnologias:** ${p.development.technologies.join(', ')}
- **Linguagens:** ${p.development.languages.join(', ')}
- **Frameworks:** ${p.development.frameworks.join(', ')}
- **Banco de Dados:** ${p.development.database}
- **APIs:** ${p.development.apis.join(', ')}
- **Arquitetura:** ${p.development.architecture}

## Roadmap
- **MVP:** ${p.roadmap.mvp.join(', ')}
- **Funcionalidades Futuras:** ${p.roadmap.futureFeatures.join(', ')}
- **Ordem de Desenvolvimento:** ${p.roadmap.developmentOrder.join(', ')}
- **Tempo Estimado:** ${p.roadmap.estimatedTime}

## Monetização
- **Assinatura:** ${p.monetization.subscription}
- **Plano Gratuito:** ${p.monetization.freePlan}
- **Compras Internas:** ${p.monetization.inAppPurchases}
- **Publicidade:** ${p.monetization.advertising}
- **Venda Única:** ${p.monetization.oneTimeSale}
- **Licenciamento:** ${p.monetization.licensing}
- **Marketplace:** ${p.monetization.marketplace}
- **Outras Ideias:** ${p.monetization.otherIdeas.join(', ')}

## Branding
- **Logo:** ${p.branding.logoSuggestion}
- **Paleta de Cores:** ${p.branding.colorPalette.join(', ')}
- **Tipografia:** ${p.branding.typography}
- **Estilo Visual:** ${p.branding.visualStyle}
- **Identidade da Marca:** ${p.branding.brandIdentity}

## Marketing
- **Estratégia de Lançamento:** ${p.marketing.launchStrategy}
- **Nome de Domínio:** ${p.marketing.domainName}
- **Ideias TikTok:** ${p.marketing.tiktokIdeas.join(', ')}
- **Ideias Instagram:** ${p.marketing.instagramIdeas.join(', ')}
- **Ideias YouTube:** ${p.marketing.youtubeIdeas.join(', ')}
- **Estratégia de Crescimento:** ${p.marketing.growthStrategy}
- **Estratégia SEO:** ${p.marketing.seoStrategy}

## Financeiro
- **Custo Estimado:** ${p.financial.estimatedCost}
- **Complexidade:** ${p.financial.complexity}
- **Tempo de Desenvolvimento:** ${p.financial.developmentTime}
- **Equipe Necessária:** ${p.financial.teamNeeded.join(', ')}
- **Chance de Sucesso:** ${p.financial.successChance}
- **Escalabilidade:** ${p.financial.scalability}

## Notas da IA
- **Originalidade:** ${p.aiScores.originality.score}/100 - ${p.aiScores.originality.reason}
- **Potencial de Lucro:** ${p.aiScores.profitPotential.score}/100 - ${p.aiScores.profitPotential.reason}
- **Facilidade de Desenvolvimento:** ${p.aiScores.developmentEase.score}/100 - ${p.aiScores.developmentEase.reason}
- **Escalabilidade:** ${p.aiScores.scalability.score}/100 - ${p.aiScores.scalability.reason}
- **Potencial Viral:** ${p.aiScores.viralPotential.score}/100 - ${p.aiScores.viralPotential.reason}
- **Inovação:** ${p.aiScores.innovation.score}/100 - ${p.aiScores.innovation.reason}

## Extras
- **Domínios Disponíveis:** ${p.extras.availableDomains.join(', ')}
- **Extensões:** ${p.extras.domainExtensions.join(', ')}
- **Ideias de Mascote:** ${p.extras.mascotIdeas.join(', ')}
- **Slogans Alternativos:** ${p.extras.alternativeSlogans.join(', ')}
- **Nome do App:** ${p.extras.appName}
- **Nome da Empresa:** ${p.extras.companyName}
`;
  };

  const generateText = (p: Project): string => {
    return generateMarkdown(p);
  };

  const ScoreBar = ({ score, label }: { score: number; label: string }) => (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold">{score}/100</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`h-full rounded-full ${
            score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
          }`}
        />
      </div>
    </div>
  );

  const SectionCard = ({ title, icon: Icon, section, children }: { title: string; icon: any; section: Section; children: React.ReactNode }) => {
    const isExpanded = expandedSections.includes(section);
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-xl overflow-hidden"
      >
        <button
          onClick={() => toggleSection(section)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Icon className="w-5 h-5 text-primary" />
            <span className="font-semibold">{title}</span>
          </div>
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-6 pb-6 border-t border-border"
            >
              <div className="pt-4">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex items-center justify-between"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </motion.button>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleFavorite}
            className={`p-2 rounded-lg transition-colors ${
              isFavorite ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-secondary/80'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowTools(!showTools)}
            className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showTools && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 bg-card border border-border rounded-xl p-4"
          >
            <div className="flex flex-wrap gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onRegenerate}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Gerar Novamente
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onSurprise}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Shuffle className="w-4 h-4" />
                Surpreenda-me
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleImprove('profitable')}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <DollarSign className="w-4 h-4" />
                Mais Lucrativo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleImprove('simple')}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                Mais Simples
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleImprove('innovative')}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Lightbulb className="w-4 h-4" />
                Mais Inovador
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleExport('markdown')}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Exportar MD
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleExport('txt')}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Exportar TXT
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopy}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Copy className="w-4 h-4" />
                Copiar
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleShare}
                className="px-4 py-2 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Compartilhar
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 mb-6"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">{project.identity.name}</h1>
            <p className="text-xl text-muted-foreground">{project.identity.slogan}</p>
          </div>
          <span className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium">
            {project.identity.category}
          </span>
        </div>
        <p className="text-muted-foreground">{project.identity.shortDescription}</p>
      </motion.div>

      <div className="space-y-4">
        <SectionCard title="Identidade" icon={Sparkles} section="identity">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Descrição Completa</h4>
              <p className="text-muted-foreground whitespace-pre-line">{project.identity.fullDescription}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Resumo" icon={TrendingUp} section="summary">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Problema que Resolve</h4>
              <p className="text-muted-foreground">{project.summary.problem}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Público-alvo</h4>
              <p className="text-muted-foreground">{project.summary.targetAudience}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Diferencial</h4>
              <p className="text-muted-foreground">{project.summary.differential}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Como Funciona</h4>
              <p className="text-muted-foreground whitespace-pre-line">{project.summary.howItWorks}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Benefícios</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                {project.summary.benefits.map((benefit, i) => (
                  <li key={i}>{benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Mercado" icon={TrendingUp} section="market">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Concorrentes</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.market.competitors.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Pontos Fortes</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.market.strengths.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Pontos Fracos</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.market.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Oportunidades</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.market.opportunities.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Riscos</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.market.risks.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Potencial de Crescimento</h4>
              <p className="text-muted-foreground">{project.market.growthPotential}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Desenvolvimento" icon={Zap} section="development">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Tecnologias</h4>
              <div className="flex flex-wrap gap-2">
                {project.development.technologies.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-secondary rounded-full text-sm">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Linguagens</h4>
              <div className="flex flex-wrap gap-2">
                {project.development.languages.map((l, i) => (
                  <span key={i} className="px-3 py-1 bg-secondary rounded-full text-sm">{l}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Frameworks</h4>
              <div className="flex flex-wrap gap-2">
                {project.development.frameworks.map((f, i) => (
                  <span key={i} className="px-3 py-1 bg-secondary rounded-full text-sm">{f}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Banco de Dados</h4>
              <p className="text-muted-foreground">{project.development.database}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">APIs Úteis</h4>
              <div className="flex flex-wrap gap-2">
                {project.development.apis.map((a, i) => (
                  <span key={i} className="px-3 py-1 bg-secondary rounded-full text-sm">{a}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Arquitetura Sugerida</h4>
              <p className="text-muted-foreground">{project.development.architecture}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Roadmap" icon={Clock} section="roadmap">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">MVP</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.roadmap.mvp.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Funcionalidades Futuras</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.roadmap.futureFeatures.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Ordem de Desenvolvimento</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.roadmap.developmentOrder.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Tempo Estimado</h4>
              <p className="text-muted-foreground">{project.roadmap.estimatedTime}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Monetização" icon={DollarSign} section="monetization">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Assinatura</h4>
              <p className="text-muted-foreground">{project.monetization.subscription}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Plano Gratuito</h4>
              <p className="text-muted-foreground">{project.monetization.freePlan}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Compras Internas</h4>
              <p className="text-muted-foreground">{project.monetization.inAppPurchases}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Publicidade</h4>
              <p className="text-muted-foreground">{project.monetization.advertising}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Outras Ideias</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.monetization.otherIdeas.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Branding" icon={Sparkles} section="branding">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Sugestão de Logo</h4>
              <p className="text-muted-foreground">{project.branding.logoSuggestion}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Paleta de Cores</h4>
              <div className="flex gap-2">
                {project.branding.colorPalette.map((color, i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-lg border border-border"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Tipografia</h4>
              <p className="text-muted-foreground">{project.branding.typography}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Estilo Visual</h4>
              <p className="text-muted-foreground">{project.branding.visualStyle}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Marketing" icon={TrendingUp} section="marketing">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Estratégia de Lançamento</h4>
              <p className="text-muted-foreground">{project.marketing.launchStrategy}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Nome de Domínio</h4>
              <p className="text-muted-foreground">{project.marketing.domainName}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Ideias TikTok</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.marketing.tiktokIdeas.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Ideias Instagram</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.marketing.instagramIdeas.map((i, idx) => <li key={idx}>{i}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Ideias YouTube</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.marketing.youtubeIdeas.map((y, i) => <li key={i}>{y}</li>)}
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Financeiro" icon={DollarSign} section="financial">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Custo Estimado</h4>
              <p className="text-muted-foreground">{project.financial.estimatedCost}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Complexidade</h4>
              <p className="text-muted-foreground">{project.financial.complexity}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Tempo de Desenvolvimento</h4>
              <p className="text-muted-foreground">{project.financial.developmentTime}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Equipe Necessária</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.financial.teamNeeded.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Chance de Sucesso</h4>
              <p className="text-muted-foreground">{project.financial.successChance}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Escalabilidade</h4>
              <p className="text-muted-foreground">{project.financial.scalability}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Notas da IA" icon={Lightbulb} section="aiScores">
          <div className="space-y-4">
            <ScoreBar score={project.aiScores.originality.score} label="Originalidade" />
            <p className="text-sm text-muted-foreground">{project.aiScores.originality.reason}</p>
            
            <ScoreBar score={project.aiScores.profitPotential.score} label="Potencial de Lucro" />
            <p className="text-sm text-muted-foreground">{project.aiScores.profitPotential.reason}</p>
            
            <ScoreBar score={project.aiScores.developmentEase.score} label="Facilidade de Desenvolvimento" />
            <p className="text-sm text-muted-foreground">{project.aiScores.developmentEase.reason}</p>
            
            <ScoreBar score={project.aiScores.scalability.score} label="Escalabilidade" />
            <p className="text-sm text-muted-foreground">{project.aiScores.scalability.reason}</p>
            
            <ScoreBar score={project.aiScores.viralPotential.score} label="Potencial Viral" />
            <p className="text-sm text-muted-foreground">{project.aiScores.viralPotential.reason}</p>
            
            <ScoreBar score={project.aiScores.innovation.score} label="Inovação" />
            <p className="text-sm text-muted-foreground">{project.aiScores.innovation.reason}</p>
          </div>
        </SectionCard>

        <SectionCard title="Extras" icon={Sparkles} section="extras">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Domínios Disponíveis</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.extras.availableDomains.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Extensões Sugeridas</h4>
              <div className="flex flex-wrap gap-2">
                {project.extras.domainExtensions.map((e, i) => (
                  <span key={i} className="px-3 py-1 bg-secondary rounded-full text-sm">{e}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Ideias de Mascote</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.extras.mascotIdeas.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Slogans Alternativos</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {project.extras.alternativeSlogans.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Nome do App</h4>
              <p className="text-muted-foreground">{project.extras.appName}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Nome da Empresa</h4>
              <p className="text-muted-foreground">{project.extras.companyName}</p>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
