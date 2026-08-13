import { LucideIcon } from "lucide-react";

interface ProfileFieldProps {
  title: string;
  value: string;
  icon?: LucideIcon;
}
const ProfileField = ({ icon: Icon, title, value }: ProfileFieldProps) => {
  return (
    <div className="flex gap-2 items-start">
      {Icon && (
        <div className="pt-1">
          <Icon className="size-4 shrink-0" />
        </div>
      )}
      <p>
        <span className="font-semibold">{title}: </span>
        {value}
      </p>
    </div>
  );
};

export default ProfileField;
