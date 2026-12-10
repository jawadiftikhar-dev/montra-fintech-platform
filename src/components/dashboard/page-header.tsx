export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="dash-page-head">
      <div className="dash-page-head__main">
        {eyebrow && <p className="dash-page-head__eyebrow">{eyebrow}</p>}
        <h1 className="dash-page-head__title">{title}</h1>
        {description && (
          <p className="dash-page-head__desc">{description}</p>
        )}
      </div>
      {actions && <div className="dash-page-head__actions">{actions}</div>}
    </div>
  );
}
