import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

const translations = {
  en: {
    logo: "OneMessage",
    nav1: "Our work",
    nav2: "Talk with us",
    h1: "Build your",
    h1Highlight: "digital product",
    h2: "in weeks,",
    h2Highlight: "not months",
    sub: "Transform your idea into a market-ready product in weeks. Fast, affordable, and hassle-free.",
    proof: "Founders from Google, Y Combinator, TikTok, StudyQuran, assis.tn, and AI startups trusted us to deliver",
    
    processTitle: "Stuck with just an idea? Let's make it reality",
    processSubtitle: "Here's exactly how it works:",
    step1: "Step 1: Submit your vision",
    step1Desc: "Tell us your idea via WhatsApp in a few sentences",
    step2: "Step 2: Chat with our AI Agent",
    step2Desc: "Our agent negotiates pricing, timeline, and design. Real conversation, instant responses.",
    step3: "Step 3: We build & ship",
    step3Desc: "Your MVP ready in 2-4 weeks. Humans handle the final polish.",
    
    agentChatTitle: "How the AI Agent Conversation Works",
    agentPrompt: "👤 You:",
    agentPromptText: "I want to build a fitness tracking app for Arab users",
    agentResponse: "🤖 OneMessage Agent:",
    agentResponse1: "That's awesome! 💪 Let me ask a few questions to understand better:",
    agentResponse2: "1. What's your budget? (we typically start at $8K for an MVP)",
    agentResponse3: "2. Do you want web, mobile, or both?",
    agentResponse4: "3. When do you need this launched?",
    agentResponse5: "Once you answer, I'll give you an exact timeline & price.",
    
    agentPrompt2: "👤 You:",
    agentPromptText2: "$10K budget, mobile app, need it in 4 weeks",
    agentResponse6: "🤖 OneMessage Agent:",
    agentResponse7: "Perfect! Here's what we can deliver in 4 weeks:",
    agentResponse8: "✅ iOS + Android app (native)",
    agentResponse9: "✅ User authentication & profiles",
    agentResponse10: "✅ Workout logging & analytics",
    agentResponse11: "✅ Arabic + English support",
    agentResponse12: "Total: $10K. Ready to kickoff? Reply YES and we'll connect you with Mohammed Yassin.",
    
    rapid: "⚡ Rapid development:",
    rapidText: "Your product ready in 2-4 weeks.",
    complete: "✅ Complete package:",
    completeText: "Web app, landing page, and everything you need to launch.",
    latest: "🤖 Latest AI Models:",
    latestText: "We use GPT-4, Claude 3.5, and cutting-edge AI agents. Your product is future-proof.",
    
    workTitle: "Our Work",
    workSubtitle: "Things we built lately — fresh from the oven",
    
    studyquran: "StudyQuran",
    studyquranDesc: "Quranic learning platform",
    studyquranStat: "50K+ active learners",
    
    yetweets: "yetweets",
    ytDesc: "Tweet scheduler & analytics",
    ytStat: "200K+ users, viral reach",
    
    assis: "assis.tn",
    assisDesc: "AI-powered customer support",
    asisStat: "10K+ automation workflows",
    
    aljazeera: "Al Jazeera",
    ajDesc: "AI art generator",
    ajStat: "Featured on Al Jazeera",
    
    cta: "Start on WhatsApp",
    rights: "© 2025 OneMessage.Website. Built by humans + agents.",
  },
  fr: {
    logo: "OneMessage",
    nav1: "Nos réalisations",
    nav2: "Parlons",
    h1: "Construisez votre",
    h1Highlight: "produit numérique",
    h2: "en semaines,",
    h2Highlight: "pas en mois",
    sub: "Transformez votre idée en produit prêt pour le marché en semaines. Rapide, abordable et sans tracas.",
    proof: "Des fondateurs de Google, Y Combinator, TikTok, StudyQuran, assis.tn et des startups IA nous ont fait confiance",
    
    processTitle: "Bloqué avec juste une idée ? Faisons-la réalité",
    processSubtitle: "Voici exactement comment ça marche :",
    step1: "Étape 1 : Soumettez votre vision",
    step1Desc: "Dites-nous votre idée via WhatsApp en quelques phrases",
    step2: "Étape 2 : Discutez avec notre agent IA",
    step2Desc: "Notre agent négocie le prix, les délais et le design. Vraie conversation, réponses instantanées.",
    step3: "Étape 3 : Nous construisons et livrons",
    step3Desc: "Votre MVP prêt en 2-4 semaines. Les humains s'occupent du polissage final.",
    
    agentChatTitle: "Comment fonctionne la conversation avec l'agent IA",
    agentPrompt: "👤 Vous :",
    agentPromptText: "Je veux construire une app de fitness pour les utilisateurs arabes",
    agentResponse: "🤖 Agent OneMessage :",
    agentResponse1: "C'est awesome ! 💪 Laissez-moi poser quelques questions :",
    agentResponse2: "1. Quel est votre budget ? (nous commençons généralement à 8K €)",
    agentResponse3: "2. Voulez-vous web, mobile ou les deux ?",
    agentResponse4: "3. Quand avez-vous besoin du lancement ?",
    agentResponse5: "Une fois que vous répondez, je vous donnerai un délai exact et un prix.",
    
    agentPrompt2: "👤 Vous :",
    agentPromptText2: "Budget de 8K €, app mobile, besoin en 3 semaines",
    agentResponse6: "🤖 Agent OneMessage :",
    agentResponse7: "Parfait ! Voici ce que nous pouvons livrer en 3 semaines :",
    agentResponse8: "✅ App iOS + Android (native)",
    agentResponse9: "✅ Authentification utilisateur et profils",
    agentResponse10: "✅ Enregistrement d'entraînement et analyses",
    agentResponse11: "✅ Support arabe + français",
    agentResponse12: "Total : 8K €. Prêt à commencer ? Répondez OUI et nous vous connecterons avec Mohammed Yassin.",
    
    rapid: "⚡ Développement rapide :",
    rapidText: "Votre produit prêt en 2-4 semaines.",
    complete: "✅ Paquet complet :",
    completeText: "Application web, page d'atterrissage et tout ce dont vous avez besoin pour lancer.",
    latest: "🤖 Derniers modèles IA :",
    latestText: "Nous utilisons GPT-4, Claude 3.5 et des agents IA de pointe. Votre produit est à l'épreuve du futur.",
    
    workTitle: "Nos Réalisations",
    workSubtitle: "Choses qu'on a construites récemment — tout frais sorti du four",
    
    studyquran: "StudyQuran",
    studyquranDesc: "Plateforme d'apprentissage coranique",
    studyquranStat: "50K+ apprenants actifs",
    
    yetweets: "yetweets",
    ytDesc: "Planificateur et analytique de tweets",
    ytStat: "200K+ utilisateurs, portée virale",
    
    assis: "assis.tn",
    assisDesc: "Support client alimenté par l'IA",
    asisStat: "10K+ flux d'automatisation",
    
    aljazeera: "Al Jazeera",
    ajDesc: "Générateur d'art IA",
    ajStat: "Présenté sur Al Jazeera",
    
    cta: "Commencer sur WhatsApp",
    rights: "© 2025 OneMessage.Website. Construit par des humains + agents.",
  },
  ar: {
    logo: "OneMessage",
    nav1: "أعمالنا",
    nav2: "تحدث معنا",
    h1: "بناء",
    h1Highlight: "منتجك الرقمي",
    h2: "في أسابيع،",
    h2Highlight: "وليس أشهر",
    sub: "حول فكرتك إلى منتج جاهز للسوق في أسابيع. سريع وبأسعار معقولة وخالي من الإزعاج.",
    proof: "مؤسسو Google و Y Combinator و TikTok و StudyQuran و assis.tn والشركات الناشئة وثقوا بنا",
    
    processTitle: "عالق مع فكرة فقط؟ دعنا نحققها",
    processSubtitle: "إليك بالضبط كيف يعمل :",
    step1: "الخطوة 1 : قدم رؤيتك",
    step1Desc: "أخبرنا بفكرتك عبر واتس آب في بضع جمل",
    step2: "الخطوة 2 : تحدث مع وكيلنا الذكي",
    step2Desc: "وكيلنا يفاوض على السعر والجدول الزمني والتصميم. محادثة حقيقية وإجابات فورية.",
    step3: "الخطوة 3 : نحن نبني وننسلم",
    step3Desc: "MVP جاهز في 2-4 أسابيع. البشر يتعاملون مع التلميع النهائي.",
    
    agentChatTitle: "كيف تعمل محادثة الوكيل الذكي",
    agentPrompt: "👤 أنت :",
    agentPromptText: "أريد بناء تطبيق لياقة بدنية للمستخدمين العرب",
    agentResponse: "🤖 وكيل OneMessage :",
    agentResponse1: "رائع ! 💪 دعني أطرح بعض الأسئلة :",
    agentResponse2: "1. ما ميزانيتك؟ (نبدأ عادة من 8000 دولار)",
    agentResponse3: "2. هل تريد ويب أم موبايل أم كلاهما؟",
    agentResponse4: "3. متى تحتاج للإطلاق؟",
    agentResponse5: "بمجرد الإجابة ستحصل على الجدول الزمني والسعر الدقيق.",
    
    agentPrompt2: "👤 أنت :",
    agentPromptText2: "ميزانية 10000 دولار، تطبيق موبايل، أحتاج 4 أسابيع",
    agentResponse6: "🤖 وكيل OneMessage :",
    agentResponse7: "مثالي ! إليك ما يمكننا تسليمه في 4 أسابيع :",
    agentResponse8: "✅ تطبيق iOS + Android (أصلي)",
    agentResponse9: "✅ مصادقة المستخدم والملفات الشخصية",
    agentResponse10: "✅ تسجيل التمارين والتحليلات",
    agentResponse11: "✅ دعم عربي + إنجليزي",
    agentResponse12: "المجموع: 10000 دولار. جاهز للبدء؟ أجب نعم وسنربطك بمحمد ياسين.",
    
    rapid: "⚡ التطوير السريع :",
    rapidText: "منتجك جاهز في 2-4 أسابيع.",
    complete: "✅ حزمة كاملة :",
    completeText: "تطبيق ويب وصفحة هبوط وكل ما تحتاجه للإطلاق.",
    latest: "🤖 أحدث نماذج الذكاء الاصطناعي :",
    latestText: "نستخدم GPT-4 و Claude 3.5 والوكلاء الذكيين المتقدمة. منتجك مستقبلي الآمان.",
    
    workTitle: "أعمالنا",
    workSubtitle: "أشياء عملنا عليها مؤخراً — طازجة من الفرن",
    
    studyquran: "StudyQuran",
    studyquranDesc: "منصة تعلم قرآنية",
    studyquranStat: "50K+ متعلم نشط",
    
    yetweets: "yetweets",
    ytDesc: "مخطط التغريدات والتحليلات",
    ytStat: "200K+ مستخدم، وصول فيروسي",
    
    assis: "assis.tn",
    assisDesc: "دعم العملاء مدعوم بالذكاء الاصطناعي",
    asisStat: "10K+ تدفق أتمتة",
    
    aljazeera: "Al Jazeera",
    ajDesc: "مولد فن الذكاء الاصطناعي",
    ajStat: "معروض على Al Jazeera",
    
    cta: "ابدأ على واتس آب",
    rights: "© 2025 OneMessage.Website. مبني بواسطة البشر + الوكلاء.",
  },
};

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #ffffff;
    color: #1e293b;
  }

  .app {
    min-height: 100vh;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
  }

  .header {
    border-bottom: 1px solid #e2e8f0;
    position: sticky;
    top: 0;
    z-index: 50;
    background-color: #ffffff;
  }

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 80px;
  }

  .logo-section {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .logo {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }

  .logo-text {
    font-size: 20px;
    font-weight: 700;
    color: #1e293b;
  }

  .nav-desktop {
    display: flex;
    gap: 48px;
    align-items: center;
  }

  .nav-link {
    color: #64748b;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s;
  }

  .nav-link:hover {
    color: #1e293b;
  }

  .lang-switcher {
    display: flex;
    gap: 12px;
    border-left: 1px solid #cbd5e1;
    padding-left: 24px;
  }

  .lang-btn {
    background: none;
    border: none;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    color: #94a3b8;
    transition: color 0.3s;
  }

  .lang-btn.active {
    color: #1e293b;
    font-weight: 700;
  }

  .lang-btn:hover {
    color: #1e293b;
  }

  .menu-btn {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    color: #1e293b;
  }

  .mobile-menu {
    display: none;
    padding: 16px 0;
    border-top: 1px solid #e2e8f0;
    flex-direction: column;
    gap: 16px;
  }

  .mobile-nav-link {
    color: #64748b;
    text-decoration: none;
    font-weight: 500;
  }

  .mobile-lang {
    display: flex;
    gap: 8px;
    padding-top: 8px;
  }

  .hero {
    padding: 80px 0;
  }

  .hero-title {
    font-size: 56px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 24px;
  }

  .hero-subtitle {
    font-size: 40px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 32px;
  }

  .highlight-box {
    background-color: #1e40af;
    color: white;
    padding: 8px 16px;
    border-radius: 6px;
    display: inline-block;
    margin-top: 8px;
  }

  .hero-desc {
    font-size: 18px;
    color: #64748b;
    margin-bottom: 48px;
    max-width: 700px;
    line-height: 1.6;
  }

  .proof-box {
    background-color: #f1f5f9;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 32px;
    margin-bottom: 48px;
  }

  .proof-text {
    font-size: 14px;
    color: #64748b;
    margin-bottom: 24px;
  }

  .proof-brands {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
  }

  .brand {
    font-weight: 600;
    color: #475569;
  }

  .btn {
    padding: 16px 32px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 18px;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background-color: #1e40af;
    color: white;
  }

  .btn:hover {
    background-color: #1e3a8a;
  }

  .process {
    background-color: #f8fafc;
    padding: 80px 0;
  }

  .section-title {
    font-size: 40px;
    font-weight: 700;
    margin-bottom: 16px;
    text-align: center;
  }

  .section-subtitle {
    font-size: 18px;
    color: #64748b;
    text-align: center;
    margin-bottom: 48px;
  }

  .steps {
    display: flex;
    flex-direction: column;
    gap: 32px;
    margin-bottom: 48px;
  }

  .step {
    display: flex;
    gap: 24px;
  }

  .step-number {
    width: 48px;
    height: 48px;
    background-color: #1e40af;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 20px;
    flex-shrink: 0;
  }

  .step-title {
    font-size: 20px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 8px;
  }

  .step-desc {
    color: #64748b;
    line-height: 1.6;
  }

  .chat-box {
    background-color: white;
    border: 2px solid #cbd5e1;
    border-radius: 8px;
    padding: 32px;
    margin-bottom: 32px;
  }

  .chat-title {
    font-size: 24px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 32px;
  }

  .chat-exchange {
    margin-bottom: 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .chat-user {
    background-color: #eff6ff;
    padding: 16px;
    border-radius: 8px;
    border-left: 4px solid #2563eb;
  }

  .chat-agent {
    background-color: #f3f4f6;
    padding: 16px;
    border-radius: 8px;
    border-left: 4px solid #4b5563;
  }

  .chat-label {
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 8px;
  }

  .chat-text {
    color: #475569;
  }

  .chat-response {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: #475569;
  }

  .latest-models {
    background: linear-gradient(135deg, #eff6ff, #f3e8ff);
    border: 1px solid #bfdbfe;
    border-radius: 8px;
    padding: 32px;
    margin-bottom: 32px;
  }

  .latest-title {
    font-size: 20px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 12px;
  }

  .latest-text {
    font-size: 18px;
    color: #475569;
    line-height: 1.6;
  }

  .work {
    padding: 80px 0;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 24px;
    margin-bottom: 48px;
  }

  .project-card {
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    transition: all 0.3s;
    cursor: pointer;
  }

  .project-card:hover {
    border-color: #93c5fd;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  }

  .project-title {
    font-size: 18px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 8px;
  }

  .project-desc {
    font-size: 14px;
    color: #64748b;
    margin-bottom: 12px;
  }

  .project-stat {
    font-weight: 600;
    color: #2563eb;
    font-size: 14px;
  }

  .benefits {
    background-color: #f8fafc;
    padding: 80px 0;
  }

  .benefits-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 32px;
    margin-bottom: 48px;
  }

  .benefit {
    display: flex;
    flex-direction: column;
  }

  .benefit-title {
    font-size: 18px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 8px;
  }

  .benefit-text {
    color: #64748b;
    line-height: 1.6;
  }

  .footer {
    border-top: 1px solid #e2e8f0;
    padding: 48px 0;
    text-align: center;
  }

  .footer-text {
    font-size: 14px;
    color: #64748b;
  }

  @media (max-width: 768px) {
    .nav-desktop {
      display: none;
    }

    .menu-btn {
      display: block;
    }

    .lang-switcher {
      display: none;
    }

    .mobile-menu {
      display: flex;
    }

    .hero-title {
      font-size: 40px;
    }

    .hero-subtitle {
      font-size: 32px;
    }

    .section-title {
      font-size: 32px;
    }

    .proof-brands {
      gap: 16px;
    }

    .steps {
      gap: 24px;
    }

    .projects-grid {
      grid-template-columns: 1fr;
    }

    .benefits-grid {
      grid-template-columns: 1fr;
    }

    .header-content {
      height: 64px;
    }

    .hero,
    .process,
    .work,
    .benefits {
      padding: 40px 0;
    }
  }

  @media (max-width: 480px) {
    .container {
      padding: 0 16px;
    }

    .hero-title {
      font-size: 32px;
    }

    .hero-subtitle {
      font-size: 24px;
    }

    .hero-desc {
      font-size: 16px;
      margin-bottom: 24px;
    }

    .section-title {
      font-size: 28px;
    }

    .btn {
      padding: 12px 24px;
      font-size: 16px;
      width: 100%;
      justify-content: center;
    }

    .proof-box {
      padding: 16px;
    }

    .proof-brands {
      gap: 12px;
    }

    .chat-box {
      padding: 16px;
    }

    .hero,
    .process,
    .work,
    .benefits {
      padding: 24px 0;
    }
  }
`;

export default function App() {
  const [lang, setLang] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = (key) => translations[lang][key] || key;
  const isRTL = lang === 'ar';

  const openWhatsApp = () => {
    const message = 'Hi OneMessage! I have an idea I want to discuss.';
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/21650000000?text=${encoded}`, '_blank');
  };

  return (
    <>
      <style>{styles}</style>
      <div dir={isRTL ? 'rtl' : 'ltr'} className="app">
        {/* Header */}
        <header className="header">
          <div className="container">
            <div className="header-content">
              <div className="logo-section">
                <div className="logo">🚀</div>
                <span className="logo-text">{t('logo')}</span>
              </div>
              
              <nav className="nav-desktop">
                <a href="#work" className="nav-link">{t('nav1')}</a>
                <a href="#contact" className="nav-link">{t('nav2')}</a>
              </nav>

              <div className="lang-switcher">
                {['en', 'fr', 'ar'].map(l => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`lang-btn ${lang === l ? 'active' : ''}`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>

              <button className="menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="mobile-menu">
                <a href="#work" className="mobile-nav-link">{t('nav1')}</a>
                <a href="#contact" className="mobile-nav-link">{t('nav2')}</a>
                <div className="mobile-lang">
                  {['en', 'fr', 'ar'].map(l => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setMobileMenuOpen(false); }}
                      className={`lang-btn ${lang === l ? 'active' : ''}`}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Hero */}
        <section className="hero">
          <div className="container">
            <h1 className="hero-title">
              {t('h1')} <br />
              {t('h1Highlight')}
            </h1>

            <h2 className="hero-subtitle">
              {t('h2')} <span className="highlight-box">{t('h2Highlight')}</span>
            </h2>

            <p className="hero-desc">
              {t('sub')}
            </p>

            <div className="proof-box">
              <p className="proof-text">
                {t('proof')}
              </p>
              <div className="proof-brands">
                {['Google', 'Y Combinator', 'TikTok', 'Startups'].map((brand, i) => (
                  <span key={i} className="brand">{brand}</span>
                ))}
              </div>
            </div>

            <button onClick={openWhatsApp} className="btn">
              <MessageCircle size={20} />
              {t('cta')}
            </button>
          </div>
        </section>

        {/* Process Section */}
        <section className="process">
          <div className="container">
            <h2 className="section-title">{t('processTitle')}</h2>
            <p className="section-subtitle">{t('processSubtitle')}</p>

            <div className="steps">
              {[
                { num: 1, title: t('step1'), desc: t('step1Desc') },
                { num: 2, title: t('step2'), desc: t('step2Desc') },
                { num: 3, title: t('step3'), desc: t('step3Desc') },
              ].map((step, i) => (
                <div key={i} className="step">
                  <div className="step-number">{step.num}</div>
                  <div>
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Agent Chat */}
            <div className="chat-box">
              <h3 className="chat-title">{t('agentChatTitle')}</h3>
              
              <div className="chat-exchange">
                <div className="chat-user">
                  <p className="chat-label">{t('agentPrompt')}</p>
                  <p className="chat-text">{t('agentPromptText')}</p>
                </div>

                <div className="chat-agent">
                  <p className="chat-label">{t('agentResponse')}</p>
                  <div className="chat-response">
                    <p>{t('agentResponse1')}</p>
                    <p>{t('agentResponse2')}</p>
                    <p>{t('agentResponse3')}</p>
                    <p>{t('agentResponse4')}</p>
                    <p>{t('agentResponse5')}</p>
                  </div>
                </div>
              </div>

              <div className="chat-exchange">
                <div className="chat-user">
                  <p className="chat-label">{t('agentPrompt2')}</p>
                  <p className="chat-text">{t('agentPromptText2')}</p>
                </div>

                <div className="chat-agent">
                  <p className="chat-label">{t('agentResponse6')}</p>
                  <div className="chat-response">
                    <p>{t('agentResponse7')}</p>
                    <p>{t('agentResponse8')}</p>
                    <p>{t('agentResponse9')}</p>
                    <p>{t('agentResponse10')}</p>
                    <p>{t('agentResponse11')}</p>
                    <p>{t('agentResponse12')}</p>
                  </div>
                </div>
              </div>
            </div>

            <button onClick={openWhatsApp} className="btn">
              <MessageCircle size={20} />
              {t('cta')}
            </button>

            <div className="latest-models">
              <h3 className="latest-title">{t('latest')}</h3>
              <p className="latest-text">{t('latestText')}</p>
            </div>
          </div>
        </section>

        {/* Our Work */}
        <section className="work" id="work">
          <div className="container">
            <h2 className="section-title">{t('workTitle')}</h2>
            <p className="section-subtitle">{t('workSubtitle')}</p>

            <div className="projects-grid">
              {[
                { title: t('studyquran'), desc: t('studyquranDesc'), stat: t('studyquranStat') },
                { title: t('yetweets'), desc: t('ytDesc'), stat: t('ytStat') },
                { title: t('assis'), desc: t('assisDesc'), stat: t('asisStat') },
                { title: t('aljazeera'), desc: t('ajDesc'), stat: t('ajStat') },
              ].map((project, i) => (
                <div key={i} className="project-card">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>
                  <p className="project-stat">{project.stat}</p>
                </div>
              ))}
            </div>

            <button onClick={openWhatsApp} className="btn">
              <MessageCircle size={20} />
              {t('cta')}
            </button>
          </div>
        </section>

        {/* Benefits */}
        <section className="benefits">
          <div className="container">
            <div className="benefits-grid">
              <div className="benefit">
                <h3 className="benefit-title">{t('rapid')}</h3>
                <p className="benefit-text">{t('rapidText')}</p>
              </div>
              <div className="benefit">
                <h3 className="benefit-title">{t('complete')}</h3>
                <p className="benefit-text">{t('completeText')}</p>
              </div>
              <div className="benefit">
                <h3 className="benefit-title">{t('latest')}</h3>
                <p className="benefit-text">{t('latestText')}</p>
              </div>
            </div>

            <button onClick={openWhatsApp} className="btn">
              <MessageCircle size={20} />
              {t('cta')}
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <p className="footer-text">{t('rights')}</p>
          </div>
        </footer>
      </div>
    </>
  );
}