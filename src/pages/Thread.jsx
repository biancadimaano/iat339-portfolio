import MetaField from "../components/case-study/MetaField";
import SectionHeading from "../components/case-study/SectionHeading";
import Placeholder from "../components/case-study/Placeholder";
import Finding from "../components/case-study/Finding";
import Insight from "../components/case-study/Insight";

import "../css/normalize.css";
import "../css/variables.css";
import "../css/main.css";
import "../css/case-study.css";

function Thread() {
  return (
    <div class="case-study">
      <header class="case-study-hero">
        <h1>Thread</h1>
        <div class="case-study-intro flex row justify-between">
          <p class="case-study-intro-text">
            A term-long exploration of making AI interactions more intuitive and
            accessible by reducing the need for traditional prompting, using
            fashion styling as our design space.
          </p>
          <div class="case-study-meta flex row">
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
        <Placeholder className="placeholder-hero" />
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
          <p class="eyebrow">our challenge</p>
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
        <Placeholder className="placeholder-lg" />
      </section>

      <section class="case-study-section">
        <SectionHeading label="user interviews" />
        <div class="findings-grid flex row">
          <Finding
            title="Prompt engineering is a barrier."
            body="Interviewees struggled with phrasing AI queries and providing enough detail."
          />
          <Finding
            title="Avoidance using AI tools."
            body="80% of interviewees did not know what AI could do for them, leading to avoidance."
          />
          <Finding
            title="Too much trial-and-error."
            body="Interviewees disliked trial-and-error and wanted AI to understand their needs immediately."
          />
        </div>
      </section>

      <section class="case-study-section">
        <SectionHeading title="Crucial features in existing AI tools are going unnoticed due to unclear design." />
        <div class="insights-grid flex row">
          <Insight body='0% of participants were able to locate Gemini’s “regenerate” button to generate a new response.' />
          <Insight body="3 out of 4 participants avoided Gemini’s browse arrows due to unclear functionality." />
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
        <Placeholder className="placeholder-wireframes" />
        <div class="process-split flex row">
          <Placeholder className="placeholder-process" />
          <Placeholder className="placeholder-process" />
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
        <Placeholder className="placeholder-code" />
      </section>

      <section class="case-study-section">
        <SectionHeading
          label="final solution"
          title="AI recommends outfits based on user input, not prompts."
        />
        <Placeholder className="placeholder-final" />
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
