import React from 'react'

export default function NewsCard({ article, lightOverlay = false }) {
  const { title, category, date, image } = article

  return (
    <div className={`post-card ${lightOverlay ? 'light-overlay' : ''}`}>
      <img src={image} alt={title} />
      <div className="post-overlay">
        {date && <div className="post-meta">{date}</div>}
        <h3 className="post-title">{title}</h3>
        {category && <div className="post-tags">{category}</div>}
        {lightOverlay && (
          <i className="fas fa-arrow-right" style={{ marginTop: '10px', color: '#333' }}></i>
        )}
      </div>
      {!lightOverlay && (
        <div className="arrow-icon">
          <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
        </div>
      )}
    </div>
  )
}