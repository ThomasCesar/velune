import EmptyState from "./empty-state";
import { SEASONS } from "@/config/seasons";
import useProfile from "@/hooks/use-profile";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import { type Color } from "@/lib/colorimetry";
import { Contrast, Dot, Squircle, Sun, Thermometer, type LucideIcon } from "lucide-react";
/**
 * -----------------------------------------------------------------
 * Recuring title styles
 */
function SmallTitle({ text }: { text: string }) {
  return (
    <p className="text-xs uppercase tracking-widest text-foreground">{text}</p>
  );
}
/**
 * -----------------------------------------------------------------
 * Component
 */
function ColorsGrid({ colors }: { colors: Color[] }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {colors.map((color, idx) => <IconWithLabel key={idx} label={color.name} color={color.hex} />)}
    </div>
  );
}
/**
 * -----------------------------------------------------------------
 * dfgdfg dfdf
 */
function IconWithLabel({ Icon, label, value, color }: { Icon?: LucideIcon, label: string | null, value?: string | null, color?: string | null }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {Icon && <Icon className="stroke-foreground/40" size={25} />}
      {color && <Squircle className="" style={{ fill: color, stroke: color }} />}
      {value && <p className="text-xs font-medium text-foreground uppercase">{value}</p>}
      <p className="text-xs text-muted-foreground text-center">{label}</p>
    </div>
  )
}
/**
 * -----------------------------------------------------------
 * Component that displays profile infos ( colorimetry )
 * and an option to do it again
 */
export function ProfileColorimetry() {

  // ### HOOKS

  const { profile } = useProfile();
  const skinHex = profile?.skinHex || null;

  // ### EMPTY STATE

  if (!profile) {
    return <EmptyState title="No profile" message="No profile information." />
  }

  // ### COMPONENT

  return (
    <div className="space-y-8">
      {/* --- */}
      {
        profile?.image &&
        <img
          src={`${API_BASEURL_UPLOADS}profiles/${profile.image}`}
          alt="Your uploaded photo"
          className="h-[20vh] aspect-square mx-auto rounded-full object-cover object-top shadow-2xl/15"
        />
      }
      {/* --- */}
      <div className="space-y-2">
        <SmallTitle text="Your Season" />
        <p className="mt-1 text-3xl font-bold">{profile?.subSeason} {profile?.season}</p>
        {profile.season && <p className="text-sm text-muted-foreground">{SEASONS[profile.season].description}</p>}
      </div>
      {/* --- */}
      <div className="space-y-2">
        <SmallTitle text="Your Skin" />
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Your skin', value: skinHex, color: skinHex },
            { Icon: Thermometer, label: "Undertone", value: profile.undertone },
            { Icon: Sun, label: "Depth", value: profile.lightness },
            { Icon: Contrast, label: "Contrast", value: profile.contrast },
          ].map((oneBox, idx) => <IconWithLabel key={idx} {...oneBox} />)}
        </div>
        <div className="space-y-0">
          {profile.season && SEASONS[profile.season].characteristics.map(c => <p key={c} className="flex items-center text-xs text-muted-foreground"><Dot className="stroke-foreground/40" />{c}</p>)}
        </div>
      </div>
      {/* --- */}
      {
        profile.season &&
        (
          <>
            <div className="space-y-2">
              <SmallTitle text="Your Best Colors" />
              <ColorsGrid colors={SEASONS[profile.season].bestColors} />
            </div>
            <div className="space-y-2">
              <SmallTitle text="Your Neutrals" />
              <ColorsGrid colors={SEASONS[profile.season].neutrals} />
            </div>
            <div className="space-y-2">
              <SmallTitle text="Colors to Avoid" />
              <ColorsGrid colors={SEASONS[profile.season].avoidColors} />
            </div>
          </>
        )
      }
    </div >
  )
}