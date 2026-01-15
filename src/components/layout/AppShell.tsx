import { TopNav } from "@/components/layout/TopNav";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileSidebar } from "@/components/layout/MobileSidebar";

const highlights = [
  {
    title: "Active issues",
    value: "12",
    detail: "2 ready for review",
  },
  {
    title: "Client approvals",
    value: "8",
    detail: "Next deadline in 3 days",
  },
  {
    title: "Open tasks",
    value: "24",
    detail: "5 assigned to you",
  },
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <Sidebar className="hidden lg:flex" />
        <div className="flex flex-1 flex-col">
          <TopNav />
          <main className="flex-1 px-4 pb-10 pt-6 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-6xl space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Good afternoon, Alex
                    </p>
                    <h1 className="text-2xl font-semibold">
                      Welcome back to MagFlow
                    </h1>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm">
                    <div>
                      <p className="font-semibold">Next issue release</p>
                      <p className="text-muted-foreground">
                        Friday, Jan 18 — 9:00 AM
                      </p>
                    </div>
                    <div className="ml-auto h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      MF
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                  >
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                    <p className="mt-2 text-2xl font-semibold">{item.value}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h2 className="text-lg font-semibold">Production pipeline</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Track your upcoming issues and booking milestones.
                  </p>
                  <div className="mt-6 space-y-4">
                    {[
                      "Spring Fashion Editorial",
                      "Tech Innovations Special",
                      "Lifestyle Wellness Issue",
                    ].map((issue) => (
                      <div
                        key={issue}
                        className="flex items-center justify-between rounded-xl border border-border px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium">{issue}</p>
                          <p className="text-xs text-muted-foreground">
                            Layout · Proofing · Final review
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-primary">
                          On track
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h2 className="text-lg font-semibold">Team activity</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Latest updates from your production team.
                  </p>
                  <div className="mt-6 space-y-4">
                    {[
                      "Maya uploaded 14 new artwork assets",
                      "Jordan confirmed 3 client bookings",
                      "Daria completed the April issue layout",
                    ].map((activity) => (
                      <div
                        key={activity}
                        className="rounded-xl border border-border px-4 py-3 text-sm text-muted-foreground"
                      >
                        {activity}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <MobileSidebar />
    </div>
  );
}
