import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Github, Code2, GitBranch, Users, Star } from 'lucide-react';

interface Repository {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  language: string | null;
  updated_at: string;
}

/**
 * Home Page - Brutalist Developer Platform
 * 
 * Design Philosophy:
 * - Dark, high-contrast foundation with neon accents
 * - Terminal-style elements integrated as design
 * - Asymmetric layouts celebrating technical authenticity
 * - Glitch effects and snappy interactions
 */
export default function Home() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch GitHub repositories data
    const fetchRepositories = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://api.github.com/users/firstico/repos?sort=updated&per_page=6');
        
        if (!response.ok) {
          throw new Error('Failed to fetch repositories');
        }

        const data = await response.json();
        const repos: Repository[] = data.map((repo: any) => ({
          name: repo.name,
          description: repo.description,
          url: repo.html_url,
          stars: repo.stargazers_count,
          language: repo.language,
          updated_at: new Date(repo.updated_at).toLocaleDateString(),
        }));

        setRepositories(repos);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setRepositories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepositories();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero Section with Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/images/hero-background.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.3,
          }}
        />
        
        {/* Overlay Grid */}
        <div className="absolute inset-0 z-1 opacity-5" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 217, 255, 0.05) 25%, rgba(0, 217, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.05) 75%, rgba(0, 217, 255, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px',
        }} />

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="mb-8 inline-block">
            <div className="neon-border p-4 bg-card/50 backdrop-blur-sm">
              <Github className="w-16 h-16 mx-auto text-accent animate-pulse" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="neon-text">GITHUB</span>
            <br />
            <span className="text-white">CONNECTOR</span>
            <br />
            <span className="text-accent">SHOWCASE</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Test the GitHub connector capabilities. Fetch real repository data, explore integrations, and host your website on GitHub Pages.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              className="bg-accent text-accent-foreground hover:bg-accent/90 neon-border font-bold uppercase tracking-wider"
              onClick={() => document.getElementById('repos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Repositories
            </Button>
            <Button 
              variant="outline"
              className="border-accent text-accent hover:bg-accent/10 font-bold uppercase tracking-wider"
              onClick={() => window.open('https://github.com/firstico', '_blank')}
            >
              Visit GitHub Profile
            </Button>
          </div>

          {/* Terminal-style stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="terminal-box">
              <div className="terminal-header">Repos</div>
              <div className="text-2xl font-bold text-accent">5</div>
            </div>
            <div className="terminal-box">
              <div className="terminal-header">Status</div>
              <div className="text-2xl font-bold text-lime-400">ACTIVE</div>
            </div>
            <div className="terminal-box">
              <div className="terminal-header">API</div>
              <div className="text-2xl font-bold text-accent">v3</div>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Integration Features Section */}
      <section className="py-20 bg-card/30 border-t-2 border-accent">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="neon-text">CONNECTOR CAPABILITIES</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Feature 1 */}
            <div className="neon-border p-6 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <Code2 className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Repository Fetching</h3>
                  <p className="text-muted-foreground">
                    Fetch real-time repository data including names, descriptions, stars, and languages using the GitHub REST API.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="neon-border p-6 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <GitBranch className="w-8 h-8 text-lime-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Branch Management</h3>
                  <p className="text-muted-foreground">
                    Access branch information, commits, and pull requests. Monitor development activity across repositories.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="neon-border p-6 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Contributor Insights</h3>
                  <p className="text-muted-foreground">
                    Track contributors, their activity, and collaboration metrics. Understand team dynamics and contributions.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="neon-border p-6 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <Star className="w-8 h-8 text-lime-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">GitHub Pages Hosting</h3>
                  <p className="text-muted-foreground">
                    Deploy your Manus website directly to GitHub Pages. Automatic builds and seamless integration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Integration Visual */}
      <section className="py-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/images/github-integration-visual.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.2,
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">
            <span className="neon-text">DATA FLOW VISUALIZATION</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time connection to GitHub API showing live repository data, issues, pull requests, and deployment status.
          </p>
        </div>
      </section>

      {/* Repositories Section */}
      <section id="repos" className="py-20 bg-card/20 border-t-2 border-accent">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="neon-text">LIVE REPOSITORIES</span>
          </h2>

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block">
                <div className="terminal-box">
                  <div className="terminal-header">STATUS</div>
                  <div className="text-accent animate-pulse">FETCHING DATA...</div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <div className="neon-border p-6 bg-destructive/10 max-w-md mx-auto">
                <div className="terminal-header text-destructive">ERROR</div>
                <p className="text-destructive">{error}</p>
              </div>
            </div>
          )}

          {!loading && !error && repositories.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {repositories.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group neon-border p-6 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:shadow-lg hover:shadow-accent/50 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-accent group-hover:text-lime-400 transition-colors">
                      {repo.name}
                    </h3>
                    {repo.stars > 0 && (
                      <span className="text-xs bg-accent/20 text-accent px-2 py-1">
                        ⭐ {repo.stars}
                      </span>
                    )}
                  </div>

                  {repo.description && (
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {repo.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    {repo.language && (
                      <span className="bg-card px-2 py-1 rounded">
                        {repo.language}
                      </span>
                    )}
                    <span>{repo.updated_at}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* GitHub Pages Deployment Section */}
      <section className="py-20 border-t-2 border-accent">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="neon-text">DEPLOY TO GITHUB PAGES</span>
          </h2>

          <div className="max-w-3xl mx-auto">
            <div className="terminal-box mb-6">
              <div className="terminal-header">DEPLOYMENT STEPS</div>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <span className="text-lime-400 flex-shrink-0">→</span>
                  <span>Create a new GitHub repository</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-lime-400 flex-shrink-0">→</span>
                  <span>Push your Manus website code to the repository</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-lime-400 flex-shrink-0">→</span>
                  <span>Enable GitHub Pages in repository settings</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-lime-400 flex-shrink-0">→</span>
                  <span>Your site is live at username.github.io/repo-name</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="neon-border p-6 bg-card/50">
                <h3 className="text-lg font-bold text-accent mb-3">Static Export</h3>
                <p className="text-sm text-muted-foreground">
                  Manus web-static projects build to pure HTML/CSS/JS, perfect for GitHub Pages.
                </p>
              </div>
              <div className="neon-border p-6 bg-card/50">
                <h3 className="text-lg font-bold text-accent mb-3">Auto-Deploy</h3>
                <p className="text-sm text-muted-foreground">
                  Set up GitHub Actions for automatic deployment on every push.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-accent bg-card/30 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground mb-4">
            Built with <span className="text-accent">Manus</span> + <span className="text-lime-400">GitHub</span>
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="https://github.com/firstico" className="text-accent hover:text-lime-400 transition-colors">
              GitHub Profile
            </a>
            <a href="https://manus.im" className="text-accent hover:text-lime-400 transition-colors">
              Manus Platform
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
