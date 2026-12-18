import "./footer.css";
// import { Instagram } from "lucide-react";
import { FaTelegramPlane, FaInstagram, FaYoutube } from "react-icons/fa";
import { SiAparat } from "react-icons/si";

const Footer = () => {
  return (
    <div className="footer">
      <div className="leftFooter">
        <a
          href="https://www.instagram.com/lifeacompany"
          className="footer-link"
          target="_blank"
        >
          <FaInstagram size={24} />
        </a>
        <a
          href="https://t.me/lifeacompany"
          className="footer-link"
          target="_blank"
        >
          <FaTelegramPlane size={24} />
        </a>
        <a
          href="https://ble.ir/lifeacompany"
          className="footer-link"
          target="_blank"
        >
          <img className="baleLogo" src="bale.png" alt="bale Logo" />
        </a>
        <a
          href="https://www.youtube.com/@lifeacompany"
          className="footer-link"
          target="_blank"
        >
          <FaYoutube size={24} />
        </a>
        <a
          href="https://www.aparat.com/lifeacompany/short-videos"
          className="footer-link"
          target="_blank"
        >
          <SiAparat size={24} />
        </a>
      </div>
      <div className="rightFooter">
        <span>Developed by &#10084;</span>
      </div>
    </div>
  );
};

export default Footer;
