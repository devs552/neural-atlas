import { getTopics } from "../../lib/db";
import StudentDashboard from "../../components/StudentDashboard";

export default async function StudentPage() {
  const topics = await getTopics();
  return <StudentDashboard topics={topics} />;
}
