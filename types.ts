import { useState, useRef } from 'react';
import { Plus, FileText, Trash2, User, Calendar } from 'lucide-react';
import { PLATFORM_META } from '../constants';
import type { Post, PostStatus } from '../types';

interface ListViewProps {
  posts: Post[];
  onNew: () => void;
  onOpen: (post: Post) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: PostStatus) => void;
}

const COLUMNS: { id: PostStatus; label: string }[] = [
  { id: 'brouillon', label: 'Brouillons' },
  { id: 'valide', label: 'Validées' },
  { id: 'publie', label: 'Publiées' },
  { id: 'archive', label: 'Archivées' },
];

export function ListView({ posts, onNew, onOpen, onDelete, onStatusChange }: ListViewProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<PostStatus | null>(null);
  const dragCounter = useRef<Record<string, number>>({});

  const handleDragStart = (e: React.DragEvent, postId: string) => {
    setDraggedId(postId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', postId);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDropTarget(null);
    dragCounter.current = {};
  };

  const handleDragEnter = (e: React.DragEvent, colId: PostStatus) => {
    e.preventDefault();
    dragCounter.current[colId] = (dragCounter.current[colId] || 0) + 1;
    setDropTarget(colId);
  };

  const handleDragLeave = (_e: React.DragEvent, colId: PostStatus) => {
    dragCounter.current[colId] = (dragCounter.current[colId] || 0) - 1;
    if (dragCounter.current[colId] <= 0) {
      dragCounter.current[colId] = 0;
      if (dropTarget === colId) setDropTarget(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, colId: PostStatus) => {
    e.preventDefault();
    const postId = e.dataTransfer.getData('text/plain');
    if (postId && draggedId) {
      const post = posts.find((p) => p.id === postId);
      if (post && post.status !== colId) {
        onStatusChange(postId, colId);
      }
    }
    setDraggedId(null);
    setDropTarget(null);
    dragCounter.current = {};
  };

  return (
    <div className="list-view">
      <div className="list-header">
        <div>
          <h1 className="page-title">Publications</h1>
          <p className="page-sub">Gérez vos contenus multi-plateformes</p>
        </div>
        <button className="btn-primary" onClick={onNew}>
          <Plus size={16} /> Nouvelle publication
        </button>
      </div>

      <div className="kanban">
        {COLUMNS.map((col) => {
          const colPosts = posts.filter((p) => p.status === col.id);
          const isOver = dropTarget === col.id && draggedId !== null;
          return (
            <div
              key={col.id}
              className={`kanban-col ${isOver ? 'kanban-col-over' : ''}`}
              onDragEnter={(e) => handleDragEnter(e, col.id)}
              onDragLeave={(e) => handleDragLeave(e, col.id)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              <div className="kanban-col-header">
                <span className={`kanban-col-dot status-dot-${col.id}`} />
                <span className="kanban-col-title">{col.label}</span>
                <span className="kanban-col-count">{colPosts.length}</span>
              </div>
              <div className="kanban-col-body">
                {colPosts.length === 0 ? (
                  <div className="kanban-empty">
                    <FileText size={16} />
                    <span>Aucune publication</span>
                  </div>
                ) : (
                  colPosts.map((post) => (
                    <KanbanCard
                      key={post.id}
                      post={post}
                      onOpen={onOpen}
                      onDelete={onDelete}
                      onDragStart={handleDragStart}
                      onDragEnd={handleDragEnd}
                      isDragging={draggedId === post.id}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface KanbanCardProps {
  post: Post;
  onOpen: (post: Post) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragEnd: () => void;
  isDragging: boolean;
}

function KanbanCard({ post, onOpen, onDelete, onDragStart, onDragEnd, isDragging }: KanbanCardProps) {
  const date = post.publishedAt && post.status === 'publie'
    ? new Date(post.publishedAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
    : new Date(post.updatedAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <div
      className={`kanban-card ${isDragging ? 'kanban-card-dragging' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, post.id)}
      onDragEnd={onDragEnd}
      onClick={() => onOpen(post)}
    >
      {post.imageData && (
        <div className="kanban-card-thumb" style={{ backgroundImage: `url(${post.imageData})` }} />
      )}
      <div className="kanban-card-body">
        <h4 className="kanban-card-title">{post.title || 'Sans titre'}</h4>
        <div className="post-card-targets">
          {post.targets.length > 0 && post.targets.map((t) => {
            const Icon = PLATFORM_META[t].icon;
            return (
              <span key={t} className="target-pill" style={{ background: PLATFORM_META[t].accent }}>
                <Icon size={14} />
              </span>
            );
          })}
        </div>
        <div className="kanban-card-meta">
          <span><User size={10} /> {post.author}</span>
          <span>
            <Calendar size={10} />
            {post.status === 'publie' && post.publishedAt ? ' Publié ' : ' '}
            {date}
          </span>
        </div>
        <button
          className="kanban-card-delete"
          onClick={(e) => {
            e.stopPropagation();
            if (confirm('Supprimer cette publication ?')) onDelete(post.id);
          }}
          title="Supprimer"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  );
}
