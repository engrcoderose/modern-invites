import { family, sponsors, weddingParty, weddingPartyRows } from "../data/entourage";
import Reveal from "../components/Reveal";
import styles from "../styles/wedding.module.css";

type NameGroupProps = {
  role: string;
  names: readonly string[];
  heading?: "h3" | "h4";
  nameColumns?: number;
};

function NameGroup({ role, names, heading: Heading = "h4", nameColumns = 1 }: NameGroupProps) {
  return (
    <Reveal className="flex min-w-0 flex-col text-center">
      <Heading className={`${styles.role} mb-4`}>{role}</Heading>
      <ul className={`grid flex-1 gap-3 sm:auto-rows-fr ${nameColumns === 2 ? "sm:grid-cols-2 sm:gap-x-12" : ""}`}>
        {names.map((name, index) => <Reveal as="li" variant="text" delay={Math.min(index * 0.04, 0.24)} key={name} className={`${styles.personName} min-w-0 text-balance`}>{name}</Reveal>)}
      </ul>
    </Reveal>
  );
}

const rowLayouts = { pair: "sm:grid-cols-2", single: "grid-cols-1", trio: "md:grid-cols-3" };

export default function Entourage() {
  return (
    <section id="entourage" className={`${styles.entourageSection} px-6 py-20 md:px-12 md:py-28`} aria-labelledby="entourage-heading">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-12 text-center">
          <Reveal as="h2" variant="text" id="entourage-heading" className={`${styles.sectionHeading} mb-5`}>Our fellow travellers</Reveal>
          <Reveal as="p" variant="text" delay={0.12} className="leading-7">The people who stand beside us as we say “I do.”</Reveal>
        </Reveal>

        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {family.map((group) => <NameGroup key={group.role} {...group} heading="h3" />)}
        </div>
        <p className="mb-12 mt-8 text-center text-xs opacity-60">† Lovingly remembered</p>

        <section className={`${styles.disclosure} pb-10`} aria-labelledby="bg-sponsors-heading">
          <Reveal as="h3" variant="text" id="bg-sponsors-heading" className={`${styles.disclosureTitle} mb-7 py-5 text-center`}>Principal sponsors</Reveal>
          <ul className="space-y-6">
            {sponsors.map((pair) => (
              <Reveal as="li" variant="text" key={pair[0]} className="grid gap-3 text-center sm:grid-cols-2 sm:gap-x-12">
                {pair.map((name) => <span className={`${styles.personName} min-w-0 text-balance`} key={name}>{name}</span>)}
              </Reveal>
            ))}
          </ul>
        </section>

        <section className={`${styles.disclosure} pb-10`} aria-labelledby="bg-party-heading">
          <Reveal as="h3" variant="text" id="bg-party-heading" className={`${styles.disclosureTitle} mb-7 py-5 text-center`}>The wedding party</Reveal>
          <div className="space-y-12 sm:space-y-14">
            {weddingPartyRows.map(({ roles, layout, nameColumns }) => (
              <div key={roles.join("-")} className={`grid gap-x-12 gap-y-10 ${rowLayouts[layout]}`}>
                {roles.flatMap((role) => {
                  const group = weddingParty.find((entry) => entry.role === role);
                  return group ? [<NameGroup key={role} {...group} nameColumns={nameColumns} />] : [];
                })}
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
