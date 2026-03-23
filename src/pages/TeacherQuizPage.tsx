import React from "react";

const TeacherQuizPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm sticky top-0 z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold text-primary">
              Smart Quiz System - Teacher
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
              Quiz Creation Dashboard
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Design and manage quizzes for your students
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors shadow-md font-medium">
                Create New Quiz
              </button>
              <button className="bg-background text-primary px-8 py-3 rounded-lg border-2 border-primary hover:bg-primary/5 transition-colors shadow-md font-medium">
                Manage My Quizzes
              </button>
            </div>
          </div>
        </section>

        {/* Quiz Management Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              My Quizzes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Quiz Card 1 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Quiz Title</p>
                    <p className="text-foreground font-medium">Mathematics Chapter 5</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">Mathematics</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Questions</p>
                    <p className="text-foreground font-medium">20 Questions</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-lg font-bold text-success">Published</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    Edit Quiz
                  </button>
                </div>
              </div>

              {/* Quiz Card 2 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Quiz Title</p>
                    <p className="text-foreground font-medium">Physics Laws of Motion</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">Physics</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Questions</p>
                    <p className="text-foreground font-medium">15 Questions</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-lg font-bold text-destructive">Draft</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    Edit Quiz
                  </button>
                </div>
              </div>

              {/* Quiz Card 3 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Quiz Title</p>
                    <p className="text-foreground font-medium">Chemistry Basics</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">Chemistry</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Questions</p>
                    <p className="text-foreground font-medium">25 Questions</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-lg font-bold text-success">Published</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    Edit Quiz
                  </button>
                </div>
              </div>

              {/* Quiz Card 4 */}
              <div className="bg-card rounded-lg border border-border shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Quiz Title</p>
                    <p className="text-foreground font-medium">English Literature</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-foreground font-medium">English</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Questions</p>
                    <p className="text-foreground font-medium">18 Questions</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-lg font-bold text-success">Published</p>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors mt-4 font-medium">
                    Edit Quiz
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
              Teacher Quiz Management
            </h2>
            <div className="max-w-3xl mx-auto bg-card rounded-lg shadow-md p-8">
              <p className="text-lg text-foreground text-center leading-relaxed">
                Teachers can design new quizzes and assign them to their classes here.
              </p>
              {/* TODO: Integrate with external quiz application */}
              {/* <p className="mt-4 text-center text-muted-foreground">
                To upload quiz materials or manage questions, please use our external quiz management portal.
              </p> */}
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

export default TeacherQuizPage;
