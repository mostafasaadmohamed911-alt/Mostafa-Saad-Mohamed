import "./ProfileCard.css";

interface ProfileCardProps {
  name: string;
  role: string;
}

function ProfileCard({ name, role }: ProfileCardProps) {
  return (
    <div className="profile-card">
      <div className="profile-avatar">
        {name.charAt(0)}
      </div>

      <h2>{name}</h2>
      <p>{role}</p>

      <button>Contact Me</button>
    </div>
  );
}

export default ProfileCard;


