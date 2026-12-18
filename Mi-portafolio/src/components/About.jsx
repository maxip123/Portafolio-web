import useT from '../i18n/useT';
import aboutImg from '../assets/73fe4d21-0aad-4e55-b46a-e2c3da0bc70d.jpg';

export default function About() {
  const { t } = useT();
  const [lead, ...rest] = t.about.paragraphs;
  return (
    <section id="sobre-mi" className="about wrap" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title" data-reveal="title"><span>{t.about.title}</span></h2>
      <div className="about-grid">
        <div className="about-copy" data-reveal="fade">
          <p className="about-lead">{lead}</p>
          {rest.map((p) => <p key={p}>{p}</p>)}
        </div>
        <figure className="about-figure" data-reveal="photo">
          <img src={aboutImg} alt={t.about.photo} />
          <figcaption>{t.about.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
