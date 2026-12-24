import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";

import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.band}>
      <div className={styles.container}>
        <div className={styles.content}>
        <div className={styles.affiliation}>
          <span>Erik Novak</span>
          <span className={styles.sep} aria-hidden="true">
            ·
          </span>
          <a
            href="https://eventregistry.org/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.orgLink}
          >
            Event Registry
          </a>
          <span className={styles.sep} aria-hidden="true">
            &amp;
          </span>
          <a
            href="https://ailab.ijs.si/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.orgLink}
          >
            Jožef Stefan Institute
          </a>
        </div>
        <div className={styles.icons}>
          <a
            href="mailto:erik.novak@ijs.si"
            className={styles.link}
            aria-label="Email"
            title="Email"
          >
            <FontAwesomeIcon icon={faEnvelope} />
          </a>
          <a
            href="https://www.linkedin.com/in/novakerik"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a
            href="https://github.com/eriknovak"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label="GitHub"
            title="GitHub"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
        </div>
        </div>
      </div>
    </footer>
  );
}
