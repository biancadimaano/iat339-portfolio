// Component Imports 
import ProjectCard from "../components/ProjectCard";

// Image Imports 
import hero560 from "../images/homepage/hero-560.png";
import hero1395 from "../images/homepage/hero-1395.png";
import hero1860 from "../images/homepage/hero-1860.png";
import hero2324 from "../images/homepage/hero-2324.png";
import thread640 from "../images/homepage/thread-640.png";
import thread1280 from "../images/homepage/thread-1280.png";
import thread1920 from "../images/homepage/thread-1920.png";
import thread2560 from "../images/homepage/thread-2560.png";
import euodia640 from "../images/homepage/euodia-640.png";
import euodia1280 from "../images/homepage/euodia-1280.png";
import euodia1920 from "../images/homepage/euodia-1920.png";
import euodia2560 from "../images/homepage/euodia-2560.png";

// CSS Imports 
import "../css/homepage.css";

function Homepage() {
  return (
    <div>
      <header class="hero flex column justify-between">
        <div class="hero-name">
          <h1 class="text-accent">&gt;&gt;&ensp;bianca dimaano</h1>
        </div>

        <div class="hero-bio flex row justify-between align-center hero-details">
          <p class="text-accent">
            I design <span>visually cohesive</span> experiences that make complex systems <span>intuitive</span> and <span>easy to use.</span>
          </p>
        </div>

        <img
          src={hero1395}
          srcSet={`${hero560} 560w, ${hero1395} 1395w, ${hero1860} 1860w, ${hero2324} 2324w`}
          sizes="100vw"
          alt=""
          class="hero-background"
        />
      </header>

      <main>
        <div class="projects-list flex row gap-1">
          <ProjectCard
            project_name="Thread"
            description="Rethinking AI interaction without prompts, through the lens of fashion styling. 1st Place at the CMPT363 Project Showcase."
            src={thread1280}
            srcSet={`${thread640} 640w, ${thread1280} 1280w, ${thread1920} 1920w, ${thread2560} 2560w`}
            sizes="100vw"
            alt="Thread Fashion Assistant App"
            to="/thread"
          />
          <ProjectCard
            project_name="Euodia"
            description="A speculative survival smartwatch with a futuristic UI and animated microinteractions. 1st Place at SparkJam 2025."
            src={euodia1280}
            srcSet={`${euodia640} 640w, ${euodia1280} 1280w, ${euodia1920} 1920w, ${euodia2560} 2560w`}
            sizes="100vw"
            alt="Euodia Survival Smartwatch"
            to="/euodia"
          />
        </div>

        <div class="contact">
          <h4>Availability</h4>
          <p class="text paragraph">I'm open to Product Designer and UX/UI Designer positions for Summer and Fall 2027 terms. I'm open to exploring opportunities across different industries, with a particular interest in esports and the gaming industry.</p>
        </div>

        <footer class="flex row justify-between align-baseline">
          <p class="display-text">bianca dimaano</p>
          <div class="contact-list flex row gap-3">
            <a href="mailto:fbd1@sfu.ca">Email</a>
            <a href="https.//www.linkedin.com/in/biancadimaano">LinkedIn</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Homepage;
