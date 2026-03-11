import './App.css'
import img1 from './assets/london1.jpg'
import img2 from './assets/london2.jpg'
import img3 from './assets/london3.jpg'
import img4 from './assets/london4.jpg'
import { FaUniversity, FaMoneyBillWave, FaPassport, FaHome, FaHeadset, FaGlobe, FaEnvelope, FaPhone, FaMapMarker } from 'react-icons/fa';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
function App() {
  const [language, setLanguage] = useState('uz');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const slides = [
    { img: img4, },
    { img: img3,  },
    { img: img2,  },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };



  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <motion.span
        key={index}
        className="split-letter"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.5 }}
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    ));
  };

  const content = {
    uz: {
      header: {
        logo: "London O'qish Guruhi",
        nav: ["Bosh sahifa", "Dastur haqida", "Afzalliklar", "Biz Haqimizda", "Aloqa"],
        cta: "Ro'yxatdan o'tish"
      },
      hero: {
        title: "Uzbekistondan Londonga o'qish uchun eng yaxshi guruh!",
        subtitle: "Biz sizga Buyuk Britaniyaning eng nufuzli universitetlarida o'qish imkoniyatini taqdim etamiz. Professional maslahatlar, visa yordami va to'liq qo'llab-quvvatlash.",
        buttons: ["Batafsil ma'lumot", "Ro'yxatdan o'tish"]
      },
      about: {
        title: "Dastur haqida",
        text1: "Bizning guruh 2018-yildan beri o'zbekistonlik talabalarga Londonda o'qishda yordam berib kelmoqda. Minglab talabalarimiz dunyoning eng yaxshi universitetlarida muvaffaqiyatli o'qimoqda.",
        text2: "Biz nafaqat hujjat topshirishda, balki madaniy moslashish, turar joy topish va akademik muvaffaqiyatda ham yordam beramiz."
      },
      benefits: {
        title: "Afzalliklar",
        items: [
          { icon: <FaUniversity />, title: "Top universitetlar", text: "Oxford, Cambridge, UCL va boshqa nufuzli OTMlar" },
          { icon: <FaMoneyBillWave />, title: "Moliyaviy yordam", text: "Grantlar, stipendiyalar va kreditlar bo'yicha maslahat" },
          { icon: <FaPassport />, title: "Visa yordami", text: "100% visa muvaffaqiyati uchun professional xizmat" },
          { icon: <FaHome />, title: "Turar joy", text: "Talabalar uchun xavfsiz va qulay yashash joylari" },
          { icon: <FaHeadset />, title: "Qo'llab-quvvatlash", text: "24/7 yordam va maslahat xizmati" },
          { icon: <FaGlobe />, title: "Madaniy integratsiya", text: "Britaniya madaniyatiga tez moslashish" }
        ]
      },
      testimonials: {
        title: "Talabalar fikrlari",
        items: [
          { name: "Azizbek T.", text: "Bu guruh tufayli men UCLda o'qishni boshladim. Juda minnatdorman!" },
          { name: "Madina K.", text: "Professional yordam va do'stona munosabat. Tavsiya qilaman!" },
          { name: "Rustam A.", text: "Visa jarayoni juda oson bo'ldi. Barcha savollarimga javob oldim." }
        ]
      },
      contact: {
        title: "Aloqa",
        form: {
          name: "Ismingiz",
          email: "Email",
          message: "Xabar",
          submit: "Yuborish"
        },
        info: {
          email: "info@londonstudy.uz",
          phone: "+998 90 123 45 67",
          address: "Toshkent, O'zbekiston"
        }
      },
      footer: {
        logo: "London O'qish Guruhi",
        links: ["Bosh sahifa", "Dastur haqida", "Afzalliklar", "Kurslar", "Aloqa"],
        social: ["Facebook", "Instagram", "Telegram"],
        copyright: "© 2024 London O'qish Guruhi. Barcha huquqlar himoyalangan."
      }
    },
    ru: {
      header: {
        logo: "Группа London Study",
        nav: ["Главная", "О программе", "Преимущества", "Курсы", "Контакты"],
        cta: "Записаться"
      },
      hero: {
        title: "Лучшая группа для обучения в Лондоне из Узбекистана!",
        subtitle: "Мы предоставляем возможность обучения в самых престижных университетах Великобритании. Профессиональные консультации, помощь с визой и полная поддержка.",
        buttons: ["Подробнее", "Записаться"]
      },
      about: {
        title: "О программе",
        text1: "Наша группа с 2018 года помогает узбекистанским студентам учиться в Лондоне. Тысячи наших студентов успешно обучаются в лучших университетах мира.",
        text2: "Мы помогаем не только с подачей документов, но и с культурной адаптацией, поиском жилья и академическими успехами."
      },
      benefits: {
        title: "Преимущества",
        items: [{ icon: <FaUniversity />, title: "Топ университеты", text: "Oxford, Cambridge, UCL и другие престижные ВУЗы" },
        { icon: <FaMoneyBillWave />, title: "Финансовая помощь", text: "Консультации по грантам, стипендиям и кредитам" },
        { icon: <FaPassport />, title: "Помощь с визой", text: "Профессиональная услуга для 100% успеха визы" },
        { icon: <FaHome />, title: "Проживание", text: "Безопасное и комфортное жилье для студентов" },
        { icon: <FaHeadset />, title: "Поддержка", text: "Круглосуточная помощь и консультации" },
        { icon: <FaGlobe />, title: "Культурная интеграция", text: "Быстрая адаптация к британской культуре" }
        ]
      },
      testimonials: {
        title: "Отзывы студентов",
        items: [
          { name: "Азизбек Т.", text: "Благодаря этой группе я начал учиться в UCL. Очень благодарен!" },
          { name: "Мадіна К.", text: "Профессиональная помощь и дружелюбное отношение. Рекомендую!" },
          { name: "Рустам А.", text: "Процесс получения визы был очень простым. Получил ответы на все вопросы." }
        ]
      },
      contact: {
        title: "Контакты",
        form: {
          name: "Ваше имя",
          email: "Email",
          message: "Сообщение",
          submit: "Отправить"
        },
        info: {
          email: "info@londonstudy.ru",
          phone: "+7 495 123 45 67",
          address: "Москва, Россия"
        }
      },
      footer: {
        logo: "Группа London Study",
        links: ["Главная", "О программе", "Преимущества", "Курсы", "Контакты"],
        social: ["Facebook", "Instagram", "Telegram"],
        copyright: "© 2024 Группа London Study. Все права защищены."
      }
    },
    en: {
      header: {
        logo: "London Study Group",
        nav: ["Home", "About Program", "Benefits", "About Us", "Contact"],
        cta: "Register"
      },
      hero: {
        title: "The best group for studying in London from Uzbekistan!",
        subtitle: "We provide you with the opportunity to study at the most prestigious universities in the UK. Professional consultations, visa assistance and full support.",
        buttons: ["Learn More", "Register"]
      },
      about: {
        title: "About the Program",
        text1: "Our group has been helping Uzbek students study in London since 2018. Thousands of our students are successfully studying at the world's best universities.",
        text2: "We help not only with document submission, but also with cultural adaptation, finding housing and academic success."
      },
      benefits: {
        title: "Benefits",
        items: [
          { icon: <FaUniversity />, title: "Top Universities", text: "Oxford, Cambridge, UCL and other prestigious universities" },
          { icon: <FaMoneyBillWave />, title: "Financial Aid", text: "Advice on grants, scholarships and loans" },
          { icon: <FaPassport />, title: "Visa Assistance", text: "Professional service for 100% visa success" },
          { icon: <FaHome />, title: "Accommodation", text: "Safe and comfortable housing for students" },
          { icon: <FaHeadset />, title: "Support", text: "24/7 help and consultation service" },
          { icon: <FaGlobe />, title: "Cultural Integration", text: "Quick adaptation to British culture" }
        ]
      },
      testimonials: {
        title: "Student Reviews",
        items: [
          { name: "Azizbek T.", text: "Thanks to this group, I started studying at UCL. Very grateful!" },
          { name: "Madina K.", text: "Professional help and friendly attitude. I recommend!" },
          { name: "Rustam A.", text: "The visa process was very simple. Got answers to all questions." }
        ]
      },
      contact: {
        title: "Contact",
        form: {
          name: "Your Name",
          email: "Email",
          message: "Message",
          submit: "Send"
        },
        info: {
          email: "info@londonstudy.com",
          phone: "+44 20 1234 5678",
          address: "London, UK"
        }
      },
      footer: {
        logo: "London Study Group",
        links: ["Home", "About Program", "Benefits", "Courses", "Contact"],
        social: ["Facebook", "Instagram", "Telegram"],
        copyright: "© 2024 London Study Group. All rights reserved."
      }
    }
  };

  const currentContent = content[language];

  return (
    <>

      <div className="App">

        <div className="language-switcher">
          <button onClick={() => setLanguage('uz')} className={language === 'uz' ? 'active' : ''}>UZ</button>
          <button onClick={() => setLanguage('ru')} className={language === 'ru' ? 'active' : ''}>RU</button>
          <button onClick={() => setLanguage('en')} className={language === 'en' ? 'active' : ''}>EN</button>
        </div>

        <header className="header">
          <div className="container">
            <div className="logo">{currentContent.header.logo}</div>
            <nav className="nav">
              <a href="#home">{currentContent.header.nav[0]}</a>
              <a href="#about">{currentContent.header.nav[1]}</a>
              <a href="#benefits">{currentContent.header.nav[2]}</a>
              <a href="#courses">{currentContent.header.nav[3]}</a>
              <a href="#contact">{currentContent.header.nav[4]}</a>
            </nav>
            <button
              className="cta-button"
              onClick={() => setIsModalOpen(true)}
            >
              {currentContent.header.cta}
            </button>
          </div>
        </header>

<motion.section
          id="home"
          className="hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="container">
            
            <motion.div
            
              className="hero-content"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="hero-title">{(currentContent.hero.title)}</h1>
              <motion.p
                className="hero-subtitle"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                {currentContent.hero.subtitle}
              </motion.p>
              <motion.div
                className="hero-buttons"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <motion.button
                  className="cta-button primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {currentContent.hero.buttons[0]}
                </motion.button>
                <motion.button
                  className="cta-button secondary"
                  onClick={() => setIsModalOpen(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {currentContent.hero.buttons[1]}
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* <section id="home" className="hero">
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">{currentContent.hero.title}</h1>
              <p className="hero-subtitle">{currentContent.hero.subtitle}</p>
              <div className="hero-buttons">
                <button className="cta-button primary">{currentContent.hero.buttons[0]}</button>
                <button className="cta-button secondary">{currentContent.hero.buttons[1]}</button>
              </div>
            </div>
          </div>
        </section> */}

        <section id="about" className="about">
          <div className="container">
            <div className="about-content">
              <div className="about-text">
                
                <h2>
                  {currentIndex === 0
                    ? "Dastur haqida"
                    : currentIndex === 1
                      ? "Bizning maqsadimiz"
                      : "Londonda ta’lim va qo‘llab-quvvatlash xizmatlari"}
                </h2>

              
                {currentIndex === 0 ? (
                  <p>
                    Bizning guruh 2018-yildan beri O'zbekistonlik talabalarga Londonda o'qishda yordam berib kelmoqda.
                    Minglab talabalarimiz dunyoning eng yaxshi universitetlarida muvaffaqiyatli o'qimoqda.
                    Biz nafaqat hujjat topshirishda, balki madaniy moslashish, turar joy topish va akademik muvaffaqiyatda ham yordam beramiz.
                    Har bir talabaning orzusini amalga oshirish uchun biz individual maslahatlar va qo‘llab-quvvatlash xizmatlarini taqdim etamiz.
                  </p>
                ) : currentIndex === 1 ? (
                  <p>
                    Bizning maqsadimiz har bir talabaga Londonda o'qish orzusini amalga oshirishda yordam berishdir.
                    Xizmatlarimiz orasida universitet tanlash, hujjat tayyorlash, visa yordami, turar joy topish va 24/7 qo‘llab-quvvatlash mavjud.
                    Shuningdek, biz talabalarni yangi madaniyatga moslashish, ingliz tilini rivojlantirish va universitet hayotida muvaffaqiyatli bo‘lishga tayyorlaymiz.
                  </p>
                ) : (
                  <p>
                    Har bir talabaga shaxsiy yondashuv ko‘rsatib, ularning qobiliyatlari va maqsadlariga mos universitet va kurslarni tanlaymiz.
                    Biz bilan talaba nafaqat o‘qish, balki Londonda to‘liq hayotiy tajriba orttiradi.
                    Bizning mutaxassislarimiz har bir qadamda yordam beradi, shunda sizning Londondagi ta’lim safaringiz eng yaxshi tarzda boshlanadi.
                    Shu bilan birga, turar joy, transport, madaniy moslashish va kundalik hayot bilan bog‘liq barcha masalalarda qo‘llab-quvvatlaymiz,
                    shuning uchun siz faqat o‘zingizning ta’limingizga e’tibor qaratishingiz mumkin.
                  </p>
                )}

                <button className="cta-button">{currentContent.header.cta}</button>
              </div>

              <div className="about-image">
                <img
                  src={
                    currentIndex === 0
                      ? slides[0].img
                      : currentIndex === 1
                        ? slides[1].img
                        : currentIndex === 2
                          ? slides[2].img
                          : slides[3].img
                  }
                  alt=""
                />
                <div className="subtitle">
                  {currentIndex === 0
                    ? slides[0].subtitle
                    : currentIndex === 1
                      ? slides[1].subtitle
                      : currentIndex === 2
                        ? slides[2].subtitle
                        : slides[3].subtitle}
                </div>
              </div>

              <div className="swiper">
                <button className="prev" onClick={prevSlide}>
                  &#10094;
                </button>
                <button className="next" onClick={nextSlide}>
                  &#10095;
                </button>
              </div>

              <div className="radio">
                {slides.map((_, index) => (
                  <input
                    key={index}
                    type="radio"
                    checked={currentIndex === index}
                    onChange={() => goToSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="benefits" className="benefits">
          <div className="container">
            <h2 className="section-title">{currentContent.benefits.title}</h2>
            <div className="benefits-grid">
              {currentContent.benefits.items.map((benefit, index) => (
                <div key={index} className="benefit-card">
                  <div className="benefit-icon">{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <div className="sarlavha">
              <h1>Biz Haqimizda</h1>
            </div>
            <div className="about-content">

              <div className="about-text">

                <h2>
                  {currentIndex === 0
                    ? "Accounting and Finance"
                    : currentIndex === 1
                      ? "Business and Data Analytics"
                      : "International Business Management"}
                </h2>

                {currentIndex === 0 ? (
                  <p>
                    Yo‘nalishi kompaniyalarning moliyaviy faoliyatini o‘rganadi. Talabalar bu yerda buxgalteriya, moliyaviy hisobot, investitsiya, soliqlar va pul boshqaruvi haqida bilim oladi hamda biznes qarorlarini tahlil qilishni o‘rganadi.
                  </p>
                ) : currentIndex === 1 ? (
                  <p>
                    Bu yo‘nalish biznes jarayonlarini ma’lumotlar orqali tahlil qilishni o‘rgatadi. Talabalar statistik usullar, ma’lumotlar tahlili, vizualizatsiya va biznes strategiyalarini ishlab chiqish orqali kompaniyalar uchun to‘g‘ri qarorlar qabul qilishni o‘rganadilar.
                  </p>
                ) : (
                  <p>
                    International Business Management xalqaro kompaniyalarni boshqarish, global bozorlarni tushunish va xalqaro savdo jarayonlarini o‘rganishga qaratilgan. Talabalar liderlik, strategiya, marketing va turli mamlakatlar biznes madaniyatini o‘rganadi.
                  </p>
                )}

                <button className="cta-button">Qo‘shimcha ma’lumot</button>
              </div>

              <div className="about-image">
                <img
                  src={currentIndex === 0 ? img1 : currentIndex === 1 ? img2 : img3}
                  alt="About"
                />
                <div className="subtitle">
                  {currentIndex === 0
                    ? "Moliyaviy bilimlar va tahlil"
                    : currentIndex === 1
                      ? "Biznes va ma’lumot tahlili"
                      : "Xalqaro biznes boshqaruvi"}
                </div>
              </div>

              <div className="swiper">
                <button className="prev" onClick={prevSlide}>&#10094;</button>
                <button className="next" onClick={nextSlide}>&#10095;</button>
              </div>

              <div className="radio">
                <input type="radio" checked={currentIndex === 0} onChange={() => goToSlide(0)} />
                <input type="radio" checked={currentIndex === 1} onChange={() => goToSlide(1)} />
                <input type="radio" checked={currentIndex === 2} onChange={() => goToSlide(2)} />
              </div>

            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-container">
            <div className="footer-section">
              <h3>Biz haqimizda</h3>
              <p>Bizning kompaniya haqida ma'lumot va xizmatlarimiz.</p>
            </div>
            <div className="footer-section">
              <h3>Kontaktlar</h3>
              <ul>
                <li><a href="mailto:info@company.com">info@gmail.com</a></li>
                <li><a href="tel:+998901234567">+998 90 123 45 67</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Ijtimoiy tarmoqlar</h3>
              <ul>
                <li><a href="#">Facebook</a></li>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">Telegram</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Barcha huquqlar himoyalangan.</p>
          </div>
        </footer>
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>

              <h2>Ro'yxatdan o'tish</h2>

              <input type="text" placeholder="Ismingiz" />
              <input type="email" placeholder="Email" />
              <input type="tel" placeholder="Telefon" />

              <button className="cta-button">Yuborish</button>

              <button
                className="modal-close"
                onClick={() => setIsModalOpen(false)}
              >
                Yopish
              </button>

            </div>
          </div>
        )}
      </div>

    </>
  )
}

export default App
