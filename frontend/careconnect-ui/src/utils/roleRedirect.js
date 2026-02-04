import { ROLES } from "./roles";

export const getRedirectPathByRole = (user) => {
  if (!user) return "/login";

  if (user.approved === false) {
    return "/pending-approval";
  }

  switch (user.role) {
    case ROLES.BENEFICIARY:
      return "/beneficiary";

    case ROLES.INDIVIDUAL_DONOR:
    case ROLES.ORGANIZATION_DONOR:
      return "/donor/profile";

    case ROLES.ADMIN:
      return "/admin";
    case ROLES.NGO:
      return "/dashboard";

    default:
      return "/403";
  }
};
