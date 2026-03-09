import styles from "./ProfileCard.module.css";
import { TeamMember } from "@/data/team-members";

interface ProfileCardProps {
  member: TeamMember;
}

export default function ProfileCard({ member }: ProfileCardProps) {
  return (
    <div className={styles.card}>
      <h3 className={styles.name}>{member.name}</h3>
      <p className={styles.role}>{member.role}</p>
      <p className={styles.funFact}>{member.funFact}</p>
    </div>
  );
}
