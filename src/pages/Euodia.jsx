import MetaField from "../components/case-study/MetaField";
import SectionHeading from "../components/case-study/SectionHeading";
import CaseStudyImage from "../components/case-study/CaseStudyImage";
import Finding from "../components/case-study/Finding";

import hero from "../images/euodia/hero.png";
import solution from "../images/euodia/solution.png";
import iteration1 from "../images/euodia/iteration-1.png";
import iteration2 from "../images/euodia/iteration-2.png";
import iteration3 from "../images/euodia/iteration-3.png";
import worldbuilding1 from "../images/euodia/worldbuilding-1.png";
import worldbuilding2 from "../images/euodia/worldbuilding-2.png";
import brandingStrategy from "../images/euodia/branding-strategy.png";

import "../css/normalize.css";
import "../css/variables.css";
import "../css/main.css";
import "../css/case-study.css";

function Euodia() {
  return (
    <div class="case-study">
      <header class="case-study-hero">
        <h1>Euodia</h1>
        <div class="case-study-intro">
          <p class="case-study-intro-text">
            A two-week speculative smartwatch concept designed to help people
            survive in a post-apocalyptic world, with a futuristic interface and
            animated microinteractions.
          </p>
          <div class="case-study-meta">
            <MetaField label="duration">
              <p>5.5 days</p>
            </MetaField>
            <MetaField label="team">
              <p>Brooke Zrymiak</p>
              <p>Emily Quan</p>
              <p>Kelly Nguyen</p>
            </MetaField>
            <MetaField label="skills">
              <p>UX/UI Design</p>
              <p>Speculative Design</p>
              <p>Interaction Design</p>
            </MetaField>
          </div>
        </div>
        <CaseStudyImage
          src={hero}
          alt="Euodia smartwatch hero screens"
          className="case-study-image-hero"
        />
      </header>

      <section class="case-study-section">
        <SectionHeading
          label="overview"
          title="Designing a survival companion for a world overrun by a virus."
        >
          <p class="paragraph">
            As part of SFU Surge's SparkJam design sprint, our team designed
            Euodia, a speculative smartwatch built to support human survival in a
            post-apocalyptic world. I led the interface design, creating a
            futuristic UI that matched our concept, and prototyped the
            microinteractions that brought it to life.
          </p>
        </SectionHeading>
        <div class="challenge-box">
          <p class="challenge-label">our challenge</p>
          <p class="challenge-text">
            How might we give survivors fast access to critical information
            without slowing them down or putting them at risk?
          </p>
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="the solution"
          title="An interface for an infected world."
        >
          <p class="paragraph">
            Survivors need the right tools at the right time. Euodia is a compact
            survival companion that puts GPS navigation, a trade network, an
            infected species database and real-time health tracking on the wrist.
          </p>
          <p class="paragraph">
            By centralizing these systems in one wearable, we reduced the need to
            carry multiple tools or search for scattered information. In a
            life-or-death situation, convenience directly affects survival, so we
            designed for minimal friction and maximum access.
          </p>
          <p class="paragraph emphasis-text">
            Euodia turns scattered survival tools into one glanceable interface.
          </p>
        </SectionHeading>
        <CaseStudyImage
          src={solution}
          alt="Euodia interface screens for inventory, map, and infected data"
          className="case-study-image-lg"
        />
      </section>

      <section class="case-study-section">
        <SectionHeading label="initial iterations" />
        <div class="findings-grid">
          <Finding
            title="Our first ideas were too complicated."
            body="Early prototypes lacked a clear direction and put all the emphasis on the hologram, rather than the watch which users would interact with more."
            src={iteration1}
            alt="Early Euodia map interface iteration"
          />
          <Finding
            title="Feedback changed our design direction."
            body="We were asked to picture someone in an active crisis using the product which pushed us to design for both slow and fast-paced situations."
            src={iteration2}
            alt="Euodia iteration exploring crisis-focused design"
          />
          <Finding
            title="Worldbuilding shaped every decision."
            body="We sketched extensively and built out the story of our world so we understood who and what we were designing for."
            src={iteration3}
            alt="Euodia worldbuilding sketch iteration"
          />
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="process"
          title="From worldbuilding to a final video."
        >
          <p class="paragraph">
            We began with extensive sketching and worldbuilding to understand the
            world we were designing for, then refocused on the smartwatch after
            feedback. I turned those sketches into wireframes and a high-fidelity
            prototype with a futuristic UI, adding animated microinteractions to
            bring it to life. We wrapped up the sprint with a final video showing
            Euodia in action.
          </p>
        </SectionHeading>
        <CaseStudyImage
          src={worldbuilding1}
          alt="Euodia worldbuilding sketches and wireframe exploration"
          className="case-study-image-section"
        />
        <CaseStudyImage
          src={worldbuilding2}
          alt="Euodia process work from sketching to prototype"
          className="case-study-image-section"
        />
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="branding strategy"
          title="We designed to stay unnoticed."
        >
          <p class="paragraph">
            In a zombie outbreak, a bright interface can give you away. I chose a
            palette of greens and blues because these tones feel modern but
            subdued. They're easier on the eyes and blend into the environment, so
            users can reach vital information without alerting nearby threats.
          </p>
        </SectionHeading>
        <CaseStudyImage
          src={brandingStrategy}
          alt="Euodia color palette and interface branding references"
          className="case-study-image-section"
        />
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="final solution"
          title="A futuristic watch interface built for survival, with microinteractions that make it feel alive."
        />
        <div class="case-study-video">
          <iframe
            src="https://www.youtube.com/embed/Y9Xr2kVliIU"
            title="Euodia final solution video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading label="reflection">
          <p class="paragraph">
            This project was a great opportunity to explore speculative design and
            push the boundaries of what a smartwatch interface could be. I learned
            how to create a cohesive design that balances futuristic aesthetics
            with practical usability, and how to prototype and animate
            microinteractions to enhance the user experience. I also learned the
            importance of worldbuilding in speculative design, and how it can
            inform every aspect of a product's design. By creating a rich
            narrative context, we were able to develop a product that feels
            authentic and relevant to its intended users.
          </p>
        </SectionHeading>
      </section>
    </div>
  );
}

export default Euodia;
