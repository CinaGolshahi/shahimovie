import { X } from "lucide-react";
import {
  startTransition,
  useEffect,
  ViewTransition,
  type Dispatch,
  type SetStateAction,
} from "react";
import { createPortal } from "react-dom";
import type { IPerson } from "../../../types";

interface IOverviewModalProps {
  setOverviewModalIsOpen: Dispatch<SetStateAction<boolean>>;
  artist: IPerson | undefined;
}

const OverviewModal = (props: IOverviewModalProps) => {
  const { setOverviewModalIsOpen, artist } = props;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const overviewModalHandler = () => {
    startTransition(() => setOverviewModalIsOpen((prev) => !prev));
  };

  return createPortal(
    <ViewTransition>
      <div
        onClick={overviewModalHandler}
        className="fixed inset-0 z-40 flex items-center justify-center bg-gray-950/90"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative size-full overflow-auto bg-gray-950 p-6 outline outline-gray-50/10 sm:rounded-xl md:h-11/12 md:w-11/12 xl:h-[85vh] xl:w-8/12"
        >
          <button
            onClick={overviewModalHandler}
            className="absolute inset-e-2 top-2 cursor-pointer rounded-full bg-gray-50/10 p-2 outline outline-gray-50/20 transition-all delay-75 duration-300 hover:bg-gray-50/15"
          >
            <X className="size-5" />
          </button>

          <div className="flex flex-col gap-4 divide-y divide-gray-700">
            <div className="pb-4">
              <p className="text-2xl font-bold">{artist?.name}</p>
              <span className="text-sm text-gray-300 italic">
                {artist?.known_for_department}
              </span>
            </div>
            <div className="pb-4">
              <p className="text-lg font-bold">Biography</p>
              <span className="text-sm text-gray-200">{artist?.biography}</span>
            </div>
          </div>
        </div>
      </div>
    </ViewTransition>,
    document.body,
  );
};

export default OverviewModal;
