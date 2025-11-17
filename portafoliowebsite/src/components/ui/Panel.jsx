export default function Panel({ title, subtitle, icon = null, children }) {
    const titleId = title ? `${title.replace(/\s+/g, '-').toLowerCase()}-id` : undefined;
  
    return (
      <section className="panel" role="region" aria-labelledby={titleId}>
        {(title || subtitle) && (
          <header className="panel-header">
            <div className="panel-header-left">
              {icon ? <span className="panel-icon" aria-hidden="true">{icon}</span> : null}
              {title ? <h2 id={titleId} className="panel-title">{title}</h2> : null}
            </div>
            {subtitle ? <p className="panel-subtitle">{subtitle}</p> : null}
          </header>
        )}
        <div className="panel-body">
          {children}
        </div>
      </section>
    );
  }
  