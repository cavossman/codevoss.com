const steps = [
  {
    title: "Talk it through",
    body: "We learn how the work gets done today, then agree on what to build first, what it costs and what can wait.",
  },
  {
    title: "Build in the open",
    body: "You use working software early and often, so changes happen while they're still cheap to make.",
  },
  {
    title: "Launch",
    body: "We test it, move your data over, set up hosting and monitoring, and show your team around.",
  },
  {
    title: "Look after it",
    body: "We can stay on for updates, fixes and the features you only discover you need once people use it.",
  },
];

const Process = () => (
  <section className="wrap band">
    <h2>How a project goes</h2>
    <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, body }, i) => (
        <li key={title} className="border-t-2 border-primary pt-4">
          <h3>
            {i + 1}. {title}
          </h3>
          <p className="mt-2 leading-relaxed text-muted">{body}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default Process;
