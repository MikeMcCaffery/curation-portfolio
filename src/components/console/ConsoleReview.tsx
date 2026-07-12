import { useState } from 'react';
import {
  rainOnMinetta,
  rainOnMinettaProposals,
  blueHourCorners,
  blueHourCornersProposals,
  pipelineAwaitingReview,
  pipelineIdle,
  type Playlist,
  type CycleProposals,
} from '../../data/console';
import ConsoleHeader, { type ReviewPhase } from './ConsoleHeader';
import PipelineStrip from './PipelineStrip';
import ReviewGateBanner from './ReviewGateBanner';
import PlaylistHeader from './PlaylistHeader';
import TrackList from './TrackList';
import VibePanel from './VibePanel';
import ProposalCards from './ProposalCards';
import GateActions from './GateActions';
import EmptyState from './EmptyState';

type Scenario = 'exceptions' | 'clean' | 'empty';

const scenarios: Record<Scenario, { playlist: Playlist | null; proposals: CycleProposals | null; label: string }> = {
  exceptions: { playlist: rainOnMinetta, proposals: rainOnMinettaProposals, label: 'Cycle 7 · exceptions' },
  clean: { playlist: blueHourCorners, proposals: blueHourCornersProposals, label: 'Cycle 8 · clean' },
  empty: { playlist: null, proposals: null, label: 'No cycle' },
};

const publishingChip: Record<ReviewPhase, 'gated' | 'staged' | 'done' | 'pending'> = {
  'awaiting-review': 'gated',
  staged: 'staged',
  published: 'done',
  recuration: 'pending',
  rejected: 'pending',
};

export default function ConsoleReview() {
  const [scenario, setScenario] = useState<Scenario>('exceptions');
  const [phase, setPhase] = useState<ReviewPhase>('awaiting-review');
  const [titleApproved, setTitleApproved] = useState(false);
  const [thumbApproved, setThumbApproved] = useState(false);

  const { playlist, proposals } = scenarios[scenario];
  const exceptionCount = playlist ? playlist.tracks.filter((t) => t.flags.length > 0).length : 0;
  const closed = phase === 'recuration' || phase === 'rejected';

  function resetTo(next: Scenario) {
    setScenario(next);
    setPhase('awaiting-review');
    setTitleApproved(false);
    setThumbApproved(false);
  }

  return (
    <div className="not-prose font-sans">
      <div
        className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500"
        role="tablist"
        aria-label="Demo scenarios"
      >
        <span className="mr-1 tracking-wide uppercase text-[10px]">Demo</span>
        {(Object.keys(scenarios) as Scenario[]).map((key) => (
          <button
            key={key}
            role="tab"
            aria-selected={scenario === key}
            onClick={() => resetTo(key)}
            className={`rounded-full border px-2.5 py-1 transition-colors ${
              scenario === key
                ? 'border-zinc-500 text-zinc-200 light:border-zinc-400 light:text-zinc-800'
                : 'border-zinc-800 text-zinc-500 hover:text-zinc-300 light:border-zinc-300 light:hover:text-zinc-700'
            }`}
          >
            {scenarios[key].label}
          </button>
        ))}
        <button
          onClick={() => resetTo(scenario)}
          className="ml-auto text-zinc-500 hover:text-zinc-300 light:hover:text-zinc-700"
        >
          Reset ⟲
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl light:border-zinc-200 light:bg-white light:text-zinc-900 light:shadow-lg">
        <ConsoleHeader cycle={playlist?.cycle ?? null} phase={phase} />

        {playlist === null ? (
          <>
            <PipelineStrip stages={pipelineIdle} />
            <div className="pb-5">
              <EmptyState />
            </div>
          </>
        ) : (
          <>
            <PipelineStrip stages={pipelineAwaitingReview} publishingStatus={publishingChip[phase]} />
            <ReviewGateBanner phase={phase} exceptionCount={exceptionCount} />

            <div className={`grid gap-4 p-5 md:grid-cols-[minmax(0,1fr)_240px] ${closed ? 'opacity-40' : ''}`}>
              <div className="min-w-0 space-y-4">
                <section className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 light:border-zinc-200 light:bg-zinc-50">
                  <PlaylistHeader playlist={playlist} />
                  <TrackList tracks={playlist.tracks} />
                </section>
                {proposals && (
                  <ProposalCards
                    proposals={proposals}
                    titleApproved={titleApproved || phase !== 'awaiting-review'}
                    thumbApproved={thumbApproved || phase !== 'awaiting-review'}
                    onApproveTitle={() => setTitleApproved(true)}
                    onApproveThumb={() => setThumbApproved(true)}
                    locked={phase !== 'awaiting-review'}
                  />
                )}
              </div>
              <VibePanel playlist={playlist} />
            </div>

            <GateActions
              phase={phase}
              canApprove={titleApproved && thumbApproved}
              onApprove={() => setPhase('staged')}
              onPublish={() => setPhase('published')}
              onUnstage={() => setPhase('awaiting-review')}
              onRecurate={() => setPhase('recuration')}
              onReject={() => setPhase('rejected')}
              onReset={() => resetTo(scenario)}
            />
          </>
        )}
      </div>
    </div>
  );
}
