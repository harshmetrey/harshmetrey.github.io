import { Component, type ReactNode } from 'react';
import { Carousel } from 'universal-headless-carousel/web';

const slides = [
  { title: 'Drop-in component', body: 'Pass items, get arrows, dots, looping and autoplay.', tone: 'a' },
  { title: 'Headless hooks', body: 'useWebCarousel returns props: your markup, your styles.', tone: 'b' },
  { title: 'Native physics', body: 'The same API drives FlatList snapping on iOS and Android.', tone: 'c' },
  { title: 'Accessible', body: 'Arrow-key navigation and screen-reader roles out of the box.', tone: 'd' },
];

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p className="demo-fallback">The live demo couldn't load here. Try it from the npm page.</p> : this.props.children;
  }
}

/** Live demo rendered by the actual published package. */
export function CarouselDemo() {
  return (
    <Boundary>
      <div className="demo" aria-label="Live demo of universal-headless-carousel">
        <Carousel
          cardWidth={280}
          cardHeight={168}
          loop
          autoplay={0}
          showArrows
          showDots
          prevArrow={<span className="demo-arrow" aria-hidden="true">‹</span>}
          nextArrow={<span className="demo-arrow" aria-hidden="true">›</span>}
          customDot={(_, isActive) => <span className={isActive ? 'demo-dot is-active' : 'demo-dot'} />}
          items={slides.map((s) => (
            <article key={s.title} className={`demo-slide tone-${s.tone}`}>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </article>
          ))}
        />
        <p className="demo-caption">This carousel is the package itself, installed from npm. Drag, swipe or use the arrows.</p>
      </div>
    </Boundary>
  );
}
