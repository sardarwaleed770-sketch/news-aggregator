import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Tag } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

export default function TagsOverviewPage() {
  const { tags, articles, t } = useFeed();

  return (
    <WorkspaceLayout title={t.tags}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.privateTagsOverview}</h1>
          <p className="page-subtitle">
            {t.tagsSubtitle}
          </p>
        </div>

        <Link to="/app/tags/new" className="btn btn-primary">
          <Plus size={16} />
          <span>{t.createTag}</span>
        </Link>
      </div>

      <div className="tags-grid">
        {tags.map((tag) => {
          const count = articles.filter((a) => a.tagIds.includes(tag.id)).length;
          return (
            <Link key={tag.id} to={`/app/tags/${tag.id}`} className="tag-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy-900)' }}>
                  {tag.name}
                </span>
                <Tag size={16} color="var(--teal-600)" />
              </div>

              <div>
                <span className="badge badge-active">
                  {count} {count === 1 ? 'article' : 'articles'}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </WorkspaceLayout>
  );
}
