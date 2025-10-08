import React from "react";

function App() {
  return (
    <>
      {/* ✅ Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">MyWebsite</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link active" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#portfolio">Portfolio</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* ✅ Hero Section */}
      <header id="home" className="hero text-white text-center d-flex align-items-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Welcome to My Website</h1>
          <p className="lead">A modern responsive design built with Bootstrap</p>
          <a href="#services" className="btn btn-primary btn-lg mt-3">Get Started</a>
        </div>
      </header>

      {/* ✅ About Section */}
      <section id="about" className="py-5">
        <div className="container text-center">
          <h2 className="mb-4">About Us</h2>
          <p className="lead">
            We create modern, fast, and scalable websites with responsive design using Bootstrap.
          </p>
        </div>
      </section>

      {/* ✅ Services Section */}
      <section id="services" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-5">Our Services</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h5 className="card-title">Web Design</h5>
                  <p className="card-text">Beautiful and responsive UI using Bootstrap.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h5 className="card-title">Development</h5>
                  <p className="card-text">Fast, secure, and scalable websites with modern tech.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow">
                <div className="card-body">
                  <h5 className="card-title">SEO</h5>
                  <p className="card-text">Optimized websites to rank higher in search engines.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Portfolio Section */}
      <section id="portfolio" className="py-5">
        <div className="container text-center">
          <h2 className="mb-5">Our Work</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <img src="https://picsum.photos/400/300" className="img-fluid rounded shadow" alt="" />
            </div>
            <div className="col-md-4">
              <img src="https://picsum.photos/401/300" className="img-fluid rounded shadow" alt="" />
            </div>
            <div className="col-md-4">
              <img src="https://picsum.photos/402/300" className="img-fluid rounded shadow" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Contact Section */}
      <section id="contact" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Contact Us</h2>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows="4" placeholder="Message"></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Footer */}
      <footer className="footer text-center">
        <div className="container">
          <p>&copy; 2025 MyWebsite. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
