import './Card.css';

export default function Card({
  as: Component = 'div',
  title,
  action,
  interactive = false,
  className = '',
  children,
  ...rest
}) {
  const classes = ['card', interactive && 'card--interactive', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {(title || action) && (
        <div className="card__header">
          {title && <h2 className="card__title">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </Component>
  );
}