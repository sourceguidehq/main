import { RouteFold, RouteStop } from '@/comps/Route';

const steps = [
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

/** What happens once someone leaves for GitHub. The line comes from the list above. */
export default function FirstSteps() {
  return (
    <section aria-labelledby="steps" className="container grid lg:grid-cols-2 lg:gap-12">
      <div className="relative pb-4 pt-6 lg:sticky lg:top-0 lg:self-start lg:pb-10 lg:pt-16">
        {/* On phones the line passes this text on its way down. */}
        <div aria-hidden className="absolute -inset-y-px -left-[15px] w-1.5 bg-brand lg:hidden" />
        <h2 id="steps" className="heading">
          Then it moves to GitHub
        </h2>
        <p className="mt-4 max-w-[42ch] text-lg text-muted-foreground">
          We take you as far as the issue. The rest happens with the people who run the project, and
          it usually goes like this.
        </p>
      </div>
      <div>
        <RouteFold className="-mt-px" />
        <ol className="pb-6 sm:pb-10">
          {steps.map(({ title, text }, i) => (
            <li
              key={title}
              className="relative pb-10 pl-[52px] before:absolute before:-bottom-2 before:top-0 before:left-[15px] before:w-1.5 before:bg-route last:pb-0 last:before:hidden lg:pl-[108px] lg:before:left-[4.3125rem] lg:before:w-2.5"
            >
              <RouteStop last={i === steps.length - 1} />
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-1 max-w-[46ch] text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
