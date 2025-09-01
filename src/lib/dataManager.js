import videosData from '@/data/videos.json';
import skillsData from '@/data/skills.json';
import achievementsData from '@/data/achievements.json';

export class ContentManager {
  // Video Management
  static getAllVideos() {
    return videosData.videos;
  }

  static getFeaturedVideos() {
    return videosData.videos.filter(video => video.featured);
  }

  static getVideosByAnime(anime) {
    if (anime === 'all') return videosData.videos;
    return videosData.videos.filter(video => video.anime === anime);
  }

  static getVideoById(id) {
    return videosData.videos.find(video => video.id === parseInt(id));
  }

  static getLatestVideos(limit = 3) {
    return videosData.videos
      .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
      .slice(0, limit);
  }

  static getVideoStats() {
    return videosData.stats;
  }

  // Skills Management
  static getAllSkills() {
    return skillsData.skills;
  }

  static getSkillsByCategory(category) {
    return skillsData.skills.filter(skill => skill.category === category);
  }

  static getTopSkills(limit = 6) {
    return skillsData.skills
      .sort((a, b) => b.level - a.level)
      .slice(0, limit);
  }

  static getSkillCategories() {
    return skillsData.categories;
  }

  // Achievements Management
  static getAllAchievements() {
    return achievementsData.achievements;
  }

  static getFeaturedAchievements() {
    return achievementsData.achievements.filter(achievement => achievement.featured);
  }

  static getAchievementsByCategory(category) {
    return achievementsData.achievements.filter(achievement => achievement.category === category);
  }

  static getAchievementStats() {
    return achievementsData.stats;
  }

  // Search and Filter
  static searchContent(query, type = 'all') {
    const lowercaseQuery = query.toLowerCase();
    let results = [];

    if (type === 'all' || type === 'videos') {
      const videoResults = videosData.videos.filter(video =>
        video.title.toLowerCase().includes(lowercaseQuery) ||
        video.description.toLowerCase().includes(lowercaseQuery) ||
        video.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
      );
      results.push(...videoResults.map(item => ({ ...item, type: 'video' })));
    }

    if (type === 'all' || type === 'skills') {
      const skillResults = skillsData.skills.filter(skill =>
        skill.name.toLowerCase().includes(lowercaseQuery) ||
        skill.description.toLowerCase().includes(lowercaseQuery)
      );
      results.push(...skillResults.map(item => ({ ...item, type: 'skill' })));
    }

    if (type === 'all' || type === 'achievements') {
      const achievementResults = achievementsData.achievements.filter(achievement =>
        achievement.title.toLowerCase().includes(lowercaseQuery) ||
        achievement.description.toLowerCase().includes(lowercaseQuery)
      );
      results.push(...achievementResults.map(item => ({ ...item, type: 'achievement' })));
    }

    return results;
  }

  // Data Validation
  static validateData() {
    const errors = [];

    // Validate videos
    videosData.videos.forEach((video, index) => {
      if (!video.id || !video.title || !video.videoUrl) {
        errors.push(`Video at index ${index} is missing required fields`);
      }
    });

    // Validate skills
    skillsData.skills.forEach((skill, index) => {
      if (!skill.id || !skill.name || skill.level < 0 || skill.level > 100) {
        errors.push(`Skill at index ${index} has invalid data`);
      }
    });

    // Validate achievements
    achievementsData.achievements.forEach((achievement, index) => {
      if (!achievement.id || !achievement.title || !achievement.date) {
        errors.push(`Achievement at index ${index} is missing required fields`);
      }
    });

    return errors;
  }
}

// Utility functions for data formatting
export const formatViews = (views) => {
  if (typeof views === 'string') return views;
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return views.toString();
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getAnimeColor = (anime) => {
  const colors = {
    jjk: '#00d4ff',
    'demon-slayer': '#ff6b35',
    'blue-lock': '#16537e',
    naruto: '#ffd23f',
    dbz: '#ff6b35',
    default: '#1a0b2e'
  };
  return colors[anime] || colors.default;
};
