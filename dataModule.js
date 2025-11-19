const countryInfo = {
  japan: {
      emoji: "🇯🇵",
      fact: "Japan has more than 6,800 islands."
  },
  italy: {
      emoji: "🇮🇹",
      fact: "Italy is home to the most UNESCO World Heritage sites in the world."
  },
  brazil: {
      emoji: "🇧🇷",
      fact: "Brazil is the only Portuguese-speaking country in the Americas."
  }
};

export function getCountryData(country) {
  return countryInfo[country] || null;
}
