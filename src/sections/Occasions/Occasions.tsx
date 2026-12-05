import { COPY } from '../../content/copy';
import { OCCASIONS } from '../../content/occasions';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Card from '../../components/Card/Card';
import styles from './Occasions.module.scss';

export default function Occasions() {
  return (
    <section className={styles.section}>
      <Container>
        <SectionHeading
          title={COPY.occasionsTitle}
          subtitle={COPY.occasionsDescription}
        />

        <div className={styles.grid}>
          {OCCASIONS.map((occasion) => (
            <Card
              key={occasion.id}
              title={occasion.label}
              image={occasion.image}
              imageAlt={occasion.label}
              variant={occasion.image ? 'accent' : 'default'}
              className={styles.card}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
