import { useState } from "react";
import Header from "@/components/header";
import useAlert from "@/hooks/use-alert";
import useItems from "@/hooks/use-items";
import { useSheet } from "@/hooks/use-sheet";
import useProfile from "@/hooks/use-profile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteAccountData } from "@/lib/users";
import { useOutfits } from "@/hooks/use-outfits";
import { Link, useNavigate } from "react-router";
import { signOut, useSession } from "@/lib/auth";
import { CardContent } from "@/components/ui/card";
import UpdateButton from "@/components/update-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Block, BlockContent } from "@/components/block";
import { API_BASEURL, API_BASEURL_UPLOADS } from "@/lib/api";
import { ProfileColorimetrySheet } from "@/dialogs/profile-sheet";
import { ArrowRight, Loader, LogOut, SquarePen } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
/**
 * -----------------------------------------------------------
 * The full account page
 */
export default function AccountPage() {

  // ### STATES

  const [isLoading, setIsLoading] = useState(false);

  // ### HOOKS

  const session = useSession();
  const navigate = useNavigate();
  const profile = useProfile();
  const items = useItems();
  const outfits = useOutfits();
  const sheet = useSheet();
  const alert = useAlert();

  // ### HANDLERS

  const handleDeleteMyData = async () => {
    setIsLoading(true);
    const result = await deleteAccountData();
    setIsLoading(false);
    if (result.success) {
      profile.set(null);
      items.dispatch({ action: "LOAD", items: [] })
      outfits.dispatch({ action: "LOAD", outfits: [] })
    }
    else {
      alert.setAlert(result.error);
    }
  }
  const handleLogout = async () => {
    setIsLoading(true);
    await signOut();
    navigate('/sign-in');
  }

  // ### COMPONENT

  return (
    <div className="space-y-5">
      <Header text="Account" />
      <div className="space-y-5 pb-5">

        {/* ________________ ACCOUNT INFOS  */}

        <Block className="bg-primary/10 dark:bg-primary/20">
          <BlockContent>
            <div className="flex gap-3 items-center min-w-0 ">
              <Avatar size="lg">
                {
                  profile.profile && profile.profile?.image &&
                  <AvatarImage src={`${API_BASEURL_UPLOADS}profiles/${profile.profile?.image}`} />
                }
                <AvatarFallback>{session.data?.user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="space-y-1 flex-1 overflow-hidden">
                <p className="flex items-center gap-1">
                  <span className="text-nowrap">{session.data?.user.name}</span>
                  <Badge variant={"outline"} className="uppercase" >Pro +</Badge>
                </p>
                <p className="text-muted-foreground w-full overflow-hidden text-ellipsis text-nowrap">{session.data?.user.email}</p>
                <p className="text-muted-foreground text-xs">Here since {session.data?.user.createdAt.toLocaleDateString()}</p>
              </div>
            </div>
          </BlockContent>
        </Block>

        {/* ________________ PROFILE INFOS /COLORIMETRY  */}

        <Block>
          {
            profile.profile ?
              <>
                <BlockContent>
                  <div className="space-y-1">
                    <p>About you</p>
                    {
                      profile.profile?.birthYear ?
                        <p className="text-muted-foreground">
                          {[
                            profile.profile.gender,
                            profile.profile.birthYear ? `born ${profile.profile.birthYear}` : null,
                            profile.profile.height ? `${profile.profile.height} cm` : null,
                            profile.profile.weight ? `${profile.profile.weight} Kg` : null
                          ].filter(v => v).join(', ')}
                        </p> :
                        <p className="text-muted-foreground">You have not filled your infos yet.</p>
                    }
                  </div>
                  <Link to={`/onboarding?stage=infos`}>
                    <Button variant={"outline"}>
                      Edit
                      <SquarePen />
                    </Button>
                  </Link>
                </BlockContent>
                <BlockContent>
                  <div className="space-y-1">
                    <p>Your color profile</p>
                    <div className="flex items-center gap-1">
                      {
                        profile.profile?.season ?
                          <>
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: profile.profile?.skinHex || '#000000' }} />
                            <p className="text-muted-foreground">{profile.profile.subSeason} {profile.profile.season}</p>
                          </> :
                          <p className="text-muted-foreground">You have not done your profile yet.</p>
                      }
                    </div>
                  </div>
                  <Button variant={"outline"} size={"sm"} onClick={() => sheet.openSheet(<ProfileColorimetrySheet />)} >
                    View <ArrowRight />
                  </Button>
                </BlockContent>
              </> :
              <BlockContent>
                <div className="space-y-1">
                  <p>Onboarding</p>
                  <p className="text-muted-foreground">Tell us a little about you !</p>
                </div>
                <Link to={'/onboarding'}>
                  <Button variant={"outline"} >
                    Go! <ArrowRight />
                  </Button>
                </Link>
              </BlockContent>
          }
        </Block>

        {/* ________________ LOG OUT, DELETE ACCOUNT  */}
        <Block>
          <BlockContent>
            <div className="space-y-1">
              <p>Dark mode</p>
              <p className="text-muted-foreground">What do you prefer ?</p>
            </div>
            <ThemeToggle />
          </BlockContent>
          <BlockContent>
            <div className="space-y-1">
              <p>Log out</p>
              <p className="text-muted-foreground">Log out from this shit.</p>
            </div>
            <Button variant={"outline"} onClick={handleLogout}>
              {
                isLoading ?
                  <Loader className="animate-spin" /> :
                  <>Log out<LogOut /></>
              }
            </Button>
          </BlockContent>
        </Block>

        {/* ________________ UPDATE APP */}

        <Block>
          <BlockContent>
            <div className="space-y-1">
              <p>Update the app</p>
              <p className="text-muted-foreground">Update the app, get the last version.</p>
            </div>
            <UpdateButton />
          </BlockContent>
        </Block>


        {/* ________________ DELETE ACCOUNT  */}

        <Block>
          <BlockContent>
            <div className="space-y-1">
              <p>Delete your account</p>
              <p className="text-muted-foreground">Delete it and fuck off.</p>
            </div>
            <Button variant={"destructive"} onClick={handleDeleteMyData} disabled={isLoading} >
              DELETE MY DATA
            </Button>
          </BlockContent>
        </Block>

        {/* ________________ OTHER */}

        <Block>
          <CardContent>
            <p className="mb-5">Config</p>
            <div className="space-y-1">
              {
                [
                  ['MODE', import.meta.env.MODE],
                  ['PROD', import.meta.env.PROD ? 'oui' : 'non'],
                  ['DEV', import.meta.env.DEV ? 'oui' : 'non'],
                  ['BASE_URL', import.meta.env.BASE_URL],
                  ['BASE_URL_API', API_BASEURL],
                ].map(infos => (
                  <p
                    key={infos[0]}
                    className="text-right text-muted-foreground text-xs flex justify-between border-b"
                  >
                    <span>{infos[0]}</span>
                    <span>{infos[1]}</span>
                  </p>
                ))
              }
            </div>
          </CardContent>
        </Block>

      </div>
    </div>
  );
}