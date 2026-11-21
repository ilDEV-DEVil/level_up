import { COPY } from '../../content/copy';
import { PACKAGES } from '../../content/packages';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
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
          {PACKAGES.map((pkg) => (
            <Card
              key={pkg.id}
              title={pkg.workingName}
              description={pkg.tagline}
              variant={pkg.id === 'completo' ? 'featured' : 'default'}
              className={styles.card}
            >
              <div className={styles.packageContent}>
                <p className={styles.packageDescription}>{pkg.description}</p>

                <div className={styles.features}>
                  <h4>Caratteristiche:</h4>
                  <ul>
                    {pkg.features.map((feature, index) => (
                      <li key={index} className={styles.feature}>
                        <span>{feature.label}</span>
                        {feature.status === 'tbd' && (
                          <Badge label="Da confermare" type="tbd" />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {pkg.note && (
                  <p className={styles.note}>{pkg.note}</p>
                )}
              </div>

              <div slot="footer" className={styles.footer}>
                <div className={styles.price}>{pkg.price}</div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
