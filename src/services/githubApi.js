/**
 * Fetch GitHub repositories based on creation date
 * @param {string} date - Start date for repository creation
 * @param {number} page - Page number for pagination
 * @param {number} perPage - Number of results per page
 * @returns {Promise<Object>} API response with repositories
 * @throws {Error} When API request fails
 */
// module-level map to keep promises of in-flight requests
const inFlight = new Map();

export const fetchGitHubRepos = async (date, page = 1, perPage = 30) => {
  const key = `${date}|${page}|${perPage}`;
  if (inFlight.has(key)) {
    return inFlight.get(key);
  }

  const url = `https://api.github.com/search/repositories?q=created:>${date}&sort=stars&order=desc&page=${page}&per_page=${perPage}`;

  const promise = fetch(url)
    .then(async (response) => {
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Error: ${response.status} ${response.statusText} ${text}`);
      }
      const json = await response.json();
      return json;
    })
    .finally(() => {
      // remove from map when finished (success or failure)
      inFlight.delete(key);
    });

  inFlight.set(key, promise);
  return promise;
};
