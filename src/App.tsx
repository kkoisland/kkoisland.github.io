import { useState, useEffect } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaMedium,
  FaInstagram,
  FaBook,
} from 'react-icons/fa';
import { FaBluesky, FaXTwitter } from 'react-icons/fa6';
import { SiSpeakerdeck, SiSubstack } from 'react-icons/si';
import { BsSun, BsMoon } from 'react-icons/bs';

import zennIconLight from './assets/zenn-icon.svg';
import zennIconDark from './assets/zenn-icon-white.svg';

const projects: {
  name: string;
  repo: string;
  description: string;
  icon?: string;
}[] = [
  {
    name: 'React Confetti Playground',
    repo: 'react-confetti-playground',
    description: 'Tune confetti and copy the React code.',
  },
  {
    name: 'Stable Context Map',
    repo: 'stable-context-map',
    description: 'A map that stays put while you search.',
    icon: '/stable-context-map.png',
  },
  {
    name: 'Doc Writer',
    repo: 'doc-writer',
    description: 'A Markdown editor that exports to Word.',
  },
  {
    name: 'Slides',
    repo: 'slides-slidev',
    description: 'A gallery of my slide decks.',
  },
];

function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const zennIcon = isDarkMode ? zennIconDark : zennIconLight;

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => setIsDarkMode(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isWide = windowWidth >= 640;
  const hoverColor = '#818cf8';

  const sectionGap = { marginTop: '3rem' };
  const headingStyle: React.CSSProperties = { fontSize: '1.5rem', marginBottom: '1rem' };

  const externalLink: React.CSSProperties = {
    color: 'inherit',
    textDecoration: 'underline',
    fontWeight: 'bold',
    transition: 'color 0.2s ease',
  };

  const hover = {
    enter: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.currentTarget.style.color = hoverColor;
    },
    leave: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.currentTarget.style.color = 'inherit';
    },
  };


  return (
    <div
      className={isDarkMode ? 'dark' : ''}
      style={{
        backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
        color: isDarkMode ? '#e2e8f0' : '#1f2937',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center',
        fontSize: '1.05rem',
      }}
    >
      <button
        onClick={toggleTheme}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: 'none',
          border: 'none',
          fontSize: '1.5rem',
          cursor: 'pointer',
          outline: 'none',
          color: isDarkMode ? '#e2e8f0' : '#1f2937',
        }}
        aria-label={
          isDarkMode ? 'Dark mode. Switch to light mode' : 'Light mode. Switch to dark mode'
        }
      >
        {isDarkMode ? <BsMoon /> : <BsSun />}
      </button>

      {/* Name & intro */}
      <section style={{ marginTop: '3rem', textAlign: 'center' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
          }}
        >
          <img
            src="/profile-icon.png"
            alt="Profile icon"
            style={{
              width: 120,
              height: 120,
              borderRadius: '30%',
              objectFit: 'contain',
              backgroundColor: '#fff',
            }}
          />
          <h1 style={{ fontSize: '2rem', margin: 0 }}>Keiko Higuchi</h1>
        </div>
        <p style={{ fontSize: '1.2rem' }}>Frontend Engineer</p>
        <p style={{ marginTop: '1rem', lineHeight: 1.6 }}>
          Based in the US. I design and build with React, TypeScript, and Claude Code.
        </p>
      </section>

      {/* Book */}
      <section style={sectionGap}>
        <h2 style={headingStyle}>Book</h2>
        <div
          style={{
            display: 'flex',
            flexDirection: isWide ? 'row' : 'column',
            alignItems: isWide ? 'flex-start' : 'center',
            justifyContent: 'center',
            gap: '1.5rem',
            textAlign: isWide ? 'left' : 'center',
            maxWidth: '720px',
            margin: '0 auto',
          }}
        >
          <a
            href="https://www.amazon.co.jp/dp/B0HXFSCFKQ"
            style={{ flexShrink: 0 }}
          >
            <img
              src="/hakkutsu-react-cover.webp"
              alt="発掘！ぼくらの React cover"
              style={{ width: 160, display: 'block' }}
            />
          </a>
          <div>
            <p style={{ margin: '0 0 0.1rem', fontWeight: 'bold', fontSize: '1.05rem' }}>
              発掘！ぼくらの React (JP)
            </p>
            <p style={{ margin: '0 0 0.5rem', fontStyle: 'italic', fontSize: '0.95rem' }}>
              "Unearthing Our React"
            </p>
            <p style={{ margin: '0 0 1rem', lineHeight: 1.6 }}>
              Co-authored with React Tokyo members. I wrote the chapters on React Confetti and React Intl.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                justifyContent: isWide ? 'flex-start' : 'center',
              }}
            >
              {[
                { label: 'Amazon', url: 'https://www.amazon.co.jp/dp/B0HXFSCFKQ' },
                { label: 'React Confetti demo', url: 'https://www.kkoisland.com/react-confetti-app/' },
                { label: 'React Intl demo', url: 'https://www.kkoisland.com/react-confetti-intl/' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  style={externalLink}
                  onMouseEnter={hover.enter}
                  onMouseLeave={hover.leave}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section style={sectionGap}>
        <h2 style={headingStyle}>Projects</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isWide ? '1fr 1fr' : '1fr',
            gap: '1rem',
            maxWidth: '720px',
            margin: '0 auto',
            textAlign: 'left',
          }}
        >
          {projects.map((project) => (
            <div
              key={project.repo}
              style={{
                padding: '1rem',
                border: `1px solid ${isDarkMode ? '#334155' : '#e5e7eb'}`,
                borderRadius: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                {project.icon && (
                  <img
                    src={project.icon}
                    alt=""
                    style={{ width: 28, height: 28, objectFit: 'contain', flexShrink: 0 }}
                  />
                )}
                <p style={{ margin: 0, fontWeight: 'bold' }}>{project.name}</p>
              </div>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.95rem' }}>{project.description}</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a
                  href={`https://www.kkoisland.com/${project.repo}/`}
                  style={externalLink}
                  onMouseEnter={hover.enter}
                  onMouseLeave={hover.leave}
                >
                  Demo
                </a>
                <a
                  href={`https://github.com/kkoisland/${project.repo}`}
                  style={externalLink}
                  onMouseEnter={hover.enter}
                  onMouseLeave={hover.leave}
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '1rem' }}>
          <a
            href="https://github.com/kkoisland?tab=repositories"
            style={externalLink}
            onMouseEnter={hover.enter}
            onMouseLeave={hover.leave}
          >
            More on GitHub
          </a>
        </p>
      </section>

      {/* Writing */}
      <section style={sectionGap}>
        <h2 style={headingStyle}>Writing</h2>
        <div>
          <p style={{ margin: '0 0 0.1rem', fontWeight: 'bold' }}>Tech Tidbits</p>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.95rem' }}>
            Technology and AI, made simple. Built with React and Waku.
          </p>
          <div
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}
          >
            {[
              { label: 'English', url: 'https://blog.kkoisland.com/en/' },
              { label: '日本語', url: 'https://blog.kkoisland.com/ja/' },
              { label: 'GitHub', url: 'https://github.com/kkoisland/cast-pub' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.url}
                style={externalLink}
                onMouseEnter={hover.enter}
                onMouseLeave={hover.leave}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div
          style={{
            marginTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.25rem',
            justifyContent: 'center',
          }}
        >
          {[
            {
              label: 'Zenn (JP)',
              icon: (
                <img
                  src={zennIcon}
                  alt="Zenn icon"
                  style={{ width: '1.5rem', height: '1.5rem', objectFit: 'contain', display: 'block' }}
                />
              ),
              url: 'https://zenn.dev/kkoisland',
            },
            { label: 'Medium (EN)', icon: <FaMedium />, url: 'https://medium.com/@kkoisland' },
            {
              label: 'Substack (JP / EN)',
              icon: <SiSubstack />,
              url: 'https://kkoisland.substack.com/',
            },
            {
              label: 'Speaker Deck (EN)',
              icon: <SiSpeakerdeck />,
              url: 'https://speakerdeck.com/kkoisland',
            },
            {
              label: 'Past Writings (JP)',
              icon: <FaBook />,
              url: 'https://past.kkoisland.com/',
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                color: 'inherit',
                textDecoration: 'none',
                fontSize: '0.9rem',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={hover.enter}
              onMouseLeave={hover.leave}
            >
              <span style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center' }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section style={sectionGap}>
        <h2 style={headingStyle}>Interests</h2>
        <p style={{ fontSize: '1rem', margin: '0 0 0.5rem' }}>
          Watching sports after work: Sharks (NHL), 49ers (NFL), Warriors (NBA), Japanese players in MLB, and F1
        </p>
        <p style={{ fontSize: '1rem', margin: 0 }}>
          Jogging, Japanese Mythology, Greek Mythology, History
        </p>
      </section>

      {/* SNS links */}
      <section style={sectionGap}>
        <p
          style={{
            fontSize: '0.85rem',
            color: isDarkMode ? '#94a3b8' : '#6b7280',
            marginBottom: '0.75rem',
          }}
        >
          Social accounts are mainly for contact.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.25rem',
            justifyContent: 'center',
          }}
        >
          {[
            { label: 'GitHub', icon: <FaGithub />, url: 'https://github.com/kkoisland' },
            {
              label: 'LinkedIn',
              icon: <FaLinkedin />,
              url: 'https://www.linkedin.com/in/keiko-higuchi-b554449/',
            },
            { label: 'X (JP)', icon: <FaXTwitter />, url: 'https://x.com/kkoisland' },
            {
              label: 'Bluesky',
              icon: <FaBluesky />,
              url: 'https://bsky.app/profile/kkoisland.bsky.social',
            },
            {
              label: 'Instagram',
              icon: <FaInstagram />,
              url: 'https://www.instagram.com/kkoisland17/',
            },
            {
              label: 'Facebook',
              icon: <FaFacebook />,
              url: 'https://www.facebook.com/keiko.higuchi.509',
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                color: 'inherit',
                textDecoration: 'none',
                fontSize: '0.9rem',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={hover.enter}
              onMouseLeave={hover.leave}
            >
              <span style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center' }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </section>

      <footer
        style={{
          marginTop: '3rem',
          fontSize: '0.9rem',
          color: isDarkMode ? '#64748b' : '#6b7280',
          textAlign: 'center',
          paddingBottom: '1rem',
        }}
      >
        © 2026 Keiko Higuchi
        <br />
        keiko [at] kkoisland.com
        <br />
        Also known as Keiko Higuchi-Nishiyama in Japan.
        <br />
        This site uses Google Analytics.
      </footer>
    </div>
  );
}

export default App;
