import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col gap-5 items-center justify-center h-screen p-10">
      <img src="broken-1.webp" className="w-full " />
      <p>ERROR !</p>
      <p className="text-muted-foreground">What the fuck is this shit ?</p>
      <Link to={''}>
        <Button size={"lg"} variant={"outline"}>
          <ArrowLeft />
          Go back
        </Button>
      </Link>
    </div>
  )
}