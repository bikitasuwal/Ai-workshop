import AdminSubmissionsView from "./AdminSubmissionsView";

/** Depends on who is signed in, so it is rendered on request rather than as a static shell. */
export const instant = false;

export default function Page() {
  return <AdminSubmissionsView />;
}
