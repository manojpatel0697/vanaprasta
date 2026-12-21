import { ClosingBand, FactBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { PhotoCards } from '@/components/site/PhotoCards';
import { VideoTours } from '@/components/site/VideoTours';
import { KALARI_FACTS, KALARI_FILMS, KALARI_PRACTICE, KALARI_SECTIONS, KALARI_VALUES, KALARI_WELLNESS } from '@/content/kalari';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Kalari Training & Wellness Centre | Vanaprastha',
  description: 'Awaken the warrior within. A proposed two-acre Kalaripayattu training and wellness centre at Vanaprastha, with Siddha treatment and Kalari massage, for every age from seven to seventy.',
  path: '/kalari', img: 'kalari-hall',
});

export default function KalariPage() {
  return (
    <InnerPage
      path="/kalari"
      eyebrow="Proposed, at the planning stage" title="Awaken the Warrior Within"
      lead="A two-acre Kalari Training and Wellness Centre, celebrating India’s timeless heritage of Kalaripayattu, for every age."
      img="kalari-hall" position="50% 45%" sections={KALARI_SECTIONS}
      actions={<a className="btn btn-primary" href="#films">Watch the films</a>}
    >
      <FactBand facts={KALARI_FACTS} />

      <section className="band band-mist" id="warrior">
        <Split img="kalari-all-ages" alt="A grandmother, a grandfather and two young adults practising low Kalari stances together">
          <h2>The warrior within</h2>
          <p>Inspired by the ancient traditions of Agastyam Kalari, we envision a dedicated two-acre Kalari Training and Wellness Centre within Vanaprastha.</p>
          <p>The true spirit of a warrior lies not in conquering others, but in conquering one’s own fears, weaknesses and limitations. We want our children to grow up not only learning to defend themselves, but learning to face life’s adversities with courage, composure and dignity.</p>
        </Split>
        <div className="wrap below"><InfoCards items={KALARI_VALUES} /></div>
      </section>

      <section className="band band-sage" id="practice">
        <div className="wrap">
          <div className="sec-head"><h2>The practice</h2><p>Kalaripayattu is one of the world’s oldest living martial arts. Sword and shield forms would be shown only as supervised adult demonstrations.</p></div>
          <PhotoCards items={KALARI_PRACTICE} />
        </div>
      </section>

      <section className="band band-mist" id="any-age">
        <Split flip img="kalari-young" alt="Children and teenagers listening to their Kalari teacher">
          <h2>Whether you are seven or seventy</h2>
          <p>Age is never a barrier to learning, and it is never too late to discover the warrior within. Each person can learn at their own pace, in line with their physical abilities, comfort and aspirations, under proper guidance.</p>
          <p>It is not about competing with others, but about becoming a better version of yourself. Physical fitness is a natural by-product of a deeper journey towards mental and emotional well-being.</p>
        </Split>
      </section>

      <section className="band band-sage" id="wellness">
        <div className="wrap">
          <div className="sec-head"><h2>Siddha treatment and Kalari massage</h2><p>Part of the Kalari Village. Complementary care, not a medical cure, and not a substitute for medical advice or care.</p></div>
          <PhotoCards items={KALARI_WELLNESS} />
          <p className="by">We hope to nurture a culture of lifelong health and mindful living among the residents of Vanaprastha, and to share this ancient Indian wisdom with the world beyond our community.</p>
        </div>
      </section>

      <section className="band band-ink" id="films">
        <div className="wrap">
          <div className="sec-head"><h2>Kalari in motion</h2><p>Two short films about the idea. They do not show a finished centre.</p></div>
          <VideoTours items={KALARI_FILMS} sound />
          <p className="by">A strong body. A disciplined mind. A fearless yet compassionate spirit. We may not stop ourselves growing older, but we can grow stronger, wiser and healthier with every passing year. <b>For the greatest victory is learning to master oneself.</b></p>
        </div>
      </section>
      <ClosingBand title="Begin the journey" text="Join the interest list to hear first as the Kalari centre takes shape." href="/members#join" label="Join the interest list" />
    </InnerPage>
  );
}
