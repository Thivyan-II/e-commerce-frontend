export const LIGHT_COLORS = {
  bg: "#F8FAFC",
  card: "#FFFFFF",
  primary: "#111827",
  primaryText: "#FFFFFF",
  accent: "#2563EB",
  text: "#0F172A",
  muted: "#64748B",
  border: "#E2E8F0",
  inputBg: "#FFFFFF",
  danger: "#EF4444",
  dangerBg: "#FEE2E2",
  success: "#10B981",
  badgeBg: "#DCFCE7",
  badgeText: "#166534",
};

export const DARK_COLORS = {
  bg: "#000000",
  card: "#121212",
  primary: "#F8FAFC",
  primaryText: "#09090B",
  accent: "#3B82F6",
  text: "#F8FAFC",
  muted: "#94A3B8",
  border: "#27272A",
  inputBg: "#18181B",
  danger: "#F87171",
  dangerBg: "#450A0A",
  success: "#34D399",
  badgeBg: "#064E3B",
  badgeText: "#A7F3D0",
};

// Keep default export fallback for unmigrated files
export const COLORS = LIGHT_COLORS;

export const formatPrice = (amount) => `₹${Number(amount || 0).toFixed(2)}`;
