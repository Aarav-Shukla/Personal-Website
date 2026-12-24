import { activity } from "@/lib/github";
import { GithubMark } from "../layout/Shell";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";
import Calendar from "./Calendar";
export default async function Activity() {
  const data = await activity();
  return (
    <div className="activity">
      <a href={data ? "https://github.com/" + data.login : personal.github}>
        <GithubMark /> GitHub activity <ArrowUpRight size={15} />
      </a>
      {data ? (
        <Calendar {...data} />
      ) : (
        <div className="empty">
          <span>Contribution data unavailable</span>
        </div>
      )}
    </div>
  );
}
