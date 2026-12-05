import { useNavigate } from "react-router";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { useSettings, type Track } from "@/store/settingsStore";
import { useEffect } from "react";

/** Python | DSA: each track has its own roadmap and progress (XP, streak and badges are shared). */
export function TrackSwitch({ value, dsaLocked }: { value: Track; dsaLocked?: boolean }) {
  const navigate = useNavigate();
  const setTrack = useSettings((s) => s.setTrack);
  // Remember the track being viewed so "Learn" in the nav comes back to it.
  useEffect(() => setTrack(value), [value, setTrack]);

  return (
    <Segmented<Track>
      value={value}
      label="Learning track"
      layoutId="track-switch"
      onChange={(t) => {
        setTrack(t);
        navigate(t === "dsa" ? "/dsa" : "/learn");
      }}
      options={[
        {
          value: "python",
          label: (
            <span className="inline-flex items-center gap-1.5">
              <Icon name="code" size={15} /> Python
            </span>
          ),
        },
        {
          value: "dsa",
          label: (
            <span className="inline-flex items-center gap-1.5">
              <Icon name={dsaLocked ? "lock" : "route"} size={15} /> DSA
            </span>
          ),
        },
      ]}
    />
  );
}
