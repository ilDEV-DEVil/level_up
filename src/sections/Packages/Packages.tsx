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
              variant={pkg.id === 'completo' ? 'accent' : 'default'}
              neutralTitleBackground={pkg.id !== 'completo'}
              className={styles.card}
              footer={
                <div
                  className={`${styles.price} ${
                    pkg.id === 'completo' ? styles.priceOnAccent : ''
                  }`}
                >
                  {pkg.price}
                </div>
              }
            >
              <ul className={styles.compareList}>
                {PACKAGE_COMPARISON.map((row) => {
                  const cell = row.values[pkgIndex];
                  return (
                    <li
                      key={row.label}
                      className={`${styles.compareRow} ${
                        pkg.id === 'completo' ? styles.rowOnAccent : ''
                      }`}
                    >
                      <span
                        className={`${styles.compareLabel} ${
                          pkg.id === 'completo' ? styles.labelOnAccent : ''
                        }`}
                      >
                        {row.label}
                      </span>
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
        </p>
      </Container>
    </section>
  );
}
