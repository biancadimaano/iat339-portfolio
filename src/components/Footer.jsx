import { Link } from "react-router-dom";

function EmailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 10V8H21V6H20V4H19V3H17V2H14V1H10V2H7V3H5V4H4V5H3V7H2V9H1V15H2V17H3V19H4V20H5V21H7V22H10V23H14V22H17V20H14V21H10V20H7V19H6V18H5V16H4V14H3V10H4V8H5V6H6V5H7V4H10V3H14V4H17V5H18V6H19V8H20V10H21V14H20V15H18V10H17V8H16V7H14V6H10V7H8V8H7V10H6V14H7V16H8V17H10V18H14V17H16V16H17V17H21V16H22V14H23V10H22ZM16 14H15V15H14V16H10V15H9V14H8V10H9V9H10V8H14V9H15V10H16V14Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 2V1H2V2H1V22H2V23H22V22H23V2H22ZM13 12V20H10V9H13V10H14V9H18V10H19V20H16V12H13ZM4 8V5H7V8H4ZM7 9V20H4V9H7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function StyleGuideIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m19,5v-1h-3v-1h-1v-1h-1v-1h-4v1h-1v1h-1v1h-3v1h-1v17h1v1h14v-1h1V5h-1Zm-9-2h1v-1h2v1h1v2h-1v1h-2v-1h-1v-2Zm-4,3h2v1h8v-1h2v15H6V6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M23 9V15H22V17H21V19H20V20H19V21H18V22H16V23H15V18H14V17H15V16H17V15H18V14H19V9H18V6H16V7H15V8H14V7H10V8H9V7H8V6H6V9H5V14H6V15H7V16H9V18H7V17H6V16H4V17H5V19H6V20H9V23H8V22H6V21H5V20H4V19H3V17H2V15H1V9H2V7H3V5H4V4H5V3H7V2H9V1H15V2H17V3H19V4H20V5H21V7H22V9H23Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CitationsIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20,17h1V16h1V2H21V1H4V2H3V3H2V21H3v1H4v1H21V22h1V21H21V20H20Zm-2,4H5V20H4V18H5V17H18ZM4,3h8v7h1V9h1V8h1V9h1v1h1V3h3V15H4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Footer() {
  return (
    <footer class="site-footer flex row justify-between align-center">
      <p class="site-footer-brand">bianca dimaano</p>
      <div class="site-footer-links flex row">
        <a class="site-footer-link" href="mailto:fbd1@sfu.ca">
          <EmailIcon />
          <span>email</span>
        </a>
        <a
          class="site-footer-link"
          href="https://www.linkedin.com/in/biancadimaano"
          target="_blank"
          rel="noreferrer"
        >
          <LinkedinIcon />
          <span>linkedin</span>
        </a>
        <a
          class="site-footer-link"
          href="https://github.com/biancadimaano/iat339-portfolio"
          target="_blank"
          rel="noreferrer"
        >
          <GithubIcon />
          <span>github repo</span>
        </a>
        <Link class="site-footer-link" to="/style-guide">
          <StyleGuideIcon />
          <span>style guide</span>
        </Link>
        <Link class="site-footer-link" to="/citations">
          <CitationsIcon />
          <span>citations</span>
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
