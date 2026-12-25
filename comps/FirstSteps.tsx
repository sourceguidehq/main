import { RouteFold, RouteStop } from '@/comps/Route';

const onGitHub = [
  {
    title: 'Say hello on the issue',
    text: 'Read it to the end, then comment that you would like to work on it. Ask about anything that isn’t clear.',
  },
  {
    title: 'Set up the project',
    text: 'Read its README, and the file called CONTRIBUTING if there is one. They explain how to run the code and send a change.',
  },
  {
    title: 'Open a pull request',
    text: 'This sends your change to the maintainers, the people who look after the project. They often ask for edits, which is a normal part of it.',
  },
  {
    title: 'Your change is merged',
    text: 'It is now part of the project, with your name on it.',
  },
];

function Step({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h3 className="text-xl font-semibold tracking-[-0.01em]">{title}</h3>
      <p className="mt-1 max-w-[46ch] text-muted-foreground">{text}</p>
    </>
  );
}

const line = 'before:absolute before:w-1.5 lg:before:w-2.5';

/** The way from an issue here to a merged change. */
export default function FirstSteps() {
  return (
    <section aria-labelledby="steps" className="container grid gap-10 pt-20 sm:pt-28 lg:grid-cols-2 lg:gap-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 id="steps" className="heading">
          How a first contribution goes
        </h2>
        <p className="mt-4 max-w-[42ch] text-lg text-muted-foreground">
          We take you as far as the issue. The rest happens on GitHub, with the people who run the
          project.
        </p>
      </div>
      <ol>
        <li>
          <div
            className={`relative pb-8 pl-10 ${line} before:bottom-0 before:left-[9px] before:top-3 before:bg-brand lg:pl-[60px] lg:before:left-[11px]`}
          >
            <RouteStop blue className="left-0" />
            <Step
              title="Pick an issue"
              text="Start with one from the list above, or search for a language you know."
            />
          </div>
          <RouteFold />
        </li>
        {onGitHub.map((step, i) => (
          <li
            key={step.title}
            className={`relative pb-10 pl-[60px] ${line} before:-bottom-2 before:left-[29px] before:top-0 before:bg-route last:pb-0 last:before:hidden lg:pl-[108px] lg:before:left-[59px]`}
          >
            <RouteStop blue={i === onGitHub.length - 1} className="left-5 lg:left-12" />
            <Step {...step} />
          </li>
        ))}
      </ol>
    </section>
  );
}
