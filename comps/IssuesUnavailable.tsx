export default function IssuesUnavailable() {
  return (
    <div role="status" className="py-8">
      <p className="text-lg font-medium">Couldn’t load issues from GitHub</p>
      <p className="mt-1 text-muted-foreground">
        GitHub may be limiting requests. Wait a minute, then reload the page.
      </p>
    </div>
  );
}
