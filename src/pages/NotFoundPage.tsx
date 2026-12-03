import { Seo } from '../lib/seo';
import { Button } from '../components/ui/Buttons';
import { RoomFrame } from '../components/ui/Room';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Room not found | HekayaHaus" description="This room doesn’t exist." noindex />
      <section className="not-found" data-floor="404" data-floor-label="Not found">
        <div className="container not-found-inner">
          <p className="scene">INT. HAUS — FLOOR 404 — EMPTY ROOM</p>
          <h1 className="h1">
            This room hasn’t been <em>built yet.</em>
          </h1>
          <RoomFrame ratio="cinema" words={<span className="projected">404</span>} trace heading="INT. HAUS — EMPTY, UNLIT" />
          <div className="row-actions">
            <Button to="/">Back to the tower</Button>
            <Button to="/portfolio" variant="ghost">
              See the work
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
