import Layout from '../../components/Layout'

const posts = [
  { id: '1', title: 'Marketing Trends 2026', excerpt: 'Key strategies to watch this year.' },
  { id: '2', title: 'SEO Checklist', excerpt: 'Technical and content SEO basics.' }
]

export default function Blog() {
  return (
    <Layout>
      <section className="blog-list">
        <h2>Blog</h2>
        <ul>
          {posts.map(p => (
            <li key={p.id} className="post">
              <a href={`/blog/${p.id}`}>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  )
}
