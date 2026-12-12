import MetaField from "../components/case-study/MetaField";
import SectionHeading from "../components/case-study/SectionHeading";
import CaseStudyImage from "../components/case-study/CaseStudyImage";
import Finding from "../components/case-study/Finding";
import Insight from "../components/case-study/Insight";

import hero from "../images/thread/hero.png";
import solution from "../images/thread/solution.png";
import interview1 from "../images/thread/interview-1.png";
import interview2 from "../images/thread/interview-2.png";
import interview3 from "../images/thread/interview-3.png";
import test1 from "../images/thread/test-1.png";
import test2 from "../images/thread/test-2.png";
import sketch from "../images/thread/sketch.png";
import wireframe1 from "../images/thread/wireframe-1.png";
import wireframe2 from "../images/thread/wireframe-2.png";
import constraint from "../images/thread/constraint.png";
import finalImage from "../images/thread/final.png";

import "../css/normalize.css";
import "../css/variables.css";
import "../css/main.css";
import "../css/case-study.css";

function Thread() {
  return (
    <div class="case-study">
      <header class="case-study-hero">
        <h1>Thread</h1>
        <div class="case-study-intro">
          <p class="case-study-intro-text">
            A term-long exploration of making AI interactions more intuitive and
            accessible by reducing the need for traditional prompting, using
            fashion styling as our design space.
          </p>
          <div class="case-study-meta">
            <MetaField label="duration">
              <p>Spring 2025 (13 weeks)</p>
            </MetaField>
            <MetaField label="team">
              <p>Gahee Kim</p>
              <p>Asmita Srivastava</p>
              <p>Kaylee Rtu</p>
            </MetaField>
            <MetaField label="skills">
              <p>UX/UI Design</p>
              <p>User Research</p>
              <p>Mobile Development</p>
            </MetaField>
          </div>
        </div>
        <CaseStudyImage
          src={hero}
          alt="Thread app hero screens showing closet, product, and onboarding"
          className="case-study-image-hero"
        />
      </header>

      <section class="case-study-section">
        <SectionHeading
          label="overview"
          title="Exploring how AI interfaces can feel more intuitive for people new to AI."
        >
          <p class="paragraph">
            In my User Interface Design course, we were challenged to design an
            AI-integrated interface that addresses a real-world user problem. We
            focused on the experience of interacting with conversational AI,
            specifically the barriers novice users face when trying to get useful
            answers.
          </p>
        </SectionHeading>
        <div class="challenge-box">
          <p class="challenge-label">our challenge</p>
          <p class="challenge-text">
            How might we help novice users confidently interact with AI tools and
            get meaningful answers without needing to know how to prompt?
          </p>
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="the solution"
          title="What if users didn’t have to prompt AI at all?"
        >
          <p class="paragraph">
            We designed Thread around the idea that interacting with AI shouldn’t
            require users to know how to talk to it. Instead of relying on
            open-ended prompts, Thread guides users through a personalized
            onboarding quiz that turns their preferences into AI-powered outfit
            recommendations.
          </p>
          <p class="paragraph">
            By replacing a blank prompt box with a structured, conversational
            experience, we aimed to reduce the cognitive load of interacting with
            AI and make the technology feel more approachable to novice users.
            Fashion became our design space for exploring what a more guided AI
            experience could look like.
          </p>
          <p class="paragraph emphasis-text">
            Thread turns a traditionally open-ended AI interaction into a guided
            experience.
          </p>
        </SectionHeading>
        <CaseStudyImage
          src={solution}
          alt="Thread onboarding quiz and outfit recommendation screens"
          className="case-study-image-lg"
        />
      </section>

      <section class="case-study-section">
        <SectionHeading label="user interviews" />
        <div class="findings-grid">
          <Finding
            title="Prompt engineering is a barrier."
            body="Interviewees struggled with phrasing AI queries and providing enough detail."
            src={interview1}
            alt="Illustration of an open-ended AI prompt field"
          />
          <Finding
            title="Avoidance using AI tools."
            body="80% of interviewees did not know what AI could do for them, leading to avoidance."
            src={interview2}
            alt="Illustration representing avoidance of AI tools"
          />
          <Finding
            title="Too much trial-and-error."
            body="Interviewees disliked trial-and-error and wanted AI to understand their needs immediately."
            src={interview3}
            alt="Illustration representing trial-and-error with AI"
          />
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading title="Crucial features in existing AI tools are going unnoticed due to unclear design." />
        <div class="insights-grid">
          <Insight
            body='0% of participants were able to locate Gemini’s “regenerate” button to generate a new response.'
            src={test1}
            alt="Gemini regenerate control that participants could not find"
          />
          <Insight
            body="3 out of 4 participants avoided Gemini’s browse arrows due to unclear functionality."
            src={test2}
            alt="Gemini browse arrows that participants avoided"
          />
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="process"
          title="The process consisted of sketches, wireframing, prototyping, and implementation."
        >
          <p class="paragraph">
            We started with low-fidelity sketches to explore how a guided
            experience could replace the blank prompt box, then refined the
            strongest ideas into medium-fidelity wireframes that defined the quiz
            flow and closet layout. From there, we built a high-fidelity prototype
            to test our visual style and the full outfit-building experience
            before developing Thread as a working app.
          </p>
        </SectionHeading>
        <CaseStudyImage
          src={sketch}
          alt="Low-fidelity Thread sketches and early screen flows"
          className="case-study-image-section"
        />
        <div class="process-split">
          <CaseStudyImage
            src={wireframe1}
            alt="Thread medium-fidelity wireframes"
          />
          <CaseStudyImage
            src={wireframe2}
            alt="Thread high-fidelity prototype screens"
          />
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="constraints"
          title="We designed with technical feasibility in mind."
        >
          <p class="paragraph">
            A key challenge was figuring out how to use user’s clothing images
            without repeatedly processing large amounts of image data in the
            backend.
          </p>
          <p class="paragraph">
            To solve this, we had AI analyze each image upon the first upload and
            generate a text description stored alongside it. During outfit
            generation, the AI assistant could then reference these descriptions
            instead of re-analyzing every image, improving performance while
            reducing potential user frustration due to long loading times.
          </p>
        </SectionHeading>
        <CaseStudyImage
          src={constraint}
          alt="Diagram of Thread clothing image data stored as JSON descriptions"
          className="case-study-image-section"
        />
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="final solution"
          title="AI recommends outfits based on user input, not prompts."
        />
        <CaseStudyImage
          src={finalImage}
          alt="Final Thread splash screen"
          className="case-study-image-section"
        />
      </section>

      <section class="case-study-section">
        <SectionHeading label="reflection">
          <p class="paragraph">
            Thread taught me that making AI approachable is less about adding
            features and more about removing the burden of knowing how to start.
            Replacing the blank prompt box with a guided quiz turned user
            uncertainty into questions they could easily answer, and showed me how
            much clear, visible design matters for people new to AI.
          </p>
        </SectionHeading>
      </section>
    </div>
  );
}

export default Thread;
