export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER"
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const asRole = (value: string): Role => {
  return value === ROLES.ADMIN ? ROLES.ADMIN : ROLES.USER;
};
