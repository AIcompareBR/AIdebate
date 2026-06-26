'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Shuffle, History, Heart, Filter, X } from 'lucide-react';
import { generateRandomProject } from '@/lib/projectGenerator';
import { Project, ProjectFilters } from '@/types/project';
import ProjectView from '@/components/ProjectView';
import FiltersPanel from '@/components/FiltersPanel';
import HistoryPanel from '@/components/HistoryPanel';

export default function Home() {
  const [interest, setInterest] = useState('');
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [history, setHistory] = useState<Project[]>([]);
  const [favorites, setFavorites] = useState<Project[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [filters, setFilters] = useState<ProjectFilters>({});
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newProject = generateRandomProject(interest || undefined, filters);
      setCurrentProject(newProject);
      setHistory(prev => [newProject, ...prev].slice(0, 20));
      setIsGenerating(false);
    }, 1500);
  };

  const handleSurprise = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newProject = generateRandomProject(undefined, filters);
      setCurrentProject(newProject);
      setHistory(prev => [newProject, ...prev].slice(0, 20));
      setIsGenerating(false);
    }, 1500);
  };

  const toggleFavorite = (project: Project) => {
    const isFavorite = favorites.some(f => f.id === project.id);
    if (isFavorite) {
      setFavorites(prev => prev.filter(f => f.id !== project.id));
    } else {
      setFavorites(prev => [...prev, project]);
    }
  };

  const loadProject = (project: Project) => {
    setCurrentProject(project);
    setShowHistory(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!currentProject ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center min-h-[80vh]"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="mb-8"
            >
              <Sparkles className="w-24 h-24 text-primary" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent"
            >
              Random Project
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-muted-foreground text-center mb-12 max-w-2xl"
            >
              Gere ideias completas de projetos com Inteligência Artificial.
              <br />
              Pronto para começar a desenvolver.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="w-full max-w-2xl space-y-4"
            >
              <div className="relative">
                <input
                  type="text"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  placeholder="Digite seu interesse (ex: jogos, IA, saúde...)"
                  className="w-full px-6 py-4 text-lg bg-card border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="flex-1 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-5 h-5" />
                      </motion.div>
                      Gerando...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Gerar Projeto
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSurprise}
                  disabled={isGenerating}
                  className="px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Shuffle className="w-5 h-5" />
                  Surpreenda-me
                </motion.button>
              </div>

              <div className="flex gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-6 py-3 bg-card border border-input rounded-xl hover:bg-secondary transition-all flex items-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  Filtros
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowHistory(!showHistory)}
                  className="px-6 py-3 bg-card border border-input rounded-xl hover:bg-secondary transition-all flex items-center gap-2 relative"
                >
                  <History className="w-4 h-4" />
                  Histórico
                  {history.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                      {history.length}
                    </span>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowHistory(true)}
                  className="px-6 py-3 bg-card border border-input rounded-xl hover:bg-secondary transition-all flex items-center gap-2 relative"
                >
                  <Heart className="w-4 h-4" />
                  Favoritos
                  {favorites.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                      {favorites.length}
                    </span>
                  )}
                </motion.button>
              </div>
            </motion.div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full max-w-2xl mt-6"
                >
                  <FiltersPanel filters={filters} setFilters={setFilters} />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full max-w-2xl mt-6"
                >
                  <HistoryPanel
                    history={history}
                    favorites={favorites}
                    onLoadProject={loadProject}
                    onToggleFavorite={toggleFavorite}
                    onClose={() => setShowHistory(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <ProjectView
            project={currentProject}
            onBack={() => setCurrentProject(null)}
            onRegenerate={handleGenerate}
            onSurprise={handleSurprise}
            onToggleFavorite={() => toggleFavorite(currentProject)}
            isFavorite={favorites.some(f => f.id === currentProject.id)}
          />
        )}
      </div>
    </div>
  );
}
