import Logo from "@/components/logo";
import { cn, wait } from "@/lib/utils";
import useAlert from "@/hooks/use-alert";
import { useMemo, useState } from "react";
import { updateProfile } from "@/lib/users";
import useProfile from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import { Selector } from "@/components/selector";
import { Table, TableBody } from "@/components/ui/table";
import { ProfileColorimetry } from "@/components/profile";
import type { ProfileGender } from "@customTypes/profiles";
import TableDetailRow from "@/components/table-detail-row";
import { UploadImageZone } from "@/components/upload-zone";
import { getColorimetryFromPhoto } from "@/lib/colorimetry";
import { AnalysisLoader } from "@/components/analysis-loader";
import { ArrowRight, Bot, CheckCheckIcon, Loader, Mars, Minus, Plus, Venus, type LucideIcon } from "lucide-react";
/**
 * -----------------------------------------------------------------
 * All the stages/steps for the onboarding process
 */
const allStages = ["welcome", "infos", "upload", "analyzing", "results"] as const;
export type OnboardingStage = typeof allStages[number];
/**
 * -----------------------------------------------------------------
 * Recurring "skip" button
 */
function SkipButton() {
  return (
    <Link to="/">
      <Button className="w-full opacity-65" variant={"ghost"} size={"sm"}>
        Skip all
      </Button>
    </Link>
  )
}
/**
 * -----------------------------------------------------------------
 * Indicator Dots for the onboarding process
 */
function StageIndicator({ stage }: { stage: OnboardingStage }) {
  return (
    <div className="flex gap-4 items-center mx-auto py-2">
      {allStages.filter(s => s !== 'analyzing').map((s: OnboardingStage) => <span key={s} className={(s === stage ? `w-5 h-2 rounded-full bg-primary` : `w-2 h-2 rounded-full bg-foreground/30`)} />)}
    </div>
  )
}
/**
 * ---------------------------------------------------------------------
 * Plus / minus buttons to set a value
 */
function SetNumberRow({ value, min, max, unit, onChange }: { value: number, min: number, max: number, unit: string, onChange: React.Dispatch<React.SetStateAction<number>> }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Button variant={"outline"} size={"icon"} onClick={() => onChange(value - 1)} disabled={value <= min}><Minus /></Button>
      <span className="w-18 text-center">{value} {unit}</span>
      <Button variant={"outline"} size={"icon"} onClick={() => onChange(value + 1)} disabled={value >= max} ><Plus /></Button>
    </div>
  )
}
/**
 * -----------------------------------------------------------------
 * Main component
 */
