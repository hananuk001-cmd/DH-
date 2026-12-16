import { DhMark } from "@/components/brand/dh-mark";
import { cn } from "@/lib/utils";

type Tone = "mist" | "ink" | "graphite";

const tones: Record<
  Tone,
  { surface: string; frame: string; glow: string; mark: string }
> = {
  mist: {
    surface: "bg-mist text-ink",
    frame: "border-ink/10",
    glow: "bg-[radial-gradient(120%_100%_at_78%_0%,rgba(255,255,255,0.85),transparent_58%)]",
    mark: "text-ink/10",
  },
  ink: {
    surface: "bg-ink text-chalk",
    frame: "border-chalk/15",
    glow: "bg-[radial-gradient(120%_100%_at_78%_0%,rgba(255,255,255,0.08),transparent_58%)]",
    mark: "text-chalk/15",
  },
  graphite: {
    surface: "bg-graphite text-chalk",
    frame: "border-chalk/20",
    glow: "bg-[radial-gradient(120%_100%_at_78%_0%,rgba(255,255,255,0.12),transparent_58%)]",
    mark: "text-chalk/15",
  },
};

/**
 * An art-directed editorial plate used until campaign photography is supplied.
 * It intentionally reads as a designed brand artefact, not a broken image.
 */
export function CampaignPlate({
  className,
  index = "01",
  label = "The first chapter",
  title = "Desire, in harmony.",
  tone = "mist",
  titleClassName,
}: {
  className?: string;
  index?: string;
  label?: string;
  title?: string;
  tone?: Tone;
  titleClassName?: string;
}) {
  const palette = tones[tone];

  return (
    <div
      className={cn(
        "grain relative overflow-hidden",
        palette.surface,
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className={cn("absolute inset-0", palette.glow)} />
        <DhMark
          className={cn(
            "absolute top-1/2 -right-[34%] h-[112%] w-[150%] -translate-y-1/2",
            palette.mark,
          )}
        />
        <div
          className={cn(
            "absolute inset-4 border sm:inset-6",
            palette.frame,
          )}
        />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <span className="eyebrow opacity-80">DH / Campaign {index}</span>
          <span className="eyebrow hidden opacity-50 sm:block">Est. 2026</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3 opacity-60">{label}</p>
            <p
              className={cn(
                "font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.06] font-light italic",
                titleClassName,
              )}
            >
              {title}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="font-display text-5xl leading-none font-light opacity-30"
          >
            {index}
          </span>
        </div>
      </div>
    </div>
  );
}
