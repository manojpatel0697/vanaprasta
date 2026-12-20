import { ClosingBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { ENDEAVOUR, FLAME, HARMONY, PHILOSOPHY_SECTIONS, TOGETHER } from '@/content/philosophy';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Our founding philosophy | Vanaprastha',
  description: 'A modern village with an ancient soul: inspired by the spirit of Vrindavan, open to every faith and culture, and built on harmony with nature, with one another and with oneself.',
  path: '/philosophy', img: 'pond',
});

export default function PhilosophyPage() {
  return (
    <InnerPage
      path="/philosophy"
      eyebrow="Our founding philosophy" title="A modern village with an ancient soul"
      lead="Simple living. High thinking. Shared prosperity."
      img="pond" position="50% 60%" sections={PHILOSOPHY_SECTIONS}
    >
      <section className="band band-mist" id="vrindavan">
        <Split img="vrindavan" alt="Cows and peacocks beside a misty river at sunrise">
          <h2>Inspired by the spirit of Vrindavan</h2>
          <p>On the banks of the Yamuna, amid forests, cattle and the simplicity of village life, lay Vrindavan, a place celebrated in our cultural traditions for the harmony between people and nature.</p>
          <p>When little Balakrishna played his flute, the peacocks danced, the birds sang, the cows gathered and the flowers blossomed.</p>
          <p>Neighbours stood by one another, shared their joys and sorrows, and sought the wisdom of their elders. Life was about the well-being of all, and not only the prosperity of one.</p>
        </Split>
      </section>

      <section className="band band-sage" id="harmony">
        <div className="wrap">
          <div className="sec-head"><h2>Three principles of harmony</h2><p>We do not seek to recreate the geography of Vrindavan, but to rediscover its spirit through modern science, sustainable living, compassion and cooperation.</p></div>
          <InfoCards items={HARMONY} />
        </div>
      </section>

      <section className="band band-mist" id="endeavour">
        <div className="wrap">
          <div className="sec-head"><h2>Our endeavour</h2><p>Vrindavan lived together and stood together. We aspire to create a community that:</p></div>
          <ul className="togethers">{ENDEAVOUR.map((line) => <li key={line}>{line}</li>)}</ul>
          <InfoCards items={TOGETHER} />
          <p className="by">We want to preserve the wisdom of the past, create opportunities in the present and leave a meaningful inheritance for the future. <b>Trust is what we mean to earn and treasure.</b></p>
        </div>
      </section>

      <section className="band band-sage" id="flame">
        <Split flip img="flame" alt="A flame burning in a stone bowl in a village square at dusk">
          <h2>Many faiths. Many cultures. One humanity.</h2>
          <p>India’s enduring strength has always been its unity in diversity. We aspire to preserve and celebrate it, in a community that goes beyond the boundaries of religion, caste, creed, language and social standing.</p>
          <p>Everyone is free to practise their faith, or none, and to keep their cultural identity. We do not seek to bring everyone under one religion. We seek to bring everyone together under the shared values of humanity.</p>
        </Split>
        <div className="wrap flame">
          <h3 className="sub">An Eternal Flame at the heart of the village</h3>
          <p>Across civilisations, cultures and faiths, the eternal flame has stood for hope, wisdom, remembrance and the triumph of light over darkness. We propose to light one at the heart of Vanaprastha.</p>
          <InfoCards items={FLAME} />
          <p className="by">May it remind us of our responsibility to one another, to all living beings and to Mother Earth, and may its spirit stay alive long after we are gone. <b>Unity in diversity. Humanity above all.</b></p>
        </div>
      </section>
      <ClosingBand title="Come, be part of it" text="Leave your details and our team will contact you." href="/members#join" label="Join the interest list" />
    </InnerPage>
  );
}
