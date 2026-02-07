export default function Layout({ children }) {
  return (
    <div className="site">
      <header className="site-header">
        <div className="container">
          <h1 className="logo">DigiMark</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/blog">Blog</a>
          </nav>
        </div>
      </header>

      <main className="container">{children}</main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} DigiMark — Online Marketing</div>
      </footer>
    </div>
  )
}
