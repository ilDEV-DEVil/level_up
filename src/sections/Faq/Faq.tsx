import { COPY } from '../../content/copy';
import { FAQ } from '../../content/faq';
import Container from '../../components/Container/Container';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Accordion from '../../components/Accordion/Accordion';
import styles from './Faq.module.scss';

export default function Faq() {
  const accordionItems = FAQ.map((item) => ({
    id: item.id,
    title: item.question,
    content: item.answer,
  }));

  return (
    <section id="faq" className={styles.section}>
      <Container>
        <SectionHeading title={COPY.faqTitle} />

        <div className={styles.accordion}>
          <Accordion items={accordionItems} />
        </div>
      </Container>
    </section>
  );
}
