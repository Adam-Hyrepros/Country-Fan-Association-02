import { useState, useEffect, useRef } from "react";

// ============================================================
// COLOR THEME: Warm Bourbon & Denim — deep amber, midnight navy,
// dusty rose, aged leather, and gold accents
// ============================================================

const THEME = {
  bg: "#0D0A07",
  card: "#1A1410",
  cardBorder: "#2E2318",
  amber: "#C8821A",
  gold: "#E8A830",
  rose: "#C4634A",
  navy: "#1C2B3A",
  text: "#F0E6D3",
  muted: "#8A7565",
  green: "#4A8C5C",
};

// ============================================================
// DATA
// ============================================================
const DEMO_ARTISTS = [
  {
    id: 1,
    name: "Jake Hartley",
    genre: "Outlaw Country",
    location: "Nashville, TN",
    avatar: "🤠",
    rating: 4.7,
    votes: 128,
    bio: "Whiskey-soaked storyteller blending classic honky-tonk with modern grit.",
    demos: [
      { id: 1, title: "Midnight Drive on 61", plays: 1024, rating: 4.8 },
      { id: 2, title: "She Left With the Rain", plays: 876, rating: 4.6 },
    ],
    tags: ["Outlaw", "Honky-Tonk", "Traditional"],
    verified: true,
  },
  {
    id: 2,
    name: "Lily Mae Sutton",
    genre: "Americana",
    location: "Austin, TX",
    avatar: "🎸",
    rating: 4.5,
    votes: 94,
    bio: "Americana singer-songwriter with a voice like golden hour on a Texas highway.",
    demos: [
      { id: 3, title: "Wildflower Gospel", plays: 654, rating: 4.7 },
      { id: 4, title: "Dust and Denim", plays: 432, rating: 4.3 },
    ],
    tags: ["Americana", "Folk", "Singer-Songwriter"],
    verified: false,
  },
  {
    id: 3,
    name: "Buck Calloway",
    genre: "Classic Country",
    location: "Tulsa, OK",
    avatar: "🎵",
    rating: 4.2,
    votes: 67,
    bio: "Old soul with a new voice. Classic country from the heart of Oklahoma.",
    demos: [
      { id: 5, title: "Cotton Fields & Cowboys", plays: 521, rating: 4.1 },
    ],
    tags: ["Classic", "Western", "Traditional"],
    verified: true,
  },
  {
    id: 4,
    name: "Savannah Creek",
    genre: "Country Pop",
    location: "Memphis, TN",
    avatar: "🎤",
    rating: 4.9,
    votes: 203,
    bio: "Bridging the gap between Nashville's golden era and today's country charts.",
    demos: [
      { id: 6, title: "Neon & Nostalgia", plays: 2103, rating: 4.9 },
      { id: 7, title: "Sweet Tea Summer", plays: 1876, rating: 4.8 },
    ],
    tags: ["Country Pop", "Contemporary", "Radio-Ready"],
    verified: true,
  },
];

const EVENTS = [
  { id: 1, title: "Demo Feedback Night", date: "Mar 15", type: "Virtual", attendees: 47 },
  { id: 2, title: "Nashville Songwriter Circle", date: "Mar 22", type: "In-Person", attendees: 23 },
  { id: 3, title: "Fan Vote: Best New Demo", date: "Mar 31", type: "Online Poll", attendees: 312 },
];

// ============================================================
// STYLES
// ============================================================
const S = {
  app: {
    maxWidth: 430,
    margin: "0 auto",
    minHeight: "100vh",
    background: THEME.bg,
    fontFamily: "'Georgia', 'Times New Roman', serif",
    color: THEME.text,
    position: "relative",
    overflow: "hidden",
  },
  screen: {
    paddingBottom: 80,
    minHeight: "100vh",
  },
};

