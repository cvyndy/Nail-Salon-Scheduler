// A template re-mounts on every navigation, so each page fades in when you switch to it.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
