import { Style, Avatar } from "@dicebear/core";
import definition from "@dicebear/styles/critters.json" with { type: "json" };
import { useMemo } from "react";

const style = new Style(definition);

interface Props {
  seed?: string;
  size?: number;
  animation?: boolean;
}

export default function UserAvatar({ seed = "Bob", size = 128, animation = true }: Props) {
  const avatar = useMemo(() => {
    return new Avatar(style, {
      seed,
      size,
      animation,
      backgroundColor: ["0d3b2e"],
      bodyColor: ["6ee7b9"],
      accentColor: ["3fbf95"],
      inkColor: ["07281e"],
      tags: ["mood:positive"],
    }).toDataUri();
  }, [seed]);

  return <img src={avatar} alt="Avatar" />;
}
