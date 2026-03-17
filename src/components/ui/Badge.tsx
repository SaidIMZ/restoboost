interface BadgeProps {
  children: React.ReactNode;
  variant?: "wine" | "green" | "gold" | "warm" | "dark";
  className?: string;
}

export default function Badge({
  children,
  variant = "wine",
  className = "",
}: BadgeProps) {
  const variants = {
    wine: "bg-primary-soft text-primary",
    green: "bg-accent-green/10 text-accent-green",
    gold: "bg-gold/10 text-gold-dark",
    warm: "bg-cream-dark text-primary",
    dark: "bg-dark text-white",
  };

  return (
    <span
      className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
