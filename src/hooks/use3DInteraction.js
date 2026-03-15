import { useState } from "react";

const use3DInteraction = () => {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return {
    hovered,
    expanded,
    bind: {
      onPointerOver: () => setHovered(true),
      onPointerOut: () => setHovered(false),
      onClick: () => setExpanded((value) => !value),
    },
  };
};

export default use3DInteraction;
