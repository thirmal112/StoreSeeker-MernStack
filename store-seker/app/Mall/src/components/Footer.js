import React, { useState } from "react";

const Footer = ({ navigate }) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const quickLinks = [
    { label: "Home", path: "home" },
    { label: "AI Recommendations", path: "recommendations" },
    { label: "Personal Analysis", path: "analytics" },
    { label: "Privacy Policy", path: "help" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: "FB", url: "https://facebook.com" },
    { name: "Twitter", icon: "X", url: "https://twitter.com" },
    { name: "Instagram", icon: "IG", url: "https://instagram.com" },
  ];

  const validateEmail = (mail) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setStatus("❌ Please enter valid email.");
      return;
    }
    setStatus("⏳ Processing...");
    setTimeout(() => {
      setStatus("✅ Joined successfully!");
      setEmail("");
      setTimeout(() => setStatus(""), 3000);
    }, 1000);
  };

  const styles = {
    footer: {
      background: "var(--background)",
      color: "var(--text)",
      borderTop: "1px solid var(--glass-border)",
      paddingTop: "80px",
      marginTop: "100px",
    },
    container: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: "0 40px",
      display: "grid",
      gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr",
      gap: "60px",
    },
    brandSide: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    logo: {
      fontSize: "2rem",
      fontWeight: "900",
      background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      letterSpacing: "-1px",
      cursor: "pointer",
    },
    description: {
      color: "var(--text-muted)",
      fontSize: "1rem",
      lineHeight: "1.7",
      maxWidth: "350px",
    },
    header: {
      fontSize: "0.85rem",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "2px",
      color: "var(--primary-light)",
      marginBottom: "25px",
    },
    link: {
      display: "block",
      background: "none",
      border: "none",
      padding: 0,
      textAlign: "left",
      fontFamily: "inherit",
      color: "var(--text)",
      textDecoration: "none",
      fontSize: "1rem",
      marginBottom: "15px",
      transition: "all 0.3s ease",
      opacity: 0.8,
      cursor: "pointer",
    },
    newsletter: {
      background: "var(--glass)",
      padding: "30px",
      borderRadius: "24px",
      border: "1px solid var(--glass-border)",
      backdropFilter: "blur(12px)",
    },
    inputGroup: {
      display: "flex",
      gap: "10px",
      marginTop: "20px",
    },
    input: {
      flex: 1,
      background: "rgba(255,255,255,0.05)",
      border: "1px solid var(--glass-border)",
      borderRadius: "12px",
      padding: "12px 18px",
      color: "white",
      fontSize: "0.95rem",
      outline: "none",
    },
    subBtn: {
      background: "var(--primary)",
      color: "white",
      border: "none",
      padding: "12px 24px",
      borderRadius: "12px",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    bottomBar: {
      marginTop: "80px",
      padding: "40px",
      borderTop: "1px solid var(--glass-border)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "var(--text-muted)",
      fontSize: "0.9rem",
    },
    socials: {
      display: "flex",
      gap: "20px"
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.brandSide}>
          <div style={styles.logo} onClick={() => navigate("home")}>StoreSeeker</div>
          <p style={styles.description}>
            The future of mall exploration. Discover boutiques, dining, and cinematic experiences with our AI-powered concierge.
          </p>
          <div style={styles.socials}>
            {socialLinks.map(s => (
              <a key={s.name} href={s.url} style={{ color: 'var(--text)', opacity: 0.6, textDecoration: 'none', fontWeight: 800 }}>{s.icon}</a>
            ))}
          </div>
        </div>

        <div>
          <div style={styles.header}>Navigation</div>
          {quickLinks.slice(0, 2).map((l, i) => (
            <button key={i} style={styles.link} onClick={() => navigate(l.path)}>{l.label}</button>
          ))}
        </div>

        <div>
          <div style={styles.header}>Support</div>
          {quickLinks.slice(2).map((l, i) => (
            <button key={i} style={styles.link} onClick={() => navigate(l.path)}>{l.label}</button>
          ))}
        </div>

        <div>
          <div style={styles.newsletter}>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '10px' }}>Join the Elite</div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Get exclusive early access to major mall sales.</p>
            <form onSubmit={handleSubscribe} style={styles.inputGroup}>
              <input
                style={styles.input}
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button style={styles.subBtn} type="submit">Join</button>
            </form>
            {status && <div style={{ marginTop: '15px', fontSize: '0.85rem' }}>{status}</div>}
          </div>
        </div>
      </div>

      <div style={styles.bottomBar}>
        <div>&copy; {new Date().getFullYear()} StoreSeeker Global. All Rights Reserved.</div>
        <div style={{ display: 'flex', gap: '30px' }}>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Security</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
