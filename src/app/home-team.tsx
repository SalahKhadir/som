import Image from "next/image";
import { teamMembers } from "@/content/team";
import type { HeadingLine } from "./home-content";
import styles from "./home.module.css";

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
      <ul className={styles.roster} role="list">
        {teamMembers
          .toSorted((a, b) => a.displayOrder - b.displayOrder)
          .map((member) => {
            const [givenName, ...familyName] = member.displayName.split(" ");
            return (
              <li key={member.id}>
                <div className={styles.portrait}>
                  <Image
                    src={member.portraitPath}
                    alt={`Portrait of ${member.displayName}`}
                    fill
                    sizes="(min-width: 108rem) 346px, (min-width: 64rem) 22vw, (min-width: 44rem) 30vw, (min-width: 20rem) 45vw, 90vw"
                    style={{ objectPosition: member.portraitPosition }}
                  />
                </div>
                <h3 className={styles.memberName}>
                  <span>{givenName}</span> {familyName.join(" ")}
                </h3>
                {member.role && (
                  <p className={styles.memberRole}>{member.role}</p>
                )}
                {member.biography && <p>{member.biography}</p>}
              </li>
            );
          })}
      </ul>
    </section>
  );
}
