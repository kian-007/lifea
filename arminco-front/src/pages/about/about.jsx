import React, { useEffect, useRef } from "react";
import "./about.css";

const About = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    aboutRef.current.classList.add("loaded");
  }, []);

  return (
    <div className="about" ref={aboutRef}>
      <p>
        <img className="aboutLogo" src="logo.jpg" alt="Company Logo" />
        LIFE A | Architecture & Design Beyond Design, Creating Better Ways of
        Living. At LIFE A, we believe architecture is more than designing
        buildings; it is the art and science of shaping spaces around people,
        their needs, and the way they experience life. Our multidisciplinary
        team brings together creativity, architectural expertise, technical
        knowledge, and contemporary design approaches to transform ideas into
        meaningful spaces. From architectural concepts, planning, and villa
        design to interior architecture, facade design, landscape design,
        renovation, 3D visualization, and construction, we provide integrated
        solutions tailored to each project's vision, context, and purpose. Every
        project begins with understanding. We carefully consider functionality,
        spatial experience, natural light, materials, environmental conditions,
        and aesthetic quality to create designs that are not only visually
        distinctive but also practical, sustainable, and timeless. Our vision is
        to create architecture that goes beyond appearance — spaces that
        inspire, connect, and enhance the quality of life. LIFE A — Where Vision
        Becomes Space.
      </p>
      <p style={{ alignSelf: "center" }}>
        <span
          style={{ alignSelf: "center", color: "rgba(155, 154, 154, 0.318)" }}
        >
          ______________________________________
        </span>
      </p>
      <p dir="rtl">
        LIFE A | معماری و طراحی فراتر از طراحی، خلق شیوه‌ای بهتر برای زندگی. در
        LIFE A، ما معماری را فراتر از طراحی ساختمان می‌دانیم؛ معماری از نگاه ما
        هنر و دانش شکل‌دهی به فضاهایی است که با انسان، نیازهای او و شیوه تجربه
        زندگی ارتباطی عمیق دارند. تیم تخصصی ما با تلفیق خلاقیت، دانش معماری،
        مهارت‌های فنی و رویکردهای نوین طراحی، ایده‌ها را به فضاهایی معنادار،
        کاربردی و ماندگار تبدیل می‌کند. از ایده‌پردازی و طراحی معماری، تهیه پلان
        و طراحی ویلا گرفته تا طراحی داخلی، طراحی نما، محوطه‌سازی، بازسازی، تجسم
        سه‌بعدی و اجرای پروژه، مجموعه‌ای یکپارچه از خدمات تخصصی را متناسب با
        چشم‌انداز، نیازها و ویژگی‌های هر پروژه ارائه می‌دهیم. هر پروژه برای ما
        با شناخت و درک دقیق آغاز می‌شود. عملکرد فضا، تجربه حضور انسان، نور
        طبیعی، انتخاب مصالح، شرایط محیطی و کیفیت بصری، از جمله عواملی هستند که
        در فرآیند طراحی با دقت مورد بررسی قرار می‌گیرند تا نتیجه نهایی علاوه بر
        زیبایی و تمایز، پاسخگوی نیازهای واقعی و اصول پایداری نیز باشد. چشم‌انداز
        ما خلق معماری‌ای است که فراتر از ظاهر حرکت می‌کند؛ فضاهایی که
        الهام‌بخش‌اند، ارتباط می‌آفرینند و کیفیت زندگی را ارتقا می‌دهند. LIFE A؛
        جایی که چشم‌انداز، به فضا تبدیل می‌شود.
      </p>
    </div>
  );
};

export default About;
