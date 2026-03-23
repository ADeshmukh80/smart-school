import React from "react";

const StudentQuizPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm sticky top-0 z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold text-primary">
              Smart Quiz System
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-background py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Welcome to Smart Quiz System
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Practice quizzes, check marks, and improve performance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors shadow-md font-medium">
                Start Quiz
              </button>
              <button className="bg-background text-primary px-8 py-3 rounded-lg border-2 border-primary hover:bg-primary/5 transition-colors shadow-md font-medium">
                View Student Marks
              </button>
            </div>
          </div>
        </section>

        {/* Student Marks Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Student Marks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Student Card 1 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Student Name</p>
                    <p className="text-foreground font-medium">John Doe</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Roll Number</p>
                    <p className="text-foreground font-medium">CS101</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">Mathematics</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Marks</p>
                    <p className="text-2xl font-bold text-primary">85</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    View Result
                  </button>
                </div>
              </div>

              {/* Student Card 2 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Student Name</p>
                    <p className="text-foreground font-medium">Jane Smith</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Roll Number</p>
                    <p className="text-foreground font-medium">CS102</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">Physics</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Marks</p>
                    <p className="text-2xl font-bold text-primary">92</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    View Result
                  </button>
                </div>
              </div>

              {/* Student Card 3 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Student Name</p>
                    <p className="text-foreground font-medium">Mike Johnson</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Roll Number</p>
                    <p className="text-foreground font-medium">CS103</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">Chemistry</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Marks</p>
                    <p className="text-2xl font-bold text-primary">78</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    View Result
                  </button>
                </div>
              </div>

              {/* Student Card 4 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Student Name</p>
                    <p className="text-foreground font-medium">Sarah Williams</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Roll Number</p>
                    <p className="text-foreground font-medium">CS104</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">Biology</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Marks</p>
                    <p className="text-2xl font-bold text-primary">88</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    View Result
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">
              About Website
            </h2>
            <div className="max-w-3xl mx-auto bg-card rounded-lg shadow-md p-8">
              <p className="text-lg text-foreground text-center leading-relaxed">
                This website allows students to attempt quizzes, track marks, and improve learning using a smart quiz system.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted">
            © 2026 Smart Quiz System | Developed for Academic Project
          </p>
        </div>
      </footer>
    </div>
  );
};

export default StudentQuizPage;
