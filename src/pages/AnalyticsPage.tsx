import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { storage } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, AlertTriangle, Users, Award } from "lucide-react";



interface AttendanceRecord {
  date: string;
  class: string;
  students: { id: number; name: string; rollNo: string; status: "present" | "absent" | "late" }[];
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  class: string;
  status: "Active" | "Inactive";
  joinDate: string;
}

const AnalyticsPage = () => {
  // load whatever data we have saved locally
  const users: User[] = storage.get("users", []) || [];
  const records: AttendanceRecord[] = storage.get("attendanceRecords", []) || [];

  const studentUsers = users.filter(u => u.role === "Student");
  const totalStudents = studentUsers.length;

  // build map of attendance per student across all records
  const studentMap: Record<string, { present: number; total: number; class: string }> = {};
  records.forEach(r => {
    r.students.forEach(s => {
      if (!studentMap[s.name]) {
        const usr = users.find(u => u.name === s.name);
        studentMap[s.name] = { present: 0, total: 0, class: usr?.class || "" };
      }
      studentMap[s.name].total++;
      if (s.status === "present") studentMap[s.name].present++;
    });
  });

  // distribution by attendance percentage (used as performance proxy)
  const dist = [
    { range: "90-100", count: 0 },
    { range: "80-89", count: 0 },
    { range: "70-79", count: 0 },
    { range: "60-69", count: 0 },
    { range: "Below 60", count: 0 },
  ];
  const studentPercentages: number[] = [];

  Object.values(studentMap).forEach(stats => {
    const pct = stats.total > 0 ? (stats.present / stats.total) * 100 : 0;
    studentPercentages.push(pct);
    if (pct >= 90) dist[0].count++;
    else if (pct >= 80) dist[1].count++;
    else if (pct >= 70) dist[2].count++;
    else if (pct >= 60) dist[3].count++;
    else dist[4].count++;
  });

  const performanceDistribution = dist.map(d => ({ range: d.range, students: d.count, label: d.range }));

  const atRiskStudents = Object.entries(studentMap)
    .filter(([, stats]) => stats.total > 0 && (stats.present / stats.total) * 100 < 75)
    .map(([name, stats], idx) => {
      const perc = Math.round((stats.present / stats.total) * 100);
      return {
        id: idx + 1,
        name,
        class: stats.class,
        attendance: perc,
        grade: "-",
        risk: perc < 60 ? "high" : "medium",
      } as const;
    });

  const atRisk = atRiskStudents.length;

  const avgAttendance = studentPercentages.length
    ? (studentPercentages.reduce((a, b) => a + b, 0) / studentPercentages.length).toFixed(1)
    : "0";
  const avgPerformance = avgAttendance; // currently same metric as attendance

  // trend data per month
  const trendMap: Record<string, { present: number; total: number }> = {};
  records.forEach(r => {
    const m = new Date(r.date).toLocaleString("default", { month: "short" });
    if (!trendMap[m]) trendMap[m] = { present: 0, total: 0 };
    const total = r.students.length;
    const present = r.students.filter(s => s.status === "present").length;
    trendMap[m].present += present;
    trendMap[m].total += total;
  });
  const attendanceTrendData = Object.entries(trendMap).map(([month, vals]) => ({
    month,
    rate: vals.total > 0 ? Math.round((vals.present / vals.total) * 100) : 0,
  }));

  // use computed data below

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics & Insights</h1>
          <p className="text-sm text-muted-foreground">AI-powered analytics and risk predictions</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="animate-scale-in">
            <CardContent className="pt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold">{avgAttendance}%</p>
                <p className="text-xs text-muted-foreground">Avg Attendance</p>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-scale-in">
            <CardContent className="pt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Award className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-xl font-bold">{avgPerformance}%</p>
                <p className="text-xs text-muted-foreground">Avg Performance</p>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-scale-in">
            <CardContent className="pt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-info/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-xl font-bold">{totalStudents}</p>
                <p className="text-xs text-muted-foreground">Total Students</p>
              </div>
            </CardContent>
          </Card>
          <Card className="animate-scale-in">
            <CardContent className="pt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-xl font-bold">{atRisk}</p>
                <p className="text-xs text-muted-foreground">At-Risk Students</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="text-base">Attendance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={attendanceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Line type="monotone" dataKey="rate" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="text-base">Performance Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={performanceDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="range" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Bar dataKey="students" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Risk Prediction */}
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-warning" /> Risk Prediction — Students Below 75% Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {atRiskStudents.map((student) => (
                <div key={student.id} className="flex items-center gap-4 p-3 rounded-lg border hover:shadow-sm transition-shadow">
                  <div className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold ${
                    student.risk === "high" ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning"
                  }`}>
                    {student.attendance}%
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{student.name}</p>
                    <p className="text-xs text-muted-foreground">Class {student.class} · Grade: {student.grade}</p>
                  </div>
                  <Badge
                    variant={student.risk === "high" ? "destructive" : "secondary"}
                    className="text-xs capitalize"
                  >
                    {student.risk} risk
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
