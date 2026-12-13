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
        LIFE A Company Architecture shaped by ideas, grounded in human
        experience. At LIFE A Company, we see architecture as more than the
        creation of form. It is a process of questioning, interpreting context,
        and transforming complexity into meaningful spatial experiences. By
        bringing together contrasting ideas, materials, traditions, and
        technologies, we seek to create architecture that responds to its
        surroundings while offering a distinct perspective on contemporary life.
        Through a collaborative team of skilled professionals, we carry each
        project from its initial concept to a coherent, carefully developed
        design. As an architect and designer, I approach every project with
        curiosity, critical thinking, and a focus on the relationship between
        space and human experience. My work moves between concept development,
        form-making, architecture, and interior design, exploring how light,
        material, proportion, and atmosphere shape the way we inhabit a space.
        For me, architecture is not simply about what we see, but what we feel,
        understand, and experience. It is an ongoing pursuit of ideas that turn
        challenges into possibilities and spaces into lasting experiences.
      </p>
      <p style={{ alignSelf: "center" }}>
        <span
          style={{ alignSelf: "center", color: "rgba(155, 154, 154, 0.318)" }}
        >
          ______________________________________
        </span>
      </p>
      <p dir="rtl">
        من یک معمار و طراح هستم که با این باور پیش می‌روم که معماری معنادار
        فراتر از بیان بصری است. این در مورد شکل دادن به فضاهایی است که وضوح
        مفهومی، هوش عملکردی، حساسیت به مصالح و تجربه انسانی را متعادل می‌کنند.
        رویکرد من با یک ایده آغاز می‌شود و آن را به یک دیدگاه معماری منسجم تبدیل
        می‌کند. از طریق توسعه مفهوم، فرم‌سازی، برنامه‌ریزی فضایی و طراحی دقیق،
        رابطه بین معماری، زمینه آن و افرادی که آن را تجربه می‌کنند را بررسی
        می‌کنم. هر پروژه فرصتی برای خلق چیزی متمایز، هدفمند و ماندگار است. کار
        من شامل معماری مسکونی، ویلاها، فضاهای تجاری، مهمان‌نوازی، رستوران‌ها،
        کافه‌ها، طراحی داخلی، چشم‌انداز و نوسازی است. با ادغام تفکر طراحی معاصر
        با فناوری‌های نوظهور، روش‌های پارامتریک، گردش‌های کاری با کمک هوش مصنوعی
        و استراتژی‌های پایدار، به دنبال امکانات جدیدی برای معماری هستم - بدون
        اینکه از ویژگی‌های اساسی که فضاها را معنادار می‌کنند، غافل شوم: نور،
        تناسب، مصالح، جو و ارتباط انسانی. پشت هر پروژه موفق، یک فرآیند قوی و یک
        تیم توانمند وجود دارد. من با تیمی از متخصصان ماهر همکاری می‌کنم که تخصص،
        دقت و تعهد تخصصی را در هر مرحله از فرآیند طراحی به ارمغان می‌آورند. از
        مفهوم اولیه تا ارائه نهایی و مستندسازی پروژه، ما به طور مشترک برای توسعه
        راه‌حل‌های متفکرانه، حفظ انسجام طراحی و ارائه کار با استاندارد حرفه‌ای
        بالا همکاری می‌کنیم. برای من، معماری صرفاً طراحی ساختمان‌ها نیست. بلکه
        درک نیازها، به چالش کشیدن فرضیات و تبدیل ایده‌ها به تجربیات فضایی است که
        زندگی روزمره را غنی می‌کند. هر پروژه با یک سوال آغاز می‌شود، از طریق
        کاوش تکامل می‌یابد و از طریق تعهد مشترک به طراحی عالی شکل می‌گیرد.
      </p>
    </div>
  );
};

export default About;