// ============================================================
// SMALL COMPONENTS
// ============================================================
function StarRating({ rating, onRate, size = 16 }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          style={{
            fontSize: size,
            cursor: onRate ? "pointer" : "default",
            color: s <= (hover || rating) ? THEME.gold : THEME.muted,
            transition: "color 0.15s",
          }}
          onMouseEnter={() => onRate && setHover(s)}
          onMouseLeave={() => onRate && setHover(0)}
          onClick={() => onRate && onRate(s)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function Badge({ text, color = THEME.amber }) {
  return (
    <span
      style={{
        background: color + "22",
        color: color,
        border: `1px solid ${color}44`,
        borderRadius: 20,
        padding: "2px 10px",
        fontSize: 11,
        fontFamily: "monospace",
        letterSpacing: 0.5,
      }}
    >
      {text}
    </span>
  );
}

function Card({ children, style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: THEME.card,
        border: `1px solid ${THEME.cardBorder}`,
        borderRadius: 16,
        padding: 16,
        cursor: onClick ? "pointer" : "default",
        transition: "border-color 0.2s",
        ...style,
      }}
      onMouseEnter={(e) => onClick && (e.currentTarget.style.borderColor = THEME.amber + "66")}
      onMouseLeave={(e) => onClick && (e.currentTarget.style.borderColor = THEME.cardBorder)}
    >
      {children}
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", style = {}, small = false }) {
  const base = {
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
    fontWeight: "bold",
    transition: "all 0.2s",
    padding: small ? "8px 16px" : "14px 24px",
    fontSize: small ? 13 : 15,
    letterSpacing: 0.5,
  };
  const variants = {
    primary: { background: `linear-gradient(135deg, ${THEME.amber}, ${THEME.gold})`, color: "#0D0A07" },
    secondary: { background: "transparent", color: THEME.amber, border: `1px solid ${THEME.amber}` },
    ghost: { background: THEME.card, color: THEME.text, border: `1px solid ${THEME.cardBorder}` },
    danger: { background: THEME.rose + "22", color: THEME.rose, border: `1px solid ${THEME.rose}44` },
    success: { background: THEME.green + "22", color: THEME.green, border: `1px solid ${THEME.green}44` },
  };
  return (
    <button onClick={onClick} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

// ============================================================
// LOGIN SCREEN
// ============================================================
function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState("login"); // login | register
  const [role, setRole] = useState("listener");
  const [form, setForm] = useState({ name: "", email: "", password: "", genre: "" });
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.email || !form.password) { setError("Please fill all fields."); return; }
    if (mode === "register" && !form.name) { setError("Name is required."); return; }
    setError("");
    onLogin({ ...form, role, id: Date.now() });
  };

  return (
    <div style={{ minHeight: "100vh", background: THEME.bg, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      {/* Background texture */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.04,
        backgroundImage: "repeating-linear-gradient(45deg, #C8821A 0, #C8821A 1px, transparent 0, transparent 50%)",
        backgroundSize: "20px 20px",
      }} />
      {/* Header art */}
      <div style={{
        background: `linear-gradient(160deg, ${THEME.navy} 0%, #0D0A07 60%)`,
        padding: "48px 32px 32px",
        textAlign: "center",
        position: "relative",
      }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>🎸</div>
        <div style={{ fontSize: 24, fontWeight: "bold", color: THEME.gold, letterSpacing: 2, textTransform: "uppercase" }}>
          Country Fan
        </div>
        <div style={{ fontSize: 13, color: THEME.muted, letterSpacing: 4, marginTop: 4, textTransform: "uppercase" }}>
          Association
        </div>
        <div style={{ width: 60, height: 2, background: `linear-gradient(90deg, ${THEME.amber}, ${THEME.rose})`, margin: "16px auto 0" }} />
      </div>

      <div style={{ flex: 1, padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Mode toggle */}
        <div style={{ display: "flex", background: THEME.card, borderRadius: 12, padding: 4, border: `1px solid ${THEME.cardBorder}` }}>
          {["login", "register"].map((m) => (
            <button key={m} onClick={() => { setMode(m); setError(""); }}
              style={{
                flex: 1, padding: "10px", border: "none", borderRadius: 10, cursor: "pointer",
                background: mode === m ? `linear-gradient(135deg, ${THEME.amber}, ${THEME.gold})` : "transparent",
                color: mode === m ? "#0D0A07" : THEME.muted,
                fontFamily: "'Georgia', serif", fontWeight: "bold", fontSize: 14,
                textTransform: "capitalize", transition: "all 0.2s",
              }}
            >{m === "login" ? "Sign In" : "Join Now"}</button>
          ))}
        </div>

        {/* Role selector */}
        {mode === "register" && (
          <div>
            <div style={{ fontSize: 12, color: THEME.muted, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>I am a...</div>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { key: "listener", icon: "🎧", label: "Listener / Fan" },
                { key: "musician", icon: "🎵", label: "Musician / Artist" },
              ].map((r) => (
                <div key={r.key} onClick={() => setRole(r.key)}
                  style={{
                    flex: 1, padding: "14px 10px", textAlign: "center", borderRadius: 12, cursor: "pointer",
                    border: `2px solid ${role === r.key ? THEME.amber : THEME.cardBorder}`,
                    background: role === r.key ? THEME.amber + "15" : THEME.card,
                    transition: "all 0.2s",
                  }}>
                  <div style={{ fontSize: 24 }}>{r.icon}</div>
                  <div style={{ fontSize: 12, color: role === r.key ? THEME.amber : THEME.muted, marginTop: 4 }}>{r.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {mode === "register" && (
            <input placeholder="Full Name"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={inputStyle} />
          )}
          {mode === "register" && role === "musician" && (
            <input placeholder="Primary Genre (e.g. Outlaw Country)"
              value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })}
              style={inputStyle} />
          )}
          <input placeholder="Email Address" type="email"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle} />
          <input placeholder="Password" type="password"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={inputStyle} />
        </div>

        {error && <div style={{ color: THEME.rose, fontSize: 13, textAlign: "center" }}>{error}</div>}

        <Btn onClick={handleSubmit}>
          {mode === "login" ? "🔓 Sign In" : "🎸 Create Account"}
        </Btn>

        {mode === "login" && (
          <div style={{ textAlign: "center", color: THEME.muted, fontSize: 13 }}>
            Demo: any email + any password
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  background: "#1A1410",
  border: `1px solid #2E2318`,
  borderRadius: 12,
  padding: "14px 16px",
  color: "#F0E6D3",
  fontSize: 15,
  fontFamily: "'Georgia', serif",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
};

// ============================================================
// NAVIGATION
// ============================================================
function NavBar({ active, setActive, role }) {
  const tabs = [
    { key: "home", icon: "🏠", label: "Home" },
    { key: "discover", icon: "🔍", label: "Discover" },
    { key: "demos", icon: "🎵", label: "Demos" },
    ...(role === "musician" ? [{ key: "studio", icon: "🎙️", label: "Studio" }] : []),
    { key: "ai", icon: "✨", label: "AI" },
    { key: "profile", icon: "👤", label: "Profile" },
  ];
  return (
    <div style={{
      position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: 430, background: "#0D0A07EE",
      backdropFilter: "blur(12px)", borderTop: `1px solid ${THEME.cardBorder}`,
      display: "flex", zIndex: 100,
    }}>
      {tabs.map((t) => (
        <button key={t.key} onClick={() => setActive(t.key)}
          style={{
            flex: 1, padding: "10px 4px", background: "none", border: "none",
            cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            transition: "all 0.2s",
          }}>
          <span style={{ fontSize: 18 }}>{t.icon}</span>
          <span style={{ fontSize: 9, color: active === t.key ? THEME.gold : THEME.muted, letterSpacing: 0.5, textTransform: "uppercase", fontFamily: "'Georgia', serif" }}>
            {t.label}
          </span>
          {active === t.key && (
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: THEME.gold, marginTop: 1 }} />
          )}
        </button>
      ))}
    </div>
  );
}

// ============================================================
// HOME SCREEN
// ============================================================
function HomeScreen({ user, setActive }) {
  const [topRated] = useState(DEMO_ARTISTS.sort((a, b) => b.rating - a.rating).slice(0, 2));

  return (
    <div style={{ padding: "0 0 16px" }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(160deg, ${THEME.navy} 0%, ${THEME.bg} 70%)`,
        padding: "40px 24px 28px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -20, right: -20, fontSize: 120, opacity: 0.04 }}>🎸</div>
        <div style={{ fontSize: 12, color: THEME.amber, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>
          Welcome back
        </div>
        <div style={{ fontSize: 26, fontWeight: "bold", color: THEME.text, marginBottom: 4 }}>
          {user.name || user.email.split("@")[0]} 👋
        </div>
        <div style={{ fontSize: 13, color: THEME.muted }}>
          {user.role === "musician" ? "Share your music. Get real feedback." : "Discover new voices. Shape country's future."}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <Badge text={user.role === "musician" ? "🎙️ Artist" : "🎧 Fan"} color={THEME.amber} />
          <Badge text="⭐ Member" color={THEME.gold} />
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        {/* Quick Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 20, marginBottom: 20 }}>
          {[
            { n: "247", l: "Artists" },
            { n: "1.2K", l: "Demos" },
            { n: "8.4K", l: "Listeners" },
          ].map((s) => (
            <Card key={s.l} style={{ textAlign: "center", padding: "14px 8px" }}>
              <div style={{ fontSize: 22, fontWeight: "bold", color: THEME.gold }}>{s.n}</div>
              <div style={{ fontSize: 11, color: THEME.muted, marginTop: 2 }}>{s.l}</div>
            </Card>
          ))}
        </div>

        {/* Featured Artists */}
        <SectionHeader title="🌟 Trending Artists" action="See All" onAction={() => setActive("discover")} />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
          {topRated.map((a) => (
            <ArtistCard key={a.id} artist={a} compact />
          ))}
        </div>

        {/* Upcoming Events */}
        <SectionHeader title="📅 Upcoming Events" style={{ marginTop: 24 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
          {EVENTS.map((e) => (
            <Card key={e.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px" }}>
              <div style={{ textAlign: "center", minWidth: 44, background: THEME.amber + "22", borderRadius: 10, padding: "6px 8px" }}>
                <div style={{ fontSize: 11, color: THEME.amber, fontWeight: "bold" }}>{e.date.split(" ")[0].toUpperCase()}</div>
                <div style={{ fontSize: 18, fontWeight: "bold", color: THEME.gold, lineHeight: 1 }}>{e.date.split(" ")[1]}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: "bold", color: THEME.text }}>{e.title}</div>
                <div style={{ fontSize: 12, color: THEME.muted, marginTop: 2 }}>{e.type} · {e.attendees} going</div>
              </div>
              <Badge text="RSVP" color={THEME.green} />
            </Card>
          ))}
        </div>

        {/* CTA for musicians */}
        {user.role === "musician" && (
          <Card style={{ marginTop: 20, background: `linear-gradient(135deg, ${THEME.navy}, #0D1825)`, border: `1px solid ${THEME.amber}33` }}>
            <div style={{ fontSize: 13, color: THEME.amber, marginBottom: 6 }}>🎙️ Ready to share?</div>
            <div style={{ fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>Upload Your Demo</div>
            <div style={{ fontSize: 13, color: THEME.muted, marginBottom: 14 }}>Get real feedback from passionate country fans nationwide.</div>
            <Btn onClick={() => setActive("studio")} small>Upload Demo →</Btn>
          </Card>
        )}
      </div>
    </div>
  );
}

function SectionHeader({ title, action, onAction, style = {} }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", ...style }}>
      <div style={{ fontSize: 15, fontWeight: "bold", color: THEME.text }}>{title}</div>
      {action && (
        <button onClick={onAction} style={{ background: "none", border: "none", color: THEME.amber, fontSize: 12, cursor: "pointer", fontFamily: "'Georgia', serif" }}>
          {action} →
        </button>
      )}
    </div>
  );
}

// ============================================================
// ARTIST CARD
// ============================================================
function ArtistCard({ artist, compact, onSelect }) {
  const [userRating, setUserRating] = useState(0);
  const [rated, setRated] = useState(false);

  const handleRate = (r) => {
    setUserRating(r);
    setRated(true);
  };

  return (
    <Card onClick={onSelect} style={{ display: "flex", gap: 12, alignItems: compact ? "center" : "flex-start" }}>
      <div style={{
        width: 54, height: 54, borderRadius: 14, background: `linear-gradient(135deg, ${THEME.amber}33, ${THEME.navy})`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0,
        border: `1px solid ${THEME.amber}33`,
      }}>
        {artist.avatar}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ fontSize: 15, fontWeight: "bold", color: THEME.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {artist.name}
          </div>
          {artist.verified && <span style={{ fontSize: 12 }}>✅</span>}
        </div>
        <div style={{ fontSize: 12, color: THEME.amber, marginTop: 1 }}>{artist.genre}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
          <StarRating rating={artist.rating} size={12} />
          <span style={{ fontSize: 11, color: THEME.muted }}>{artist.rating} ({artist.votes})</span>
        </div>
        {!compact && (
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 12, color: THEME.muted, marginBottom: 6 }}>Rate this artist:</div>
            {rated
              ? <Badge text={`You rated: ${userRating}★`} color={THEME.green} />
              : <StarRating rating={userRating} onRate={handleRate} size={20} />
            }
          </div>
        )}
      </div>
      {compact && (
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: 16, fontWeight: "bold", color: THEME.gold }}>{artist.rating}</div>
          <div style={{ fontSize: 10, color: THEME.muted }}>★ {artist.votes} votes</div>
        </div>
      )}
    </Card>
  );
}

// ============================================================
// DISCOVER SCREEN
// ============================================================
function DiscoverScreen() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const genres = ["All", "Outlaw", "Americana", "Classic", "Country Pop"];
  const filtered = DEMO_ARTISTS.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.genre.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || a.tags.includes(filter);
    return matchSearch && matchFilter;
  });

  if (selected) return <ArtistDetail artist={selected} onBack={() => setSelected(null)} />;

  return (
    <div style={{ padding: 16 }}>
      <div style={{ fontSize: 22, fontWeight: "bold", marginBottom: 16, paddingTop: 16 }}>🔍 Discover Artists</div>

      <input
        placeholder="Search artists, genres..."
        value={search} onChange={(e) => setSearch(e.target.value)}
        style={{ ...inputStyle, marginBottom: 12 }}
      />

      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 16 }}>
        {genres.map((g) => (
          <button key={g} onClick={() => setFilter(g)}
            style={{
              whiteSpace: "nowrap", padding: "8px 14px", borderRadius: 20, border: `1px solid`,
              borderColor: filter === g ? THEME.amber : THEME.cardBorder,
              background: filter === g ? THEME.amber + "22" : "transparent",
              color: filter === g ? THEME.amber : THEME.muted,
              cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: 13,
            }}>
            {g}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((a) => (
          <ArtistCard key={a.id} artist={a} onSelect={() => setSelected(a)} />
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", color: THEME.muted, padding: 40, fontSize: 14 }}>
            No artists found. Try a different search.
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// ARTIST DETAIL
// ============================================================
function ArtistDetail({ artist, onBack }) {
  const [userRating, setUserRating] = useState(0);
  const [rated, setRated] = useState(false);
  const [playing, setPlaying] = useState(null);
  const [demoRatings, setDemoRatings] = useState({});
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    { user: "CountryFan88", text: "Incredible voice, real authentic sound!", time: "2h ago" },
    { user: "LisaM", text: "Reminds me of classic Waylon. Love it!", time: "5h ago" },
  ]);

  const submitComment = () => {
    if (!comment.trim()) return;
    setComments([{ user: "You", text: comment, time: "Just now" }, ...comments]);
    setComment("");
  };

  return (
    <div style={{ minHeight: "100vh", background: THEME.bg }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(160deg, ${THEME.navy}, ${THEME.bg})`, padding: "20px 20px 28px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: THEME.amber, cursor: "pointer", fontSize: 14, fontFamily: "'Georgia', serif", marginBottom: 16 }}>
          ← Back
        </button>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <div style={{
            width: 80, height: 80, borderRadius: 20, background: `linear-gradient(135deg, ${THEME.amber}44, ${THEME.navy})`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40,
            border: `2px solid ${THEME.amber}44`, flexShrink: 0,
          }}>{artist.avatar}</div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <div style={{ fontSize: 22, fontWeight: "bold" }}>{artist.name}</div>
              {artist.verified && <span>✅</span>}
            </div>
            <div style={{ color: THEME.amber, fontSize: 14, marginBottom: 4 }}>{artist.genre}</div>
            <div style={{ color: THEME.muted, fontSize: 12 }}>📍 {artist.location}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              {artist.tags.map((t) => <Badge key={t} text={t} color={THEME.gold} />)}
            </div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: THEME.muted, marginTop: 14, lineHeight: 1.6 }}>{artist.bio}</p>
      </div>

      <div style={{ padding: "0 16px 80px" }}>
        {/* Rate Artist */}
        <Card style={{ marginTop: 16 }}>
          <div style={{ fontSize: 14, fontWeight: "bold", marginBottom: 8 }}>⭐ Rate This Artist</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div>
              <div style={{ fontSize: 11, color: THEME.muted, marginBottom: 6 }}>Community Rating</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <StarRating rating={artist.rating} size={18} />
                <span style={{ fontSize: 20, fontWeight: "bold", color: THEME.gold }}>{artist.rating}</span>
              </div>
              <div style={{ fontSize: 11, color: THEME.muted, marginTop: 2 }}>{artist.votes} ratings</div>
            </div>
            <div style={{ width: 1, height: 50, background: THEME.cardBorder }} />
            <div>
              <div style={{ fontSize: 11, color: THEME.muted, marginBottom: 6 }}>Your Rating</div>
              {rated
                ? <Badge text={`Rated ${userRating}★ – Thank you!`} color={THEME.green} />
                : <StarRating rating={userRating} onRate={(r) => { setUserRating(r); setRated(true); }} size={24} />
              }
            </div>
          </div>
        </Card>

        {/* Demos */}
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 15, fontWeight: "bold", marginBottom: 12 }}>🎵 Demos</div>
          {artist.demos.map((d) => (
            <Card key={d.id} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button onClick={() => setPlaying(playing === d.id ? null : d.id)}
                  style={{
                    width: 40, height: 40, borderRadius: "50%", border: "none", cursor: "pointer",
                    background: `linear-gradient(135deg, ${THEME.amber}, ${THEME.gold})`, fontSize: 16,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                  {playing === d.id ? "⏸" : "▶"}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: "bold" }}>{d.title}</div>
                  <div style={{ fontSize: 11, color: THEME.muted, marginTop: 2 }}>▶ {d.plays.toLocaleString()} plays</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <StarRating rating={demoRatings[d.id] || d.rating} size={13}
                    onRate={(r) => setDemoRatings({ ...demoRatings, [d.id]: r })} />
                  <div style={{ fontSize: 10, color: THEME.muted, marginTop: 2 }}>{d.rating}/5</div>
                </div>
              </div>
              {playing === d.id && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ height: 4, borderRadius: 2, background: THEME.cardBorder, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: "45%", background: `linear-gradient(90deg, ${THEME.amber}, ${THEME.gold})`, borderRadius: 2, animation: "none" }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: THEME.muted, marginTop: 4 }}>
                    <span>1:23</span><span>3:08</span>
                  </div>
                  <div style={{ textAlign: "center", fontSize: 11, color: THEME.amber, marginTop: 4 }}>🎵 Now Playing (Demo)</div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Comments */}
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 15, fontWeight: "bold", marginBottom: 12 }}>💬 Fan Feedback</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <input placeholder="Leave feedback..." value={comment} onChange={(e) => setComment(e.target.value)}
              style={{ ...inputStyle, flex: 1 }} />
            <Btn onClick={submitComment} small>Post</Btn>
          </div>
          {comments.map((c, i) => (
            <Card key={i} style={{ marginBottom: 10, padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: "bold", color: THEME.amber }}>{c.user}</span>
                <span style={{ fontSize: 11, color: THEME.muted }}>{c.time}</span>
              </div>
              <div style={{ fontSize: 13, color: THEME.text, lineHeight: 1.5 }}>{c.text}</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// DEMOS SCREEN
// ============================================================
function DemosScreen() {
  const allDemos = DEMO_ARTISTS.flatMap((a) => a.demos.map((d) => ({ ...d, artistName: a.name, artistAvatar: a.avatar, genre: a.genre })));
  const [ratings, setRatings] = useState({});
  const [playing, setPlaying] = useState(null);
  const [sort, setSort] = useState("popular");

  const sorted = [...allDemos].sort((a, b) =>
    sort === "popular" ? b.plays - a.plays : b.rating - a.rating
  );

  return (
    <div style={{ padding: 16 }}>
      <div style={{ fontSize: 22, fontWeight: "bold", paddingTop: 16, marginBottom: 16 }}>🎵 Demo Vault</div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["popular", "top-rated"].map((s) => (
          <Btn key={s} variant={sort === s ? "primary" : "ghost"} small onClick={() => setSort(s)}>
            {s === "popular" ? "🔥 Most Played" : "⭐ Top Rated"}
          </Btn>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {sorted.map((d) => (
          <Card key={d.id}>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setPlaying(playing === d.id ? null : d.id)}
                style={{
                  width: 52, height: 52, borderRadius: 14, border: "none", cursor: "pointer",
                  background: playing === d.id
                    ? `linear-gradient(135deg, ${THEME.rose}, ${THEME.amber})`
                    : `linear-gradient(135deg, ${THEME.amber}44, ${THEME.navy})`,
                  fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                {playing === d.id ? "⏸" : "▶"}
              </button>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: "bold" }}>{d.title}</div>
                <div style={{ fontSize: 12, color: THEME.amber, marginTop: 2 }}>{d.artistAvatar} {d.artistName}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
                  <span style={{ fontSize: 11, color: THEME.muted }}>▶ {d.plays.toLocaleString()}</span>
                  <StarRating rating={ratings[d.id] || d.rating} size={13}
                    onRate={(r) => setRatings({ ...ratings, [d.id]: r })} />
                  <span style={{ fontSize: 11, color: THEME.muted }}>{d.rating}/5</span>
                </div>
              </div>
            </div>
            {playing === d.id && (
              <div style={{ marginTop: 12 }}>
                <div style={{ height: 3, borderRadius: 2, background: THEME.cardBorder }}>
                  <div style={{ height: "100%", width: "30%", background: `linear-gradient(90deg, ${THEME.amber}, ${THEME.gold})`, borderRadius: 2 }} />
                </div>
                <div style={{ fontSize: 11, color: THEME.amber, marginTop: 6, textAlign: "center" }}>▶ Streaming Demo — Leave your rating above!</div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// STUDIO SCREEN (MUSICIAN ONLY)
// ============================================================
function StudioScreen({ user }) {
  const [tab, setTab] = useState("upload");
  const [uploadForm, setUploadForm] = useState({ title: "", genre: "", desc: "" });
  const [uploaded, setUploaded] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleUpload = () => {
    if (!uploadForm.title) return;
    setSubmitting(true);
    setTimeout(() => {
      setUploaded([...uploaded, { ...uploadForm, id: Date.now(), ratings: [], plays: 0, status: "pending" }]);
      setUploadForm({ title: "", genre: "", desc: "" });
      setSubmitting(false);
      setTab("myDemos");
    }, 1200);
  };

  return (
    <div style={{ padding: 16 }}>
      <div style={{ fontSize: 22, fontWeight: "bold", paddingTop: 16, marginBottom: 16 }}>🎙️ Artist Studio</div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["upload", "myDemos", "feedback"].map((t) => (
          <Btn key={t} variant={tab === t ? "primary" : "ghost"} small onClick={() => setTab(t)}>
            {t === "upload" ? "Upload" : t === "myDemos" ? "My Demos" : "Feedback"}
          </Btn>
        ))}
      </div>

      {tab === "upload" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Card style={{ background: `linear-gradient(135deg, ${THEME.navy}, ${THEME.bg})`, border: `1px solid ${THEME.amber}33` }}>
            <div style={{ fontSize: 14, fontWeight: "bold", marginBottom: 4 }}>📤 Upload Your Demo</div>
            <div style={{ fontSize: 12, color: THEME.muted }}>Share your music with thousands of country fans and get valuable feedback.</div>
          </Card>
          <div style={{
            border: `2px dashed ${THEME.amber}44`, borderRadius: 16, padding: "32px 20px", textAlign: "center", cursor: "pointer",
          }}>
            <div style={{ fontSize: 36 }}>🎵</div>
            <div style={{ fontSize: 14, color: THEME.amber, marginTop: 8 }}>Tap to select audio file</div>
            <div style={{ fontSize: 12, color: THEME.muted, marginTop: 4 }}>MP3, WAV, FLAC up to 50MB</div>
          </div>
          <input placeholder="Song Title *" value={uploadForm.title}
            onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
            style={inputStyle} />
          <input placeholder="Genre (e.g. Outlaw Country)" value={uploadForm.genre}
            onChange={(e) => setUploadForm({ ...uploadForm, genre: e.target.value })}
            style={inputStyle} />
          <textarea placeholder="Description / Story behind the song..."
            value={uploadForm.desc}
            onChange={(e) => setUploadForm({ ...uploadForm, desc: e.target.value })}
            rows={3}
            style={{ ...inputStyle, resize: "none" }} />
          <Btn onClick={handleUpload}>
            {submitting ? "⏳ Uploading..." : "📤 Submit Demo for Review"}
          </Btn>
        </div>
      )}

      {tab === "myDemos" && (
        <div>
          {[...uploaded, { id: -1, title: "Midnight Drive on 61", genre: "Outlaw Country", status: "live", plays: 1024, ratings: [5, 4, 5, 4] }].map((d) => (
            <Card key={d.id} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: "bold" }}>{d.title}</div>
                  <div style={{ fontSize: 12, color: THEME.amber, marginTop: 2 }}>{d.genre || "Country"}</div>
                </div>
                <Badge
                  text={d.status === "live" ? "✅ Live" : d.status === "pending" ? "⏳ Review" : "Draft"}
                  color={d.status === "live" ? THEME.green : THEME.amber}
                />
              </div>
              {d.status === "live" && (
                <div style={{ display: "flex", gap: 16, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${THEME.cardBorder}` }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 18, fontWeight: "bold", color: THEME.gold }}>{d.plays || 0}</div>
                    <div style={{ fontSize: 10, color: THEME.muted }}>Plays</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 18, fontWeight: "bold", color: THEME.gold }}>{d.ratings?.length || 0}</div>
                    <div style={{ fontSize: 10, color: THEME.muted }}>Ratings</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 18, fontWeight: "bold", color: THEME.gold }}>
                      {d.ratings?.length ? (d.ratings.reduce((a, b) => a + b, 0) / d.ratings.length).toFixed(1) : "—"}
                    </div>
                    <div style={{ fontSize: 10, color: THEME.muted }}>Avg Rating</div>
                  </div>
                </div>
              )}
            </Card>
          ))}
          {uploaded.length === 0 && (
            <div style={{ textAlign: "center", color: THEME.muted, padding: "40px 20px", fontSize: 14 }}>
              No additional demos uploaded yet.<br />Head to Upload tab to share your music!
            </div>
          )}
        </div>
      )}

      {tab === "feedback" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { user: "TexasTwang", demo: "Midnight Drive on 61", rating: 5, text: "Production is tight, vocals are authentic. Would absolutely buy this record.", time: "1d ago" },
            { user: "CountryRoots99", demo: "Midnight Drive on 61", rating: 4, text: "Great storytelling. Bridge could be a bit stronger but overall excellent work.", time: "2d ago" },
            { user: "NashvilleNight", demo: "Midnight Drive on 61", rating: 5, text: "This hits different. Keep making music like this!", time: "3d ago" },
          ].map((f, i) => (
            <Card key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: "bold", color: THEME.amber }}>{f.user}</span>
                <span style={{ fontSize: 11, color: THEME.muted }}>{f.time}</span>
              </div>
              <div style={{ fontSize: 11, color: THEME.muted, marginBottom: 6 }}>on "{f.demo}"</div>
              <StarRating rating={f.rating} size={14} />
              <div style={{ fontSize: 13, color: THEME.text, marginTop: 6, lineHeight: 1.5 }}>{f.text}</div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// AI SCREEN
