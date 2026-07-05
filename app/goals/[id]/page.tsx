import { GoalDetailsPage } from "@/components/pages/goal-details-page";

type GoalDetailsProps = {
  params: Promise<{ id: string }>;
};

export default async function GoalDetails({ params }: GoalDetailsProps) {
  const { id } = await params;
  return <GoalDetailsPage id={id} />;
}
