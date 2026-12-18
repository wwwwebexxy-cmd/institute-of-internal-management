import React, { useEffect } from 'react';
import '../styles/Home.css';

function Home() {
  useEffect(() => {
    // Basic init if custom JS relies on document ready
    if (window.customInit) {
      window.customInit();
    }

    // Initialize Bootstrap Carousel for auto-slide
    const carouselElement = document.getElementById('featuredEventCarousel');
    if (carouselElement && window.bootstrap) {
      new window.bootstrap.Carousel(carouselElement, {
        interval: 4000,
        ride: 'carousel'
      });
    }
  }, []);

  return (
    <>
      <title>Team Ikigai Pandikkad | Fostering Growth Through Culture, Leadership, and Service</title>
      <meta name="description" content="Welcome to the official website of Team Ikigai Pandikkad. Explore our socio-cultural events, community programs, leadership training, and charity initiatives." />
      <meta name="keywords" content="Ikigai, Team Ikigai, Events, Blog, Gallery, Services, Pandikkad, Team Ikigai Pandikkad, Organization, Organization Pandikkad" />

      {/* Featured Event Slider */}
      <div className="featured-event-wrapper">
        <div className="featured-event-slider">
          <div id="featuredEventCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4000">
            <div className="carousel-indicators">
              <button type="button" data-bs-target="#featuredEventCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
              <button type="button" data-bs-target="#featuredEventCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src="https://media.raihsuite.com/RS0002/web/wa-mlp/RS0002_web_wa-mlp_wa-mlp-home-broucher.webp" alt="Wa-Malappuram Event Broucher" />
              </div>
              <div className="carousel-item">
                <img src="https://media.raihsuite.com/RS0002/web/VTS-Charity/RS0002_web_VTS-Charity_ikigai-vts-charity-broucher.webp" alt="Ikigai VTS Charity" />
                <div className="carousel-caption-overlay">
                  <a href="/ikigai-vts-charity" className="btn-charity-discover">
                    Discover more <i className="feather-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>


            <button className="carousel-control-prev" type="button" data-bs-target="#featuredEventCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#featuredEventCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          {/* Creative Marquee Bar Attached to Slider */}
          <div className="slider-marquee-bar">
            <div className="marquee-content">
              <span>Wa-Malappuram Mega Event - Coming soon • Ikigai VTS Charity Launch - May 31 • <span className="highlight-text">Join the Movement • Discover your Ikigai •</span></span>
              <span>Wa-Malappuram Mega Event - Coming soon • Ikigai VTS Charity Launch - May 31 • <span className="highlight-text">Join the Movement • Discover your Ikigai •</span></span>
            </div>
          </div>
        </div>
      </div>


      {/* Banner Top */}
      <div className="aon-bnrs2-area">
        <div className="container">
          <div className="row align-items-center">
            {/* Banner Left */}
            <div className="col-lg-6 col-md-12">
              <div className="aon-bnrs2-left">
                <h1 className="ao-baner2-title">Come Together <br />For A Better Decision</h1>
                <p className="ao-baner2-text">Join Team Ikigai in making impactful choices for a better future. Through collaboration, empowerment and social engineering, we create meaningful change together.</p>
              </div>
            </div>
            {/* Banner Right */}
            <div className="col-lg-6 col-md-12">
              <div className="aon-bnrs2-right">
                <div className="top-bar2-pic-one">
                  <img src="https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_maing.webp" alt="Team Ikigai Community Gathering" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="myTab" className="ao-uc-classes-left">
        <div className="ao-section2-head">
          <h2 className="ao-section2-head-title">Team Ikigai</h2>
          <p>A registered socio-cultural organization dedicated to personal growth, social empowerment, community welfare through leadership, charity and cultural initiatives. We inspire individuals to find their purpose and create a positive impact.</p>
        </div>
        <ul className="nav" id="pills-tab" role="tablist">
          <div className="row w-100 m-0">
            <div className="col-lg-6 col-md-6 col-12 mb-3 mb-md-0 pb-3 pb-md-0 pe-md-2">
              <li className="nav-item h-100">
                <div className="nav-link active h-100" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home">
                  <div className="ao-up-class-bx h-100 d-flex align-items-center" style={{ minHeight: '145px' }}>
                    <div className="ao-up-class-info w-100">
                      <h4 className="ao-title">OUR VISION</h4>
                      <p className="mb-0">To be the best organization to enrich the quality of life.</p>
                    </div>
                  </div>
                </div>
              </li>
            </div>
            <div className="col-lg-6 col-md-6 col-12 ps-md-2">
              <li className="nav-item h-100">
                <div className="nav-link h-100" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills-contact">
                  <div className="ao-up-class-bx h-100 d-flex align-items-center" style={{ minHeight: '145px' }}>
                    <div className="ao-up-class-info w-100">
                      <h4 className="ao-title">OUR MISSION</h4>
                      <p className="or-mission-p mb-0">
                        To provide better opportunities, knowledge, skills and values in all aspects of life for personal and social empowerment.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </div>
          </div>
        </ul>
      </div>

      {/* New Yoga Classes Section */}
      <div className="ao-featue-area p-t120 p-b90 ao-bg-white">
        <div className="container">
          <div className="ao-section2-head">
            <div className="ao-section2-head-tagline">The Minds Behind</div>
            <h2 className="ao-section2-head-title">Empowering Purpose, Inspiring Growth</h2>
            <p>At Team Ikigai, we believe in the power of purpose and passion. Our journey is driven by growth, collaboration, and a commitment to making a meaningful impact. Together we strive to inspire, innovate and create a better future.</p>
          </div>
          <div className="ao-section-content">
            <div className="row justify-content-center">
              <div className="col-lg-4 col-md-6">
                <div className="ao-featue-box wow fadeInDown" data-wow-duration="1000ms">
                  <div className="ao-featue-icon">
                    <img src="https://media.raihsuite.com/RS0002/web/feature/RS0002_web_feature_icons8-personal-growth-32.webp" style={{ height: '50%', objectFit: 'contain' }} alt="Personal Development Icon" />
                  </div>
                  <h4 className="ao-featue-title">Personal Development</h4>
                  <div className="ao-featue-text">At Team Ikigai, we foster self-growth through well-being, leadership and mentorship, helping individuals find balance and discover their Ikigai, the purpose in life.</div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 meadia">
                <div className="ao-featue-box wow fadeInDown" data-wow-duration="2000ms">
                  <div className="ao-featue-icon">
                    <img src="https://media.raihsuite.com/RS0002/web/feature/RS0002_web_feature_icons8-three-people-32.webp" style={{ height: '50%', objectFit: 'contain' }} alt="Social Empowerment Icon" />
                  </div>
                  <h4 className="ao-featue-title">Social Empowerment</h4>
                  <div className="ao-featue-text">Team Ikigai promotes social empowerment through education, leadership and cultural initiatives fostering positive change and inclusivity.</div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 meadia">
                <div className="ao-featue-box wow fadeInDown" data-wow-duration="3000ms">
                  <div className="ao-featue-icon">
                    <img src="https://media.raihsuite.com/RS0002/web/feature/RS0002_web_feature_icons8-charity-32.webp" style={{ height: '50%', objectFit: 'contain' }} alt="Charity Activities Icon" />
                  </div>
                  <h4 className="ao-featue-title">Charity Activities</h4>
                  <div className="ao-featue-text">Team Ikigai supports communities through Ikigai VTS Charity, palliative care and outreach, focusing on health, education and social welfare.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div id="aboutus" className="ao-about-yogar-area p-t-120 p-b120 ao-bg-white">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="ao-about-left-area wow fadeInDown" data-wow-duration="1000ms">
                <img className="animate-v11" src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_team-pic.webp" alt="Team Ikigai Members Group Photo" loading="lazy" />
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div style={{ marginTop: '30px' }} className="ao-section3-head wow fadeInDown" data-wow-duration="2000ms">
                <h2 className="ao-section3-head-title">Boost your energy and flexibility with Team Ikigai</h2>
                <p>For the past five years, we have designed and implemented numerous innovative and impactful initiatives focused on personal and societal advancement. These initiatives have been shaped through collaborative discussions, collective efforts and team work.</p>
                <p>By working closely with different sections of society, we have conducted various programs such as a Kidney Disease Diagnosis Camp, SENPAI, events under our Ikigai VTS Charity, Happiness Workout, and several cultural programs. These initiatives have not only helped enhance the talents of our members but also strengthened the organization's identity within the community.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section Start */}
      <div id="gallery" className="ao-our-classes-st1-wrap p-t120 p-b120" style={{ backgroundImage: "url('https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_testimonial-bg.webp')" }}>
        <div className="container">
          <div className="ao-section2-head">
            <div className="ao-section2-head-tagline">Gallery</div>
            <h2 className="ao-section2-head-title">"Capturing Moments, Inspiring Stories Welcome to the Heart of Team Ikigai"</h2>
          </div>
          <div className="ao-section-content">
            <div className="row">
              <div className="col-lg-4 col-md-6 m-b30">
                <div className="ao-our-classes-bx">
                  <img src="https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_1.webp" className="gallery-img" alt="Team Ikigai community gathering and group photo" loading="lazy" />
                </div>
              </div>
              <div className="col-lg-4 col-md-6 m-b30">
                <div className="ao-our-classes-bx">
                  <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery2.webp" className="gallery-img" alt="Team Ikigai cultural event celebrations" loading="lazy" />
                </div>
              </div>
              <div className="col-lg-4 col-md-6 m-b30">
                <div className="ao-our-classes-bx">
                  <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery3.webp" className="gallery-img" alt="Team Ikigai leadership and training seminars" loading="lazy" />
                </div>
              </div>
              <div className="col-lg-4 col-md-6 m-b30">
                <div className="ao-our-classes-bx">
                  <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery4.webp" className="gallery-img" alt="Team Ikigai charity programs and donations" loading="lazy" />
                </div>
              </div>
              <div className="col-lg-4 col-md-6 m-b30">
                <div className="ao-our-classes-bx">
                  <img src="https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_9.webp" className="gallery-img" alt="Team Ikigai sports and football league matches" loading="lazy" />
                </div>
              </div>
              <div className="col-lg-4 col-md-6 m-b30">
                <div className="ao-our-classes-bx">
                  <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery6.webp" className="gallery-img" alt="Team Ikigai outdoor adventure and parent gatherings" loading="lazy" />
                </div>
              </div>
            </div>
            <div className="text-center m-t40">
              <a href="/gallery" className="site-button ">View more <i className="feather-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Classes Section Start */}
      <div className="ao-uc-classes-st1-wrap p-t120 p-b120">
        <div className="container">
          <div className="ao-section2-head">
            <h2 className="ao-section2-head-title">Engage! Empower! Elevate!</h2>
          </div>
          <div className="ao-section-content">
            <div className="ao-uc-classes-section">
              <div className="row">
                <div className="col-lg-6">
                  <div id="myTab" className="ao-uc-classes-left">
                    <ul className="nav" id="pills-tab" role="tablist">
                      <li className="nav-item">
                        <div className="nav-link active" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home">
                          <div className="ao-up-class-bx">
                            <div className="ao-up-class-info">
                              <h3 className="ao-title">PSL & Digital leadership</h3>
                            </div>
                            <div className="ao-up-class-btn">
                              <div className="ao-up-cl-btn">
                                <i className="bi bi-arrow-right"></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="nav-item">
                        <div className="nav-link" id="pills-profile-tab" data-bs-toggle="pill" data-bs-target="#pills-profile">
                          <div className="ao-up-class-bx">
                            <div className="ao-up-class-info">
                              <h3 className="ao-title"> Happiness Workout</h3>
                            </div>
                            <div className="ao-up-class-btn">
                              <div className="ao-up-cl-btn">
                                <i className="bi bi-arrow-right"></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="nav-item">
                        <div className="nav-link" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills-contact">
                          <div className="ao-up-class-bx">
                            <div className="ao-up-class-info">
                              <h3 className="ao-title">Ikigai-VTS charity</h3>
                            </div>
                            <div className="ao-up-class-btn">
                              <div className="ao-up-cl-btn">
                                <i className="bi bi-arrow-right"></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="tab-content ao-uc-classes-right" id="pills-tabContent">
                    <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                      <div className="ao-uc-classes-media">
                        <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_workout4.webp" alt="Happiness Workout Sessions" loading="lazy" />
                      </div>
                    </div>
                    <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                      <div className="ao-uc-classes-media">
                        <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_program1.webp" alt="PSL & Digital Leadership Program" loading="lazy" />
                      </div>
                    </div>
                    <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab">
                      <div className="ao-uc-classes-media">
                        <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_charity-vts.webp" alt="Ikigai-VTS Charity Launch" loading="lazy" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Section Start */}
      <div className="ao-large-vid-swction">
        <div className="vid-media">
          <img src="https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_vedio-pic2.webp" alt="Team Ikigai Video Presentation Thumbnail" loading="lazy" />
        </div>
        <div className="vid-btn">
          <a href="https://www.youtube.com/watch?v=BC-FEND_qik" className="mfp-video ao-vid-btn btn-animation">
            <i className="fa fa-play"></i>
          </a>
        </div>
      </div>

      {/* Testimonials Section Start */}
      <div className="ao-testimonial-st2-wrap p-t120 p-b120" style={{ backgroundImage: "url('https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_testimonial-bg.webp')" }}>
        <div className="container">
          <div className="ao-section2-head">
            <div className="ao-section2-head-tagline">Testimonials</div>
            <h2 className="ao-section2-head-title" style={{ marginBottom: '-25px' }}>Voices That Lead, Stories That Inspire</h2>
          </div>
          <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
            <div className="carousel-inner">
              {/* ITEM 1 */}
              <div className="carousel-item active">
                <div className="ao-our-testimo-box2 text-center">
                  <div className="ao-our-testimo-text2">
                    "Happiness and peace cannot be achieved by ignoring life. Keep learning. Education is life itself"
                  </div>
                  <div className="ao-our-testimo-bot2">
                    <div className="ao-our-testimo-info2">
                      <div className="ao-our-testimo-name2">Shibu VP</div>
                      <div className="ao-our-testimo-posin2">Edupreneur</div>
                    </div>
                    <div className="ao-our-testimo-pic2">
                      <img src="https://media.raihsuite.com/RS0002/web/members/RS0002_web_members_Shibuvp.webp" alt="Shibu VP" />
                    </div>
                  </div>
                </div>
              </div>
              {/* ITEM 2 */}
              <div className="carousel-item">
                <div className="ao-our-testimo-box2 text-center">
                  <div className="ao-our-testimo-text2">
                    "To create positive change through creating positive environment that is Ikigai"
                  </div>
                  <div className="ao-our-testimo-bot2">
                    <div className="ao-our-testimo-info2">
                      <div className="ao-our-testimo-name2">Yoosaf AP</div>
                      <div className="ao-our-testimo-posin2">Travalpreneur</div>
                    </div>
                    <div className="ao-our-testimo-pic2">
                      <img src="https://media.raihsuite.com/RS0002/web/members/RS0002_web_members_yoosaf.webp" alt="Yoosaf AP" />
                    </div>
                  </div>
                </div>
              </div>
              {/* ITEM 3 */}
              <div className="carousel-item">
                <div className="ao-our-testimo-box2 text-center">
                  <div className="ao-our-testimo-text2">
                    "Since coming to Ikigai, I have been able to balance business and life"
                  </div>
                  <div className="ao-our-testimo-bot2">
                    <div className="ao-our-testimo-info2">
                      <div className="ao-our-testimo-name2">Abdul Latheef</div>
                      <div className="ao-our-testimo-posin2">Retail Business</div>
                    </div>
                    <div className="ao-our-testimo-pic2">
                      <img src="https://media.raihsuite.com/RS0002/web/members/RS0002_web_members_abdullatheef.webp" alt="Abdul Latheef" />
                    </div>
                  </div>
                </div>
              </div>
              {/* ITEM 4 */}
              <div className="carousel-item">
                <div className="ao-our-testimo-box2 text-center">
                  <div className="ao-our-testimo-text2">
                    "Although I work in the health and socio-cultural fields, I only realized practical solutions to all my limitations after coming to Ikigai. It was Ikigai that brought me a positive vision"
                  </div>
                  <div className="ao-our-testimo-bot2">
                    <div className="ao-our-testimo-info2">
                      <div className="ao-our-testimo-name2">Ajay Ragavan</div>
                      <div className="ao-our-testimo-posin2">Physiotherapist</div>
                    </div>
                    <div className="ao-our-testimo-pic2">
                      <img src="https://media.raihsuite.com/RS0002/web/members/RS0002_web_members_ajayragavan.webp" alt="Ajay Ragavan" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;

