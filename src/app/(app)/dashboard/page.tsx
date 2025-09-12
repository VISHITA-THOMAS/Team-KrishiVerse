import GamificationStats from '@/components/dashboard/gamification-stats';
import Leaderboard from '@/components/dashboard/leaderboard';
import TaskList from '@/components/dashboard/task-list';

export default function DashboardPage() {
  return (
    <div className="relative -m-4 lg:-m-6">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1541600384332-234607d653e0?q=80&w=2070&auto=format&fit=crop')", opacity: 0.1}} 
        data-ai-hint="kerala paddy field"
      />
      <div className="relative flex flex-col gap-6 p-4 lg:p-6">
        <GamificationStats />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TaskList />
          </div>
          <div className="lg:col-span-1">
            <Leaderboard />
          </div>
        </div>
      </div>
    </div>
  );
}
