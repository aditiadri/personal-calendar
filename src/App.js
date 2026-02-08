import React, { useState, useEffect } from "react";

export default function App() {
  const witheredRose = "\u{1F940}";
  const skullEmoji = "\u{1F480}";

  const [stats, setStats] = useState({
    daysLeft: 0,
    daysPassed: 0,
    weeksLeft: 0,
    progress: 0,
    year: new Date().getFullYear(),
    totalDays: 365,
  });
  const [notificationEnabled, setNotificationEnabled] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const calculateStats = () => {
      const now = new Date();
      const year = now.getFullYear();
      const startOfYear = new Date(year, 0, 1);
      const endOfYear = new Date(year, 11, 31, 23, 59, 59);
      const totalDays =
        Math.ceil((endOfYear - startOfYear) / (1000 * 60 * 60 * 24)) + 1;

      const daysLeft = Math.ceil((endOfYear - now) / (1000 * 60 * 60 * 24));
      const daysPassed = totalDays - daysLeft;
      const weeksLeft = Math.ceil(daysLeft / 7);
      const progress = (daysPassed / totalDays) * 100;

      setStats({
        daysLeft,
        daysPassed,
        weeksLeft,
        progress,
        year,
        totalDays,
      });
    };

    calculateStats();
    const interval = setInterval(calculateStats, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Check if running on iOS and not installed
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone === true;
    setShowInstallPrompt(isIOS && !isStandalone);

    // Check notification permission
    if ("Notification" in window && Notification.permission === "granted") {
      setNotificationEnabled(true);
    }
  }, []);

  const handleNotificationRequest = async () => {
    if (!("Notification" in window)) {
      alert("Notifications not supported on this device");
      return;
    }

    if (Notification.permission === "granted") {
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      setNotificationEnabled(true);
      // Show test notification
      new Notification("Days Left in Year", {
        body: `${stats.daysLeft} days remaining in ${stats.year}. Make them count!`,
      });
    }
  };

  // Generate calendar days
  const calendarDays = Array.from({ length: stats.totalDays }, (_, i) => i + 1);

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Orbitron:wght@400;700;900&display=swap');

        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.02);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-in {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .delay-1 { animation-delay: 0.1s; opacity: 0; }
        .delay-2 { animation-delay: 0.2s; opacity: 0; }
        .delay-3 { animation-delay: 0.3s; opacity: 0; }
        .delay-4 { animation-delay: 0.4s; opacity: 0; }
      `}</style>

      <div style={styles.content}>
  {/* Header */}
  <div style={styles.header} className="animate-in delay-1">
    <div style={styles.yearBadge}>{stats.year}</div>
  </div>

<div style={styles.countdownCard} className="animate-in delay-2">
  <div style={styles.countdownInner}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
      <div style={styles.daysNumber}>{stats.daysPassed}</div>
      <div style={styles.title}>Days Passed</div>
    </div>

    {/* Calendar Section - MOVED HERE */}
      
<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(15, 5fr)',  // 20 dots per row for phone width
  gap: '6px',
  maxWidth: '100%',
  margin: '42px 2px',
  padding: '2 px'
}}>
  {calendarDays.map((day) => (
    <div
      key={day}
      style={{
        width: '4px',
        height: '4px',
        background: day < stats.daysPassed 
          ? '#00ff9f' 
          : day === stats.daysPassed 
          ? '#ff00ff' 
          : 'rgba(0, 255, 159, 0.2)',
        borderRadius: '50%',  // Makes it a circle/dot
        transition: 'all 0.2s ease',
      }}
      title={`Day ${day}`}
    />
  ))}
</div>

    <div style={styles.progressBarContainer}>
      <div
        style={{
          ...styles.progressBarFill,
          width: `${stats.progress}%`,
        }}
      />
    </div>
    <div style={styles.progressText}>
      {stats.progress.toFixed(1)}% of {stats.year} complete
    </div>
  </div>
</div>

  {/* Stats Grid */}
  <div style={styles.statsGrid} className="animate-in delay-3">
    <div style={styles.statCard}>
      <div style={styles.statIcon}>{witheredRose}</div>
      <div style={styles.statValue}>{stats.daysPassed}</div>
      <div style={styles.statLabel}>Days Gone</div>
    </div>
    <div style={styles.statCard}>
      <div style={styles.statIcon}>{skullEmoji}</div>
      <div style={styles.statValue}>{stats.daysLeft}</div>
      <div style={styles.statLabel}>Days Left</div>
    </div>
  </div>
</div>
        {/* Visual Calendar */}


        {/* Notification Section */}
        <div style={styles.notificationSection} className="animate-in delay-4">
          <button
            onClick={handleNotificationRequest}
            style={{
              ...styles.notificationBtn,
              ...(notificationEnabled ? styles.notificationBtnEnabled : {}),
            }}
          >
            {notificationEnabled
              ? "✓ Daily Reminders Enabled"
              : "🔔 Enable Daily Reminders"}
          </button>
          {notificationEnabled && (
            <div style={styles.notificationInfo}>
              You'll receive a daily reminder at 9:00 AM
            </div>
          )}
        </div>

        {/* Install Prompt */}
        {showInstallPrompt && (
          <div style={styles.installPrompt}>
            <div style={styles.installIcon}>📱</div>
            <div style={styles.installText}>
              <strong>Add to Home Screen</strong>
              <p>Tap Share → Add to Home Screen for the full app experience</p>
            </div>
          </div>
        )}
      </div>
    
  );
}

const styles = {
container: {
  minHeight: '100vh',
  background: '#0a0e27',
  fontFamily: "'Share Tech Mono', monospace",
  color: '#00ff9f',
  padding: '20px',
  position: 'relative',
  overflow: 'hidden',
  backgroundImage: `
    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 159, 0.03) 2px, rgba(0, 255, 159, 0.03) 4px),
    repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0, 255, 159, 0.03) 2px, rgba(0, 255, 159, 0.03) 4px)
  `,
},
  content: {
    maxWidth: "600px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: "32px",
    paddingTop: "20px",
  },
  yearBadge: {
    display: "inline-block",
    padding: "8px 20px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    borderRadius: "30px",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    fontSize: "14px",
    fontWeight: "600",
    letterSpacing: "2px",
    marginBottom: "16px",
    fontFamily: "'Space Mono', monospace",
  },
  title: {
    fontSize: "42px",
    fontWeight: "800",
    margin: "0",
    background: "linear-gradient(135deg, #ffffff 0%, #a8b2ff 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    letterSpacing: "-1px",
  },
  countdownCard: {
    background:
      "linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%)",
    backdropFilter: "blur(20px)",
    borderRadius: "32px",
    padding: "48px 32px",
    marginBottom: "24px",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    boxShadow:
      "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
    position: "relative",
    overflow: "hidden",
  },
  countdownInner: {
    textAlign: "center",
    position: "relative",
    zIndex: 1,
  },
  daysNumber: {
    fontSize: "70px",
    fontWeight: "800",
    lineHeight: "1",
    marginBottom: "12px",
    background: "linear-gradient(135deg, #ffffff 0%, #ffd6e8 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    fontFamily: "'Outfit', sans-serif",
    textShadow: "0 2px 20px rgba(255, 255, 255, 0.3)",
  },
  daysLabel: {
    fontSize: "18px",
    fontWeight: "400",
    opacity: "0.85",
    letterSpacing: "0.5px",
    marginBottom: "32px",
  },
  progressBarContainer: {
    width: "100%",
    height: "8px",
    background: "rgba(255, 255, 255, 0.15)",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "12px",
    position: "relative",
  },
  progressBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
    borderRadius: "10px",
    transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 0 20px rgba(102, 126, 234, 0.6)",
  },
  progressText: {
    fontSize: "14px",
    opacity: "0.7",
    fontFamily: "'Space Mono', monospace",
    letterSpacing: "0.5px",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
    marginBottom: "24px",
  },
  statCard: {
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    padding: "28px 20px",
    textAlign: "center",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "default",
  },
  statIcon: {
    fontSize: "32px",
    marginBottom: "12px",
  },
  statValue: {
    fontSize: "36px",
    fontWeight: "700",
    marginBottom: "8px",
    fontFamily: "'Outfit', sans-serif",
  },
  statLabel: {
    fontSize: "13px",
    opacity: "0.7",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    fontWeight: "600",
  },
  calendarSection: {
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    padding: "28px",
    marginBottom: "24px",
    border: "1px solid rgba(255, 255, 255, 0.12)",
  },
 calendarHeader: {
  display: 'flex',
  justifyContent: 'center',  // centers horizontally
  alignItems: 'center',      // centers vertically
  marginBottom: '20px',
},
  calendarTitle: {
    fontSize: "18px",
    fontWeight: "700",
    letterSpacing: "0.5px",
  },
  calendarSubtitle: {
    fontSize: "12px",
    opacity: "0.6",
    fontFamily: "'Space Mono', monospace",
  },
  calendarGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(12px, 1fr))",
    gap: "4px",
    maxWidth: "100%",
  },
  calendarDay: {
    aspectRatio: "1",
    background: "rgba(255, 255, 255, 0.15)",
    borderRadius: "3px",
    transition: "all 0.2s ease",
  },
  dayPassed: {
    background: "rgba(102, 126, 234, 0.5)",
    boxShadow: "0 0 8px rgba(102, 126, 234, 0.3)",
  },
  dayToday: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    boxShadow:
      "0 0 12px rgba(102, 126, 234, 0.8), 0 0 24px rgba(118, 75, 162, 0.4)",
    transform: "scale(1.2)",
  },
  notificationSection: {
    marginBottom: "24px",
  },
  notificationBtn: {
    width: "100%",
    padding: "20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#ffffff",
    border: "none",
    borderRadius: "16px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
    fontFamily: "'Outfit', sans-serif",
    letterSpacing: "0.5px",
  },
  notificationBtnEnabled: {
    background: "rgba(255, 255, 255, 0.15)",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
  },
  notificationInfo: {
    marginTop: "12px",
    textAlign: "center",
    fontSize: "13px",
    opacity: "0.7",
    fontFamily: "'Space Mono', monospace",
  },
  installPrompt: {
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "20px",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },
  installIcon: {
    fontSize: "36px",
  },
  installText: {
    flex: 1,
    fontSize: "14px",
    lineHeight: "1.4",
  },
};
