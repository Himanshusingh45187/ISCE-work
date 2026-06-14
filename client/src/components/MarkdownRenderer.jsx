import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const MarkdownRenderer = ({ content }) => {
  return (
    <div className="markdown-body" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          code({node, inline, className, children, ...props}) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <div style={{ margin: '1rem 0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <SyntaxHighlighter
                  {...props}
                  children={String(children).replace(/\n$/, '')}
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{ margin: 0, background: 'var(--bg-primary)' }}
                />
              </div>
            ) : (
              <code {...props} className={className} style={{ background: 'var(--bg-primary)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.9em' }}>
                {children}
              </code>
            )
          },
          p({children}) {
            return <p style={{ marginBottom: '1rem' }}>{children}</p>;
          },
          ul({children}) {
             return <ul style={{ marginBottom: '1rem', paddingLeft: '2rem' }}>{children}</ul>;
          },
          ol({children}) {
             return <ol style={{ marginBottom: '1rem', paddingLeft: '2rem' }}>{children}</ol>;
          },
          li({children}) {
             return <li style={{ marginBottom: '0.25rem' }}>{children}</li>;
          },
          h1({children}) { return <h1 style={{ fontSize: '1.5em', marginTop: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>{children}</h1> },
          h2({children}) { return <h2 style={{ fontSize: '1.3em', marginTop: '1.5rem', marginBottom: '1rem' }}>{children}</h2> },
          h3({children}) { return <h3 style={{ fontSize: '1.1em', marginTop: '1.2rem', marginBottom: '0.8rem' }}>{children}</h3> },
          table({children}) { return <div style={{overflowX:'auto', marginBottom:'1rem'}}><table style={{width:'100%', borderCollapse:'collapse'}}>{children}</table></div> },
          th({children}) { return <th style={{border:'1px solid var(--border-color)', padding:'0.5rem', background:'var(--bg-primary)'}}>{children}</th> },
          td({children}) { return <td style={{border:'1px solid var(--border-color)', padding:'0.5rem'}}>{children}</td> }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
