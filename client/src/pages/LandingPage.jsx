import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";

export default function LandingPage() {
  const { user } = useAuth();
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [particles, setParticles] = useState([]);
  const [glowIntensity, setGlowIntensity] = useState(1);
  const [activeSubject, setActiveSubject] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [activeGame, setActiveGame] = useState(null);
  const [floatingIcons, setFloatingIcons] = useState([]);
  const [showMathGame, setShowMathGame] = useState(false);
  const [mathQuestion, setMathQuestion] = useState({
    num1: 0,
    num2: 0,
    answer: 0,
    userAnswer: "",
  });
  const [mathFeedback, setMathFeedback] = useState("");
  const [showWordGame, setShowWordGame] = useState(false);
  const [wordPuzzle, setWordPuzzle] = useState({
    scrambled: "",
    original: "",
    userGuess: "",
  });
  const [wordFeedback, setWordFeedback] = useState("");
  const [showMemoryGame, setShowMemoryGame] = useState(false);
  const [memoryCards, setMemoryCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [showQuizGame, setShowQuizGame] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState({
    question: "",
    options: [],
    correct: 0,
    selected: null,
  });
  const [quizFeedback, setQuizFeedback] = useState("");

  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const requestRef = useRef();
  const previousTimeRef = useRef();
  const orbPositionsRef = useRef([]);
  const subjectsRef = useRef([]);

  // Generate particles once with useMemo
  const particleCount = useMemo(() => {
    return window.innerWidth < 768 ? 30 : 60;
  }, []);

  // Floating icons data
  const floatingSubjects = [
    {
      icon: "∑",
      color: "from-blue-500 to-cyan-500",
      delay: 0,
      x: 10,
      y: 20,
      speed: 3,
    },
    {
      icon: "⚛️",
      color: "from-purple-500 to-pink-500",
      delay: 1,
      x: 80,
      y: 30,
      speed: 4,
    },
    {
      icon: "🧪",
      color: "from-green-500 to-emerald-500",
      delay: 2,
      x: 20,
      y: 70,
      speed: 5,
    },
    {
      icon: "🧬",
      color: "from-teal-500 to-green-500",
      delay: 3,
      x: 70,
      y: 60,
      speed: 3.5,
    },
    {
      icon: "💻",
      color: "from-indigo-500 to-blue-500",
      delay: 4,
      x: 40,
      y: 40,
      speed: 4.5,
    },
    {
      icon: "🏛️",
      color: "from-amber-500 to-orange-500",
      delay: 5,
      x: 60,
      y: 80,
      speed: 3.2,
    },
    {
      icon: "📚",
      color: "from-rose-500 to-pink-500",
      delay: 6,
      x: 30,
      y: 50,
      speed: 4.8,
    },
    {
      icon: "🌍",
      color: "from-violet-500 to-purple-500",
      delay: 7,
      x: 50,
      y: 90,
      speed: 3.7,
    },
  ];

  // Subjects data
  const subjects = [
    {
      name: "Mathematics",
      icon: "∑",
      icon2: "√",
      color: "from-blue-500 to-cyan-500",
      count: "2.5K+ quizzes",
    },
    {
      name: "Physics",
      icon: "⚛️",
      icon2: "E=mc²",
      color: "from-purple-500 to-pink-500",
      count: "1.8K+ quizzes",
    },
    {
      name: "Chemistry",
      icon: "🧪",
      icon2: "H₂O",
      color: "from-green-500 to-emerald-500",
      count: "1.6K+ quizzes",
    },
    {
      name: "Biology",
      icon: "🧬",
      icon2: "DNA",
      color: "from-teal-500 to-green-500",
      count: "1.4K+ quizzes",
    },
    {
      name: "Computer",
      icon: "💻",
      icon2: "</>",
      color: "from-indigo-500 to-blue-500",
      count: "2K+ quizzes",
    },
    {
      name: "History",
      icon: "🏛️",
      icon2: "📜",
      color: "from-amber-500 to-orange-500",
      count: "1.2K+ quizzes",
    },
    {
      name: "Literature",
      icon: "📚",
      icon2: "✍️",
      color: "from-rose-500 to-pink-500",
      count: "1K+ quizzes",
    },
    {
      name: "Languages",
      icon: "🌍",
      icon2: "A→B",
      color: "from-violet-500 to-purple-500",
      count: "1.3K+ quizzes",
    },
  ];

  // Generate math question
  const generateMathQuestion = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setMathQuestion({
      num1,
      num2,
      answer: num1 + num2,
      userAnswer: "",
    });
    setMathFeedback("");
  };

  // Generate word puzzle
  const generateWordPuzzle = () => {
    const words = [
      "quiz",
      "game",
      "learn",
      "math",
      "code",
      "brain",
      "smart",
      "study",
    ];
    const original = words[Math.floor(Math.random() * words.length)];
    const scrambled = original
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");
    setWordPuzzle({ scrambled, original, userGuess: "" });
    setWordFeedback("");
  };

  // Initialize memory game
  const initMemoryGame = () => {
    const symbols = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼"];
    const pairs = [...symbols, ...symbols];
    const shuffled = pairs.sort(() => Math.random() - 0.5);
    setMemoryCards(
      shuffled.map((symbol, index) => ({
        id: index,
        symbol,
        flipped: false,
        matched: false,
      }))
    );
    setFlippedCards([]);
    setMatchedPairs([]);
  };

  // Generate quiz question
  const generateQuizQuestion = () => {
    const questions = [
      { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], correct: 1 },
      {
        question: "What color is the sky?",
        options: ["Green", "Blue", "Red", "Yellow"],
        correct: 1,
      },
      {
        question: "How many days in a week?",
        options: ["5", "6", "7", "8"],
        correct: 2,
      },
      {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2,
      },
    ];
    const random = questions[Math.floor(Math.random() * questions.length)];
    setQuizQuestion({ ...random, selected: null });
    setQuizFeedback("");
  };

  // Handle math game submit
  const handleMathSubmit = () => {
    if (parseInt(mathQuestion.userAnswer) === mathQuestion.answer) {
      setMathFeedback("✅ Correct! +10 points");
      setGameScore((prev) => prev + 10);
      setTimeout(() => {
        setShowMathGame(false);
        generateMathQuestion();
      }, 1500);
    } else {
      setMathFeedback("❌ Try again!");
    }
  };

  // Handle word game submit
  const handleWordSubmit = () => {
    if (wordPuzzle.userGuess.toLowerCase() === wordPuzzle.original) {
      setWordFeedback("✅ Correct! +15 points");
      setGameScore((prev) => prev + 15);
      setTimeout(() => {
        setShowWordGame(false);
        generateWordPuzzle();
      }, 1500);
    } else {
      setWordFeedback("❌ Not quite right!");
    }
  };

  // Handle memory card click
  const handleMemoryCardClick = (id) => {
    if (flippedCards.length === 2 || memoryCards[id].matched) return;

    const newCards = [...memoryCards];
    newCards[id].flipped = true;
    setMemoryCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      const card1 = memoryCards[newFlipped[0]];
      const card2 = memoryCards[newFlipped[1]];

      if (card1.symbol === card2.symbol) {
        setTimeout(() => {
          const matchedCards = [...memoryCards];
          matchedCards[newFlipped[0]].matched = true;
          matchedCards[newFlipped[1]].matched = true;
          setMemoryCards(matchedCards);
          setMatchedPairs((prev) => [...prev, card1.symbol]);
          setFlippedCards([]);

          if (matchedPairs.length + 1 === 8) {
            setGameScore((prev) => prev + 30);
            setTimeout(() => {
              setShowMemoryGame(false);
            }, 1500);
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...memoryCards];
          resetCards[newFlipped[0]].flipped = false;
          resetCards[newFlipped[1]].flipped = false;
          setMemoryCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Handle quiz answer
  const handleQuizAnswer = (index) => {
    setQuizQuestion((prev) => ({ ...prev, selected: index }));
    if (index === quizQuestion.correct) {
      setQuizFeedback("✅ Correct! +20 points");
      setGameScore((prev) => prev + 20);
      setTimeout(() => {
        setShowQuizGame(false);
        generateQuizQuestion();
      }, 1500);
    } else {
      setQuizFeedback("❌ Wrong answer!");
    }
  };

  // Initialize floating icons
  useEffect(() => {
    setFloatingIcons(floatingSubjects);
  }, []);

  // Initialize particles and orb positions
  useEffect(() => {
    const newParticles = [];
    const newOrbPositions = [];

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random() * 0.5 + 0.2,
        color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`,
        delay: Math.random() * 5,
      });
    }

    for (let i = 0; i < 5; i++) {
      newOrbPositions.push({
        top: 20 + i * 15,
        left: 10 + i * 20,
        delay: i * 2,
        scale: 0.8 + i * 0.2,
      });
    }

    setParticles(newParticles);
    orbPositionsRef.current = newOrbPositions;
  }, [particleCount]);

  // Auto-rotate subjects
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSubject((prev) => (prev + 1) % subjects.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [subjects.length]);

  // Optimized animation frame for smooth effects
  const animate = useCallback((time) => {
    if (previousTimeRef.current !== undefined) {
      const deltaTime = time - previousTimeRef.current;
      setGlowIntensity((prev) => 0.8 + Math.sin(time * 0.001) * 0.2);
    }
    previousTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    setIsVisible(true);
    requestRef.current = requestAnimationFrame(animate);

    const handleMouseMove = (e) => {
      if (e.timeStamp - (window.lastMouseMove || 0) > 16) {
        setCursorPosition({ x: e.clientX, y: e.clientY });
        setMousePosition({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        });
        window.lastMouseMove = e.timeStamp;
      }
    };

    const handleScroll = () => {
      if (!window.scrollTimeout) {
        window.scrollTimeout = setTimeout(() => {
          setScrollY(window.scrollY);
          window.scrollTimeout = null;
        }, 10);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 4000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
      cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  // Optimized parallax effect for cards
  useEffect(() => {
    const updateCards = () => {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const rect = card.getBoundingClientRect();
          const centerY = rect.top + rect.height / 2;
          const windowCenter = window.innerHeight / 2;
          const distance = (centerY - windowCenter) * 0.05;

          card.style.transform = `translate3d(0, ${distance}px, 0) rotateX(${
            distance * 0.01
          }deg)`;
        }
      });
    };

    updateCards();
  }, [scrollY]);

  // Memoized styles for performance
  const heroTransform = useMemo(
    () => ({
      transform: `translate3d(0, ${scrollY * 0.3}px, 0) scale(${
        1 + scrollY * 0.0005
      })`,
    }),
    [scrollY]
  );

  const gridTransform = useMemo(
    () => ({
      transform: `perspective(500px) rotateX(60deg) translate3d(0, ${
        scrollY * 0.3
      }px, 0)`,
      transformOrigin: "top",
    }),
    [scrollY]
  );

  const cursorStyle = useMemo(
    () => ({
      left: cursorPosition.x - 16,
      top: cursorPosition.y - 16,
      transform: `scale(${1 + glowIntensity * 0.2})`,
    }),
    [cursorPosition, glowIntensity]
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden"
      style={{ perspective: "2000px" }}
    >
      {/* Floating Subject Icons - Movable Round Icons */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        {floatingIcons.map((item, index) => (
          <div
            key={index}
            className="absolute w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br shadow-2xl flex items-center justify-center text-2xl lg:text-3xl font-bold animate-float-around"
            style={{
              background: `linear-gradient(135deg, ${
                item.color.split(" ")[1]
              }, ${item.color.split(" ")[3]})`,
              left: `${item.x}%`,
              top: `${item.y}%`,
              animationDelay: `${item.delay}s`,
              animationDuration: `${item.speed}s`,
              boxShadow: `0 0 30px rgba(79, 70, 229, 0.3)`,
              transform: `translate3d(0, 0, ${index * 10}px)`,
            }}
          >
            <span className="relative z-10">{item.icon}</span>
            <div className="absolute inset-0 rounded-full bg-white/10 animate-pulse" />
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-spin-slow" />
          </div>
        ))}
      </div>

      {/* Optimized Custom Cursor */}
      <div
        className="fixed w-8 h-8 pointer-events-none z-50 mix-blend-difference hidden lg:block"
        style={cursorStyle}
      >
        <div className="w-full h-full bg-white rounded-full animate-ping-slow" />
        <div className="absolute inset-0 bg-indigo-500 rounded-full blur-md opacity-50" />
      </div>

      {/* Interactive Background */}
      <div className="fixed inset-0 overflow-hidden will-change-transform">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#16213e]">
          {/* Animated Grid */}
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
              ...gridTransform,
              height: "200%",
              top: "-50%",
            }}
          />

          {/* Dynamic gradient orbs */}
          {orbPositionsRef.current.map((pos, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-3xl animate-float-3d will-change-transform"
              style={{
                width: `${250 + i * 80}px`,
                height: `${250 + i * 80}px`,
                background: `radial-gradient(circle at ${
                  30 + mousePosition.x * 10
                }% ${30 + mousePosition.y * 10}%, ${`rgba(${
                  i === 0
                    ? "79, 70, 229"
                    : i === 1
                    ? "139, 92, 246"
                    : i === 2
                    ? "236, 72, 153"
                    : "6, 182, 212"
                }, ${0.15 + i * 0.03})`}, 
                transparent 70%)`,
                top: `${pos.top + mousePosition.y * 2}%`,
                left: `${pos.left + mousePosition.x * 2}%`,
                opacity: 0.2 + i * 0.03,
                animationDelay: `${pos.delay}s`,
                transform: `translate3d(0, 0, ${i * 30}px) scale(${pos.scale})`,
              }}
            />
          ))}

          {/* Floating particles */}
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute rounded-full pointer-events-none will-change-transform"
              style={{
                width: particle.size,
                height: particle.size,
                background: particle.color,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                opacity: particle.opacity,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                animation: `float-particle ${
                  10 + particle.speed * 5
                }s ease-in-out infinite`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}

          {/* Light rays effect */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at ${
                50 + mousePosition.x * 20
              }% ${
                50 + mousePosition.y * 20
              }%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
            }}
          />
        </div>
      </div>

      {/* Navbar */}
      <nav
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[90%] lg:w-[80%] max-w-4xl transition-all duration-1000 will-change-transform`}
        style={{
          transform: `translate3d(-50%, ${isVisible ? 0 : -100}px, ${
            isVisible ? 50 : 0
          }px) rotateX(${isVisible ? 0 : 45}deg)`,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-8 py-3 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="group perspective-1000">
              <div className="relative transform-gpu transition-all duration-500 group-hover:rotate-y-180 preserve-3d">
                <div className="flex items-center space-x-2 backface-hidden">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl animate-float">
                    <span className="text-white font-black text-xl lg:text-2xl">
                      QZ
                    </span>
                  </div>
                  <span className="text-xl lg:text-2xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    QUIZVERSE
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center space-x-2 backface-hidden rotate-y-180 opacity-0 group-hover:opacity-100">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-2xl">
                    <span className="text-white font-black text-xl">3D</span>
                  </div>
                  <span className="text-xl lg:text-2xl font-black text-white">
                    IMMERSIVE
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:gap-4">
              {user ? (
                <Link
                  to={
                    user.role === "teacher" || user.role === "admin"
                      ? "/admin"
                      : "/dashboard"
                  }
                  className="relative group px-4 lg:px-8 py-2 lg:py-3 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300"
                >
                  <span className="relative z-10 font-semibold text-sm lg:text-base">
                    🚀 Dashboard
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="relative px-2 lg:px-4 py-2 group hidden sm:block"
                  >
                    <span className="relative z-10 text-sm lg:text-base text-gray-300 group-hover:text-white transition-colors">
                      Student
                    </span>
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </Link>
                  <Link
                    to="/admin/login"
                    className="relative group px-4 lg:px-6 py-2 lg:py-3 overflow-hidden rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-300"
                  >
                    <span className="relative z-10 font-semibold text-sm lg:text-base bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent group-hover:text-white">
                      Teacher
                    </span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(${mousePosition.x * 20}px, ${
              mousePosition.y * 20 + scrollY * 0.3
            }px, ${scrollY * 0.3}px) scale(${1 + scrollY * 0.0005})`,
          }}
        >
          <div className="relative z-20 text-center px-4 lg:px-6 max-w-6xl mx-auto">
            <div
              className={`inline-flex mb-6 lg:mb-8 transition-all duration-1000 delay-300 will-change-transform`}
              style={{
                transform: isVisible
                  ? "translate3d(0, 0, 50px) rotateX(0)"
                  : "translate3d(0, 0, 0) rotateX(90deg)",
                opacity: isVisible ? 1 : 0,
              }}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse" />
                <div className="relative px-4 lg:px-6 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-xs lg:text-sm font-semibold">
                  ⚡ Next-Gen Quiz Platform • AI-Powered • 3D Interactive
                </div>
              </div>
            </div>

            <div
              className="relative mb-6 lg:mb-8"
              style={{ transformStyle: "preserve-3d" }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tighter">
                {["CREATE", "PLAY", "MASTER"].map((word, index) => (
                  <span
                    key={index}
                    className="inline-block mx-2 lg:mx-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-float-3d"
                    style={{
                      animationDelay: `${index * 0.2}s`,
                      transform: `translate3d(0, 0, ${index * 50}px)`,
                      textShadow: `0 ${20 + index * 10}px ${
                        30 + index * 10
                      }px rgba(79, 70, 229, ${0.3 - index * 0.1})`,
                    }}
                  >
                    {word}
                  </span>
                ))}
              </h1>
            </div>

            <p
              className={`text-lg lg:text-2xl text-gray-400 max-w-3xl mx-auto mb-8 lg:mb-12 leading-relaxed px-4 transition-all duration-1000 delay-600 will-change-transform`}
              style={{
                transform: isVisible
                  ? "translate3d(0, 0, 75px) scale(1)"
                  : "translate3d(0, 0, 0) scale(0.8)",
                opacity: isVisible ? 1 : 0,
              }}
            >
              Step into the future of learning with immersive 3D quizzes,
              real-time collaboration, and AI-powered insights.
            </p>

            <div
              className={`flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-8 transition-all duration-1000 delay-900 will-change-transform`}
              style={{
                transform: isVisible
                  ? "translate3d(0, 0, 100px)"
                  : "translate3d(0, 0, 0)",
                opacity: isVisible ? 1 : 0,
              }}
            >
              <Link
                to="/login"
                className="group relative w-full sm:w-auto px-6 lg:px-12 py-4 lg:py-5 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <span className="relative z-10 text-base lg:text-xl font-bold tracking-wider">
                  ENTER THE VERSE
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Link>

              <Link
                to="/admin/login"
                className="group relative w-full sm:w-auto px-6 lg:px-12 py-4 lg:py-5 overflow-hidden rounded-2xl border-2 border-white/20 hover:border-indigo-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <span className="relative z-10 text-base lg:text-xl font-bold tracking-wider bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent group-hover:text-white">
                  TEACHER MODE
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Link>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-8 mt-12 lg:mt-20 max-w-3xl mx-auto transition-all duration-1000 delay-1200`}
              style={{
                transform: isVisible
                  ? "translate3d(0, 0, 150px)"
                  : "translate3d(0, 0, 0)",
                opacity: isVisible ? 1 : 0,
              }}
            >
              {[
                { value: "10K+", label: "Active Students", icon: "👥" },
                { value: "1K+", label: "Expert Teachers", icon: "👨‍🏫" },
                { value: "50K+", label: "Quizzes Completed", icon: "🎯" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="group relative transform-gpu transition-all duration-500 hover:scale-110"
                  style={{
                    transform: `translate3d(0, 0, ${index * 15}px)`,
                  }}
                  onMouseEnter={() => setHoveredCard(`stat-${index}`)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 lg:p-6 text-center">
                    <span className="text-3xl lg:text-4xl mb-2 block animate-float">
                      {stat.icon}
                    </span>
                    <div className="text-2xl lg:text-3xl font-black text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs lg:text-sm text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 lg:bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-5 h-8 lg:w-6 lg:h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-scroll" />
          </div>
        </div>
      </div>

      {/* Interactive Subjects Section - Fixed with better icons */}
      <div className="relative py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="text-4xl lg:text-6xl font-black text-center mb-8 lg:mb-16">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              EXPLORE SUBJECTS
            </span>
          </h2>

          <div className="relative">
            <div className="text-center mb-8 lg:mb-12">
              <div className="inline-block animate-pulse-slow">
                <span className="text-lg lg:text-xl text-indigo-400 font-semibold">
                  ✨ Featured: {subjects[activeSubject].name}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {subjects.map((subject, index) => (
                <div
                  key={index}
                  ref={(el) => (subjectsRef.current[index] = el)}
                  className={`group relative transform-gpu transition-all duration-500 hover:scale-110 hover:-translate-y-4 ${
                    index === activeSubject ? "scale-105 -translate-y-2" : ""
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    animationDelay: `${index * 0.1}s`,
                  }}
                  onMouseEnter={() => setActiveSubject(index)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 20;
                    const rotateY = (centerX - x) / 20;

                    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, 0, 30px) scale(1.1)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      index === activeSubject
                        ? "perspective(1000px) rotateX(0) rotateY(0) translate3d(0, -8px, 0) scale(1.05)"
                        : "perspective(1000px) rotateX(0) rotateY(0) translate3d(0, 0, 0) scale(1)";
                  }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${
                      subject.color
                    } rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 ${
                      index === activeSubject ? "opacity-30" : ""
                    }`}
                  />

                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 lg:p-6 overflow-hidden">
                    <div className="relative mb-3 lg:mb-4">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-20 rounded-full blur-2xl transition-all duration-500 group-hover:opacity-40`}
                      />
                      <div
                        className={`relative w-14 h-14 lg:w-20 lg:h-20 mx-auto bg-gradient-to-br ${subject.color} rounded-xl lg:rounded-2xl flex items-center justify-center shadow-2xl transform-gpu group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 overflow-hidden`}
                      >
                        <span className="text-2xl lg:text-4xl font-bold relative z-10">
                          {subject.icon}
                        </span>
                        <span className="absolute -bottom-2 -right-2 text-xs lg:text-sm opacity-50 group-hover:opacity-100 transition-opacity">
                          {subject.icon2}
                        </span>
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <div className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full animate-ping" />
                          <div className="absolute bottom-1 right-1 w-1 h-1 bg-white rounded-full animate-ping delay-100" />
                        </div>
                      </div>
                    </div>

                    <h3 className="text-center text-sm lg:text-lg font-bold text-white mb-1 lg:mb-2">
                      {subject.name}
                    </h3>

                    <p className="text-center text-xs lg:text-sm text-gray-400">
                      {subject.count}
                    </p>

                    <div className="absolute inset-0 pointer-events-none">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute text-xs opacity-0 group-hover:opacity-20 transition-opacity duration-500 animate-float-slow"
                          style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.2}s`,
                            color: `rgba(255,255,255,0.5)`,
                          }}
                        >
                          {["∑", "√", "π", "∞", "∫"][i]}
                        </div>
                      ))}
                    </div>

                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-8 lg:mt-12">
              {subjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSubject(index)}
                  className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full transition-all duration-300 ${
                    index === activeSubject
                      ? "w-8 lg:w-12 bg-gradient-to-r from-indigo-400 to-purple-400"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mini Games Section - Fully Playable */}
      <div className="relative py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="text-4xl lg:text-6xl font-black text-center mb-8 lg:mb-16">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              🎮 PLAYABLE MINI GAMES
            </span>
          </h2>

          {/* Game Stats Banner */}
          <div className="relative mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-3xl blur-3xl" />
            <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center text-2xl animate-bounce">
                    🏆
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">
                      Your Total Score
                    </div>
                    <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                      {gameScore} pts
                    </div>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-indigo-400">
                      2.5K+
                    </div>
                    <div className="text-xs text-gray-400">Active Players</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">
                      1.2K+
                    </div>
                    <div className="text-xs text-gray-400">Games Today</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Game Modals */}
          {showMathGame && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
              <div className="relative w-full max-w-md bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 border border-white/20">
                <button
                  onClick={() => setShowMathGame(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  ✕
                </button>
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Speed Math
                </h3>
                <div className="text-center mb-8">
                  <div className="text-6xl font-bold mb-4">
                    {mathQuestion.num1} + {mathQuestion.num2} = ?
                  </div>
                  <input
                    type="number"
                    value={mathQuestion.userAnswer}
                    onChange={(e) =>
                      setMathQuestion({
                        ...mathQuestion,
                        userAnswer: e.target.value,
                      })
                    }
                    className="w-32 text-center text-2xl bg-white/10 border border-white/20 rounded-lg p-2 text-white"
                    placeholder="?"
                  />
                </div>
                <div className="text-center mb-4 text-xl">{mathFeedback}</div>
                <button
                  onClick={handleMathSubmit}
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-bold hover:scale-105 transition-transform"
                >
                  Submit Answer
                </button>
              </div>
            </div>
          )}

          {showWordGame && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
              <div className="relative w-full max-w-md bg-gradient-to-br from-purple-900 to-pink-900 rounded-3xl p-8 border border-white/20">
                <button
                  onClick={() => setShowWordGame(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  ✕
                </button>
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Word Puzzle
                </h3>
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold mb-4 tracking-wider">
                    {wordPuzzle.scrambled}
                  </div>
                  <input
                    type="text"
                    value={wordPuzzle.userGuess}
                    onChange={(e) =>
                      setWordPuzzle({
                        ...wordPuzzle,
                        userGuess: e.target.value,
                      })
                    }
                    className="w-full text-center text-xl bg-white/10 border border-white/20 rounded-lg p-2 text-white"
                    placeholder="Your guess"
                  />
                </div>
                <div className="text-center mb-4 text-xl">{wordFeedback}</div>
                <button
                  onClick={handleWordSubmit}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold hover:scale-105 transition-transform"
                >
                  Submit Guess
                </button>
              </div>
            </div>
          )}

          {showMemoryGame && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
              <div className="relative w-full max-w-2xl bg-gradient-to-br from-green-900 to-emerald-900 rounded-3xl p-8 border border-white/20">
                <button
                  onClick={() => setShowMemoryGame(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  ✕
                </button>
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Memory Match
                </h3>
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {memoryCards.map((card, index) => (
                    <button
                      key={index}
                      onClick={() => handleMemoryCardClick(index)}
                      className={`aspect-square text-3xl rounded-xl transition-all duration-300 transform hover:scale-105 ${
                        card.flipped || card.matched
                          ? "bg-gradient-to-br from-green-500 to-emerald-500"
                          : "bg-white/10"
                      }`}
                    >
                      {card.flipped || card.matched ? card.symbol : "?"}
                    </button>
                  ))}
                </div>
                <div className="text-center">
                  Matched: {matchedPairs.length}/8
                </div>
              </div>
            </div>
          )}

          {showQuizGame && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
              <div className="relative w-full max-w-md bg-gradient-to-br from-blue-900 to-cyan-900 rounded-3xl p-8 border border-white/20">
                <button
                  onClick={() => setShowQuizGame(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white"
                >
                  ✕
                </button>
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Quick Quiz
                </h3>
                <div className="mb-8">
                  <div className="text-xl mb-4 text-center">
                    {quizQuestion.question}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {quizQuestion.options?.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuizAnswer(index)}
                        disabled={quizQuestion.selected !== null}
                        className={`p-3 rounded-xl transition-all ${
                          quizQuestion.selected === index
                            ? index === quizQuestion.correct
                              ? "bg-green-500"
                              : "bg-red-500"
                            : "bg-white/10 hover:bg-white/20"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-center text-xl">{quizFeedback}</div>
              </div>
            </div>
          )}

          {/* Mini Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <div
              className="group relative transform-gpu transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer"
              onClick={() => {
                generateMathQuestion();
                setShowMathGame(true);
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-2xl transform-gpu group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                    ⚡
                  </div>
                  <div className="text-xs px-2 py-1 bg-white/10 rounded-full">
                    🎮 2.3K playing
                  </div>
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-white mb-2">
                  Speed Math
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Solve 10 questions in 30 seconds
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-yellow-400">
                    🏆 100 pts
                  </div>
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-110">
                    Play Now →
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative transform-gpu transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer"
              onClick={() => {
                generateWordPuzzle();
                setShowWordGame(true);
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-2xl shadow-2xl transform-gpu group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                    🧩
                  </div>
                  <div className="text-xs px-2 py-1 bg-white/10 rounded-full">
                    🎮 1.8K playing
                  </div>
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-white mb-2">
                  Word Puzzle
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Unscramble words to earn points
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-yellow-400">
                    🏆 75 pts
                  </div>
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-110">
                    Play Now →
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative transform-gpu transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer"
              onClick={() => {
                initMemoryGame();
                setShowMemoryGame(true);
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-2xl shadow-2xl transform-gpu group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                    🎴
                  </div>
                  <div className="text-xs px-2 py-1 bg-white/10 rounded-full">
                    🎮 1.5K playing
                  </div>
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-white mb-2">
                  Memory Match
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Match pairs in record time
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-yellow-400">
                    🏆 120 pts
                  </div>
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-110">
                    Play Now →
                  </button>
                </div>
              </div>
            </div>

            <div
              className="group relative transform-gpu transition-all duration-500 hover:scale-105 hover:-translate-y-4 cursor-pointer"
              onClick={() => {
                generateQuizQuestion();
                setShowQuizGame(true);
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-2xl shadow-2xl transform-gpu group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                    ❓
                  </div>
                  <div className="text-xs px-2 py-1 bg-white/10 rounded-full">
                    🎮 3.1K playing
                  </div>
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-white mb-2">
                  Quick Quiz
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Random questions, quick answers
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-yellow-400">
                    🏆 150 pts
                  </div>
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-110">
                    Play Now →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Play Banner */}
          <div className="relative mt-12 group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse" />
            <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                    Quick Match Challenge
                  </h3>
                  <p className="text-sm lg:text-base text-gray-400">
                    Play against others in real-time and win rewards!
                  </p>
                </div>
                <button className="group/btn px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-bold text-lg transform hover:scale-105 transition-all duration-300">
                  <span className="flex items-center gap-2">
                    Find Match
                    <span className="text-xl group-hover/btn:translate-x-2 transition-transform">
                      ⚡
                    </span>
                  </span>
                </button>
              </div>
              <div className="absolute bottom-2 right-2 text-xs text-gray-500">
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1" />
                247 players online
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-16 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 lg:px-6">
          <h2 className="text-4xl lg:text-6xl font-black text-center mb-12 lg:mb-20">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              IMMERSIVE FEATURES
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: "🎮",
                title: "3D Quiz Experience",
                desc: "Navigate through questions in a fully immersive 3D environment",
                color: "from-indigo-500 to-blue-500",
                delay: 0,
              },
              {
                icon: "🤖",
                title: "AI Proctoring",
                desc: "Advanced AI monitors attention levels in real-time",
                color: "from-purple-500 to-pink-500",
                delay: 200,
              },
              {
                icon: "🌐",
                title: "Metaverse Ready",
                desc: "Take quizzes in virtual classrooms with avatars",
                color: "from-orange-500 to-red-500",
                delay: 400,
              },
            ].map((feature, index) => (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className="group relative transform-gpu transition-all duration-700 hover:scale-105 hover:-translate-y-4 lg:hover:scale-110 lg:hover:-translate-y-10"
                style={{
                  transitionDelay: `${feature.delay}ms`,
                  transformStyle: "preserve-3d",
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  const centerX = rect.width / 2;
                  const centerY = rect.height / 2;
                  const rotateX = (y - centerY) / 25;
                  const rotateY = (centerX - x) / 25;

                  e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, 0, 30px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "perspective(1000px) rotateX(0) rotateY(0) translate3d(0, 0, 0)";
                }}
              >
                <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 overflow-hidden">
                  <div className="relative mb-4 lg:mb-6">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-50 transition-opacity duration-500 blur-2xl`}
                    />
                    <div
                      className={`relative w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-3xl lg:text-4xl shadow-2xl transform-gpu group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500`}
                    >
                      {feature.icon}
                    </div>
                  </div>

                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 lg:mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-sm lg:text-base text-gray-400 leading-relaxed">
                    {feature.desc}
                  </p>

                  <div className="absolute top-0 right-0 w-24 lg:w-32 h-24 lg:h-32 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative py-8 lg:py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="col-span-2 md:col-span-2">
              <div className="flex items-center space-x-2 mb-3 lg:mb-4">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-black text-base lg:text-xl">
                    QZ
                  </span>
                </div>
                <span className="text-lg lg:text-xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  QUIZVERSE
                </span>
              </div>
              <p className="text-xs lg:text-sm text-gray-400 max-w-md">
                The next generation quiz platform for the metaverse era.
              </p>
            </div>

            {["Product", "Company", "Resources"].map((section, i) => (
              <div key={i}>
                <h4 className="text-sm lg:text-base text-white font-bold mb-2 lg:mb-4">
                  {section}
                </h4>
                <ul className="space-y-1 lg:space-y-2">
                  {["Features", "Pricing", "About", "Contact"].map(
                    (item, j) => (
                      <li key={j}>
                        <Link
                          to="#"
                          className="text-xs lg:text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                        >
                          {item}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 lg:mt-12 pt-6 lg:pt-8 border-t border-white/10 text-center">
            <p className="text-xs lg:text-sm text-gray-400">
              © {new Date().getFullYear()} QuizVerse. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes ping-slow {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.8);
            opacity: 0.2;
          }
        }
        .animate-ping-slow {
          animation: ping-slow 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes float-3d {
          0%,
          100% {
            transform: translate3d(0, 0, 0) rotateX(0);
          }
          25% {
            transform: translate3d(0, -20px, 50px) rotateX(10deg);
          }
          75% {
            transform: translate3d(0, 20px, -25px) rotateX(-10deg);
          }
        }
        .animate-float-3d {
          animation: float-3d 8s ease-in-out infinite;
        }

        @keyframes float-particle {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(50px, -30px);
          }
          75% {
            transform: translate(-30px, 50px);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }

        @keyframes float-around {
          0% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(50px, -30px) rotate(90deg);
          }
          50% {
            transform: translate(100px, 0) rotate(180deg);
          }
          75% {
            transform: translate(50px, 30px) rotate(270deg);
          }
          100% {
            transform: translate(0, 0) rotate(360deg);
          }
        }
        .animate-float-around {
          animation: float-around 12s ease-in-out infinite;
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        @keyframes float-random {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
          33% {
            transform: translate(40px, -20px) rotate(120deg);
          }
          66% {
            transform: translate(-20px, 40px) rotate(240deg);
          }
        }
        .animate-float-random {
          animation: float-random 12s ease-in-out infinite;
        }

        @keyframes scroll {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(15px);
            opacity: 0;
          }
        }
        .animate-scroll {
          animation: scroll 1.8s ease-in-out infinite;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .will-change-transform {
          will-change: transform;
        }
      `}</style>
    </div>
  );
}
