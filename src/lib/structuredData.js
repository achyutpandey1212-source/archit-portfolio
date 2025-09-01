export const getPersonStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Archit",
  "jobTitle": "Video Editor & Content Creator",
  "description": "Anime video editor and CBSE football champion specializing in speed edits",
  "url": process.env.NEXT_PUBLIC_BASE_URL,
  "sameAs": [
    "https://youtube.com/@architedits",
    // Add other social media URLs when available
  ],
  "knowsAbout": [
    "Video Editing",
    "Anime Speed Edits",
    "Motion Graphics",
    "Color Grading",
    "Football",
    "Content Creation"
  ],
  "hasOccupation": {
    "@type": "Occupation",
    "name": "Video Editor",
    "occupationalCategory": "Creative Arts"
  },
  "award": [
    "CBSE Inter-School Football Champion 2024",
    "YouTube Creator - 50K Channel Views",
    "Best Editor - School Media Club"
  ]
});

export const getVideoStructuredData = (video) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": video.title,
  "description": video.description,
  "thumbnailUrl": `${process.env.NEXT_PUBLIC_BASE_URL}${video.thumbnail}`,
  "uploadDate": video.uploadDate,
  "duration": `PT${video.duration.replace(':', 'M')}S`,
  "contentUrl": video.videoUrl,
  "embedUrl": video.videoUrl,
  "interactionStatistic": {
    "@type": "InteractionCounter",
    "interactionType": { "@type": "WatchAction" },
    "userInteractionCount": video.views
  },
  "creator": {
    "@type": "Person",
    "name": "Archit"
  }
});

export const getCreativeWorkStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "name": "Anime Speed Edit Portfolio",
  "creator": {
    "@type": "Person",
    "name": "Archit"
  },
  "about": "Collection of anime speed edits featuring JJK, Demon Slayer, Blue Lock, Naruto, and DBZ",
  "dateCreated": "2024-01-01",
  "genre": "Video Editing",
  "keywords": "anime, speed edits, video editing, motion graphics"
});
