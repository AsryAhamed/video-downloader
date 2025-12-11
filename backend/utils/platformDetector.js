import { PLATFORMS } from '../config/constants.js';

export const detectPlatform = (url) => {
  if (!url || typeof url !== 'string') {
    return null;
  }

  const lowerUrl = url.toLowerCase();

  if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) {
    return PLATFORMS.YOUTUBE;
  } else if (lowerUrl.includes('facebook.com') || lowerUrl.includes('fb.watch')) {
    return PLATFORMS.FACEBOOK;
  } else if (lowerUrl.includes('instagram.com')) {
    return PLATFORMS.INSTAGRAM;
  }

  return null;
};

export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
};