// ============================================================
function AIScreen({ user }) {
  const [activeAI, setActiveAI] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const aiFeatures = [
    { key: "feedback", icon: "🎯", title: "Demo Analyzer", desc: "Get AI feedback on your music demos", role: "any", color: THEME.amber },
    { key: "lyrics", icon: "✍️", title: "Lyric Assistant", desc: "Co-write country songs with AI", role: "musician", color: THEME.gold },
    { key: "discover", icon: "🔍", title: "Smart Discover", desc: "Find artists matching your taste", role: "listener", color: THEME.rose },
    { key: "coach", icon: "🎸", title: "Music Coach", desc: "Tips on vocal & instrumental technique", role: "musician", color: THEME.green },
    { key: "curator", icon: "📻", title: "Playlist Curator", desc: "AI-curated country playlists for you", role: "listener", color: "#7B68EE" },
    { key: "chat", icon: "💬", title: "Ask Anything", desc: "Ask anything about country music", role: "any", color: THEME.amber },
  ];

  const getSystemPrompt = (key, role) => {
    const prompts = {
      feedback: "You are a professional country music A&R consultant and producer who gives detailed, encouraging, and constructive feedback on demo recordings. Be specific, warm, and reference country music traditions.",
      lyrics: "You are an award-winning country music songwriter. Help write authentic, heartfelt country lyrics with vivid imagery, storytelling, and emotional depth. Reference classic and modern country traditions.",
      discover: "You are a country music curator who knows thousands of artists. Recommend artists based on what the user describes, with brief explanations of why they'd like each artist.",
      coach: "You are a professional vocal and guitar coach specializing in country music. Give practical, encouraging, actionable technique tips.",
      curator: "You are a passionate country music DJ and playlist curator. Create themed playlists and explain the flow and mood of your selections.",
      chat: "You are an enthusiastic country music expert with deep knowledge of the genre's history, artists, songs, and culture. Be warm, knowledgeable, and share your genuine love for the music.",
    };
    return prompts[key] || prompts.chat;
  };

  const sendMessage = async () => {
    if (!prompt.trim() || loading) return;
    const userMsg = { role: "user", content: prompt };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: getSystemPrompt(activeAI, user.role),
          messages: newMessages,
        }),
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't process that. Please try again.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages([...newMessages, { role: "assistant", content: "I'm having trouble connecting right now. Please try again in a moment! 🎸" }]);
    }
    setLoading(false);
  };

  if (activeAI) {
    const feature = aiFeatures.find((f) => f.key === activeAI);
    return (
      <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: THEME.bg }}>
        {/* Chat header */}
        <div style={{ padding: "20px 16px 16px", borderBottom: `1px solid ${THEME.cardBorder}`, background: THEME.card, display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => { setActiveAI(null); setMessages([]); }}
            style={{ background: "none", border: "none", color: THEME.amber, cursor: "pointer", fontSize: 16 }}>←</button>
          <div style={{ fontSize: 24 }}>{feature.icon}</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: "bold" }}>{feature.title}</div>
            <div style={{ fontSize: 11, color: THEME.muted }}>AI-Powered · Country Fan Association</div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{feature.icon}</div>
              <div style={{ fontSize: 17, fontWeight: "bold", marginBottom: 8 }}>{feature.title}</div>
              <div style={{ fontSize: 13, color: THEME.muted, marginBottom: 20 }}>{feature.desc}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {(activeAI === "feedback"
                  ? ["Give me feedback on my demo vocals", "How can I improve my song structure?", "What makes a great country hook?"]
                  : activeAI === "lyrics"
                  ? ["Help me write a verse about a lost love", "Write a country chorus about trucks and freedom", "I need a bridge for my breakup song"]
                  : activeAI === "discover"
                  ? ["I love classic Waylon Jennings, who else?", "Recommend modern artists with real country roots", "I like sad, haunting country music"]
                  : ["How do I improve my picking technique?", "Tips for stronger country storytelling", "What makes country music authentic?"]
                ).map((s) => (
                  <button key={s} onClick={() => { setPrompt(s); }}
                    style={{
                      background: THEME.card, border: `1px solid ${THEME.cardBorder}`, borderRadius: 12,
                      padding: "10px 14px", color: THEME.text, cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: 13, textAlign: "left",
                    }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "85%", padding: "12px 14px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: m.role === "user" ? `linear-gradient(135deg, ${THEME.amber}, ${THEME.gold})` : THEME.card,
                border: m.role === "assistant" ? `1px solid ${THEME.cardBorder}` : "none",
                color: m.role === "user" ? "#0D0A07" : THEME.text,
                fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap",
              }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ background: THEME.card, border: `1px solid ${THEME.cardBorder}`, borderRadius: "16px 16px 16px 4px", padding: "12px 16px", display: "flex", gap: 4 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{
                    width: 6, height: 6, borderRadius: "50%", background: THEME.amber,
                    animation: `bounce 1s infinite ${i * 0.2}s`,
                    opacity: 0.6,
                  }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div style={{ padding: 16, borderTop: `1px solid ${THEME.cardBorder}`, background: THEME.card, display: "flex", gap: 10, paddingBottom: 90 }}>
          <input
            placeholder="Ask anything..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            style={{ ...inputStyle, flex: 1 }}
          />
          <button onClick={sendMessage}
            style={{
              width: 44, height: 44, borderRadius: 12, border: "none", cursor: "pointer",
              background: `linear-gradient(135deg, ${THEME.amber}, ${THEME.gold})`,
              fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
            ➤
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <div style={{ paddingTop: 16, marginBottom: 6 }}>
        <div style={{ fontSize: 22, fontWeight: "bold" }}>✨ AI Features</div>
        <div style={{ fontSize: 13, color: THEME.muted, marginTop: 4 }}>Powered by Claude — your intelligent country music companion</div>
      </div>

      <Card style={{ margin: "16px 0", background: `linear-gradient(135deg, ${THEME.navy}, #0D1825)`, border: `1px solid ${THEME.amber}33` }}>
        <div style={{ fontSize: 12, color: THEME.amber, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>AI-Powered</div>
        <div style={{ fontSize: 16, fontWeight: "bold", marginBottom: 6 }}>Country Fan AI Assistant</div>
        <div style={{ fontSize: 12, color: THEME.muted, lineHeight: 1.6 }}>
          Whether you're a musician looking for feedback or a fan wanting to discover new music — our AI has you covered.
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {aiFeatures
          .filter((f) => f.role === "any" || f.role === user.role)
          .map((f) => (
            <Card key={f.key} onClick={() => setActiveAI(f.key)}
              style={{ textAlign: "center", padding: "20px 12px", cursor: "pointer" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 14, fontWeight: "bold", color: f.color, marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 11, color: THEME.muted, lineHeight: 1.5 }}>{f.desc}</div>
              <div style={{ marginTop: 10 }}>
                <Badge text="AI ✨" color={f.color} />
              </div>
            </Card>
          ))}
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}

// ============================================================
// PROFILE SCREEN
// ============================================================
function ProfileScreen({ user, onLogout }) {
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({ bio: "Country music lover from the Lone Star State.", location: "Austin, TX" });

  return (
    <div style={{ padding: 16, paddingTop: 24, paddingBottom: 100 }}>
      {/* Profile Header */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%", margin: "0 auto 12px",
          background: `linear-gradient(135deg, ${THEME.amber}, ${THEME.rose})`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36,
          border: `3px solid ${THEME.gold}`,
        }}>
          {user.role === "musician" ? "🎸" : "🎧"}
        </div>
        <div style={{ fontSize: 22, fontWeight: "bold" }}>{user.name || user.email.split("@")[0]}</div>
        <div style={{ fontSize: 13, color: THEME.amber, marginTop: 2 }}>{user.role === "musician" ? "🎙️ Artist" : "🎧 Country Fan"}</div>
        <div style={{ fontSize: 12, color: THEME.muted, marginTop: 4 }}>{user.email}</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 10 }}>
          <Badge text="⭐ Member" color={THEME.gold} />
          <Badge text={user.role === "musician" ? "🎵 Artist" : "🎧 Listener"} color={THEME.amber} />
        </div>
      </div>

      {/* Stats */}
      <Card style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, overflow: "hidden", marginBottom: 20, padding: 0 }}>
        {[
          { n: user.role === "musician" ? "3" : "47", l: user.role === "musician" ? "Demos" : "Rated" },
          { n: "12", l: "Following" },
          { n: user.role === "musician" ? "312" : "8", l: user.role === "musician" ? "Fans" : "Uploads" },
        ].map((s, i) => (
          <div key={s.l} style={{ textAlign: "center", padding: "16px 8px", borderRight: i < 2 ? `1px solid ${THEME.cardBorder}` : "none" }}>
            <div style={{ fontSize: 22, fontWeight: "bold", color: THEME.gold }}>{s.n}</div>
            <div style={{ fontSize: 11, color: THEME.muted }}>{s.l}</div>
          </div>
        ))}
      </Card>

      {/* Bio */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ fontSize: 14, fontWeight: "bold" }}>About</div>
          <button onClick={() => setEditMode(!editMode)} style={{ background: "none", border: "none", color: THEME.amber, cursor: "pointer", fontSize: 13, fontFamily: "'Georgia', serif" }}>
            {editMode ? "Save" : "Edit"}
          </button>
        </div>
        {editMode ? (
          <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            rows={3} style={{ ...inputStyle, resize: "none" }} />
        ) : (
          <p style={{ fontSize: 13, color: THEME.muted, lineHeight: 1.6, margin: 0 }}>{profile.bio}</p>
        )}
        <div style={{ fontSize: 12, color: THEME.muted, marginTop: 8 }}>📍 {profile.location}</div>
      </Card>

      {/* Settings */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: "bold", marginBottom: 12 }}>Settings</div>
        {[
          { icon: "🔔", label: "Notifications" },
          { icon: "🎵", label: "Preferred Genres" },
          { icon: "🔒", label: "Privacy Settings" },
          { icon: "❓", label: "Help & Support" },
          { icon: "📝", label: "Terms & Community Guidelines" },
        ].map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${THEME.cardBorder}` }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <span style={{ fontSize: 14 }}>{s.label}</span>
            </div>
            <span style={{ color: THEME.muted }}>›</span>
          </div>
        ))}
      </Card>

      <Btn variant="danger" onClick={onLogout} style={{ width: "100%" }}>
        🚪 Sign Out
      </Btn>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("home");

  const handleLogin = (u) => setUser(u);
  const handleLogout = () => { setUser(null); setActive("home"); };

  if (!user) return <div style={S.app}><LoginScreen onLogin={handleLogin} /></div>;

  const renderScreen = () => {
    switch (active) {
      case "home": return <HomeScreen user={user} setActive={setActive} />;
      case "discover": return <DiscoverScreen />;
      case "demos": return <DemosScreen />;
      case "studio": return <StudioScreen user={user} />;
      case "ai": return <AIScreen user={user} />;
      case "profile": return <ProfileScreen user={user} onLogout={handleLogout} />;
      default: return <HomeScreen user={user} setActive={setActive} />;
    }
  };

  return (
    <div style={S.app}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder, textarea::placeholder { color: #5A4D40; }
        ::-webkit-scrollbar { width: 0; }
        body { background: #0D0A07; }
      `}</style>
      <div style={S.screen}>{renderScreen()}</div>
      <NavBar active={active} setActive={setActive} role={user.role} />
    </div>
  );
}
