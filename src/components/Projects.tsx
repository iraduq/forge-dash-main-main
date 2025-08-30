import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AvatarGroup, AvatarGroupItem } from "./ui/avatar-group";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  List,
  LayoutGrid,
  Plus,
  ArrowUp,
  ArrowDown,
  Users,
  Target,
  MoreVertical,
  CheckCircle,
  Clock,
  ExternalLink,
  Trash2Icon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// Definirea tipului pentru un proiect
interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: "active" | "on-hold" | "completed" | "archived";
  members: Array<{ name: string; avatar: string; initials: string }>;
  tasks: { completed: number; total: number };
  deadline: string;
}

// Date mock pentru proiecte
const mockProjects: Project[] = [
  {
    id: "proj1",
    name: "Project Management System",
    description:
      "Build a new project management platform for our internal teams.",
    progress: 75,
    status: "active",
    members: [
      { name: "John Doe", avatar: "/api/placeholder/32/32", initials: "JD" },
      { name: "Jane Smith", avatar: "/api/placeholder/32/32", initials: "JS" },
      { name: "Peter Jones", avatar: "/api/placeholder/32/32", initials: "PJ" },
    ],
    tasks: { completed: 30, total: 40 },
    deadline: "Dec 31, 2025",
  },
  {
    id: "proj2",
    name: "Marketing Campaign Q4",
    description:
      "Launch a new digital marketing campaign for the fourth quarter.",
    progress: 100,
    status: "completed",
    members: [
      {
        name: "Anna Williams",
        avatar: "/api/placeholder/32/32",
        initials: "AW",
      },
      { name: "Carlos Rey", avatar: "/api/placeholder/32/32", initials: "CR" },
    ],
    tasks: { completed: 25, total: 25 },
    deadline: "Nov 15, 2025",
  },
  {
    id: "proj3",
    name: "API Documentation Redesign",
    description:
      "Revamp the existing API documentation for better user experience.",
    progress: 40,
    status: "on-hold",
    members: [
      {
        name: "Sarah Connor",
        avatar: "/api/placeholder/32/32",
        initials: "SC",
      },
    ],
    tasks: { completed: 8, total: 20 },
    deadline: "Jan 30, 2026",
  },
  {
    id: "proj4",
    name: "Mobile App Development",
    description: "Develop the iOS and Android applications from scratch.",
    progress: 20,
    status: "active",
    members: [
      { name: "Emily White", avatar: "/api/placeholder/32/32", initials: "EW" },
      {
        name: "Michael Brown",
        avatar: "/api/placeholder/32/32",
        initials: "MB",
      },
      { name: "Lisa Green", avatar: "/api/placeholder/32/32", initials: "LG" },
      {
        name: "David Miller",
        avatar: "/api/placeholder/32/32",
        initials: "DM",
      },
    ],
    tasks: { completed: 5, total: 25 },
    deadline: "Mar 31, 2026",
  },
];

