interface Props {
  title: string;
  value: string;
}

export function ProfileInformation({ title, value }: Props) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-bold">{title}</span>
      <span>{value}</span>
    </div>
  );
}
