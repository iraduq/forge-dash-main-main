// src/components/Dashboard.tsx

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Users,
  CheckCircle,
  Clock,
  AlertTriangle,
  Activity,
  GitBranch,
  Target,
  Calendar,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScheduleMeeting } from "@/components/ScheduleMeeting"; // Importă noua componentă

const projectProgress = {
  current: 68,
  tasks: { completed: 24, total: 35 },
  status: "On Track",
};

const recentActivity = [
  {
    id: 1,
    user: {
      name: "Sarah Johnson",
      avatar: "/api/placeholder/32/32",
      initials: "SJ",
    },
    action: "completed task",
    target: "User Authentication Flow",
    time: "2 minutes ago",
    type: "completion",
  },
  {
    id: 2,
    user: {
      name: "Mike Chen",
      avatar: "/api/placeholder/32/32",
      initials: "MC",
    },
    action: "created branch",
    target: "feature/payment-integration",
    time: "15 minutes ago",
    type: "branch",
  },
  {
    id: 3,
    user: {
      name: "Emily Davis",
      avatar: "/api/placeholder/32/32",
      initials: "ED",
    },
    action: "opened PR",
    target: "#234 - Fix responsive design",
    time: "1 hour ago",
    type: "pr",
  },
  {
    id: 4,
    user: {
      name: "Alex Smith",
      avatar: "/api/placeholder/32/32",
      initials: "AS",
    },
    action: "deployed to",
    target: "staging environment",
    time: "3 hours ago",
    type: "deploy",
  },
];

const taskStats = {
  todo: 11,
  inProgress: 8,
  done: 24,
  blocked: 2,
};

const upcomingDeadlines = [
  {
    id: 1,
    title: "User Dashboard Release",
    date: "Dec 28",
    priority: "high",
    project: "Web App",
  },
  {
    id: 2,
    title: "API Documentation",
    date: "Dec 30",
    priority: "medium",
    project: "Backend",
  },
  {
    id: 3,
    title: "Mobile App Testing",
    date: "Jan 2",
    priority: "low",
    project: "Mobile",
  },
];

interface CardStatProps {
  title: string;
  value: number | string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
}

const CardStat = ({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
}: CardStatProps) => (
  <Card className="hover:shadow-lg transition-all duration-200 border-border/50">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className={cn("h-4 w-4", iconColor)} />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export function Dashboard() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "completion":
        return <CheckCircle className="h-3 w-3 text-success" />;
      case "branch":
        return <GitBranch className="h-3 w-3 text-info" />;
      case "pr":
        return <TrendingUp className="h-3 w-3 text-warning" />;
      case "deploy":
        return <Target className="h-3 w-3 text-violet" />;
      default:
        return <Activity className="h-3 w-3 text-muted-foreground" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-destructive border-destructive/20";
      case "medium":
        return "text-warning border-warning/20";
      case "low":
        return "text-success border-success/20";
      default:
        return "text-muted-foreground border-border";
    }
  };

  return (
    <div className="flex-1 space-y-4 sm:space-y-6 p-4 sm:p-6 bg-dashboard-bg min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Welcome back! Here's what's happening with your projects.
          </p>
        </div>
        {/* Aici am înlocuit butonul simplu cu noua componentă */}
        <ScheduleMeeting />
      </div>

      {/* Stats Cards - Reutilizează componenta CardStat */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <CardStat
          title="Active Projects"
          value={12}
          description="+2 from last month"
          icon={Target}
          iconColor="text-primary"
        />
        <CardStat
          title="Team Members"
          value={8}
          description="2 pending invites"
          icon={Users}
          iconColor="text-info"
        />
        <CardStat
          title="Completed Tasks"
          value={234}
          description="+18% from last week"
          icon={CheckCircle}
          iconColor="text-success"
        />
        <CardStat
          title="Pending Review"
          value={7}
          description="2 urgent items"
          icon={Clock}
          iconColor="text-warning"
        />
      </div>

      {/* Main Content Grid - Layout îmbunătățit */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-3">
        {/* Project Progress */}
        <Card className="lg:col-span-2 hover:shadow-lg transition-all duration-200 border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Project Progress</CardTitle>
                <CardDescription>Current sprint overview</CardDescription>
              </div>
              <Badge variant="outline" className="text-sm border">
                {projectProgress.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Progress</span>
                <span className="font-medium">{projectProgress.current}%</span>
              </div>
              <Progress value={projectProgress.current} className="h-3" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  {projectProgress.tasks.completed} of{" "}
                  {projectProgress.tasks.total} tasks completed
                </span>
                <span>Due: Dec 31, 2024</span>
              </div>
            </div>

            {/* Task Status Breakdown - Aspect vizual îmbunătățit */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg bg-background border border-border/50">
                <div className="text-lg font-bold text-foreground">
                  {taskStats.todo}
                </div>
                <div className="text-xs text-muted-foreground">To Do</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-background border border-border/50">
                <div className="text-lg font-bold text-info">
                  {taskStats.inProgress}
                </div>
                <div className="text-xs text-muted-foreground">In Progress</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-background border border-border/50">
                <div className="text-lg font-bold text-success">
                  {taskStats.done}
                </div>
                <div className="text-xs text-muted-foreground">Done</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-background border border-border/50">
                <div className="text-lg font-bold text-destructive">
                  {taskStats.blocked}
                </div>
                <div className="text-xs text-muted-foreground">Blocked</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="hover:shadow-lg transition-all duration-200 border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Upcoming Deadlines</CardTitle>
              <Button variant="ghost" size="sm" className="h-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingDeadlines.map((deadline) => (
              <div
                key={deadline.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="space-y-1">
                  <div className="font-medium text-sm">{deadline.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {deadline.project}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge
                    className={cn(
                      "text-xs",
                      getPriorityColor(deadline.priority)
                    )}
                  >
                    {deadline.priority}
                  </Badge>
                  <div className="text-xs text-muted-foreground text-right">
                    {deadline.date}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="hover:shadow-lg transition-all duration-200 border-border/50">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates from your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start space-x-4 p-3 rounded-lg hover:bg-muted/30 transition-colors"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={activity.user.avatar} />
                  <AvatarFallback>{activity.user.initials}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center space-x-2">
                    {getActivityIcon(activity.type)}
                    <span className="text-sm">
                      <span className="font-medium">{activity.user.name}</span>{" "}
                      {activity.action}{" "}
                      <span className="font-medium">{activity.target}</span>
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
