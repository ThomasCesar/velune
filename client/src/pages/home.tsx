import Logo from "@/components/logo";
import { useSession } from "@/lib/auth";
import useItems from "@/hooks/use-items";
import { ItemCard } from "@/components/item";
import useProfile from "@/hooks/use-profile";
import { useSheet } from "@/hooks/use-sheet";
import ItemSheet from "@/dialogs/item-sheet";
import { API_BASEURL_UPLOADS } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { OutfitCard } from "@/components/outfit";
import EmptyState from "@/components/empty-state";
import { useOutfits } from "@/hooks/use-outfits";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ProfileColorimetrySheet } from "@/dialogs/profile-sheet";

export default function HomePage() {

  // ### HOOK

  const sheet = useSheet();
  const items = useItems();
  const outfits = useOutfits();
  const session = useSession();
  const { profile } = useProfile();

  // ### COMPONENT

  return (

    <div className="flex flex-col gap-5">

      <Logo />

      <div className="space-y-5">

        {/* ---- TITLE */}

        <div className="flex items-center justify-between">
          <p className="text-2xl">Welcome back {session.data?.user.name} !</p>
        </div>

        {/* ---- YOUR COLORS */}

        {profile?.season && (

          <div className="flex gap-5 items-center p-5 bg-primary/10 dark:bg-foreground/10 rounded-2xl">
            <div className="flex flex-col gap-3 w-28">
              <img
                src={`${API_BASEURL_UPLOADS}profiles/${profile?.image}`}
                className="rounded-full w-full aspect-square object-cover object-top border-4"
                style={{ borderColor: profile.skinHex || '' }}
              />
            </div>
            <div className="space-y-1 flex-1">
              <p className="uppercase text-muted-foreground text-xs">Your color profile</p>
              <p className="text-lg" >{profile?.subSeason} {profile?.season}</p>
              <Button variant={"default"} size={"sm"} onClick={() => sheet.openSheet(<ProfileColorimetrySheet />)}>
                Your full profile<ArrowRight />
              </Button>
            </div>
          </div>

        )}

        {/* ---- OUTFITS */}

        {
          outfits.outfits.length > 0 &&
          <>
            <div className="flex justify-between items-center">
              <p className="text-xl">What to wear today ?</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <ArrowDown size={15} />
                <span >4°C</span>
                <span className="ml-1">/</span>
                <span>15°C</span>
              </div>

            </div>
            <div className="grid grid-cols-3 gap-4">
              {
                outfits.outfits
                  .sort((o1, o2) => new Date(o2.createdAt).getTime() - new Date(o1.createdAt).getTime())
                  .slice(0, 3)
                  .map(outfit => (
                    <OutfitCard
                      key={outfit.id}
                      outfit={outfit}
                      scrollview={false}
                    />
                  ))
              }
            </div>
          </>
        }

        {/* ---- WARDROBE */}
        {
          items.items.length > 0 &&
          <>
            <div className="flex justify-between items-center">
              <p className="text-xl">Last in your wardrobe</p>
              <p className="text-muted-foreground text-sm">{items.items.length} items</p>
            </div>
            <div className="grid grid-cols-3">
              {
                items.items
                  .sort((i1, i2) => new Date(i2.createdAt).getTime() - new Date(i1.createdAt).getTime())
                  .slice(0, 3)
                  .map(item => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      action={() => sheet.openSheet(<ItemSheet item={item} />)}
                    />
                  ))
              }
            </div>
          </>
        }

        {/* ---- GLOBAL PLACEHOLDER */}
        {
          !outfits.outfits.length && !items.items.length && (
            <EmptyState title="No items" message="You have no item in your wardrobe." />
          )
        }

      </div>
    </div>

  )
}