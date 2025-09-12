import GamificationStats from '@/components/dashboard/gamification-stats';
import TaskList from '@/components/dashboard/task-list';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <GamificationStats />
      <TaskList />
    </div>
  );
}
