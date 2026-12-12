import "../css/style-guide.css";

function Citations() {
  return (
    <div class="style-guide">
      <section id="citations-section">
        <div class="section-header flex row justify-between">
          <h2 class="redaction">citations</h2>
          <p class="yarndings">Y</p>
        </div>

        <div class="example citations last flex column gap-1">
          <div>
            <p>Geist</p>
            <a href="https://fonts.google.com/specimen/Geist?query=geist" target="_blank">
              https://fonts.google.com/specimen/Geist?query=geist
            </a>
          </div>

          <div>
            <p>Geist Mono</p>
            <a href="https://fonts.google.com/specimen/Geist+Mono?query=geist+mono" target="_blank">
              https://fonts.google.com/specimen/Geist+Mono?query=geist+mono
            </a>
          </div>

          <div>
            <p>MDN Web Docs</p>
            <a href="https://developer.mozilla.org/en-US/" target="_blank">
              https://developer.mozilla.org/en-US/
            </a>
          </div>

          <div>
            <p>Pixel Icon Library</p>
            <a href="https://pixeliconlibrary.com/" target="_blank">https://pixeliconlibrary.com/</a>
          </div>

          <div>
            <p>Prettier</p>
            <a href="https://prettier.io/" target="_blank">https://prettier.io/</a>
          </div>

          <div>
            <p>React</p>
            <a href="https://react.dev/" target="_blank">https://react.dev/</a>
          </div>

          <div>
            <p>Redaction 20</p>
            <a href="https://fonts.google.com/specimen/Redaction+20?preview.script=Latn" target="_blank">
              https://fonts.google.com/specimen/Redaction+20?preview.script=Latn
            </a>
          </div>

          <div>
            <p>Vite</p>
            <a href="https://vite.dev/" target="_blank">https://vite.dev/</a>
          </div>

          <div>
            <p>W3Schools</p>
            <a href="https://www.w3schools.com/" target="_blank">https://www.w3schools.com/</a>
          </div>

          <div>
            <p>Yarndings 20</p>
            <a href="https://fonts.google.com/specimen/Yarndings+20?query=yarndings+20&preview.script=Latn" target="_blank">
              https://fonts.google.com/specimen/Yarndings+20?query=yarndings+20&preview.script=Latn
            </a>
          </div>

          <div class="react-explainer">
            <p class="heading">This portfolio website was built using the React JavaScript library.</p>
            <p>I have prior knowledge of React from other courses and personal projects. I used this as an opportunity to learn more about React and build a website with more modular components, organized CSS styling, and responsiveness using the library.</p>
        </div>
        </div>
      </section>
    </div>
  );
}

export default Citations;
