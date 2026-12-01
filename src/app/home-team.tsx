import Image from "next/image";
import { teamCategories, teamMembers, type TeamGroup } from "@/content/team";
import type { HeadingLine } from "./home-content";
import styles from "./home.module.css";
import { TeamCarousel, type TeamSlide } from "./team-carousel";

function TeamRoster({ group }: { group: TeamGroup }) {
  return (
    <ul className={styles.roster} role="list">
      {teamMembers.filter((member) => member.group === group).map((member) => {
        const [givenName] = member.displayName.split(/[ _]/, 1);
        return (
          <li key={member.id}>
            {member.portraitPath ? (
              <div className={styles.portrait}>
                <Image
                  src={member.portraitPath}
                  alt={`Portrait of ${member.displayName}`}
                  fill
                  sizes="(min-width: 108rem) 346px, (min-width: 64rem) 22vw, (min-width: 44rem) 30vw, (min-width: 20rem) 45vw, 90vw"
                  style={{ objectPosition: member.portraitPosition }}
                />
              </div>
            ) : (
              <div className={styles.portraitPlaceholder}>Portrait unavailable</div>
            )}
            <h4 className={styles.memberName}>
              <span>{givenName}</span>{member.displayName.slice(givenName.length)}
            </h4>
            <p className={styles.memberRole}>{member.role}</p>
          </li>
        );
      })}
    </ul>
  );
}

const slides: TeamSlide[] = teamCategories.flatMap(({ id, title, image }) => [
  { id, src: image, title, artwork: true, aspect: 16 / 9 },
  ...teamMembers.filter((member) => member.group === id).map((member) => ({
    id: member.id,
    src: member.portraitPath,
    position: member.portraitPosition,
    title: member.displayName,
    subtitle: member.portraitPath ? member.role : `${member.role} · Portrait unavailable`,
  })),
]);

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
      <TeamCarousel slides={slides} fallback={
        teamCategories.map(({ id, title, image }) => (
          <section key={id} aria-labelledby={`team-${id}`}>
            <h3 id={`team-${id}`} className={styles.groupTitle}>{title}</h3>
            {image && (
              <Image
                className={styles.categoryArtwork}
                src={image}
                alt=""
                width={1920}
                height={1080}
                unoptimized
              />
            )}
            <TeamRoster group={id} />
          </section>
        ))
      } />
    </section>
  );
}
