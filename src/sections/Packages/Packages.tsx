import { COPY } from '../../content/copy';
import { PACKAGES, PACKAGE_COMPARISON } from '../../content/packages';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Card from '../../components/Card/Card';
import styles from './Packages.module.scss';

export default function Packages() {
  return (
    <section id="pacchetti" className={styles.section}>
      <Container>
        <SectionHeading
          title={COPY.packagesTitle}
          subtitle={COPY.packagesDescription}
        />

        <div className={styles.grid}>
          {PACKAGES.map((pkg, pkgIndex) => (
            <Card
              key={pkg.id}
              title={pkg.workingName}
              description={pkg.tagline}
              variant={pkg.id === 'completo' ? 'featured' : 'default'}
              className={styles.card}
              footer={<div className={styles.price}>{pkg.price}</div>}
            >
              <ul className={styles.compareList}>
                {PACKAGE_COMPARISON.map((row) => {
                  const cell = row.values[pkgIndex];
                  return (
                    <li key={row.label} className={styles.compareRow}>
                      <span className={styles.compareLabel}>{row.label}</span>
                      <span
                        className={`${styles.compareValue} ${
                          cell.status === 'tbd' ? styles.tbd : ''
                        }`}
                      >
                        {cell.value}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          ))}
        </div>

        <p className={styles.caption}>
          Nomi dei pacchetti e prezzi sono indicativi, in attesa di conferma definitiva.
        </p>
      </Container>
    </section>
  );
}
