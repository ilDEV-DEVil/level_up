import { COPY } from '../../content/copy';
import { HOW_IT_WORKS } from '../../content/howItWorks';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './HowItWorks.module.scss';

export default function HowItWorks() {
  return (
    <section id="come-funziona" className={styles.section}>
      <Container>
        <SectionHeading
          title={COPY.howItWorksTitle}
          subtitle={COPY.howItWorksDescription}
        />

        <div className={styles.steps}>
          {HOW_IT_WORKS.map((step, index) => (
            <div key={step.id} className={styles.step}>
              <div className={styles.number}>{step.order}</div>
              <div className={styles.content}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < HOW_IT_WORKS.length - 1 && (
                <div className={styles.divider} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
