/**
 * Builds the home screen HTML.
 *
 * @returns The generated HTML markup.
 */
export function getHomeTemplate(): string {
  return `
    <section class="home">
      <img class="home__controller" src="img/controller-bg.svg" alt="" aria-hidden="true" />

      <div class="home__content">
        <div class="home__text">
          <p class="home__subline">It's play time.</p>
          <h1 class="home__headline">Ready to play?</h1>
        </div>

        <button class="btn btn--primary" id="play-btn" type="button" aria-label="Play">
          <span class="btn__controller">
            <img class="btn__controller-normal" src="img/controller-1.svg" alt="" />
            <img class="btn__controller-animated" src="img/controller-2.svg" alt="" />
          </span>

          <img class="btn__play" src="img/play.svg" alt="" />
          <img class="btn__arrow" src="img/arrow-right.svg" alt="" />
        </button>
        <button class="bonus-button" id="highscores-btn" type="button">Highscores</button>
      </div>
    </section>`;
}
