export default function IssuesUnavailable() {
  return (
    <div className="py-8">
      <p className="text-lg font-medium">Couldn’t load issues from GitHub</p>
      <p className="mt-1 text-muted-foreground">
        GitHub may be limiting requests. Wait a minute, then{' '}
        {/* An empty address is the current page. Not a Link, which would keep the failure. */}
        <a href="" className="inline-link">
          reload the page
        </a>
        .
      </p>
    </div>
  );
}
