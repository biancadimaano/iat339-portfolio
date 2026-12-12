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
import aboutMe from "../images/homepage/about-me.jpg";
import aboutFigmaWorkshop from "../images/homepage/about-figma-workshop.jpg";
import aboutDiscordSpaces from "../images/homepage/about-discord-spaces.jpg";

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
        <section id="works" class="selected-works">
          <p class="selected-works-label">selected works</p>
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
        </section>

        <section id="about" class="about-me">
          <div class="about-me-copy flex column">
            <p class="about-me-label">about me</p>
            <p>
              I'm currently a Product Designer @ Vena Solutions, working on
              design systems and building new fintech products from 0 → 1
              serving 2000+ users.
            </p>
            <p>
              I'm available for Product Design and UX/UI Design internship
              opportunities for Summer and Fall 2027. I'm open to exploring
              opportunities across different industries, with a particular
              interest in esports and the gaming industry.
            </p>
            <p id="contact">
              Feel free to reach out at{" "}
              <a href="mailto:fbd1@sfu.ca">fbd1@sfu.ca</a>.
            </p>
          </div>
          <div class="about-me-photos flex row">
            <figure class="about-me-photo">
              <img src={aboutMe} alt="Portrait of Bianca Dimaano" />
              <figcaption>A photo of me! :D</figcaption>
            </figure>
            <figure class="about-me-photo about-me-photo-figma">
              <img
                src={aboutFigmaWorkshop}
                alt="Bianca hosting the Intro to Figma workshop at DreamHacks 2025"
              />
              <figcaption>
                Hosting the Intro to Figma workshop at DreamHacks 2025.
              </figcaption>
            </figure>
            <figure class="about-me-photo about-me-photo-discord">
              <div class="about-me-photo-frame">
                <img
                  src={aboutDiscordSpaces}
                  alt="Discord Spaces project booth at SparkJam 2026"
                />
              </div>
              <figcaption>
                Our project booth at SparkJam 2026. We won 1st
                place!
              </figcaption>
            </figure>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Homepage;