export default function Onboarding({ onlyStage }: { onlyStage?: OnboardingStage }) {

  // ### HOOKS

  const profile = useProfile();
  const alert = useAlert();
  const navigate = useNavigate();

  // ### STATES

  const [stage, setStage] = useState<OnboardingStage>(onlyStage ?? "welcome");
  const [gender, setGender] = useState<ProfileGender>(profile.profile?.gender || 'Male');
  const [birthYear, setBirthYear] = useState<number>(profile.profile?.birthYear || 1992);
  const [height, setHeight] = useState<number>(profile.profile?.height || 176);
  const [weight, setWeight] = useState<number>(profile.profile?.weight || 68);
  const [isLoading, setIsLoading] = useState(false);

  // ### COMPUTE THE YEAR RANGE

  const birthYearRange = useMemo(() => {
    const goBackHowManyYears = 50;
    const birthYearRange = Array.from(
      { length: goBackHowManyYears + 1 },
      (_, i) => (String)(((new Date()).getFullYear() - goBackHowManyYears) + i)
    )
    return Object.fromEntries(
      birthYearRange.map((_, i) => [birthYearRange[i], birthYearRange[i]])
    );
  }, []);

  // ### GENDERS SELECTABLES

  const gendersOptions: {
    icon: LucideIcon,
    gender: ProfileGender,
    label: string
  }[] = [
      { icon: Mars, gender: 'Male', label: 'A man' },
      { icon: Venus, gender: 'Female', label: 'A woman' },
      { icon: Bot, gender: 'Robot', label: 'Other ?' }
    ];



  // ### HANDLERS

  const handleSaveInfos = async () => {
    setIsLoading(true);
    const result = await updateProfile({ birthYear, gender, weight, height });
    if (!result.success) {
      alert.setAlert(result.error);
    }
    else {
      profile.set(result.data);
      if (onlyStage) {
        navigate('/account');
      }
      else {
        setStage("upload");
      }
    }
  }
  const handleImageUpload = async (file: File) => {
    const fileUrl = URL.createObjectURL(file);
    setStage("analyzing");
    await wait();
    const profileColorimtery = await getColorimetryFromPhoto(fileUrl);
    const result = await updateProfile({ ...{ image: file }, ...profileColorimtery });
    if (!result.success) {
      alert.setAlert(result.error);
    }
    else {
      await wait();
      profile.set(result.data);
      setStage("results");
    }
  };
  const handleGoToNextStep = () => {
    if (stage === "welcome") {
      setStage("infos")
    }
    else if (stage === 'infos') {
      handleSaveInfos()
    }
    else {
      setStage("upload")
    }
  }

  // ### COMPONENT

  return (
    <div className="flex flex-col justify-between h-full p-5">

      {/* ________________________ TOP ________________________ */}

      <div className="flex flex-col gap-10 justify-start flex-1 overflow-auto">

        {!onlyStage && <Logo />}

        {stage === "welcome" && (
          <>
            <img
              src="/fashion-1.jpg"
              alt="Image"
              className="rounded-md object-cover object-top h-[40vh]"
            />
            <p className="text-2xl text-balance">Welcome to Velune !</p>
            <p className="text-muted-foreground text-balance">Let's find your colors and perfect style. Enjoy !</p>
          </>
        )}

        {stage === "infos" && (
          <>
            <p className="text-2xl text-balance">Tell us a little about you !</p>
            <div className="space-y-3">
              <p className="">What exactly are you :</p>
              <div className="grid grid-cols-3 gap-3">
                {gendersOptions.map(option => (
                  <div
                    key={option.gender}
                    className={cn("border-3 rounded-md py-8", (option.gender === gender && "border-primary bg-primary/10"))}
                    onClick={() => setGender(option.gender)}
                  >
                    <div className="flex flex-col items-center gap-4" >
                      <option.icon className={option.gender === gender ? "stroke-primary dark:stroke-primary-foreground" : "stroke-muted-foreground"} size={30} />
                      <p>{option.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Table className="border-t">
              <TableBody>
                <TableDetailRow title="Birthday ?">
                  <div className="w-full flex justify-end">
                    <Selector options={birthYearRange} optionSelected={birthYear.toString()} onSelect={(v) => setBirthYear(v ? parseInt(v) : 1992)} placeholder="Select the year" />
                  </div>
                </TableDetailRow>
                <TableDetailRow title="Height ?">
                  <SetNumberRow value={height} unit="cm" min={0} max={250} onChange={setHeight} />
                </TableDetailRow>
                <TableDetailRow title="Weight ?">
                  <SetNumberRow value={weight} unit="Kg" min={40} max={150} onChange={setWeight} />
                </TableDetailRow>
              </TableBody>
            </Table>
          </>
        )}

        {stage === "upload" && (
          <>
            <p className="text-2xl text-balance">Discover your perfect palette !</p>
            <p className="text-muted-foreground text-balance">Upload a photo and our colorimetry engine will determine your seasonal color type.</p>
            <UploadImageZone onLoadFile={handleImageUpload} />
          </>
        )}

        {stage === "analyzing" && (
          <div className="flex min-h-[60vh] items-center justify-center">
            <AnalysisLoader />
          </div>
        )}

        {stage === "results" && (
          <ProfileColorimetry />
        )}

      </div>

      {/* ________________________ BOTTOM ________________________  */}

      <div className="w-full flex flex-col gap-3 pt-5">

        {!onlyStage && stage !== 'analyzing' && <StageIndicator stage={stage} />}

        {['welcome', 'infos'].includes(stage) && (
          <Button
            className="uppercase w-full"
            variant={"default"}
            size={"lg"}
            disabled={isLoading}
            onClick={handleGoToNextStep}
          >
            {
              isLoading ?
                <>Loading <Loader className="animate-spin" /></> :
                (
                  onlyStage ?
                    <>Save & close <CheckCheckIcon /></> :
                    <>next<ArrowRight /></>
                )
            }
          </Button>
        )}
        {!onlyStage && stage === "results" && (
          <Link to="/">
            <Button className="uppercase w-full" variant={"default"} size={"lg"}>
              Get started !
            </Button>
          </Link>
        )}
        {onlyStage && (
          <Link to={'/account'} >
            <Button variant={"outline"} className="uppercase w-full">Close</Button>
          </Link>
        )}
        {!onlyStage && ['welcome', 'infos', 'upload'].includes(stage) && (
          <SkipButton />
        )}
      </div>

    </div>
  )
}