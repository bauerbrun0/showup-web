interface Props {
  children: React.ReactNode;
}

export function SectionHeading({ children }: Props) {
  return <h2 className="font-bold">{children}</h2>;
}
