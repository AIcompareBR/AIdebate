'use client';

import { motion } from 'framer-motion';
import { X, Heart, Clock } from 'lucide-react';
import { Project } from '@/types/project';

interface HistoryPanelProps {
  history: Project[];
  favorites: Project[];
  onLoadProject: (project: Project) => void;
  onToggleFavorite: (project: Project) => void;
  onClose: () => void;
}

export default function HistoryPanel({
  history,
  favorites,
  onLoadProject,
  onToggleFavorite,
  onClose
}: HistoryPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-6 max-h-96 overflow-y-auto"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Histórico e Favoritos</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-secondary rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-6">
        {favorites.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Heart className="w-4 h-4 fill-primary text-primary" />
              Favoritos ({favorites.length})
            </h4>
            <div className="space-y-2">
              {favorites.map(project => (
                <motion.button
                  key={project.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => onLoadProject(project)}
                  className="w-full text-left p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="font-medium">{project.identity.name}</div>
                  <div className="text-sm text-muted-foreground">{project.identity.category}</div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {history.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Recentes ({history.length})
            </h4>
            <div className="space-y-2">
              {history.map(project => (
                <motion.button
                  key={project.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => onLoadProject(project)}
                  className="w-full text-left p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{project.identity.name}</div>
                      <div className="text-sm text-muted-foreground">{project.identity.category}</div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(project);
                      }}
                      className="p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites.some(f => f.id === project.id)
                            ? 'fill-primary text-primary'
                            : ''
                        }`}
                      />
                    </button>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {history.length === 0 && favorites.length === 0 && (
          <div className="text-center text-muted-foreground py-8">
            Nenhum projeto gerado ainda
          </div>
        )}
      </div>
    </motion.div>
  );
}
