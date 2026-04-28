"use client";

const Header = () => {
  const coverStyle = {
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };
  const basePath = "/images";
 

  return (
    <>
      <header className="transparent nav-up">
        <div id="topbar" style={coverStyle}>
          <div className="container" style={coverStyle}>
            <div className="row" style={coverStyle}>
              <div className="col-lg-12" style={coverStyle}>
                <div className="d-flex justify-content-between xs-hide" style={coverStyle}>
                  <div className="d-flex" style={coverStyle}>
                    <div className="topbar-widget me-3" style={coverStyle}>
                      <a href="#">
                        <i className="icofont-location-pin"></i>
                        123 Cyber Street, Los Angeles, CA
                      </a>
                    </div>
                    <div className="topbar-widget me-3" style={coverStyle}>
                      <a href="#">
                        <i className="icofont-phone"></i>
                        +1 800 987 654
                      </a>
                    </div>
                    <div className="topbar-widget me-3" style={coverStyle}>
                      <a href="#">
                        <i className="icofont-envelope"></i>
                        contact@cyberguard.com
                      </a>
                    </div>
                  </div>

                  <div className="d-flex" style={coverStyle}>
                    <div className="social-icons" style={coverStyle}>
                      <a href="#"><i className="fa-brands fa-facebook fa-lg"></i></a>
                      <a href="#"><i className="fa-brands fa-x-twitter fa-lg"></i></a>
                      <a href="#"><i className="fa-brands fa-youtube fa-lg"></i></a>
                      <a href="#"><i className="fa-brands fa-pinterest fa-lg"></i></a>
                      <a href="#"><i className="fa-brands fa-instagram fa-lg"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="clearfix" style={coverStyle}></div>
          </div>
        </div>

        <div className="container" style={coverStyle}>
          <div className="row" style={coverStyle}>
            <div className="col-md-12" style={coverStyle}>
              <div className="de-flex sm-pt10" style={coverStyle}>
                <div className="de-flex-col">
                  {/* logo begin */}
                  <div id="logo">
                    <a href="#">
                      <img className="logo-main"src={`${basePath}/vr-logo.png`} alt="Vr Consulting logo" />
                      <img className="logo-mobile"src={`${basePath}/vr-logo.png`} alt="Vr Consulting logo" />
                    </a>
                  </div>
                </div>

                <div className="de-flex-col header-col-mid" style={coverStyle}>
                  <ul id="mainmenu">
                    <li className="menu-item-has-children has-child">
                      <a className="menu-item" href="index.html">Home</a>
                      <ul>
                        <li><a href="index.html">Homepage 1</a></li>
                        <li><a href="homepage-2.html">Homepage 2</a></li>
                        <li><a href="homepage-3.html">Homepage 3</a></li>
                        <li><a href="homepage-4.html">Homepage 4</a></li>
                        <li><a href="homepage-5.html">Homepage 5</a></li>
                        <li><a href="homepage-6.html">Homepage 6</a></li>
                        <li><a href="homepage-7.html">Homepage 7</a></li>
                        <li><a href="homepage-8.html">New: Homepage 8</a></li>
                      </ul>
                    </li>

                    <li className="menu-item-has-children has-child">
                      <a className="menu-item" href="services.html">Services</a>
                      <ul>
                        <li><a href="services.html">Services 1</a></li>
                        <li><a href="services-2.html">Services 2</a></li>
                        <li><a href="services-3.html">Services 3</a></li>
                        <li><a href="service-single.html">Services Single</a></li>
                        <li><a href="pricing.html">Pricing</a></li>
                        <li><a href="appointment.html">Appointment</a></li>
                      </ul>
                    </li>

                    <li className="menu-item-has-children has-child">
                      <a className="menu-item" href="about.html">About</a>
                      <ul>
                        <li><a href="about.html">About</a></li>
                        <li><a href="team.html">Our Team</a></li>
                        <li><a href="careers.html">Careers</a></li>
                        <li><a href="gallery-filter.html">Gallery Filter</a></li>
                        <li><a href="gallery-carousel.html">Gallery Carousel</a></li>
                      </ul>
                    </li>

                    <li className="menu-item-has-children has-child">
                      <a className="menu-item" href="projects.html">Projects</a>
                      <ul>
                        <li><a href="projects.html">Projects 1</a></li>
                        <li><a href="projects-2.html">Projects 2</a></li>
                        <li><a href="project-single.html">Project Single</a></li>
                      </ul>
                    </li>

                    <li><a className="menu-item" href="blog.html">Blog</a></li>
                    <li><a className="menu-item" href="contact.html">Contact Us</a></li>
                  </ul>
                </div>

                <div className="de-flex-col" style={coverStyle}>
                  <div className="menu_side_area" style={coverStyle}>
                    <a href="appointment.html" className="btn-main fx-slide btn-line me-2">
                      <span>Start For Free</span>
                    </a>
                    <a href="pricing.html" className="btn-main fx-slide">
                      <span>Explore Pricing</span>
                    </a>
                    <span id="menu-btn"></span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;