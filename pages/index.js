import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <h2>Grow your brand with data-driven marketing</h2>
        <p>We build campaigns that convert — SEO, paid ads, content, and growth strategy.</p>
        <a className="btn" href="#contact">Get a free consult</a>
      </section>

      <section className="services">
        <h3>Services</h3>
        <div className="grid">
          <div className="card">
            <h4>SEO</h4>
            <p>Improve organic visibility and traffic with technical & content SEO.</p>
          </div>
          <div className="card">
            <h4>Paid Media</h4>
            <p>High-ROI campaigns across search and social platforms.</p>
          </div>
          <div className="card">
            <h4>Content</h4>
            <p>Strategic, audience-first content that drives leads.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <h3>Contact</h3>
        <p>Reach out to start a project.</p>
        <form className="contact-form">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <textarea placeholder="How can we help?" />
          <button className="btn" type="button">Send</button>
        </form>
      </section>
    </Layout>
  )
}
