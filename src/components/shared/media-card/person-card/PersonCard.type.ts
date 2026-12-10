import type { ICastMember, IPersonSummary } from "../../../../types";

interface IPersonCardProps {
  person: IPersonSummary | ICastMember;
  subtitle?: string;
  className?: string;
}
export type { IPersonCardProps };
