import { COPY } from '../../content/copy';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './WhatIsLevelUp.module.scss';

export default function WhatIsLevelUp() {
  return (
    <section id="cos-e" className={styles.section}>
      <Container>
        <SectionHeading
          title={COPY.whatIsTitle}
          subtitle={COPY.whatIsDescription}
        />
      </Container>
    </section>
  );
}
