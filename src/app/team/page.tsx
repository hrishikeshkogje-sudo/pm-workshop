import { teamMembers } from "@/data/team-members";
import ProfileCard from "@/components/ProfileCard";
import styles from "./team.module.css";

export default function TeamPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>The Loop Health Team</h1>
      <p className={styles.subtitle}>
        The people building the future of healthcare
      </p>
      <div className={styles.grid}>
        {teamMembers.map((member) => (
          <ProfileCard key={member.name} member={member} />
        ))}
      </div>
    </main>
  );
}
