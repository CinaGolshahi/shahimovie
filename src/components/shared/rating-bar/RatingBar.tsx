import type { IMovieRating } from "../../../types/mdblist/movie";

interface IRatingBarProps {
  scores: IMovieRating[] | undefined;
  scoresIsLoading: boolean | undefined;
  className?: string;
}

const RatingBar = (props: IRatingBarProps) => {
  const { scores, scoresIsLoading, className } = props;

  if (scoresIsLoading) {
    return (
      <div className="my-1 h-6 w-64 animate-pulse rounded-full bg-gray-50/10"></div>
    );
  } else if (scores?.length) {
    return (
      <div
        className={`${className} my-1 flex flex-wrap items-center gap-x-4 transition-all delay-75 duration-300`}
      >
        <>{scores[0].source}</>
      </div>
    );
  }
};

export default RatingBar;
