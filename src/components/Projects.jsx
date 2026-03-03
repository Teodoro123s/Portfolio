import React from 'react'

const sampleProjects = [
  { id: 1, title: 'Project One', desc: 'A cool project', link: '#' },
  { id: 2, title: 'Project Two', desc: 'Another cool project', link: '#' }
]

export default function Projects(){
  return (
    <section id="projects" className="projects container">
      <h3>Selected Projects</h3>
      <div className="project-list">
        {sampleProjects.map(p => (
          <article key={p.id} className="project">
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
            <a href={p.link}>View</a>
          </article>
        ))}
      </div>
    </section>
  )
}
