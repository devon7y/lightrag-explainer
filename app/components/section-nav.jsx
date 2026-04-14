'use client'

import { useEffect, useRef, useState } from 'react'

export default function SectionNav({ items }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  function scrollToSlide(id, behavior = 'smooth') {
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({ behavior, block: 'start', inline: 'nearest' })
  }

  function handleNavigate(event, id) {
    event.preventDefault()
    window.history.replaceState(null, '', `#${id}`)
    scrollToSlide(id, 'smooth')
    setIsOpen(false)
  }

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-22% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.55, 0.75],
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [items])

  useEffect(() => {
    function handlePointerDown(event) {
      if (!menuRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, '')

    if (hashId) {
      requestAnimationFrame(() => scrollToSlide(hashId, 'auto'))
    }

    function handleHashChange() {
      const nextId = window.location.hash.replace(/^#/, '')
      if (nextId) {
        scrollToSlide(nextId, 'smooth')
      }
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <div className="floating-menu" ref={menuRef}>
      <button
        type="button"
        className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
        aria-label={isOpen ? 'Close slide menu' : 'Open slide menu'}
        aria-expanded={isOpen}
        aria-controls="slide-menu"
        onClick={() => setIsOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <div id="slide-menu" className={`menu-panel ${isOpen ? 'is-open' : ''}`}>
        <div className="menu-panel__header">
          <p className="eyebrow">LightRAG Explainer</p>
          <p className="brand-meta">Slides</p>
        </div>
        <nav className="menu-links" aria-label="Page sections">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={item.id === activeId ? 'is-current' : ''}
              onClick={(event) => handleNavigate(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
