import RevealWrapper from "./RevealWrapper";

const steps = [
  { n: "01", title: "Discover or share a project", body: "Developers explore roles that fit. Project leads describe the work and the people they need." },
  { n: "02", title: "Find the right collaborators", body: "Apply, review applicants, and get to know potential teammates with useful project and GitHub context." },
  { n: "03", title: "Bring the team together", body: "Accept contributors into a workspace with the channels, roles, and tasks the project needs." },
  { n: "04", title: "Build, communicate, grow", body: "Coordinate work, connect GitHub, message in context, and stay part of the developer community." },
];

export default function HowItWorks() {
  return <section className="section" id="how" style={{ paddingTop: 55 }}><div className="wrap"><RevealWrapper className="section-head"><span className="section-eyebrow">A connected journey</span><h2>Make the leap from<br />meeting to making.</h2><p className="section-desc">Reviar supports the whole path: finding a project, forming a team, and doing the work together.</p></RevealWrapper><div className="journey-grid">{steps.map((step) => <RevealWrapper key={step.n}><article className="journey-step"><span className="mono journey-number">{step.n}</span><h3>{step.title}</h3><p>{step.body}</p></article></RevealWrapper>)}</div></div></section>;
}
