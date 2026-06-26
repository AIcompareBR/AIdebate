'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ProjectFilters } from '@/types/project';

interface FiltersPanelProps {
  filters: ProjectFilters;
  setFilters: (filters: ProjectFilters) => void;
}

export default function FiltersPanel({ filters, setFilters }: FiltersPanelProps) {
  const categories = [
    'Saúde', 'Educação', 'Produtividade', 'Entretenimento', 'Finanças',
    'Comércio', 'Social', 'Tecnologia', 'Sustentabilidade', 'Transporte',
    'Alimentação', 'Viagens', 'Esportes', 'Arte', 'Música'
  ];

  const platforms = [
    { id: 'web', label: 'Web' },
    { id: 'android', label: 'Android' },
    { id: 'ios', label: 'iOS' },
    { id: 'windows', label: 'Windows' },
    { id: 'linux', label: 'Linux' },
    { id: 'macos', label: 'macOS' }
  ];

  const updateFilter = (key: keyof ProjectFilters, value: any) => {
    setFilters({ ...filters, [key]: value });
  };

  const togglePlatform = (platformId: string) => {
    const currentPlatforms = filters.platform || [];
    const newPlatforms = currentPlatforms.includes(platformId as any)
      ? currentPlatforms.filter(p => p !== platformId)
      : [...currentPlatforms, platformId as any];
    setFilters({ ...filters, platform: newPlatforms });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-6 space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filtros</h3>
        <button
          onClick={() => setFilters({})}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Limpar filtros
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Categoria</label>
          <select
            value={filters.category || ''}
            onChange={(e) => updateFilter('category', e.target.value || undefined)}
            className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Todas</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Dificuldade</label>
          <select
            value={filters.difficulty || ''}
            onChange={(e) => updateFilter('difficulty', e.target.value as any || undefined)}
            className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Todas</option>
            <option value="beginner">Iniciante</option>
            <option value="intermediate">Intermediário</option>
            <option value="advanced">Avançado</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tempo Disponível</label>
          <select
            value={filters.timeAvailable || ''}
            onChange={(e) => updateFilter('timeAvailable', e.target.value as any || undefined)}
            className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Qualquer tempo</option>
            <option value="1week">1 semana</option>
            <option value="1month">1 mês</option>
            <option value="3months">3 meses</option>
            <option value="6months">6 meses</option>
            <option value="1year">1 ano</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Orçamento</label>
          <select
            value={filters.budget || ''}
            onChange={(e) => updateFilter('budget', e.target.value as any || undefined)}
            className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Qualquer orçamento</option>
            <option value="low">Baixo</option>
            <option value="medium">Médio</option>
            <option value="high">Alto</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Plataforma</label>
          <div className="flex flex-wrap gap-2">
            {platforms.map(platform => (
              <button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  filters.platform?.includes(platform.id as any)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {platform.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Usar IA</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="useAI"
                checked={filters.useAI === true}
                onChange={() => updateFilter('useAI', true)}
                className="w-4 h-4 text-primary"
              />
              <span className="text-sm">Sim</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="useAI"
                checked={filters.useAI === false}
                onChange={() => updateFilter('useAI', false)}
                className="w-4 h-4 text-primary"
              />
              <span className="text-sm">Não</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="useAI"
                checked={filters.useAI === undefined}
                onChange={() => updateFilter('useAI', undefined)}
                className="w-4 h-4 text-primary"
              />
              <span className="text-sm">Indiferente</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tamanho da Equipe</label>
          <select
            value={filters.teamSize || ''}
            onChange={(e) => updateFilter('teamSize', e.target.value as any || undefined)}
            className="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Qualquer tamanho</option>
            <option value="individual">Individual</option>
            <option value="small">Pequena (2-5)</option>
            <option value="large">Grande (6+)</option>
          </select>
        </div>
      </div>
    </motion.div>
  );
}
