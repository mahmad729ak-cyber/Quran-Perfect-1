import { useLocation } from "wouter";

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { path: "/", label: "ہوم", icon: "🏠" },
  { path: "/surahs", label: "سورہ", icon: "📖" },
  { path: "/paras", label: "پارہ", icon: "📑" },
  { path: "/hadees", label: "حدیث", icon: "🌙" },
  { path: "/settings", label: "سیٹنگ", icon: "⚙️" },
];

export default function BottomNav() {
  const [location, navigate] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const isActive = location === item.path || (item.path !== "/" && location.startsWith(item.path));
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-0.5 transition-all duration-200 rounded-lg mx-0.5 ${
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs font-medium urdu-text" style={{ fontSize: "10px" }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
