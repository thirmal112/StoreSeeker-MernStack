import React from 'react';

const BreadcrumbNav = ({ items, onNavigate }) => {
  return (
    <div className="breadcrumb">
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <button
            className={`breadcrumb-item ${item.active ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            disabled={item.active}
          >
            {item.label}
          </button>
          {idx < items.length - 1 && <span className="breadcrumb-sep">/</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default BreadcrumbNav;
