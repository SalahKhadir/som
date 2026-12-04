import type { HeadingLine } from "./home-content";
import styles from "./home.module.css";
import { TeamCarousel } from "./team-carousel";

export function HomeTeam({ Line }: { Line: HeadingLine }) {
  return (
    <section
      className={styles.team}
      id="team"
      tabIndex={-1}
      aria-labelledby="team-title"
    >
      <h2 id="team-title">
        <Line>OUR TEAM</Line>
      </h2>
      <TeamCarousel />
    </section>
  );
}
