import Image from "next/image";
import { ArrowRight, Shield, Siren, Smartphone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { GavionsBlackFridayCountdown } from "./GavionsBlackFridayCountdown";
import styles from "./GavionsBlackFridayBanner.module.css";

export function GavionsBlackFridayBanner() {
  return (
    <section
      className={styles.banner}
      aria-labelledby="gavions-black-friday-title"
    >
      <div className={styles.promotion}>
        <div className={styles.promotionBadge}>
          <Image
            src="/assets/badge-dourado-black-friday.webp"
            alt=""
            width={705}
            height={1716}
            sizes="(max-width: 900px) 28px, 112px"
            className={styles.badgeImage}
          />
          <GavionsBlackFridayCountdown />
        </div>
        <Image
          src="/assets/black-friday-ribbon-gold-ofc.webp"
          alt=""
          width={2172}
          height={724}
          sizes="(max-width: 900px) 160px, (max-width: 1600px) 20vw, 320px"
          className={styles.promotionRibbon}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.brand}>
          <Image
            src="/assets/gavions-mascote-branco-ofc.png"
            alt=""
            width={360}
            height={250}
            className={styles.mascot}
          />
          <span className={styles.brandDivider} aria-hidden="true" />
          <Image
            src="/assets/gavions-logo-nome-branco.png"
            alt="Gavions"
            width={5557}
            height={1390}
            sizes="(max-width: 767px) 180px, 270px"
            className={styles.wordmark}
          />
        </div>

        <h2 id="gavions-black-friday-title" className={styles.title}>
          A Gavions é a <span className={styles.titleHighlight}>segurança inteligente</span>{" "}
          que usa IA para reagir a qualquer suspeita de invasão.
        </h2>

        <div className={styles.visual}>
          <Image
            src="/assets/suspeito-camera-gavions-sem-borda.webp"
            alt="Imagem de monitoramento com detecção de pessoas em uma área externa."
            width={3000}
            height={3000}
            sizes="(max-width: 767px) 80vw, (max-width: 1440px) 42vw, 560px"
            className={styles.detection}
          />
          <Image
            src="/assets/robo-camera-gavions.webp"
            alt="Câmera robótica Gavions com iluminação verde."
            width={3000}
            height={3000}
            sizes="(max-width: 767px) 65vw, (max-width: 1440px) 38vw, 500px"
            className={styles.camera}
          />
          <Image
            src="/assets/tecnico-henrique.webp"
            alt="Henrique, técnico da Delorian, uniformizado e de braços cruzados."
            width={3000}
            height={3000}
            sizes="(max-width: 767px) 90vw, (max-width: 1440px) 60vw, 800px"
            loading="eager"
            className={styles.technician}
          />
        </div>

        <ul className={styles.benefits} aria-label="Benefícios da Gavions">
          <li className={styles.benefit}>
            <span className={styles.iconFrame} aria-hidden="true">
              <Shield className={styles.benefitIcon}>
                <path d="m13 7-5 6h4l-1 4 5-6h-4l1-4Z" />
              </Shield>
            </span>
            <span>Reação imediata</span>
          </li>
          <li className={styles.benefit}>
            <span className={styles.iconFrame} aria-hidden="true">
              <Siren className={styles.benefitIcon} />
            </span>
            <span>Alarmes e refletores</span>
          </li>
          <li className={styles.benefit}>
            <span className={styles.iconFrame} aria-hidden="true">
              <Smartphone className={styles.benefitIcon} />
            </span>
            <span>
              Alerta imediato no celular
              {/* <small>(WhatsApp e app)</small> */}
            </span>
          </li>
        </ul>

        <div className={styles.actions}>
          <a
            href="https://www.gavions.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.button} ${styles.primary}`}
          >
            CONHEÇA A GAVIONS
            <ArrowRight aria-hidden="true" />
          </a>
          <a
            href="https://wa.me/554185276940?text=Ol%C3%A1%21%20Tenho%20interesse%20na%20seguran%C3%A7a%20inteligente%20da%20Gavions."
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.button} ${styles.secondary}`}
          >
            <FaWhatsapp aria-hidden="true" />
            QUERO PROTEGER MEU NEGÓCIO
          </a>
        </div>
      </div>
    </section>
  );
}
