interface AdPlaceholderProps {
  slot: "header" | "sidebar" | "content";
  className?: string;
}

export function AdPlaceholder({ slot, className = "" }: AdPlaceholderProps) {
  const getDimensions = () => {
    switch (slot) {
      case "header": return "h-[90px] w-full max-w-[728px]";
      case "sidebar": return "h-[250px] w-full max-w-[300px]";
      case "content": return "h-[250px] w-full";
      default: return "h-32 w-full";
    }
  };

  return (
    <div className={`
      bg-secondary/20 border-2 border-dashed border-border 
      rounded-lg flex items-center justify-center 
      mx-auto my-8 overflow-hidden
      ${getDimensions()}
      ${className}
    `}>
      <div className="text-center p-4">
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-1">Advertisement</span>
        <span className="text-xs text-muted-foreground/60">Google AdSense Space</span>
      </div>
    </div>
  );
}