const ProjectCard = ({ project }: { project: Project }) => (
  <Card className="hover:shadow-lg transition-all duration-200">
    <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-2">
      <div className="flex items-center justify-between">
        <CardTitle className="text-xl font-semibold truncate">
          {project.name}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Project</DropdownMenuItem>
            <DropdownMenuItem>Edit Project</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Archive
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <CardDescription className="text-sm line-clamp-2">
        {project.description}
      </CardDescription>
    </CardHeader>
    <CardContent className="p-4 sm:p-6 pt-2 sm:pt-2">
      <div className="space-y-4">
        {/* Progress Section */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Progress</span>
            <Badge
              variant="outline"
              className={cn(
                project.status === "active" &&
                  "bg-info/10 text-info border-info/20",
                project.status === "on-hold" &&
                  "bg-warning/10 text-warning border-warning/20",
                project.status === "completed" &&
                  "bg-success/10 text-success border-success/20",
                project.status === "archived" &&
                  "bg-muted text-muted-foreground border-border"
              )}
            >
              {project.status.toUpperCase()}
            </Badge>
          </div>
          <Progress value={project.progress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{project.progress}% completed</span>
            <span>
              {project.tasks.completed} / {project.tasks.total} tasks
            </span>
          </div>
        </div>
        {/* Members & Deadline */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Team</span>
            <AvatarGroup total={project.members.length}>
              {project.members.slice(0, 3).map((member, index) => (
                <TooltipProvider key={index}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <AvatarGroupItem>
                        <Avatar className="h-6 w-6 border-2 border-background">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback className="text-xs">
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                      </AvatarGroupItem>
                    </TooltipTrigger>
                    <TooltipContent>{member.name}</TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
            </AvatarGroup>
          </div>
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{project.deadline}</span>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

const ProjectList = ({ project }: { project: Project }) => (
  <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 gap-4 items-center p-4 rounded-lg hover:bg-muted/30 transition-colors">
    <div className="col-span-2 sm:col-span-1 flex items-center space-x-3">
      <div className="h-10 w-10 flex-shrink-0 bg-muted rounded-md flex items-center justify-center text-primary">
        <Target className="h-5 w-5" />
      </div>
      <div className="flex flex-col">
        <h4 className="font-semibold text-foreground truncate">
          {project.name}
        </h4>
        <span className="text-xs text-muted-foreground line-clamp-1">
          {project.description}
        </span>
      </div>
    </div>
    <div className="hidden lg:block lg:col-span-1 text-sm text-muted-foreground">
      <div className="flex items-center space-x-1">
        <Clock className="h-4 w-4" />
        <span>{project.deadline}</span>
      </div>
    </div>
    <div className="col-span-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Progress</span>
        <span className="text-muted-foreground">{project.progress}%</span>
      </div>
      <Progress value={project.progress} className="h-2 mt-1" />
    </div>
    <div className="col-span-2 sm:col-span-1 flex items-center justify-end lg:justify-start">
      <Badge
        variant="outline"
        className={cn(
          "text-xs",
          project.status === "active" && "bg-info/10 text-info border-info/20",
          project.status === "on-hold" &&
            "bg-warning/10 text-warning border-warning/20",
          project.status === "completed" &&
            "bg-success/10 text-success border-success/20",
          project.status === "archived" &&
            "bg-muted text-muted-foreground border-border"
        )}
      >
        {project.status.toUpperCase()}
      </Badge>
    </div>
    <div className="hidden xl:flex xl:col-span-1 justify-end">
      <AvatarGroup total={project.members.length}>
        {project.members.slice(0, 3).map((member, index) => (
          <TooltipProvider key={index}>
            <Tooltip>
              <TooltipTrigger asChild>
                <AvatarGroupItem>
                  <Avatar className="h-8 w-8 border-2 border-background">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback className="text-xs">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                </AvatarGroupItem>
              </TooltipTrigger>
              <TooltipContent>{member.name}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ))}
      </AvatarGroup>
    </div>
    <div className="flex justify-end">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <ExternalLink className="mr-2 h-4 w-4" />
            View
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CheckCircle className="mr-2 h-4 w-4" />
            Mark as Completed
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">
            <Trash2Icon className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </div>
);

export function Projects() {
  const [sortAsc, setSortAsc] = useState(true);

  const sortedProjects = [...mockProjects].sort((a, b) => {
    if (sortAsc) {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Projects
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Manage your team's ongoing projects.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      <Tabs defaultValue="grid" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList className="grid grid-cols-2">
            <TabsTrigger value="grid" className="h-8 w-12 sm:w-20">
              <LayoutGrid className="h-4 w-4 mr-2" /> Grid
            </TabsTrigger>
            <TabsTrigger value="list" className="h-8 w-12 sm:w-20">
              <List className="h-4 w-4 mr-2" /> List
            </TabsTrigger>
          </TabsList>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortAsc(!sortAsc)}
            >
              {sortAsc ? (
                <>
                  <ArrowUp className="h-4 w-4 mr-2" /> Name (A-Z)
                </>
              ) : (
                <>
                  <ArrowDown className="h-4 w-4 mr-2" /> Name (Z-A)
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Grid View (Card) */}
        <TabsContent value="grid">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {sortedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        {/* List View */}
        <TabsContent value="list">
          <div className="space-y-2">
            {sortedProjects.map((project) => (
              <ProjectList key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
