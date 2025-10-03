"use client";

import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faCheckCircle,
  faKitMedical,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from 'react-toastify';


function HomePage() {
  // Home page

  const boxRef = useRef(null);
  const [shows, setShows] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShows(true);
        } else {
          setShows(false);
        }
      },
      { threshold: 0.2 }
    );

    if (boxRef.current) observer.observe(boxRef.current);

    return () => {
      if (boxRef.current) observer.unobserve(boxRef.current);
    };
  }, []);


  //  4 card animation
  const [visibleCards, setVisibleCards] = useState([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleCards((prev) => [...new Set([...prev, index])]);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const titles = [
    "Pain & symptom management",
    "Emotional support",
    "Dignity & respect",
    "Quality of life care",
  ];

  // 4 card 
  const handleMouseMove = (e, index) => {
    const card = cardRefs.current[index];
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 3;
    const cy = rect.height / 3;

    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;
    card.style.transform = `rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg)`;
  };

  const handleMouseLeave = (index) => {
    const card = cardRefs.current[index];
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
  };


  // about

  const sectionRef = useRef(null);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);  // 👈 appear
        } else {
          setShow(false); // 👈 reset when scrolled out
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const services = [
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx ",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
  ];

  //  why choose 
  const chooseRef = useRef(null);
  const [chooseShow, setChooseShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setChooseShow(true);   // 👈 show once
          observer.unobserve(entry.target); // 👈 stop observing after first trigger
        }
      },
      { threshold: 0.2 }
    );

    if (chooseRef.current) observer.observe(chooseRef.current);

    return () => {
      if (chooseRef.current) observer.unobserve(chooseRef.current);
    };
  }, []);

  const items = [
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
    "xxxxxxxxxxxxxxxxxxxxxxxxxx",
  ];

  // image moveing
  const imgRef = useRef(null);

  const handleMouseMoves = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 20; // tilt range (±20deg)
    const y = ((e.clientY - top) / height - 0.5) * 20;

    imgRef.current.style.transform = `rotateX(${-y}deg) rotateY(${x}deg) scale(1.05)`;
  };

  const handleMouseLeaves = () => {
    imgRef.current.style.transform = "rotateX(0) rotateY(0) scale(1)";
  };



  //  animation hero content 

  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
          observer.unobserve(entry.target); // animate once
        }
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
  }, []);

  // contact

  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        "service_cxgls2n",   // Service ID
        "template_3ra818u",  // Template ID
        e.target,
        "JtC7MVyT-AClsXZ_U"    // Public Key
      )
      .then(
        () => {
          setStatus("");
          toast.success(" Message sent successfully!");
          e.target.reset();
        },
        () => {
          setStatus("");
          toast.error(" Failed to send message.");
        }
      );
  };


  


  return (
    <>

      {/* Home page */}

      {/* div 1 */}
      <div id="home" style={{
        minHeight: "830px", width: "100%", backgroundImage: "url(/Asset/d2731d380468aed0130a3a39b8de58dc.jpg)", backgroundSize: "cover", backgroundPosition: "center",
        position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 60px", boxSizing: "border-box", overflow: "hidden",
        flexWrap: "wrap",
      }}
      >
        {/* Left Side - Text */}
        <div className='hero-text-container'
          style={{ flex: "1", color: "#105F6D", paddingLeft: "70px", minWidth: "300px", }}
        >
          <h1 style={{ fontSize: "60px", fontWeight: "bold", marginBottom: "20px", fontFamily: "'Roboto', sans-serif", }}
          >
           xxxxxxxx<br /> xxxxxxxxx
          </h1>
          <p style={{ fontSize: "20px", marginBottom: "30px", maxWidth: "500px", fontFamily: "'Roboto', sans-serif", fontWeight: "bold", }}
          >
            xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          </p>
          <button style={{
            backgroundColor: "#ffb703", border: "none", padding: "12px 24px", fontSize: "16px", fontWeight: "600", borderRadius: "20px",
            cursor: "pointer", color: "#105F6D",
          }}
          >
           xxxxxxxxxxxxxxx
          </button>
        </div>

        {/* Right Side - Image */}
        <div className='hero-image-container'
          style={{ flex: "1", display: "flex", justifyContent: "flex-end", paddingTop: "100px", marginRight: "-60px", minWidth: "300px" }}
        >
          <img src="/Asset/Dashboard_952_hospice_11_18.jpg" alt="Care" className="imageRigh"
            style={{
              width: "100%",
              maxWidth: "900px",
              height: "auto",
              borderTopLeftRadius: "20px",
              borderBottomLeftRadius: "20px",
              borderTopRightRadius: "0",
              borderBottomRightRadius: "0",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              objectFit: "cover",
            }}
          />
        </div>



      </div>


      {/* orange box */}


      <div ref={boxRef} className={`orange-box ${shows ? "shows" : ""}`}
        style={{
          position: "absolute", top: "650px", right: "100px", backgroundColor: "#FBA018", padding: "30px", borderRadius: "16px", width: "84%", maxWidth: "520px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.2)", zIndex: 10, fontFamily: "'Roboto', sans-serif", textAlign: "center", wordWrap: "break-word",
          overflowWrap: "break-word",
        }}
      >
        <div style={{ marginBottom: "15px" }}>
          {[...Array(5)].map((_, i) => (
            <FontAwesomeIcon
              key={i}
              icon={faStar}
              style={{ color: "white", fontSize: "clamp(16px, 2vw, 24px)", marginRight: i < 4 ? "5px" : "0", }}
            />
          ))}
        </div>

        <h3 style={{ color: "#105F6D", fontSize: "clamp(18px, 3vw, 40px)", fontWeight: "bold", marginBottom: "10px", }}
        >
          xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
        </h3>

        <p style={{ color: "#105F6D", fontSize: "clamp(12px, 2vw, 18px)", lineHeight: "1.5", }}
        >
          Lxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
        </p>
      </div>




      {/* div 2 */}


      <div style={{
        width: "100%", backgroundColor: "#D4ECEC", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px",
        boxSizing: "border-box",
      }}
      >
        <div style={{
          width: "100%", maxWidth: "1200px", backgroundColor: "#D4ECEC", display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "flex-start", gap: "40px",
        }}
          className="mission-section"
        >
          {/* Top Section */}
          <div style={{
            display: "flex", justifyContent: "space-between", gap: "40px", flexWrap: "wrap",
          }}
            className="mission-top"
          >
            {/* Left Side - Mission Points */}
            <div style={{ flex: "1", minWidth: "300px" }}>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 60px)", fontWeight: "bold", marginBottom: "30px", fontFamily: "'Roboto', sans-serif", color: "#105F6D", }}
              >
               xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              </h2>
              <ul style={{
                listStyle: "none", padding: 0, margin: 0, fontSize: "clamp(14px, 2vw, 20px)", fontFamily: "'Roboto', sans-serif", lineHeight: "1.6",
                color: "#105F6D",
              }}
              >
                <li style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
                  <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: "10px", color: "#FBA018" }} />
                  xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                </li>
                <li style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
                  <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: "10px", color: "#FBA018" }} />
                 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                </li>
                <li style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
                  <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: "10px", color: "#FBA018" }} />
                 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                </li>
                <li style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
                  <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: "10px", color: "#FBA018" }} />
                  xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                </li>
                <li style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
                  <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: "10px", color: "#FBA018" }} />
                 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                </li>
              </ul>
            </div>

            {/* Right Side - Paragraph */}
            <div style={{ flex: "1", minWidth: "300px", fontSize: "clamp(14px, 1.5vw, 17px)", lineHeight: "1.6", fontFamily: "'Roboto', sans-serif", color: "#105F6D", }}
              className="right-paragraph"
            >
              <p>
               xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              </p>
            </div>

          </div>

          {/* Bottom Section - 4 Cards */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", width: "100%",
          }}
          >
            {titles.map((title, index) => (
              <div onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={() => handleMouseLeave(index)}
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`card ${visibleCards.includes(index) ? "show" : ""}`}
                style={{
                  backgroundColor: "#fff", padding: "30px 20px", borderRadius: "12px", boxShadow: "0 5px 15px rgba(0,0,0,0.15)", textAlign: "center",

                }}
              >
                <div style={{
                  fontSize: "40px", marginBottom: "15px", color: "#105F6D",
                }}
                >
                  <FontAwesomeIcon icon={faKitMedical} />
                </div>
                <h3
                  style={{
                    fontSize: "clamp(16px, 2vw, 18px)", fontWeight: "600", marginBottom: "10px", fontFamily: "'Roboto', sans-serif", color: "#105F6D",
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: "clamp(12px, 1.5vw, 14px)", color: "#555", fontFamily: "'Roboto', sans-serif",
                  }}
                >
                 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* about */}
      <div id="about"
        ref={sectionRef}
        className={`advance-services ${show ? "show" : ""}`}
      >
        <h2>xxxxxxxxxxxxxxxxxxxxxxx</h2>
        <div className="advance-services-grid">
          {services.map((service, i) => (
            <div
              key={i}
              className={show ? "show" : ""}
              style={{ transitionDelay: `${i * 0.2}s` }}
            >
              <FontAwesomeIcon
                icon={faCircleCheck}
                style={{ color: "#f7931e", marginRight: "8px" }}
              />
              {service}
            </div>
          ))}
        </div>
      </div>


      {/* wrapper for div 2 + center div */}
      <div style={{ position: "relative" }}>
        {/* div 2 */}
        <div className="hero-section">
          <div ref={heroRef} className="hero-content">
            <h1>
              xxxxxxxx <br />
              xxxxxxxxxxxxx <br />
              xxxxxxxxxxxxxxxxxxx
            </h1>
            <p>
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
            </p>
            <button>CONTACT US</button>
          </div>
        </div>




        {/* center box */}
        <div className="center-box">
          <h3>xxxxxxxxxxxxx</h3>
          <p>
            xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          </p>
        </div>
      </div>




      <div id="services" className="why-choose" ref={chooseRef}>
        <div style={{ flex: 1, paddingLeft: "90px" }}>
          <h2>xxxxxxxxx</h2>
          <ul>
            {items.map((item, i) => (
              <li
                key={i}
                className={chooseShow ? "slide-in" : ""}
                style={{ transitionDelay: `${i * 0.2}s` }}
              >
                <span></span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right side - Image */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            perspective: "1000px", // gives depth
          }}
          onMouseMove={handleMouseMoves}
          onMouseLeave={handleMouseLeaves}
        >
          <img
            ref={imgRef}
            src="/Asset/wheel.jpg"
            alt="Descriptive Alt Text"
            style={{
              width: "400px",
              height: "auto",
              borderRadius: "12px",
              transition: "transform 0.2s ease",
            }}
          />
        </div>
      </div>


      {/* contact */}
      <div id="contact"
        style={{
          backgroundImage: "url('/Asset/91f35d064486b0a6f75471c2e09903d7.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "790px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          fontFamily: "'Roboto', sans-serif",
          marginTop: "-80px",
          borderTopLeftRadius: "50px",
          borderTopRightRadius: "50px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            background: "rgba(255, 255, 255, 0.5)",
            borderRadius: "12px",
            padding: "40px",
            maxWidth: "1000px",
            width: "100%",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          }}
        >
          {/* Left Section */}
          <div
            style={{
              flex: "1 1 300px",
              paddingRight: "30px",
              marginBottom: "20px",
            }}
          >
            <h2 style={{ color: "#105F6D", marginBottom: "10px" }}>Get in Touch</h2>
            <p style={{ color: "#555", marginBottom: "20px" }}>
              xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
            </p>
            <p style={{ color: "#105F6D" }}><strong>📍</strong> Location</p>
            <p style={{ color: "#105F6D" }}><strong>📞</strong> +91 9995 27 5823</p>
            <p>
              <strong>📧</strong>{" "}
              <a
                style={{ textDecoration: "none", color: "#105F6D" }}
                href="mailto:xxxxxxxxxxxxxxxxxxxxxxxxx"
              >
                xxxxxxxxxxxxxxxxxx@gmail.com
              </a>
            </p>
            <p style={{ marginTop: "20px" }}>xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</p>
            <div style={{ display: "flex", gap: "15px" }}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#f7931e" }}>
                <FontAwesomeIcon icon={faFacebookF} size="lg" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#f7931e" }}>
                <FontAwesomeIcon icon={faInstagram} size="lg" />
              </a>
            </div>
          </div>

          {/* Right Section (Form) */}
          <div style={{ flex: "1 1 300px" }}>
            <h2 style={{ color: "#105F6D", marginBottom: "20px" }}>xxxxxxxxxxxxxxxxxxxxxxxxxxx</h2>
            <form onSubmit={sendEmail}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "15px", }}>
                <input name="name" type="text" placeholder="Name" style={{ flex: "1 1 45%", padding: "10px", border: "none", borderRadius: "8px" }} required />
                <input name="location" type="text" placeholder="Location" style={{ flex: "1 1 45%", padding: "10px", border: "none", borderRadius: "8px" }} />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "15px" }}>
                <input name="email" type="email" placeholder="Email" style={{ flex: "1 1 45%", padding: "10px", border: "none", borderRadius: "8px" }} required />
                <input name="phone" type="text" placeholder="Phone" style={{ flex: "1 1 45%", padding: "10px", border: "none", borderRadius: "8px" }} />
              </div>
              <textarea name="message" placeholder="Message..." style={{ width: "100%", padding: "10px", minHeight: "100px", marginBottom: "15px", border: "none", borderRadius: "8px" }} required></textarea>
              <button
                type="submit"
                style={{
                  background: "#105F6D",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px 20px",
                  cursor: "pointer",
                }}
              >
                CONTACT US
              </button>
            </form>
            <p>{status}</p>
          </div>
        </div>
      </div>
      <ToastContainer />







    </>
  )
}

export default HomePage