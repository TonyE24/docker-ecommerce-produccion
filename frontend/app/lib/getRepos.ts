type GitHubRepo = {
  name: string;
  description: string | null;
  topics: string[];
  html_url: string;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
};

type PublicRepo = {
  title: string;
  description: string;
  tech: string[];
  link: string;
};

export async function getPublicRepos(
  username: string = "TonyE24",
  limit: number = 4,
): Promise<PublicRepo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    console.error('Failed to fetch GitHub repos', res.status);
    return [];
  }

  const data = (await res.json()) as GitHubRepo[];

  return data
    .filter((repo) => !repo.fork && !repo.archived)
    .sort((a, b) => {
      const starsDifference = b.stargazers_count - a.stargazers_count;
      if (starsDifference !== 0) return starsDifference;
      return b.updated_at.localeCompare(a.updated_at);
    })
    .slice(0, limit)
    .map((repo) => ({
      title: repo.name,
      description: repo.description || "Proyecto disponible en GitHub",
      tech: repo.topics || [],
      link: repo.html_url,
    }));
}
