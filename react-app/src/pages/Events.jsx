import React from 'react';
import { Link } from 'react-router-dom';
import { upcomingEvents, events, otherPrograms } from '../data/eventsData';
import '../styles/Events.css';

function Events() {
  // Separate past events from all events
  const pastEvents = events.filter(event => !upcomingEvents.find(ue => ue.id === event.id));

  return (
    <div className="events-page">
      <title>Team Ikigai Events | Socio-Cultural & Welfare Programs</title>
      <meta name="description" content="Browse upcoming and past socio-cultural events, sports matches, charity launches, and leadership training programs organized by Team Ikigai in Malappuram." />

      {/* Inner Banner */}
      <div className="breadcumb-area">
        <div className="breadcrumb-overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcumb-content">
                <h1>Team Ikigai Events</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* UPCOMING EVENTS SECTION */}
      {upcomingEvents.length > 0 && (
        <div className="ao-latest-news-area ao-bg-white events-section events-section--first">
          <div className="features-bg-top"></div>
          <div className="container">
            <div className="ao-section-head text-center events-section-head">
              <h3>Upcoming Events</h3>
              <p className="events-section-subtitle">Don't miss out on our exciting upcoming events!</p>
            </div>
            <div className="ao-section-content">
              <div className="row g-3 g-md-4 justify-content-center">
                {upcomingEvents.map((event) => {
                  const targetUrl = event.customUrl || `/events/${event.slug}`;
                  const cardMedia = (
                    <div className="ao-lats-news-pic ev-card-pic">
                      <img src={event.image} alt={event.title} loading="lazy" />
                    </div>
                  );

                  return (
                    <div key={event.id} className="col-12 col-sm-6 col-lg-4 d-flex">
                      <div className={`ao-lats-news-box ev-card wow fadeInDown w-100${event.isComingSoon ? ' ev-card--coming-soon' : ''}`} data-wow-duration="2000ms">
                        <div className="ev-upcoming-badge">
                          {event.isComingSoon ? 'COMING SOON' : 'UPCOMING'}
                        </div>
                        {event.isComingSoon ? (
                          <div className="ev-card-link">{cardMedia}</div>
                        ) : (
                          <Link to={targetUrl} className="cursor-scale small ev-card-link">
                            {cardMedia}
                          </Link>
                        )}
                        <div className="ao-lats-news-info ev-card-info">
                          {event.date && (
                            <div className="post-meta">
                              <ul>
                                <li className="post-comment">{event.date}</li>
                              </ul>
                            </div>
                          )}
                          <h4 className="ao-lats-news-title ev-card-title">
                            {event.isComingSoon ? (
                              <span className="ev-card-title-text">{event.title}</span>
                            ) : (
                              <Link to={targetUrl} className="cursor-scale small">{event.title}</Link>
                            )}
                          </h4>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ALL EVENTS SECTION */}
      <div className={`ao-latest-news-area ao-bg-white events-section${upcomingEvents.length === 0 ? ' events-section--first' : ''}`}>
        <div className="features-bg-top"></div>
        <div className="container">
          <div className="ao-section-head text-center events-section-head">
            <h3>{upcomingEvents.length > 0 ? 'Past Events' : 'All Events'}</h3>
          </div>
          <div className="ao-section-content">
            <div className="row g-3 g-md-4 justify-content-center">
              {(upcomingEvents.length > 0 ? pastEvents : events).map((event) => (
                <div key={event.id} className="col-12 col-sm-6 col-lg-4 d-flex">
                  <div className="ao-lats-news-box ev-card wow fadeInDown w-100" data-wow-duration="2000ms">
                    <Link to={event.customUrl || `/events/${event.slug}`} className="cursor-scale small ev-card-link">
                      <div className="ao-lats-news-pic ev-card-pic">
                        <img src={event.image} alt={event.title} loading="lazy" />
                      </div>
                    </Link>
                    <div className="ao-lats-news-info ev-card-info">
                      {event.date && (
                        <div className="post-meta">
                          <ul>
                            <li className="post-comment">{event.date}</li>
                          </ul>
                        </div>
                      )}
                      <h4 className="ao-lats-news-title ev-card-title">
                        <Link to={event.customUrl || `/events/${event.slug}`} className="cursor-scale small">{event.title}</Link>
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* OTHER PROGRAMS SECTION */}
      <div className="ao-latest-news-area ao-bg-white events-section">
        <div className="features-bg-top"></div>
        <div className="container">
          <div className="ao-section-head text-center events-section-head">
            <h3>Other Programs</h3>
          </div>
          <div className="ao-section-content">
            <div className="row g-3 g-md-4 justify-content-center">
              {otherPrograms.map((program) => (
                <div key={program.id} className="col-12 col-sm-6 col-lg-4 d-flex">
                  <div className="ao-lats-news-box ev-card wow fadeInDown w-100" data-wow-duration="2000ms">
                    <Link to={program.customUrl || `/events/${program.slug}`} className="cursor-scale small ev-card-link">
                      <div className="ao-lats-news-pic ev-card-pic">
                        <img src={program.image} alt={program.title} loading="lazy" />
                      </div>
                    </Link>
                    <div className="ao-lats-news-info ev-card-info">
                      <h4 className="ao-lats-news-title ev-card-title">
                        <Link to={program.customUrl || `/events/${program.slug}`} className="cursor-scale small">{program.title}</Link>
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Events;
