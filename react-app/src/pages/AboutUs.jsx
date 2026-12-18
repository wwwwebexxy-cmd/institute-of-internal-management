import React from 'react';

function AboutUs() {
  const faqs = [
    {
      question: "What type of organization is Team Ikigai?",
      answer: "Team Ikigai is a social-cultural community organization, not a business or commercial entity. It focuses on service, friendship, and community development."
    },
    {
      question: "Where did the name \"Team Ikigai\" come from?",
      answer: "The name was proposed by Shibu V P and was chosen unanimously by the founding members over other name options."
    },
    {
      question: "Who is the current or founding Chairman of Team Ikigai?",
      answer: "Dr. Ajay Raghavan was elected as the first Chairman of Team Ikigai."
    },
    {
      question: "Is Team Ikigai a registered/legal organization?",
      answer: "Yes, Team Ikigai was formally established with a legal foundation, a process led by Dr. Ansar Kodassery. The organization was registered in 2020 under the Society Act with Reg. No: MPM/CA/356/2020."
    },
    {
      question: "How can someone get involved with Team Ikigai?",
      answer: "Interested individuals or organizations can reach out through the Team Ikigai website (teamikigai.in) to learn about membership, ongoing activities, and collaboration opportunities."
    }
  ];

  return (
    <>
      <title>About Team Ikigai | History, Vision & Milestones</title>
      <meta name="description" content="Discover the origins, values, and milestones of Team Ikigai, a socio-cultural organization registered under the Society Act in Malappuram, Kerala." />

      {/* Schema.org FAQPage JSON-LD Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })}
      </script>

      {/* Inner Banner */}
      <div className="breadcumb-area">
        <div className="breadcrumb-overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcumb-content">
                <h1>About Us</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About SECTION START */}
      <div className="section-full ygr-about-wrap">
        <div className="container">
          <div className="section-content">
            <div className="row">
              <div className="col-lg-6">
                <div className="ygr-about-content">
                  <div className="ygr-title-head-section">
                    <div className="ygr-main-head-sm-title">
                      <h4>about team ikigai</h4>
                    </div>
                    <div className="ygr-pgf-text">
                      <p>Team Ikigai is a social-cultural organization that emerged in Malappuram district with the goal of progressing through noble services and friendships by bringing together a few like-minded people as a positive community, despite the presence of many organizations in the area. The idea originated with Muhammad Mujeeb, a fashion designer, who shared his thought with a few friends, leading to the formation of a WhatsApp group called Positive Community.</p>
                      <p>They moved forward for some time sharing ideas and perspectives. Later, by including more friends to share camaraderie and evolve thinking toward innovative matters, they identified the need for a community to always come together.</p>
                      <p>This gave birth to Team Ikigai. Shibu V P found the name "Team Ikigai" for the organization. Although many names were considered, everyone agreed that "Team Ikigai" was the most suitable. Dr. Ansar Kodassery played a key role in forming the team by establishing a solid base (by law), though others also offered support. Dr. Ajay Raghavan was elected as the first Chairman.</p>
                    </div>

                    {/* Button trigger modal */}
                    <button type="button" style={{ backgroundColor: '#40846E', color: '#fff' }} className="btn" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                      Read More
                    </button>

                    {/* Modal */}
                    <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                      <div className="modal-dialog modal-xl modal-dialog-centered">
                        <div className="modal-content">
                          <div className="modal-header">
                            <h1 className="modal-title fs-4 fw-bold" id="staticBackdropLabel">About Team Ikigai</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                          </div>
                          <div className="modal-body">
                            <div className="container px-4">
                              <div className="row g-4">
                                {/* Left Side Content */}
                                <div className="col-lg-7">
                                  <p className="mb-3"><strong>TEAM IKIGAI</strong> Team Ikigai is a social-cultural organization that emerged in Malappuram district with the goal of progressing through noble services and friendships by bringing together a few like-minded people as a positive community, despite the presence of many organizations in the area.</p>
                                  <p>The idea originated with <strong>Muhammad Mujeeb</strong>, a fashion designer, who shared his thought with a few friends, leading to the formation of a WhatsApp group called <em>Positive Community</em>. They moved forward for some time sharing ideas and perspectives. Later, by including more friends to share camaraderie and evolve thinking toward innovative matters, they identified the need for a community to always come together. This gave birth to Team Ikigai. <strong>Shibu V P</strong> found the name "Team Ikigai" for the organization. Although many names were considered, everyone agreed that "Team Ikigai" was the most suitable. <strong>Dr. Ansar Kodassery</strong> played a key role in forming the team by establishing a solid base ( by law), though others also offered support. <strong>Dr. Ajay Raghavan</strong> was elected as the first Chairman. Under his leadership, the team implemented many initiatives and strengthened the foundation with the support of 10 core members.</p>
                                  <p>Starting with <strong>10 members</strong>, the organization today has grown to 60 members. The founder members include Muhammad Mujeeb, Ajay Raghavan, Shibu, Ansar, Baburaj, Abdul Latheef, Yoosaf, Jayadas, Muhammed Salim, and Ranjith. Among them, Ranjith, Salim, and Ansar have left the organization due to work commitments.</p>
                                  <p>Team Ikigai was registered in <strong>2020</strong> under the <strong>Society Act (Reg. No: MPM/CA/356/2020)</strong> and has grown into a <strong>60-member organization</strong> by <strong>2025</strong>. Throughout this period, the organization has successfully carried out numerous service activities focused on the <strong>mental, physical, and social development</strong> of its members. General body meetings are held <strong>every month</strong>, and <strong>one or two governing body meetings</strong> are held before the general body meetings. The general body meetings are allotted <strong>two hours</strong>, during which agendas are discussed, decisions are made, and actions implemented. Each event has <strong>one to three coordinators and assistants</strong> to move forward.</p>
                                  <p>Some activities organized by Team Ikigai include - public speaking and leadership training, digital leadership, money management, time management, business training, Vision 2030, TA, TCI, NLP, cultural gatherings, ghazal evenings, Senpai (gathering of senior parents), orientation on trading, family and adventure tours, Pandikkad Super League (football), summer camps for children, singing and speaking programs, Gandhismrithi (public talks), among others .</p>
                                  <p>In the early days, the organization appointed a president annually and later adopted a monthly leadership model to facilitate smooth operations and enhance effectiveness. From 2020, a structure of president, secretary, and treasurer was adopted for one-year terms, with a governing body expanded by adding some members. The governing body reviews matters before the general body meeting, which makes the final decisions.</p>
                                  <p>Team Ikigai also operates a point system and growth fund(fine system) that encourage active member participation and timely contribution to activities. Points are deducted for breaches of responsibility and late arrivals. Members contributing positively to society and the organization earn more points. Those with low points are identified and supported to improve; however, members who do not continue after warnings are allowed to exit. Leave is granted for work and other needs, but annual fees must be paid to renew membership. New members are admitted only after an interview and consensus among existing members.</p>
                                  <p>Starting from the idea of a positive community, the group registered as an organization under the Society Act and, through the dedicated efforts and long-term vision of ten founding members, was able to build a strong foundation and move forward. For about one and a half years, through continuous meetings held punctually every Sunday at 06 AM along with discussions, the Ikigai organization has grown into the position it holds today.</p>
                                  <p>The organization continues to move forward with many more community-beneficial projects. In the early days, the team Ikigai was viewed with considerable suspicion by people, but today the organization has earned a place in the hearts of the public. Every activity is appreciated and supported by the people of Pandikkad and nearby areas.</p>
                                  <p>Members are learning about starting Ikigai chapters in other places. The values promoted by team Ikigai are punctuality, discipline, timely action, social-cultural development, skill enhancement, friendship, unity, and selfless service.</p>
                                  <p>Ikigai, the Japanese concept, is what gave the team its unique name. Each person has a reason to be alive. Every Ikigai member understands and realizes that through mental, physical, social, and economic development, they can do more for others, undergo self-purification, joyful nature, well-being, harmony definitely extend their lifespan. Through excellent activities, team Ikigai is sharing this value with others as well.</p>

                                  {/* Direct-Answer Block (GEO/AEO Priority) */}
                                  <div className="mt-4 pt-4 border-top">
                                    <h4 className="mb-3 text-success">Quick Facts & Direct Answers</h4>
                                    
                                    <div className="mb-3">
                                      <h5 className="h6 fw-bold text-dark">What is Team Ikigai?</h5>
                                      <p className="small text-muted">Team Ikigai is a social-cultural community organization based in Malappuram district, Kerala, India. It was formed to bring like-minded people together around noble service and friendship, evolving from an informal WhatsApp group called "Positive Community" into a structured, legally established organization.</p>
                                    </div>
                                    
                                    <div className="mb-3">
                                      <h5 className="h6 fw-bold text-dark">Who founded Team Ikigai?</h5>
                                      <p className="small text-muted">Team Ikigai originated from an idea by Muhammad Mujeeb, a fashion designer, who shared his vision with a few friends. This grew into the "Positive Community" WhatsApp group before formally becoming Team Ikigai. Shibu V P proposed and named the organization "Team Ikigai." Dr. Ansar Kodassery played a key role in establishing its legal foundation. Dr. Ajay Raghavan was elected as the organization's first Chairman.</p>
                                    </div>
                                    
                                    <div className="mb-3">
                                      <h5 className="h6 fw-bold text-dark">Where is Team Ikigai based?</h5>
                                      <p className="small text-muted">Team Ikigai is based in Malappuram district, Kerala, India.</p>
                                    </div>
                                    
                                    <div className="mb-3">
                                      <h5 className="h6 fw-bold text-dark">What does "Ikigai" mean in the organization's name?</h5>
                                      <p className="small text-muted">Ikigai is a Japanese concept meaning "a reason for being" — the intersection of what one loves, what one is good at, what the world needs, and what one can be recognized for. The name reflects the organization's founding purpose: bringing people together around shared meaning, service, and community.</p>
                                    </div>
                                    
                                    <div className="mb-3">
                                      <h5 className="h6 fw-bold text-dark">Why was Team Ikigai formed despite other organizations already existing in the area?</h5>
                                      <p className="small text-muted">The founders recognized that despite the presence of many organizations in Malappuram, there was a need for a community built specifically around camaraderie, positive thinking, and evolving ideas among like-minded individuals — leading to the creation of Team Ikigai as a distinct positive community.</p>
                                    </div>
                                  </div>

                                  {/* Origin Story (Timeline) */}
                                  <div className="mt-4 pt-4 border-top">
                                    <h4 className="mb-3 text-success">Origin Story & Founding Stages</h4>
                                    <ol className="small text-muted ps-3">
                                      <li className="mb-2"><strong>Idea stage</strong> — Muhammad Mujeeb, a fashion designer, shared his vision for a positive community with a few friends.</li>
                                      <li className="mb-2"><strong>Positive Community (WhatsApp group)</strong> — The initial group formed to share ideas and perspectives informally.</li>
                                      <li className="mb-2"><strong>Growth</strong> — More friends joined, expanding the group's thinking toward camaraderie and innovative community-building.</li>
                                      <li className="mb-2"><strong>Formal identity</strong> — The group recognized the need for a lasting, structured community, leading to the birth of Team Ikigai.</li>
                                      <li className="mb-2"><strong>Naming</strong> — Shibu V P proposed the name "Team Ikigai," which was unanimously agreed upon over other options considered.</li>
                                      <li className="mb-2"><strong>Legal establishment</strong> — Dr. Ansar Kodassery led the effort to establish the organization on a solid legal foundation, with support from other founding members.</li>
                                      <li className="mb-2"><strong>Leadership</strong> — Dr. Ajay Raghavan was elected as the first Chairman.</li>
                                    </ol>
                                  </div>

                                  {/* Who Team Ikigai Is For */}
                                  <div className="mt-4 pt-4 border-top">
                                    <h4 className="mb-3 text-success">Audience & Collaborations</h4>
                                    
                                    <div className="mb-3">
                                      <h5 className="h6 fw-bold text-dark">Who can join Team Ikigai?</h5>
                                      <p className="small text-muted">Team Ikigai welcomes individuals from Malappuram and surrounding communities who want to be part of a positive, service-oriented community — regardless of profession or background. Membership is open to like-minded individuals interested in social contribution, community building, and personal growth through collective effort.</p>
                                    </div>
                                    
                                    <div className="mb-3">
                                      <h5 className="h6 fw-bold text-dark">Does Team Ikigai work with businesses or organizations?</h5>
                                      <p className="small text-muted">Team Ikigai engages with local businesses, professionals, and other organizations for collaborative initiatives, community events, and social service projects — making it relevant both to individuals seeking community and to organizations looking to partner on local social impact.</p>
                                    </div>
                                  </div>

                                  {/* FAQs */}
                                  <div className="mt-4 pt-4 border-top">
                                    <h4 className="mb-3 text-success">Frequently Asked Questions</h4>
                                    {faqs.map((faq, index) => (
                                      <div className="mb-3" key={index}>
                                        <h5 className="h6 fw-bold text-dark">Q: {faq.question}</h5>
                                        <p className="small text-muted">A: {faq.answer}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                
                                {/* Right Side Milestones */}
                                <div className="col-lg-5">
                                  <div className="card shadow-sm border-0 timeline-card">
                                    <div className="card-body p-3">
                                      <h5 className="card-title text-center fw-bold mb-4">Milestones</h5>
                                      <div className="timeline">
                                        <div className="timeline-item">
                                          <div className="timeline-marker"><span className="badge-year">2020</span></div>
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Dr. Ajay Raghavan</h6>
                                            <div className="small text-muted">Founder Chairman</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Shibu V P</h6>
                                            <div className="small text-muted">Vice Chairman</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-marker"><span className="badge-year">2020-21</span></div>
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Muhammed Mujeeb</h6>
                                            <div className="small text-muted">President</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Baburaj</h6>
                                            <div className="small text-muted">Secretary</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-marker"><span className="badge-year">2021-22</span></div>
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Abdul Latheef</h6>
                                            <div className="small text-muted">President</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Ajay Raghavan & Jijo George</h6>
                                            <div className="small text-muted">Secretary</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-marker"><span className="badge-year">2022-23</span></div>
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Baburaj</h6>
                                            <div className="small text-muted">President</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Jijo George & Jayadas</h6>
                                            <div className="small text-muted">Secretary</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-marker"><span className="badge-year">2023-24</span></div>
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Shibu V.P</h6>
                                            <div className="small text-muted">President</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Jayadas</h6>
                                            <div className="small text-muted">Secretary</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-marker"><span className="badge-year">2024-25</span></div>
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Habeeb Rahman</h6>
                                            <div className="small text-muted">President</div>
                                          </div>
                                        </div>
                                        <div className="timeline-item">
                                          <div className="timeline-content">
                                            <h6 className="mb-1">Sherif PT</h6>
                                            <div className="small text-muted">Secretary</div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="ygr-collage-3-coulmn-wrap">
                  <div className="ygr-collage-3-coulmn">
                    <div className="ygr-collage-3-l-pic">
                      <img src="https://media.raihsuite.com/RS0002/web/BANNERS/about-main.jpeg" alt="Team Ikigai community members gathering and discussion" loading="lazy" />
                    </div>
                    <div className="ygr-collage-3-t-pic">
                      <span className="icon-rev-corner-1 t-left"></span>
                      <img src="https://media.raihsuite.com/RS0002/web/BANNERS/about-workout.jpeg" alt="Team Ikigai active training workout session" loading="lazy" />
                      <span className="icon-rev-corner-1 b-right"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Video Section */}
      <div className="ao-large-vid-swction">
        <div className="vid-media">
          <img src="https://media.raihsuite.com/RS0002/web/BANNERS/about-video-1.jpeg" alt="Team Ikigai presentation documentary video thumbnail" loading="lazy" />
        </div>
        <div className="vid-btn">
          <a href="https://www.youtube.com/watch?v=_d7BbGTknuU" className="mfp-video ao-vid-btn btn-animation" target="_blank" rel="noopener noreferrer">
            <i className="fa fa-play"></i>
          </a>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .timeline {
          position: relative;
          margin-left: 15px;
          padding-left: 20px;
          border-left: 3px solid #40846E;
        }
        .timeline-item {
          position: relative;
          margin-bottom: 1.5rem;
        }
        .timeline-marker {
          position: absolute;
          left: -33px;
          top: -2;
        }
        .timeline-marker .badge-year {
          display: inline-block;
          background: #40846E;
          color: #fff;
          padding: 3px 8px;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .timeline-content {
          padding-left: 40px;
        }
        .timeline-card {
          border-radius: 15px;
        }
      ` }} />
    </>
  );
}

export default AboutUs;
